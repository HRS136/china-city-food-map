import { cityFoods } from "./index"
import type { CityFood, Food, FoodKnowledgeNode, FoodRelation, FoodRelationType } from "./types"
import { getFoodImages } from "../utils/foodImageResolver"

interface FoodGraphRecord {
  city: CityFood
  food: Food
}

export interface RelatedFoodPreview {
  foodId: string
  name: string
  category: string
  cityId: string
  city: string
  province: string
  relationType: FoodRelationType
  reason?: string
}

export interface CuisineBrowseGroup {
  id: string
  label: string
  keywords: string[]
}

export const cuisineBrowseGroups: CuisineBrowseGroup[] = [
  { id: "all", label: "全部菜系", keywords: [] },
  { id: "chuan", label: "川菜", keywords: ["川菜", "盐帮", "江湖菜", "火锅", "麻辣", "水煮"] },
  { id: "yue", label: "粤菜", keywords: ["粤菜", "粤式", "早茶", "烧腊", "潮汕", "客家", "肠粉"] },
  { id: "lu", label: "鲁菜", keywords: ["鲁菜", "山东", "黄焖", "糖醋", "九转", "把子肉"] },
  { id: "su", label: "苏菜", keywords: ["苏菜", "淮扬", "狮子头", "汤包", "盐水鸭", "大煮干丝"] },
  { id: "zhe", label: "浙菜", keywords: ["浙菜", "杭州", "宁波", "绍兴", "东坡", "西湖"] },
  { id: "min", label: "闽菜", keywords: ["闽菜", "福建", "沙茶", "佛跳墙", "姜母鸭", "鱼丸"] },
  { id: "xiang", label: "湘菜", keywords: ["湘菜", "湖南", "剁椒", "口味", "血鸭", "小炒"] },
  { id: "hui", label: "徽菜", keywords: ["徽菜", "安徽", "徽州", "臭鳜鱼", "毛豆腐", "一品锅"] },
]

const records: FoodGraphRecord[] = cityFoods.flatMap((city) => city.foods.map((food) => ({ city, food })))
const recordByFoodId = new Map(records.map((record) => [record.food.id, record]))
const recordsByCategory = groupBy(records, (record) => record.food.category)
const recordsByName = groupBy(records, (record) => normalizeFoodAlias(record.food.name))
const aliasToFoodIds = new Map<string, string[]>()

records.forEach((record) => {
  getFoodAliases(record.food).forEach((alias) => {
    const key = normalizeFoodAlias(alias)

    if (!key) {
      return
    }

    const ids = aliasToFoodIds.get(key) ?? []

    if (!ids.includes(record.food.id)) {
      ids.push(record.food.id)
    }

    aliasToFoodIds.set(key, ids)
  })
})

export const foodKnowledgeGraph: Record<string, FoodKnowledgeNode> = Object.fromEntries(
  records.map((record) => [
    record.food.id,
    {
      foodId: record.food.id,
      name: record.food.name,
      aliases: getFoodAliases(record.food),
      relations: buildRelations(record),
      images: getFoodImages(record.food),
    },
  ]),
)

export function normalizeFoodAlias(value: string) {
  return value
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "")
}

export function resolveFoodIdByAlias(value: string) {
  if (recordByFoodId.has(value)) {
    return value
  }

  const ids = aliasToFoodIds.get(normalizeFoodAlias(value))
  return ids?.[0]
}

export function getFoodKnowledgeNode(foodIdOrAlias: string) {
  const foodId = resolveFoodIdByAlias(foodIdOrAlias)
  return foodId ? foodKnowledgeGraph[foodId] : undefined
}

export function getRelatedFoodPreviews(foodIdOrAlias: string, limit = 8): RelatedFoodPreview[] {
  const node = getFoodKnowledgeNode(foodIdOrAlias)

  if (!node) {
    return []
  }

  return node.relations.slice(0, limit).flatMap((relation) => {
    const record = recordByFoodId.get(relation.foodId)

    if (!record) {
      return []
    }

    return {
      foodId: record.food.id,
      name: record.food.name,
      category: record.food.category,
      cityId: record.city.id,
      city: record.city.city,
      province: record.city.province,
      relationType: relation.type,
      reason: relation.reason,
    }
  })
}

export function foodMatchesCuisineGroup(food: Food, groupId: string) {
  const group = cuisineBrowseGroups.find((item) => item.id === groupId)

  if (!group || group.id === "all") {
    return true
  }

  const text = [
    food.name,
    food.englishName ?? "",
    food.category,
    food.taste ?? "",
    food.intro,
    food.history ?? "",
    ...(food.imageKeywords ?? []),
  ].join(" ")

  return group.keywords.some((keyword) => text.includes(keyword))
}

function getFoodAliases(food: Food) {
  return uniqueText([
    food.name,
    food.englishName,
    food.id,
    ...(food.imageKeywords ?? []),
  ])
}

function buildRelations(record: FoodGraphRecord) {
  const relations: FoodRelation[] = []
  const currentNameKey = normalizeFoodAlias(record.food.name)
  const sameNameRecords = recordsByName.get(currentNameKey) ?? []

  sameNameRecords
    .filter((candidate) => candidate.food.id !== record.food.id)
    .slice(0, 4)
    .forEach((candidate) => {
      relations.push({
        type: "variant",
        foodId: candidate.food.id,
        reason: `同名菜品，收录于${candidate.city.province}${candidate.city.city}`,
      })
    })

  const parent = findParentFood(record)

  if (parent) {
    relations.push({
      type: "parent",
      foodId: parent.food.id,
      reason: `名称包含更基础的菜品「${parent.food.name}」`,
    })
  }

  getSimilarRecords(record, 10).forEach((candidate) => {
    relations.push({
      type: "similar",
      foodId: candidate.food.id,
      reason: `同属「${record.food.category}」并具有相近食材或风味`,
    })
  })

  return dedupeRelations(relations).slice(0, 12)
}

function findParentFood(record: FoodGraphRecord) {
  const currentName = record.food.name

  return records
    .filter((candidate) => candidate.food.id !== record.food.id)
    .filter((candidate) => candidate.food.name.length >= 2 && candidate.food.name.length < currentName.length)
    .filter((candidate) => currentName.includes(candidate.food.name))
    .sort((left, right) => right.food.name.length - left.food.name.length)[0]
}

function getSimilarRecords(record: FoodGraphRecord, limit: number) {
  const ingredients = new Set(record.food.ingredients ?? [])
  const candidates = recordsByCategory.get(record.food.category) ?? []

  return candidates
    .filter((candidate) => candidate.food.id !== record.food.id)
    .map((candidate) => ({
      candidate,
      score: similarityScore(record, candidate, ingredients),
    }))
    .filter((item) => item.score > 0)
    .sort((left, right) => right.score - left.score || left.candidate.food.name.localeCompare(right.candidate.food.name))
    .slice(0, limit)
    .map((item) => item.candidate)
}

function similarityScore(record: FoodGraphRecord, candidate: FoodGraphRecord, ingredients: Set<string>) {
  let score = 0
  const candidateIngredients = candidate.food.ingredients ?? []

  candidateIngredients.forEach((ingredient) => {
    if (ingredients.has(ingredient)) {
      score += 3
    }
  })

  if (record.city.province === candidate.city.province) {
    score += 2
  }

  if (record.food.taste && candidate.food.taste && record.food.taste === candidate.food.taste) {
    score += 1
  }

  if (sharedKeywordCount(record.food, candidate.food) > 0) {
    score += 1
  }

  return score
}

function sharedKeywordCount(left: Food, right: Food) {
  const leftKeywords = new Set((left.imageKeywords ?? []).map(normalizeFoodAlias).filter(Boolean))
  return (right.imageKeywords ?? []).map(normalizeFoodAlias).filter((keyword) => leftKeywords.has(keyword)).length
}

function dedupeRelations(relations: FoodRelation[]) {
  const seen = new Set<string>()
  const result: FoodRelation[] = []

  relations.forEach((relation) => {
    if (!seen.has(relation.foodId)) {
      seen.add(relation.foodId)
      result.push(relation)
    }
  })

  return result
}

function groupBy<T>(items: T[], getKey: (item: T) => string) {
  const result = new Map<string, T[]>()

  items.forEach((item) => {
    const key = getKey(item)
    result.set(key, [...(result.get(key) ?? []), item])
  })

  return result
}

function uniqueText(values: Array<string | undefined>) {
  const seen = new Set<string>()
  const result: string[] = []

  values.forEach((value) => {
    const trimmed = value?.trim()
    const key = trimmed ? normalizeFoodAlias(trimmed) : ""

    if (trimmed && key && !seen.has(key)) {
      seen.add(key)
      result.push(trimmed)
    }
  })

  return result
}
