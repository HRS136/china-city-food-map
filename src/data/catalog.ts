import { cityFoods } from "./index"
import { ALL_PROVINCES, CHINA_PROVINCE_NAMES } from "./provinceRegions"
import type { CityFood, Food } from "./types"

export const DEFAULT_FILTER = ALL_PROVINCES

export const PRIMARY_CATEGORIES = ["小吃", "面点", "名菜", "海鲜", "特产", "甜点", "宴席菜"]

export interface FoodRecord {
  city: CityFood
  food: Food
}

export interface CitySearchRecord {
  city: CityFood
  categories: Set<string>
  searchText: string
}

export const cityCount = cityFoods.length

export const foodRecords: FoodRecord[] = cityFoods.flatMap((city) =>
  city.foods.map((food) => ({ city, food })),
)

export const foodCount = foodRecords.length

export const cityById = new Map(cityFoods.map((city) => [city.id, city]))

export const foodById = new Map(foodRecords.map((record) => [record.food.id, record]))

export const provinces = [
  DEFAULT_FILTER,
  ...CHINA_PROVINCE_NAMES,
]

export const categories = [
  DEFAULT_FILTER,
  ...Array.from(
    new Set([
      ...PRIMARY_CATEGORIES,
      ...foodRecords.map(({ food }) => food.category),
    ]),
  ),
]

export const citySearchRecords: CitySearchRecord[] = cityFoods.map((city) => ({
  city,
  categories: new Set(city.foods.map((food) => food.category)),
  searchText: [city.city, ...city.foods.map((food) => food.name)].join(" ").toLowerCase(),
}))
