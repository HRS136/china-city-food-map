export interface Food {
  id: string
  name: string
  englishName?: string
  cityId?: string
  provinceId?: string
  category: string
  taste?: string
  intro: string
  history?: string
  recommendedSeason?: string
  ingredients?: string[]
  cookingMethod?: string
  imageKeywords: string[]
  imageUrl?: string
  imageLicense?: string
  attribution?: string
}

export type FoodRelationType = "similar" | "variant" | "parent"

export interface FoodRelation {
  type: FoodRelationType
  foodId: string
  reason?: string
}

export type FoodImageType = "direct" | "semantic" | "category" | "placeholder"

export interface FoodImageAsset {
  url: string
  type: FoodImageType
  cuisine?: string
  confidence: number
  source?: string
}

export interface FoodKnowledgeNode {
  foodId: string
  name: string
  aliases: string[]
  relations: FoodRelation[]
  images: FoodImageAsset[]
}

export interface CityFood {
  id: string
  provinceId?: string
  province: string
  city: string
  adminType: string
  latitude?: number
  longitude?: number
  foods: Food[]
}
