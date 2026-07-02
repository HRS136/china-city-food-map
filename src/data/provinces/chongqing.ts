import type { CityFood, Food } from "../types"

const province = "重庆"
const provinceId = "chongqing"

interface FoodSeed {
  id: string
  name: string
  englishName: string
  category: string
  taste: string
  profile: string
  history: string
  recommendedSeason: string
  ingredients: string[]
  imageKeywords: string[]
}

function food(
  id: string,
  name: string,
  englishName: string,
  category: string,
  taste: string,
  profile: string,
  history: string,
  recommendedSeason: string,
  ingredients: string[],
  imageKeywords: string[]
): FoodSeed {
  return { id, name, englishName, category, taste, profile, history, recommendedSeason, ingredients, imageKeywords }
}

function makeIntro(city: string, seed: FoodSeed) {
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。重庆饮食受山城地形、长江嘉陵江码头、巴渝民间菜、川东移民、江湖菜馆、夜市排档和火锅馆文化共同影响，形成了麻、辣、鲜、香、烫、浓、重油而不失层次的鲜明性格，也擅长把牛油、花椒、辣椒、泡菜、豆花、米粉、禽肉、江鲜和小面调料做出强烈记忆点。许多菜点看似火爆直接，却在底料炒制、汤卤熬煮、刀工火候、码料比例、蘸料搭配和街头出餐节奏中体现经验；有的适合清晨一碗，有的适合深夜聚餐，有的常在朋友相约和家庭待客中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解山城坡坎、码头烟火、江湖气质和市井生活的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的山地交通、码头商贸、民间节令和本地餐饮传统密切相关。${seed.history}经过火锅馆、小面摊、江湖菜馆、夜市排档、社区饭馆、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同街区、不同季节和不同师傅手中的细微变化。`
}

function makeFood(cityId: string, city: string, seed: FoodSeed): Food {
  return {
    id: seed.id,
    name: seed.name,
    englishName: seed.englishName,
    cityId,
    provinceId,
    category: seed.category,
    taste: seed.taste,
    intro: makeIntro(city, seed),
    history: makeHistory(city, seed),
    recommendedSeason: seed.recommendedSeason,
    ingredients: seed.ingredients,
    imageKeywords: seed.imageKeywords
  }
}

function makeCity(id: string, city: string, foods: FoodSeed[]): CityFood {
  return {
    id,
    provinceId,
    province,
    city,
    adminType: "直辖市",
    foods: foods.map((item) => makeFood(id, city, item))
  }
}

export const chongqing: CityFood[] = [
  makeCity("chongqing-chongqing", "重庆市", [
    food(
      "chongqing-chongqing-hotpot",
      "重庆火锅",
      "Chongqing Hot Pot",
      "火锅",
      "牛油厚重、麻辣滚烫、香气浓烈",
      "以牛油底料、辣椒、花椒、豆瓣和多种香料炒制锅底，涮毛肚、鸭肠、黄喉、牛肉、豆皮和蔬菜，讲究滚烫锅气和蘸油碟，是重庆最具城市象征意义的美食",
      "重庆火锅与码头纤夫、船工饮食和市井聚餐传统关系密切，低价边角料在麻辣锅底中焕发风味，后来随着火锅馆扩张成为全国知名的山城名片。",
      "四季皆宜，秋冬围炉和夜宵最有氛围",
      ["牛油", "辣椒", "花椒", "毛肚"],
      ["重庆火锅", "Chongqing hot pot"]
    ),
    food(
      "chongqing-chongqing-xiaomian",
      "小面",
      "Chongqing Xiaomian Noodles",
      "面食",
      "麻辣鲜香、酱香浓郁、面条劲道",
      "以碱水面配红油辣椒、花椒面、酱油、蒜水、葱花、榨菜和青菜拌成，素小面也能味道饱满，是重庆清晨街头最常见的一碗面",
      "小面是重庆市井早餐文化的核心，街巷面摊各有佐料比例，评价一碗小面往往看红油、酱油、花椒和面条火候的平衡。",
      "四季皆宜，清晨热食最地道",
      ["碱水面", "红油辣椒", "花椒面", "榨菜"],
      ["重庆小面", "Chongqing xiaomian noodles"]
    ),
    food(
      "chongqing-chongqing-suanlafen",
      "酸辣粉",
      "Chongqing Hot and Sour Sweet Potato Noodles",
      "粉食",
      "酸辣开胃、粉条爽滑、花生酥香",
      "以红薯粉条配醋、红油、花椒、酱油、花生、黄豆、榨菜和葱花，酸辣刺激，粉条滑韧，是重庆街头小吃和商圈快食代表",
      "酸辣粉在川渝地区流行广泛，重庆版本强调麻辣酸香和小吃摊的快速出餐，商圈、学校和夜市让它成为年轻人熟悉的味道。",
      "四季皆宜，夏季酸辣开胃，冬季热食暖身",
      ["红薯粉", "香醋", "红油", "花生"],
      ["重庆酸辣粉", "Chongqing hot and sour noodles"]
    ),
    food(
      "chongqing-chongqing-maoxuewang",
      "毛血旺",
      "Maoxuewang Spicy Blood Curd Stew",
      "江湖菜",
      "麻辣鲜烫、配料丰富、汤红味厚",
      "以鸭血、毛肚、午餐肉、黄豆芽、鳝鱼片或肉片等入麻辣汤底烫煮，红油亮眼，香气浓烈，是重庆江湖菜中很有代表性的热辣大菜",
      "毛血旺常被认为源于重庆磁器口一带的市井餐饮，利用鸭血和杂碎等食材做出丰富锅气，后来进入江湖菜馆并广泛传播。",
      "秋冬最佳，聚餐热菜最受欢迎",
      ["鸭血", "毛肚", "黄豆芽", "红油"],
      ["重庆毛血旺", "Maoxuewang spicy blood curd stew"]
    ),
    food(
      "chongqing-chongqing-laziji",
      "辣子鸡",
      "Chongqing Spicy Chicken",
      "江湖菜",
      "干香麻辣、鸡肉酥香、辣椒香浓",
      "以鸡块腌制后炸至干香，再与大量干辣椒、花椒、姜蒜同炒，入口先香后麻辣，是重庆歌乐山风味和江湖菜馆中的经典",
      "辣子鸡因重庆歌乐山一带餐馆传播而声名大噪，大量辣椒中寻找鸡块的吃法兼具趣味和味觉冲击，成为山城江湖菜代表。",
      "四季皆宜，秋冬聚餐和下酒最合适",
      ["鸡肉", "干辣椒", "花椒", "姜蒜"],
      ["重庆辣子鸡", "Chongqing spicy chicken"]
    ),
    food(
      "chongqing-chongqing-quanshuiji",
      "泉水鸡",
      "Spring Water Chicken",
      "江湖菜",
      "鲜辣浓香、鸡肉紧实、汤汁下饭",
      "以鸡块配辣椒、花椒、豆瓣、姜蒜和山泉水烧制，鸡肉入味，汤汁红亮，是重庆南山一带很有名的地方风味菜",
      "泉水鸡兴起于重庆南山餐饮，依托山泉、农家鸡和郊游聚餐场景成名，后来成为山城近郊江湖菜的重要代表。",
      "春秋郊游和秋冬聚餐最佳",
      ["鸡肉", "山泉水", "辣椒", "花椒"],
      ["重庆泉水鸡", "spring water chicken"]
    ),
    food(
      "chongqing-chongqing-douhuafan",
      "豆花饭",
      "Tofu Pudding Rice",
      "家常菜",
      "豆花嫩滑、蘸水麻辣、米饭朴实",
      "以嫩豆花配白米饭和麻辣蘸水食用，蘸水常含辣椒、花椒、蒜泥、葱花和酱油，简单却极下饭，是重庆家常和小馆常见搭配",
      "豆花饭体现重庆人对豆制品和蘸水的理解，便宜、快速、耐吃，社区饭馆和家庭餐桌让它保持着朴素的日常生命力。",
      "四季皆宜，午餐和家常快餐最常见",
      ["豆花", "米饭", "辣椒", "蒜泥"],
      ["重庆豆花饭", "tofu pudding rice"]
    ),
    food(
      "chongqing-chongqing-kaoyu",
      "烤鱼",
      "Chongqing Grilled Fish",
      "江湖菜",
      "外焦里嫩、麻辣酱香、汤汁浓郁",
      "以整鱼先烤后放入麻辣汤汁中继续加热，搭配豆芽、藕片、土豆、豆皮和蔬菜，兼有烧烤焦香和火锅热辣",
      "重庆烤鱼与万州烤鱼和江湖菜传统关系密切，长江水系鱼鲜、炭火和麻辣汤底结合后，成为全国流行的聚餐菜式。",
      "四季皆宜，夜宵和朋友聚餐最合适",
      ["草鱼", "辣椒", "花椒", "豆瓣酱"],
      ["重庆烤鱼", "Chongqing grilled fish"]
    ),
    food(
      "chongqing-chongqing-jiza",
      "鸡杂",
      "Chongqing Chicken Giblets",
      "江湖菜",
      "酸辣脆嫩、泡椒香浓、下饭开胃",
      "以鸡胗、鸡肠、鸡心等鸡杂配泡椒、泡姜、酸萝卜和辣椒爆炒或炖煮，口感脆嫩，味道酸辣浓烈，是重庆小馆常见菜",
      "鸡杂做法体现川渝地区善用泡菜和内脏食材的传统，黔江鸡杂等地方版本也推动这类菜成为重庆江湖菜的重要分支。",
      "四季皆宜，秋冬热菜和夜宵更常见",
      ["鸡胗", "鸡肠", "泡椒", "泡姜"],
      ["重庆鸡杂", "Chongqing chicken giblets"]
    ),
    food(
      "chongqing-chongqing-bingtangyuan",
      "山城冰汤圆",
      "Chongqing Iced Tangyuan",
      "甜品",
      "冰凉甜润、糯米软糯、红糖香浓",
      "以小汤圆、红糖水、冰沙、醪糟、山楂、葡萄干或水果等组合，入口冰爽甜润，是重庆夏季夜市和火锅后很受欢迎的甜品",
      "山城冰汤圆伴随重庆夜市、火锅店和甜品摊发展，热辣饮食之后需要冰爽甜品收尾，它也因此成为年轻人喜爱的山城消暑味道。",
      "夏季最佳，火锅后和夜市冰食最清爽",
      ["小汤圆", "红糖水", "冰沙", "醪糟"],
      ["山城冰汤圆", "Chongqing iced tangyuan"]
    )
  ])
]
