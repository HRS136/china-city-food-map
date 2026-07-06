import type { Food } from "./types"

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
