import {
  DEFAULT_FOOD_PLACEHOLDER,
  categoryImagePool,
  defaultCategoryImagePool,
  semanticImagePools,
} from "../data/categoryImagePool"
import type { FoodImageAsset } from "../data/types"

export interface FoodImageResolverInput {
  name: string
  id: string
  category?: string
  imageUrl?: string
  imageKeywords?: string[]
}

interface SemanticRule {
  key: string
  pattern: RegExp
  confidence: number
}

const SEMANTIC_RULES: SemanticRule[] = [
  { key: "noodle", pattern: /面|粉|米线|凉皮|河粉|拌粉|炒粉|noodle|ramen|pasta/i, confidence: 0.84 },
  { key: "dumpling", pattern: /饺|包|烧卖|馄饨|云吞|小笼|锅贴|dumpling|baozi|wonton/i, confidence: 0.84 },
  { key: "seafood", pattern: /鱼|虾|蟹|蚝|贝|海鲜|黄蚬|蛤|seafood|fish|crab|shrimp|oyster/i, confidence: 0.86 },
  { key: "hotpot", pattern: /火锅|汤锅|涮|锅物|暖锅|hot pot/i, confidence: 0.82 },
  { key: "rice", pattern: /饭|米|粥|粽|糍|糕粑|rice|congee/i, confidence: 0.78 },
  { key: "dessert", pattern: /糕|糖|甜|饼|月饼|汤圆|冰棍|dessert|cake|sweet/i, confidence: 0.76 },
  { key: "drink", pattern: /茶|奶茶|酒|饮|酸奶|甜茶|酥油茶|tea|wine|drink|yogurt/i, confidence: 0.74 },
  { key: "vegetable", pattern: /菜|笋|豆腐|菌|蘑|山珍|vegetable|tofu|mushroom/i, confidence: 0.7 },
  { key: "meat", pattern: /肉|鸡|鸭|鹅|羊|牛|猪|烤|烧|熏|腊|meat|chicken|duck|beef|lamb|pork|roast|grill/i, confidence: 0.8 },
]

export function normalizeSlug(name: string) {
  const normalized = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  const parts: string[] = []
  let dash = false

  for (const char of normalized) {
    if (/[a-z0-9]/.test(char)) {
      parts.push(char)
      dash = false
    } else if (/\s|[-_./(),，。·]/.test(char)) {
      if (!dash && parts.length) {
        parts.push("-")
        dash = true
      }
    } else {
      if (!dash && parts.length) {
        parts.push("-")
      }

      parts.push(`u${char.codePointAt(0)?.toString(16) ?? "0"}`)
      dash = true
    }
  }

  return parts.join("").replace(/-+/g, "-").replace(/^-|-$/g, "")
}

export function getFoodImage(food: FoodImageResolverInput) {
  return getFoodImages(food)[0]?.url ?? getFoodFallbackImage(food)
}

export function getFoodImages(food: FoodImageResolverInput): FoodImageAsset[] {
  const images: FoodImageAsset[] = []
  const directImage = food.imageUrl?.trim()

  if (directImage) {
    images.push({
      url: directImage,
      type: "direct",
      confidence: 1,
      source: "food.imageUrl",
    })
  }

  images.push(...getSemanticImages(food))

  if (images.length < 3) {
    images.push(...getCategoryImages(food))
  }

  return uniqueImages(images).slice(0, 5)
}

export function getFoodFallbackImage(_food: FoodImageResolverInput) {
  return DEFAULT_FOOD_PLACEHOLDER
}

function getCategoryImages(food: FoodImageResolverInput) {
  const pool = findCategoryPool(food.category)

  if (!pool.length) {
    return []
  }

  return pickFromPool(pool, `${food.category ?? "category"}:${food.name || food.id}`, 3).map<FoodImageAsset>(
    (url, index) => ({
      url,
      type: "category",
      cuisine: cuisineFromPath(url),
      confidence: 0.48 - index * 0.04,
      source: food.category ? `category:${food.category}` : "category:default",
    }),
  )
}

function findCategoryPool(category?: string) {
  if (!category) {
    return defaultCategoryImagePool
  }

  const exactPool = categoryImagePool[category]

  if (exactPool) {
    return exactPool
  }

  const matchedKey = Object.keys(categoryImagePool).find((key) => category.includes(key) || key.includes(category))
  return matchedKey ? categoryImagePool[matchedKey] : defaultCategoryImagePool
}

function getSemanticImages(food: FoodImageResolverInput) {
  const text = [food.name, food.category ?? "", ...(food.imageKeywords ?? [])].join(" ")
  const matchedRules = SEMANTIC_RULES.filter((rule) => rule.pattern.test(text))

  return matchedRules.flatMap((rule) => {
    const pool = semanticImagePools[rule.key]

    if (!pool?.length) {
      return []
    }

    return pickFromPool(pool, `semantic:${rule.key}:${food.name || food.id}`, 2).map<FoodImageAsset>((url, index) => ({
      url,
      type: "semantic",
      cuisine: cuisineFromPath(url),
      confidence: rule.confidence - index * 0.04,
      source: `semantic:${rule.key}`,
    }))
  })
}

function pickFromPool(pool: string[], seed: string, count: number) {
  const start = hash(seed) % pool.length
  const result: string[] = []

  for (let offset = 0; offset < pool.length && result.length < count; offset += 1) {
    result.push(pool[(start + offset) % pool.length])
  }

  return result
}

function uniqueImages(images: FoodImageAsset[]) {
  const seen = new Set<string>()
  const result: FoodImageAsset[] = []

  images
    .filter((image) => image.url.trim().length > 0)
    .sort((left, right) => right.confidence - left.confidence)
    .forEach((image) => {
      if (!seen.has(image.url)) {
        seen.add(image.url)
        result.push(image)
      }
    })

  return result
}

function cuisineFromPath(url: string) {
  const match = url.match(/\/images\/dishes\/([^/]+)\//)
  return match?.[1]
}

function hash(value: string) {
  let result = 2166136261

  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index)
    result = Math.imul(result, 16777619)
  }

  return result >>> 0
}

const preloadedImages = new Set<string>()

export function preloadFoodImages(foods: FoodImageResolverInput[], limit = 20) {
  if (typeof document === "undefined") {
    return
  }

  foods.slice(0, limit).forEach((food) => {
    const href = getFoodImage(food)

    if (preloadedImages.has(href)) {
      return
    }

    const link = document.createElement("link")
    link.rel = "preload"
    link.as = "image"
    link.href = href
    document.head.appendChild(link)
    preloadedImages.add(href)
  })
}
