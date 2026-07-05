import { beijing } from "./provinces/beijing"
import { tianjin } from "./provinces/tianjin"
import { hebei } from "./provinces/hebei"
import { shanxi } from "./provinces/shanxi"
import { neimenggu } from "./provinces/neimenggu"
import { liaoning } from "./provinces/liaoning"
import { jilin } from "./provinces/jilin"
import { heilongjiang } from "./provinces/heilongjiang"
import { shanghai } from "./provinces/shanghai"
import { jiangsu } from "./provinces/jiangsu"
import { zhejiang } from "./provinces/zhejiang"
import { anhui } from "./provinces/anhui"
import { fujian } from "./provinces/fujian"
import { jiangxi } from "./provinces/jiangxi"
import { shandong } from "./provinces/shandong"
import { henan } from "./provinces/henan"
import { hubei } from "./provinces/hubei"
import { hunan } from "./provinces/hunan"
import { guangdong } from "./provinces/guangdong"
import { guangxi } from "./provinces/guangxi"
import { hainan } from "./provinces/hainan"
import { chongqing } from "./provinces/chongqing"
import { sichuan } from "./provinces/sichuan"
import { guizhou } from "./provinces/guizhou"
import { yunnan } from "./provinces/yunnan"
import { xizang } from "./provinces/xizang"
import { shaanxi } from "./provinces/shaanxi"
import { gansu } from "./provinces/gansu"
import { qinghai } from "./provinces/qinghai"
import { ningxia } from "./provinces/ningxia"
import { xinjiang } from "./provinces/xinjiang"
import { taiwan } from "./provinces/taiwan"
import { xianggang } from "./provinces/xianggang"
import { aomen } from "./provinces/aomen"
import type { CityFood } from "./types"

export const cityFoods: CityFood[] = [
  ...beijing,
  ...tianjin,
  ...hebei,
  ...shanxi,
  ...neimenggu,
  ...liaoning,
  ...jilin,
  ...heilongjiang,
  ...shanghai,
  ...jiangsu,
  ...zhejiang,
  ...anhui,
  ...fujian,
  ...jiangxi,
  ...shandong,
  ...henan,
  ...hubei,
  ...hunan,
  ...guangdong,
  ...guangxi,
  ...hainan,
  ...chongqing,
  ...sichuan,
  ...guizhou,
  ...yunnan,
  ...xizang,
  ...shaanxi,
  ...gansu,
  ...qinghai,
  ...ningxia,
  ...xinjiang,
  ...taiwan,
  ...xianggang,
  ...aomen
]

export type {
  CityFood,
  Food,
  FoodImageAsset,
  FoodImageType,
  FoodKnowledgeNode,
  FoodRelation,
  FoodRelationType,
} from "./types"
