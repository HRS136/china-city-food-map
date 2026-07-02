import { CHINA_PROVINCE_REGIONS } from "./provinceRegions"
import type { CityFood } from "./types"

export interface ProvinceSummary {
  provinceId: string
  province: string
  geoName: string
  cityCount: number
  foodCount: number
  hotCities: string[]
}

type ProvinceModuleLoader = () => Promise<CityFood[]>

export const provinceLoaders: Record<string, ProvinceModuleLoader> = {
  beijing: () => import("./provinces/beijing").then((module) => module.beijing),
  tianjin: () => import("./provinces/tianjin").then((module) => module.tianjin),
  hebei: () => import("./provinces/hebei").then((module) => module.hebei),
  shanxi: () => import("./provinces/shanxi").then((module) => module.shanxi),
  neimenggu: () => import("./provinces/neimenggu").then((module) => module.neimenggu),
  liaoning: () => import("./provinces/liaoning").then((module) => module.liaoning),
  jilin: () => import("./provinces/jilin").then((module) => module.jilin),
  heilongjiang: () => import("./provinces/heilongjiang").then((module) => module.heilongjiang),
  shanghai: () => import("./provinces/shanghai").then((module) => module.shanghai),
  jiangsu: () => import("./provinces/jiangsu").then((module) => module.jiangsu),
  zhejiang: () => import("./provinces/zhejiang").then((module) => module.zhejiang),
  anhui: () => import("./provinces/anhui").then((module) => module.anhui),
  fujian: () => import("./provinces/fujian").then((module) => module.fujian),
  jiangxi: () => import("./provinces/jiangxi").then((module) => module.jiangxi),
  shandong: () => import("./provinces/shandong").then((module) => module.shandong),
  henan: () => import("./provinces/henan").then((module) => module.henan),
  hubei: () => import("./provinces/hubei").then((module) => module.hubei),
  hunan: () => import("./provinces/hunan").then((module) => module.hunan),
  guangdong: () => import("./provinces/guangdong").then((module) => module.guangdong),
  guangxi: () => import("./provinces/guangxi").then((module) => module.guangxi),
  hainan: () => import("./provinces/hainan").then((module) => module.hainan),
  chongqing: () => import("./provinces/chongqing").then((module) => module.chongqing),
  sichuan: () => import("./provinces/sichuan").then((module) => module.sichuan),
  guizhou: () => import("./provinces/guizhou").then((module) => module.guizhou),
  yunnan: () => import("./provinces/yunnan").then((module) => module.yunnan),
  xizang: () => import("./provinces/xizang").then((module) => module.xizang),
  shaanxi: () => import("./provinces/shaanxi").then((module) => module.shaanxi),
  gansu: () => import("./provinces/gansu").then((module) => module.gansu),
  qinghai: () => import("./provinces/qinghai").then((module) => module.qinghai),
  ningxia: () => import("./provinces/ningxia").then((module) => module.ningxia),
  xinjiang: () => import("./provinces/xinjiang").then((module) => module.xinjiang),
  taiwan: () => import("./provinces/taiwan").then((module) => module.taiwan),
  xianggang: () => import("./provinces/xianggang").then((module) => module.xianggang),
  aomen: () => import("./provinces/aomen").then((module) => module.aomen),
}

const provinceStats: Record<string, Omit<ProvinceSummary, "province" | "geoName">> = {
  beijing: { provinceId: "beijing", cityCount: 1, foodCount: 3, hotCities: ["北京市"] },
  tianjin: { provinceId: "tianjin", cityCount: 1, foodCount: 3, hotCities: ["天津市"] },
  hebei: { provinceId: "hebei", cityCount: 11, foodCount: 33, hotCities: ["石家庄市", "唐山市", "秦皇岛市", "保定市", "承德市"] },
  shanxi: { provinceId: "shanxi", cityCount: 11, foodCount: 33, hotCities: ["太原市", "大同市", "运城市", "晋中市", "临汾市"] },
  neimenggu: { provinceId: "neimenggu", cityCount: 12, foodCount: 36, hotCities: ["呼和浩特市", "包头市", "赤峰市", "呼伦贝尔市", "锡林郭勒盟"] },
  liaoning: { provinceId: "liaoning", cityCount: 14, foodCount: 73, hotCities: ["沈阳市", "大连市", "丹东市", "锦州市", "盘锦市"] },
  jilin: { provinceId: "jilin", cityCount: 9, foodCount: 51, hotCities: ["长春市", "吉林市", "延边朝鲜族自治州", "通化市", "松原市"] },
  heilongjiang: { provinceId: "heilongjiang", cityCount: 13, foodCount: 68, hotCities: ["哈尔滨市", "齐齐哈尔市", "牡丹江市", "佳木斯市", "大兴安岭地区"] },
  shanghai: { provinceId: "shanghai", cityCount: 1, foodCount: 10, hotCities: ["上海市"] },
  jiangsu: { provinceId: "jiangsu", cityCount: 13, foodCount: 68, hotCities: ["南京市", "苏州市", "扬州市", "无锡市", "徐州市"] },
  zhejiang: { provinceId: "zhejiang", cityCount: 11, foodCount: 58, hotCities: ["杭州市", "宁波市", "绍兴市", "舟山市", "温州市"] },
  anhui: { provinceId: "anhui", cityCount: 16, foodCount: 83, hotCities: ["合肥市", "黄山市", "安庆市", "芜湖市", "亳州市"] },
  fujian: { provinceId: "fujian", cityCount: 9, foodCount: 48, hotCities: ["福州市", "厦门市", "泉州市", "漳州市", "宁德市"] },
  jiangxi: { provinceId: "jiangxi", cityCount: 11, foodCount: 58, hotCities: ["南昌市", "景德镇市", "九江市", "赣州市", "上饶市"] },
  shandong: { provinceId: "shandong", cityCount: 16, foodCount: 83, hotCities: ["济南市", "青岛市", "淄博市", "烟台市", "临沂市"] },
  henan: { provinceId: "henan", cityCount: 17, foodCount: 88, hotCities: ["郑州市", "开封市", "洛阳市", "南阳市", "信阳市"] },
  hubei: { provinceId: "hubei", cityCount: 13, foodCount: 68, hotCities: ["武汉市", "宜昌市", "襄阳市", "荆州市", "恩施土家族苗族自治州"] },
  hunan: { provinceId: "hunan", cityCount: 14, foodCount: 73, hotCities: ["长沙市", "岳阳市", "常德市", "张家界市", "湘西土家族苗族自治州"] },
  guangdong: { provinceId: "guangdong", cityCount: 21, foodCount: 113, hotCities: ["广州市", "深圳市", "佛山市", "潮州市", "汕头市"] },
  guangxi: { provinceId: "guangxi", cityCount: 14, foodCount: 76, hotCities: ["南宁市", "柳州市", "桂林市", "北海市", "崇左市"] },
  hainan: { provinceId: "hainan", cityCount: 4, foodCount: 26, hotCities: ["海口市", "三亚市", "儋州市", "三沙市"] },
  chongqing: { provinceId: "chongqing", cityCount: 1, foodCount: 10, hotCities: ["重庆市"] },
  sichuan: { provinceId: "sichuan", cityCount: 21, foodCount: 110, hotCities: ["成都市", "乐山市", "宜宾市", "甘孜藏族自治州", "凉山彝族自治州"] },
  guizhou: { provinceId: "guizhou", cityCount: 9, foodCount: 48, hotCities: ["贵阳市", "遵义市", "安顺市", "黔东南苗族侗族自治州", "黔南布依族苗族自治州"] },
  yunnan: { provinceId: "yunnan", cityCount: 16, foodCount: 83, hotCities: ["昆明市", "丽江市", "大理白族自治州", "西双版纳傣族自治州", "红河哈尼族彝族自治州"] },
  xizang: { provinceId: "xizang", cityCount: 7, foodCount: 38, hotCities: ["拉萨市", "日喀则市", "林芝市", "山南市", "阿里地区"] },
  shaanxi: { provinceId: "shaanxi", cityCount: 10, foodCount: 55, hotCities: ["西安市", "宝鸡市", "延安市", "汉中市", "榆林市"] },
  gansu: { provinceId: "gansu", cityCount: 14, foodCount: 73, hotCities: ["兰州市", "天水市", "张掖市", "酒泉市", "甘南藏族自治州"] },
  qinghai: { provinceId: "qinghai", cityCount: 8, foodCount: 43, hotCities: ["西宁市", "海东市", "海北藏族自治州", "玉树藏族自治州", "海西蒙古族藏族自治州"] },
  ningxia: { provinceId: "ningxia", cityCount: 5, foodCount: 28, hotCities: ["银川市", "吴忠市", "固原市", "中卫市", "石嘴山市"] },
  xinjiang: { provinceId: "xinjiang", cityCount: 14, foodCount: 73, hotCities: ["乌鲁木齐市", "喀什地区", "伊犁哈萨克自治州", "吐鲁番市", "阿勒泰地区"] },
  taiwan: { provinceId: "taiwan", cityCount: 0, foodCount: 0, hotCities: [] },
  xianggang: { provinceId: "xianggang", cityCount: 0, foodCount: 0, hotCities: [] },
  aomen: { provinceId: "aomen", cityCount: 0, foodCount: 0, hotCities: [] },
}

export const provinceSummaries: ProvinceSummary[] = CHINA_PROVINCE_REGIONS.map((region) => {
  const stats = provinceStats[region.provinceId]

  return {
    ...stats,
    province: region.province,
    geoName: region.geoName,
  }
})

export const provinceSummaryByName = new Map(
  provinceSummaries.map((summary) => [summary.province, summary]),
)

export const provinceSummaryById = new Map(
  provinceSummaries.map((summary) => [summary.provinceId, summary]),
)

export const totalCityCount = provinceSummaries.reduce((sum, item) => sum + item.cityCount, 0)
export const totalFoodCount = provinceSummaries.reduce((sum, item) => sum + item.foodCount, 0)

export async function loadProvinceData(province: string) {
  const summary = provinceSummaryByName.get(province)

  if (!summary) {
    return []
  }

  return provinceLoaders[summary.provinceId]?.() ?? []
}

export async function loadProvinceDataById(provinceId: string) {
  return provinceLoaders[provinceId]?.() ?? []
}

export async function loadAllProvinceData() {
  const results = await Promise.all(provinceSummaries.map((summary) => provinceLoaders[summary.provinceId]()))

  return results.flat()
}
