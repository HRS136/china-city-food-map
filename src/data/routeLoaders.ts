import { cityIndex, foodIndex } from "./foodIndex"
import { loadProvinceDataById } from "./provinceLoaders"
import type { CityFood, Food } from "./types"

export interface FoodRouteRecord {
  city: CityFood
  food: Food
}

const CITY_ID_ALIASES: Record<string, string> = {
  "neimenggu-huhehaote": "neimenggu-hohhot",
}

export async function loadCityById(cityId: string) {
  const resolvedCityId = CITY_ID_ALIASES[cityId] ?? cityId
  const cityRecord = cityIndex[resolvedCityId]

  if (!cityRecord) {
    return undefined
  }

  const cities = await loadProvinceDataById(cityRecord.provinceId)
  return cities.find((city) => city.id === resolvedCityId)
}

export async function loadFoodById(foodId: string): Promise<FoodRouteRecord | undefined> {
  let resolvedFoodId = foodId
  let foodRecord = foodIndex[resolvedFoodId]

  if (!foodRecord) {
    const { resolveFoodIdByAlias } = await import("./foodKnowledgeGraph")
    resolvedFoodId = (await resolveFoodIdByAlias(foodId)) ?? foodId
    foodRecord = foodIndex[resolvedFoodId]
  }

  if (!foodRecord) {
    return undefined
  }

  const cities = await loadProvinceDataById(foodRecord.provinceId)
  const city = cities.find((item) => item.id === foodRecord.cityId)
  const food = city?.foods.find((item) => item.id === resolvedFoodId)

  if (!city || !food) {
    return undefined
  }

  return { city, food }
}
