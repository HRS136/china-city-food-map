import { loadAllProvinceData } from "./provinceLoaders"
import type { CityFood, Food, FoodKnowledgeNode, FoodRelation, FoodRelationType } from "./types"
import { getFoodImages } from "../utils/foodImageResolver"

interface FoodGraphRecord {
  city: CityFood
  food: Food
}

interface FoodGraphStore {
  records: FoodGraphRecord[]
  recordByFoodId: Map<string, FoodGraphRecord>
  recordsByCategory: Map<string, FoodGraphRecord[]>
  recordsByName: Map<string, FoodGraphRecord[]>
  aliasToFoodIds: Map<string, string[]>
  graph: Record<string, FoodKnowledgeNode>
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

let storePromise: Promise<FoodGraphStore> | undefined

export function normalizeFoodAlias(value: string) {
  return value
    .normalize("NFKC")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "")
}

export async function resolveFoodIdByAlias(value: string) {
  const store = await getFoodGraphStore()

  if (store.recordByFoodId.has(value)) {
    return value
  }

  const ids = store.aliasToFoodIds.get(normalizeFoodAlias(value))
  return ids?.[0]
}

export async function getFoodKnowledgeNode(foodIdOrAlias: string) {
  const store = await getFoodGraphStore()
  const foodId = store.recordByFoodId.has(foodIdOrAlias)
    ? foodIdOrAlias
    : store.aliasToFoodIds.get(normalizeFoodAlias(foodIdOrAlias))?.[0]

  return foodId ? store.graph[foodId] : undefined
}

export async function getRelatedFoodPreviews(foodIdOrAlias: string, limit = 8): Promise<RelatedFoodPreview[]> {
  const store = await getFoodGraphStore()
  const foodId = store.recordByFoodId.has(foodIdOrAlias)
    ? foodIdOrAlias
    : store.aliasToFoodIds.get(normalizeFoodAlias(foodIdOrAlias))?.[0]
  const node = foodId ? store.graph[foodId] : undefined

  if (!node) {
    return []
  }

  return node.relations.slice(0, limit).flatMap((relation) => {
    const record = store.recordByFoodId.get(relation.foodId)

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

async function getFoodGraphStore() {
  storePromise ??= buildFoodGraphStore()
  return storePromise
}

async function buildFoodGraphStore(): Promise<FoodGraphStore> {
  const cityFoods = await loadAllProvinceData()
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

  const baseStore = {
    records,
    recordByFoodId,
    recordsByCategory,
    recordsByName,
    aliasToFoodIds,
  }
  const graph: Record<string, FoodKnowledgeNode> = Object.fromEntries(
    records.map((record) => [
      record.food.id,
      {
        foodId: record.food.id,
        name: record.food.name,
        aliases: getFoodAliases(record.food),
        relations: buildRelations(record, baseStore),
        images: getFoodImages(record.food),
      },
    ]),
  )

  return {
    ...baseStore,
    graph,
  }
}

function getFoodAliases(food: Food) {
  return uniqueText([food.name, food.englishName, food.id, ...(food.imageKeywords ?? [])])
}

function buildRelations(
  record: FoodGraphRecord,
  store: Pick<FoodGraphStore, "records" | "recordsByCategory" | "recordsByName">,
) {
  const relations: FoodRelation[] = []
  const currentNameKey = normalizeFoodAlias(record.food.name)
  const sameNameRecords = store.recordsByName.get(currentNameKey) ?? []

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

  const parent = findParentFood(record, store.records)

  if (parent) {
    relations.push({
      type: "parent",
      foodId: parent.food.id,
      reason: `名称包含更基础的菜品「${parent.food.name}」`,
    })
  }

  getSimilarRecords(record, store.recordsByCategory, 10).forEach((candidate) => {
    relations.push({
      type: "similar",
      foodId: candidate.food.id,
      reason: `同属「${record.food.category}」并具有相近食材或风味`,
    })
  })

  return dedupeRelations(relations).slice(0, 12)
}

function findParentFood(record: FoodGraphRecord, records: FoodGraphRecord[]) {
  const currentName = record.food.name

  return records
    .filter((candidate) => candidate.food.id !== record.food.id)
    .filter((candidate) => candidate.food.name.length >= 2 && candidate.food.name.length < currentName.length)
    .filter((candidate) => currentName.includes(candidate.food.name))
    .sort((left, right) => right.food.name.length - left.food.name.length)[0]
}

function getSimilarRecords(record: FoodGraphRecord, recordsByCategory: Map<string, FoodGraphRecord[]>, limit: number) {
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
