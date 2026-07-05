export const DEFAULT_FOOD_PLACEHOLDER = "/images/default-food-placeholder.svg"

type CuisineId = "chuan" | "yue" | "lu" | "su" | "zhe" | "min" | "xiang" | "hui"

const dishImage = (cuisine: CuisineId, index: number) =>
  `/images/dishes/${cuisine}/dish-${String(index).padStart(2, "0")}.jpg`

const cuisinePool = (cuisine: CuisineId) =>
  Array.from({ length: 50 }, (_, index) => dishImage(cuisine, index + 1))

export const cuisineImagePools: Record<CuisineId, string[]> = {
  chuan: cuisinePool("chuan"),
  yue: cuisinePool("yue"),
  lu: cuisinePool("lu"),
  su: cuisinePool("su"),
  zhe: cuisinePool("zhe"),
  min: cuisinePool("min"),
  xiang: cuisinePool("xiang"),
  hui: cuisinePool("hui"),
}

const fromCuisine = (cuisine: CuisineId, indexes: number[]) =>
  indexes.map((index) => dishImage(cuisine, index))

export const semanticImagePools: Record<string, string[]> = {
  noodle: [
    ...fromCuisine("chuan", [10, 11, 13, 29, 31]),
    ...fromCuisine("su", [10, 11, 13, 29, 31]),
    ...fromCuisine("zhe", [10, 11, 13, 29, 31]),
  ],
  dumpling: [
    ...fromCuisine("su", [12, 13, 23, 35, 38]),
    ...fromCuisine("lu", [12, 13, 23, 35, 38]),
    ...fromCuisine("yue", [12, 13, 23, 35, 38]),
  ],
  seafood: [
    ...fromCuisine("yue", [4, 9, 20, 23, 28]),
    ...fromCuisine("min", [4, 9, 20, 23, 28]),
    ...fromCuisine("zhe", [4, 9, 20, 23, 28]),
  ],
  meat: [
    ...fromCuisine("chuan", [3, 5, 15, 18, 21]),
    ...fromCuisine("xiang", [3, 5, 15, 18, 21]),
    ...fromCuisine("lu", [3, 5, 15, 18, 21]),
  ],
  hotpot: [
    ...fromCuisine("chuan", [1, 19, 24, 26, 40]),
    ...fromCuisine("xiang", [1, 19, 24, 26, 40]),
  ],
  rice: [
    ...fromCuisine("su", [6, 22, 34, 37, 45]),
    ...fromCuisine("yue", [6, 22, 34, 37, 45]),
    ...fromCuisine("min", [6, 22, 34, 37, 45]),
  ],
  dessert: [
    ...fromCuisine("su", [2, 6, 16, 19, 22]),
    ...fromCuisine("zhe", [2, 6, 16, 19, 22]),
    ...fromCuisine("yue", [2, 6, 16, 19, 22]),
  ],
  drink: [
    ...fromCuisine("hui", [7, 8, 14, 25, 27]),
    ...fromCuisine("min", [7, 8, 14, 25, 27]),
  ],
  vegetable: [
    ...fromCuisine("hui", [14, 18, 21, 24, 27]),
    ...fromCuisine("zhe", [14, 18, 21, 24, 27]),
    ...fromCuisine("su", [14, 18, 21, 24, 27]),
  ],
}

export const defaultCategoryImagePool = [
  ...fromCuisine("su", [14, 18, 19, 21, 24]),
  ...fromCuisine("zhe", [14, 18, 19, 21, 24]),
  ...fromCuisine("hui", [14, 18, 19, 21, 24]),
]

export const categoryImagePool: Record<string, string[]> = {
  川菜: cuisineImagePools.chuan,
  盐帮菜: cuisineImagePools.chuan,
  江湖菜: cuisineImagePools.chuan,
  湘菜: cuisineImagePools.xiang,
  粤菜: cuisineImagePools.yue,
  粤式烧腊: cuisineImagePools.yue,
  烧腊: cuisineImagePools.yue,
  客家菜: cuisineImagePools.yue,
  早茶: cuisineImagePools.yue,
  早茶点心: cuisineImagePools.yue,
  鲁菜: cuisineImagePools.lu,
  淮扬菜: cuisineImagePools.su,
  苏菜: cuisineImagePools.su,
  浙菜: cuisineImagePools.zhe,
  闽菜: cuisineImagePools.min,
  徽菜: cuisineImagePools.hui,
  名菜: defaultCategoryImagePool,
  家常菜: defaultCategoryImagePool,
  地方菜: defaultCategoryImagePool,
  宴席菜: defaultCategoryImagePool,
  民族菜: [
    ...fromCuisine("hui", [3, 5, 15, 18, 25, 32, 41]),
    ...fromCuisine("chuan", [3, 5, 15, 18, 25, 32, 41]),
  ],
  民族宴席: [
    ...fromCuisine("hui", [18, 21, 24, 25, 32, 41]),
    ...fromCuisine("chuan", [18, 21, 24, 25, 32, 41]),
  ],
  小吃: semanticImagePools.dessert,
  面食: semanticImagePools.noodle,
  面点: semanticImagePools.dumpling,
  米粉: semanticImagePools.noodle,
  米线: semanticImagePools.noodle,
  粉食: semanticImagePools.noodle,
  主食: semanticImagePools.rice,
  米食: semanticImagePools.rice,
  粥品: semanticImagePools.rice,
  粿品: semanticImagePools.rice,
  肉食: semanticImagePools.meat,
  传统肉食: semanticImagePools.meat,
  高原肉食: semanticImagePools.meat,
  肉食特产: semanticImagePools.meat,
  熟食: semanticImagePools.meat,
  卤味: semanticImagePools.meat,
  腊味: semanticImagePools.meat,
  腌制肉: semanticImagePools.meat,
  禽肉名菜: semanticImagePools.meat,
  烧烤: semanticImagePools.meat,
  串串: semanticImagePools.meat,
  海鲜: semanticImagePools.seafood,
  河鲜: semanticImagePools.seafood,
  湖鲜: semanticImagePools.seafood,
  鱼鲜: semanticImagePools.seafood,
  海鲜名菜: semanticImagePools.seafood,
  鱼生: semanticImagePools.seafood,
  鱼糜制品: semanticImagePools.seafood,
  腌制鱼: semanticImagePools.seafood,
  火锅: semanticImagePools.hotpot,
  锅物: semanticImagePools.hotpot,
  汤锅: semanticImagePools.hotpot,
  炖菜: semanticImagePools.hotpot,
  汤羹: semanticImagePools.hotpot,
  汤食: semanticImagePools.hotpot,
  酸汤菜: semanticImagePools.hotpot,
  甜点: semanticImagePools.dessert,
  甜品: semanticImagePools.dessert,
  糕点: semanticImagePools.dessert,
  茶食: semanticImagePools.dessert,
  粽子: semanticImagePools.rice,
  特产: defaultCategoryImagePool,
  特产宴: defaultCategoryImagePool,
  山珍: semanticImagePools.vegetable,
  山珍宴: semanticImagePools.vegetable,
  山珍特产: semanticImagePools.vegetable,
  水果特产: semanticImagePools.dessert,
  豆制品: semanticImagePools.vegetable,
  素食: semanticImagePools.vegetable,
  酱腌菜: semanticImagePools.vegetable,
  小菜: semanticImagePools.vegetable,
  药膳: semanticImagePools.vegetable,
  饮品: semanticImagePools.drink,
  茶饮: semanticImagePools.drink,
  茶宴: semanticImagePools.drink,
  特产饮品: semanticImagePools.drink,
  酒饮: semanticImagePools.drink,
  藏式饮品: semanticImagePools.drink,
  奶制品: semanticImagePools.drink,
  早点: semanticImagePools.dumpling,
  俄式风味: defaultCategoryImagePool,
  调味特产: semanticImagePools.vegetable,
}
