export const ALL_PROVINCES = "全部"

export interface ChinaProvinceRegion {
  provinceId: string
  province: string
  geoName: string
}

export const CHINA_PROVINCE_REGIONS: ChinaProvinceRegion[] = [
  { provinceId: "beijing", province: "北京", geoName: "北京市" },
  { provinceId: "tianjin", province: "天津", geoName: "天津市" },
  { provinceId: "hebei", province: "河北", geoName: "河北省" },
  { provinceId: "shanxi", province: "山西", geoName: "山西省" },
  { provinceId: "neimenggu", province: "内蒙古", geoName: "内蒙古自治区" },
  { provinceId: "liaoning", province: "辽宁", geoName: "辽宁省" },
  { provinceId: "jilin", province: "吉林", geoName: "吉林省" },
  { provinceId: "heilongjiang", province: "黑龙江", geoName: "黑龙江省" },
  { provinceId: "shanghai", province: "上海", geoName: "上海市" },
  { provinceId: "jiangsu", province: "江苏", geoName: "江苏省" },
  { provinceId: "zhejiang", province: "浙江", geoName: "浙江省" },
  { provinceId: "anhui", province: "安徽", geoName: "安徽省" },
  { provinceId: "fujian", province: "福建", geoName: "福建省" },
  { provinceId: "jiangxi", province: "江西", geoName: "江西省" },
  { provinceId: "shandong", province: "山东", geoName: "山东省" },
  { provinceId: "henan", province: "河南", geoName: "河南省" },
  { provinceId: "hubei", province: "湖北", geoName: "湖北省" },
  { provinceId: "hunan", province: "湖南", geoName: "湖南省" },
  { provinceId: "guangdong", province: "广东", geoName: "广东省" },
  { provinceId: "guangxi", province: "广西", geoName: "广西壮族自治区" },
  { provinceId: "hainan", province: "海南", geoName: "海南省" },
  { provinceId: "chongqing", province: "重庆", geoName: "重庆市" },
  { provinceId: "sichuan", province: "四川", geoName: "四川省" },
  { provinceId: "guizhou", province: "贵州", geoName: "贵州省" },
  { provinceId: "yunnan", province: "云南", geoName: "云南省" },
  { provinceId: "xizang", province: "西藏", geoName: "西藏自治区" },
  { provinceId: "shaanxi", province: "陕西", geoName: "陕西省" },
  { provinceId: "gansu", province: "甘肃", geoName: "甘肃省" },
  { provinceId: "qinghai", province: "青海", geoName: "青海省" },
  { provinceId: "ningxia", province: "宁夏", geoName: "宁夏回族自治区" },
  { provinceId: "xinjiang", province: "新疆", geoName: "新疆维吾尔自治区" },
  { provinceId: "taiwan", province: "台湾", geoName: "台湾省" },
  { provinceId: "xianggang", province: "香港", geoName: "香港特别行政区" },
  { provinceId: "aomen", province: "澳门", geoName: "澳门特别行政区" },
]

export const CHINA_PROVINCE_NAMES = CHINA_PROVINCE_REGIONS.map((region) => region.province)

export const geoNameToProvince = new Map(
  CHINA_PROVINCE_REGIONS.map((region) => [region.geoName, region.province]),
)

export const provinceToGeoName = new Map(
  CHINA_PROVINCE_REGIONS.map((region) => [region.province, region.geoName]),
)
