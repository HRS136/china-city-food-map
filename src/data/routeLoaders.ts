import { cityIndex, foodIndex } from "./foodIndex"
import { resolveFoodIdByAlias } from "./foodKnowledgeGraph"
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
  const resolvedFoodId = resolveFoodIdByAlias(foodId) ?? foodId
  const foodRecord = foodIndex[resolvedFoodId]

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
