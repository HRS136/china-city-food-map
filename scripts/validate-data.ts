import { readdir } from "node:fs/promises"
import path from "node:path"
import { pathToFileURL } from "node:url"
import type { CityFood, Food } from "../src/data/types"

interface Issue {
  type: string
  file: string
  message: string
  cityId?: string
  cityName?: string
  foodId?: string
  foodName?: string
}

interface LoadedProvince {
  file: string
  cities: CityFood[]
}

const PROVINCES_DIR = path.resolve(process.cwd(), "src/data/provinces")
const CHINESE_RE = /[\u3400-\u9fff]/
const ENGLISH_RE = /[A-Za-z]/

function isBlank(value: unknown) {
  return value === undefined || value === null || (typeof value === "string" && value.trim() === "")
}

function pushIssue(issues: Issue[], issue: Issue) {
  issues.push(issue)
}

function getDuplicateGroups<T>(items: T[], getKey: (item: T) => string | undefined) {
  const groups = new Map<string, T[]>()

  for (const item of items) {
    const key = getKey(item)?.trim()

    if (!key) {
      continue
    }

    groups.set(key, [...(groups.get(key) ?? []), item])
  }

  return Array.from(groups.entries()).filter(([, groupItems]) => groupItems.length > 1)
}

async function loadProvinceFile(file: string): Promise<LoadedProvince> {
  const filePath = path.join(PROVINCES_DIR, file)
  const moduleUrl = pathToFileURL(filePath).href
  const provinceModule = (await import(moduleUrl)) as Record<string, unknown>
  const exportedArrays = Object.values(provinceModule).filter(Array.isArray) as CityFood[][]

  if (exportedArrays.length !== 1) {
    throw new Error(`${file} should export exactly one CityFood[] array, found ${exportedArrays.length}.`)
  }

  return {
    file,
    cities: exportedArrays[0],
  }
}

function validateCity(
  issues: Issue[],
  file: string,
  city: CityFood,
  seenCityIds: Map<string, CityFood>,
) {
  if (isBlank(city.id)) {
    pushIssue(issues, {
      type: "empty_city_id",
      file,
      cityName: city.city,
      message: "City id is empty.",
    })
  } else {
    const previousCity = seenCityIds.get(city.id)

    if (previousCity) {
      pushIssue(issues, {
        type: "duplicate_city_id",
        file,
        cityId: city.id,
        cityName: city.city,
        message: `Duplicate cityId "${city.id}" also appears in "${previousCity.city}".`,
      })
    } else {
      seenCityIds.set(city.id, city)
    }
  }

  if (isBlank(city.provinceId)) {
    pushIssue(issues, {
      type: "missing_city_provinceId",
      file,
      cityId: city.id,
      cityName: city.city,
      message: "City provinceId is missing.",
    })
  }

  for (const [foodName, foods] of getDuplicateGroups(city.foods, (food) => food.name)) {
    pushIssue(issues, {
      type: "duplicate_food_name_in_city",
      file,
      cityId: city.id,
      cityName: city.city,
      message: `Food name "${foodName}" appears ${foods.length} times in the same city.`,
    })
  }
}

function validateFood(
  issues: Issue[],
  file: string,
  city: CityFood,
  food: Food,
  seenFoodIds: Map<string, Food>,
) {
  const context = {
    file,
    cityId: city.id,
    cityName: city.city,
    foodId: food.id,
    foodName: food.name,
  }

  for (const field of ["id", "name", "category", "intro"] as const) {
    if (isBlank(food[field])) {
      pushIssue(issues, {
        ...context,
        type: `empty_food_${field}`,
        message: `Food ${field} is empty.`,
      })
    }
  }

  if (!isBlank(food.id)) {
    const previousFood = seenFoodIds.get(food.id)

    if (previousFood) {
      pushIssue(issues, {
        ...context,
        type: "duplicate_food_id",
        message: `Duplicate food id "${food.id}" also appears in "${previousFood.name}".`,
      })
    } else {
      seenFoodIds.set(food.id, food)
    }
  }

  if (isBlank(food.englishName)) {
    pushIssue(issues, {
      ...context,
      type: "missing_englishName",
      message: "Food englishName is missing.",
    })
  }

  if (isBlank(food.cityId)) {
    pushIssue(issues, {
      ...context,
      type: "missing_food_cityId",
      message: "Food cityId is missing.",
    })
  }

  if (isBlank(food.provinceId)) {
    pushIssue(issues, {
      ...context,
      type: "missing_food_provinceId",
      message: "Food provinceId is missing.",
    })
  }

  if (isBlank(food.history)) {
    pushIssue(issues, {
      ...context,
      type: "missing_history",
      message: "Food history is missing.",
    })
  }

  if (isBlank(food.recommendedSeason)) {
    pushIssue(issues, {
      ...context,
      type: "missing_recommendedSeason",
      message: "Food recommendedSeason is missing.",
    })
  }

  if ((food.intro ?? "").length < 200) {
    pushIssue(issues, {
      ...context,
      type: "short_intro",
      message: `Food intro is shorter than 200 characters: ${(food.intro ?? "").length}.`,
    })
  }

  if (!Array.isArray(food.ingredients) || food.ingredients.length < 3) {
    pushIssue(issues, {
      ...context,
      type: "few_ingredients",
      message: `Food ingredients should contain at least 3 items, found ${food.ingredients?.length ?? 0}.`,
    })
  }

  if (!Array.isArray(food.imageKeywords) || food.imageKeywords.length < 2) {
    pushIssue(issues, {
      ...context,
      type: "few_imageKeywords",
      message: `Food imageKeywords should contain at least 2 items, found ${food.imageKeywords?.length ?? 0}.`,
    })
  } else {
    const hasChineseKeyword = food.imageKeywords.some((keyword) => CHINESE_RE.test(keyword))
    const hasEnglishKeyword = food.imageKeywords.some((keyword) => ENGLISH_RE.test(keyword))

    if (!hasChineseKeyword || !hasEnglishKeyword) {
      pushIssue(issues, {
        ...context,
        type: "invalid_imageKeywords_language",
        message: "Food imageKeywords should contain both Chinese and English keywords.",
      })
    }
  }
}

async function main() {
  const files = (await readdir(PROVINCES_DIR))
    .filter((file) => file.endsWith(".ts"))
    .sort((left, right) => left.localeCompare(right))
  const loadedProvinces = await Promise.all(files.map(loadProvinceFile))
  const issues: Issue[] = []
  const seenCityIds = new Map<string, CityFood>()
  const seenFoodIds = new Map<string, Food>()
  let cityCount = 0
  let foodCount = 0

  for (const { file, cities } of loadedProvinces) {
    for (const city of cities) {
      cityCount += 1
      validateCity(issues, file, city, seenCityIds)

      for (const food of city.foods) {
        foodCount += 1
        validateFood(issues, file, city, food, seenFoodIds)
      }
    }
  }

  console.log("Data validation summary")
  console.log(`Province files: ${files.length}`)
  console.log(`Cities: ${cityCount}`)
  console.log(`Foods: ${foodCount}`)
  console.log(`Issues: ${issues.length}`)

  if (issues.length > 0) {
    console.log("")
    console.log("Issue list:")

    for (const issue of issues) {
      const location = [issue.file, issue.cityName, issue.foodName].filter(Boolean).join(" / ")
      console.log(`- [${issue.type}] ${location}: ${issue.message}`)
    }

    process.exitCode = 1
    return
  }

  console.log("All data checks passed.")
}

main().catch((error: unknown) => {
  console.error("Data validation failed to run.")
  console.error(error)
  process.exitCode = 1
})
