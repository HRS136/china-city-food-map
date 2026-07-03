export interface FoodImageInput {
  name?: string
  category?: string
  imageKeywords?: string[]
}

export const STABLE_FOOD_IMAGE_POOL = [
  "/images/foods/food-01.svg",
  "/images/foods/food-02.svg",
  "/images/foods/food-03.svg",
  "/images/foods/food-04.svg",
  "/images/foods/food-05.svg",
  "/images/foods/food-06.svg",
  "/images/foods/food-07.svg",
  "/images/foods/food-08.svg",
  "/images/foods/food-09.svg",
  "/images/foods/food-10.svg",
  "/images/foods/food-11.svg",
  "/images/foods/food-12.svg",
] as const

export function hashFoodName(value: string) {
  let hash = 2166136261

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }

  return Math.abs(hash >>> 0)
}

export function getStableFoodImage(food: FoodImageInput) {
  const seedText = [
    food.name,
    food.category,
    ...(Array.isArray(food.imageKeywords) ? food.imageKeywords : []),
  ]
    .filter(Boolean)
    .join(" ")
    .trim() || "Chinese food"
  const imageIndex = hashFoodName(seedText) % STABLE_FOOD_IMAGE_POOL.length

  return STABLE_FOOD_IMAGE_POOL[imageIndex]
}
