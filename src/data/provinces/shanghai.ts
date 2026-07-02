import type { CityFood, Food } from "../types"

const provinceId = "shanghai"
const cityId = "shanghai-shanghai"

interface FoodSeed {
  id: string
  name: string
  englishName: string
  category: string
  taste: string
  profile: string
  scene: string
  recommendedSeason: string
  ingredients: string[]
  imageKeywords: string[]
}

function makeIntro(name: string, profile: string, scene: string) {
  return `${name}是上海市很有代表性的城市美食，${profile}。它的味道不只来自食材和烹调方式，也与上海开埠以来形成的海派饮食、江南精细口味、弄堂生活、老字号点心铺和都市餐馆文化紧密相连。上海菜和上海小吃常讲究分寸感，既重视鲜味、甜咸平衡和火候，也重视入口时的细腻层次。当地人会在早餐、午市、节令聚会、家庭宴席或排队小店中反复品尝它，不同店铺对皮坯、汤汁、酱色、油温和调味都有自己的坚持。${scene}，因此它适合作为认识上海城市气质的一道味觉入口，也能让外地游客从餐桌上理解这座城市的精致、热闹与日常烟火。`
}

function makeHistory(name: string) {
  return `${name}的流行与上海近现代城市发展、江南饮食传统、商业街区和老字号餐饮文化有关。它在点心店、饭馆、弄堂小吃摊或家庭餐桌中长期流传，经过本地人口味调整后，逐渐成为具有上海识别度的代表风味。`
}

function makeFood(seed: FoodSeed): Food {
  return {
    id: seed.id,
    name: seed.name,
    englishName: seed.englishName,
    cityId,
    provinceId,
    category: seed.category,
    taste: seed.taste,
    intro: makeIntro(seed.name, seed.profile, seed.scene),
    history: makeHistory(seed.name),
    recommendedSeason: seed.recommendedSeason,
    ingredients: seed.ingredients,
    imageKeywords: seed.imageKeywords
  }
}

export const shanghai: CityFood[] = [
  {
    id: cityId,
    provinceId,
    province: "上海",
    city: "上海市",
    adminType: "直辖市",
    foods: [
      makeFood({
        id: "shanghai-xiaolongbao",
        name: "小笼包",
        englishName: "Shanghai Soup Dumplings",
        category: "面点",
        taste: "皮薄汤多、鲜甜咸香、肉馅细嫩",
        profile: "以薄皮包裹鲜肉馅和皮冻，蒸熟后汤汁丰盈，入口时先吸汤再品馅，鲜味和面香层次分明",
        scene: "它常见于老字号点心店、早午餐餐桌和游客必吃清单，是上海点心精细工艺的代表",
        recommendedSeason: "四季皆宜，秋冬热蒸现吃最舒服",
        ingredients: ["面粉", "猪肉", "皮冻", "姜丝醋"],
        imageKeywords: ["上海小笼包", "Shanghai soup dumplings"]
      }),
      makeFood({
        id: "shanghai-shengjianbao",
        name: "生煎包",
        englishName: "Shanghai Pan-Fried Pork Buns",
        category: "面点",
        taste: "底脆皮软、汤汁鲜香、芝麻葱香明显",
        profile: "以发面或半发面包入鲜肉馅，平底锅煎至底部金黄焦脆，再撒芝麻和葱花，咬开后汤汁充足",
        scene: "它是上海早餐和街头小吃的高频选择，适合搭配牛肉汤、豆浆或咖啡，充满都市烟火气",
        recommendedSeason: "四季皆宜，清晨和夜宵热食最佳",
        ingredients: ["面粉", "猪肉", "芝麻", "葱花"],
        imageKeywords: ["上海生煎包", "Shanghai pan fried pork buns"]
      }),
      makeFood({
        id: "shanghai-hongshaorou",
        name: "红烧肉",
        englishName: "Shanghai Braised Pork Belly",
        category: "名菜",
        taste: "酱香甜润、肥而不腻、软糯入味",
        profile: "以上好五花肉加酱油、冰糖和黄酒小火焖烧，成菜色泽红亮，肉皮软糯，甜咸平衡",
        scene: "它常出现在本帮菜馆和家庭宴席中，最能体现上海菜浓油赤酱与细腻火候的结合",
        recommendedSeason: "秋冬最佳，节庆家宴也常见",
        ingredients: ["五花肉", "酱油", "冰糖", "黄酒"],
        imageKeywords: ["上海红烧肉", "Shanghai braised pork belly"]
      }),
      makeFood({
        id: "shanghai-baizhanji",
        name: "白斩鸡",
        englishName: "Shanghai Poached Chicken",
        category: "名菜",
        taste: "鸡肉鲜嫩、皮爽肉滑、蘸料咸鲜",
        profile: "以整鸡低温浸熟后斩件上桌，讲究鸡皮爽滑、肉质细嫩，常配姜葱酱油或本帮蘸汁",
        scene: "它是上海冷菜和宴席中的经典菜式，适合家宴、年节和老字号餐馆点单",
        recommendedSeason: "四季皆宜，夏季冷盘尤其清爽",
        ingredients: ["三黄鸡", "姜", "葱", "酱油"],
        imageKeywords: ["上海白斩鸡", "Shanghai poached chicken"]
      }),
      makeFood({
        id: "shanghai-xiekehuang",
        name: "蟹壳黄",
        englishName: "Crab Shell Pastry",
        category: "小吃",
        taste: "外皮酥脆、芝麻香浓、馅料咸甜皆宜",
        profile: "因外形和色泽近似蟹壳而得名，外层撒芝麻烘烤，常见葱油、鲜肉、豆沙等多种馅心",
        scene: "它适合作为下午茶、早点和老式点心，能体现上海传统炉烤点心的精巧",
        recommendedSeason: "四季皆宜，秋冬配热茶更香",
        ingredients: ["面粉", "芝麻", "葱油", "猪油"],
        imageKeywords: ["蟹壳黄", "crab shell pastry"]
      }),
      makeFood({
        id: "shanghai-paigu-niangao",
        name: "排骨年糕",
        englishName: "Pork Chop Rice Cake",
        category: "小吃",
        taste: "排骨酥香、年糕软糯、酱汁甜咸",
        profile: "以炸排骨搭配软糯年糕，再淋上甜咸酱汁，肉香、米香和酱香组合鲜明",
        scene: "它是上海老派小吃和快餐式正餐的代表，适合午餐、晚餐和怀旧小吃体验",
        recommendedSeason: "四季皆宜，冬季热食更有满足感",
        ingredients: ["猪排", "年糕", "酱油", "淀粉"],
        imageKeywords: ["排骨年糕", "pork chop rice cake"]
      }),
      makeFood({
        id: "shanghai-congyou-ban-mian",
        name: "葱油拌面",
        englishName: "Scallion Oil Noodles",
        category: "面食",
        taste: "葱香浓郁、酱香咸甜、面条爽滑",
        profile: "以葱段慢炸成葱油，再与酱油、糖和面条拌匀，简单却香气集中，是上海家常面食代表",
        scene: "它常见于家中、面馆和简餐店，适合忙碌工作日，也能展现上海人对日常味道的精细把握",
        recommendedSeason: "四季皆宜，夏季拌面尤其方便",
        ingredients: ["面条", "小葱", "酱油", "白糖"],
        imageKeywords: ["葱油拌面", "Shanghai scallion oil noodles"]
      }),
      makeFood({
        id: "shanghai-babao-duck",
        name: "八宝鸭",
        englishName: "Eight-Treasure Duck",
        category: "宴席菜",
        taste: "酱香浓郁、糯米软润、鸭肉酥烂",
        profile: "以整鸭填入糯米、火腿、笋丁、香菇、莲子等八宝料蒸焖而成，成菜丰盛华丽",
        scene: "它常出现在本帮宴席和节庆家宴中，体现上海菜讲究工序、造型和团圆寓意的一面",
        recommendedSeason: "秋冬和节庆宴席最佳",
        ingredients: ["鸭子", "糯米", "火腿", "香菇"],
        imageKeywords: ["八宝鸭", "eight treasure duck"]
      }),
      makeFood({
        id: "shanghai-youbao-xia",
        name: "油爆虾",
        englishName: "Shanghai Oil-Braised Shrimp",
        category: "河鲜",
        taste: "壳脆肉嫩、甜咸鲜香、酱汁明亮",
        profile: "以河虾或小虾高温油爆后快速调味，虾壳酥脆，虾肉鲜甜，酱汁甜咸浓亮",
        scene: "它是本帮菜馆中很受欢迎的河鲜菜，适合家宴、朋友聚餐和春夏河鲜季",
        recommendedSeason: "春夏河虾鲜活时最佳",
        ingredients: ["河虾", "酱油", "白糖", "葱姜"],
        imageKeywords: ["上海油爆虾", "Shanghai oil braised shrimp"]
      }),
      makeFood({
        id: "shanghai-fresh-meat-mooncake",
        name: "鲜肉月饼",
        englishName: "Fresh Meat Mooncake",
        category: "点心",
        taste: "酥皮掉渣、肉馅鲜香、热食多汁",
        profile: "以酥皮包裹鲜肉馅烘烤而成，外皮层层酥松，内馅咸鲜多汁，是上海中秋前后排队名点",
        scene: "它虽然名为月饼，却更像季节限定的热食点心，适合中秋、秋季下午茶和伴手礼",
        recommendedSeason: "秋季和中秋前后最佳",
        ingredients: ["面粉", "猪肉", "猪油", "葱姜"],
        imageKeywords: ["鲜肉月饼", "fresh meat mooncake"]
      })
    ]
  }
]
