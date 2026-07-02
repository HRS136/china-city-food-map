import type { CityFood, Food } from "../types"

const provinceId = "heilongjiang"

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

function makeIntro(city: string, name: string, profile: string, scene: string) {
  return `${name}是${city}很有代表性的地方美食，${profile}。它的魅力不只在味道本身，也连接着黑龙江寒地气候、松花江与乌苏里江水系、东北移民城市生活、俄式饮食影响、林区山珍物产和黑土地农牧资源。当地人常在家庭聚餐、早市夜市、节庆宴席或冬季热乎餐桌上品尝它，不同店铺和家庭会在火候、配料、蘸料、腌制方式和呈现细节上形成自己的做法。把它放进城市美食地图，既能展示这座城市的物产基础，也能让外地游客理解黑龙江餐桌重视热量、鲜味、分量和分享的饮食性格。${scene}，因此它适合作为认识${city}的一道味觉入口。`
}

function makeHistory(city: string, name: string) {
  return `${name}的形成与${city}的城市发展、寒地生活、边疆贸易、民族交流和民间餐饮传统有关。它在家庭餐桌、老字号饭馆、市集小摊、林区农家或地方宴席中长期流传，经过本地人口味调整后，逐渐成为具有城市识别度的代表风味。`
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
    intro: makeIntro(city, seed.name, seed.profile, seed.scene),
    history: makeHistory(city, seed.name),
    recommendedSeason: seed.recommendedSeason,
    ingredients: seed.ingredients,
    imageKeywords: seed.imageKeywords
  }
}

function makeCity(id: string, city: string, foods: FoodSeed[]): CityFood {
  return {
    id,
    provinceId,
    province: "黑龙江",
    city,
    adminType: city.endsWith("地区") ? "地区" : "地级市",
    foods: foods.map((food) => makeFood(id, city, food))
  }
}

export const heilongjiang: CityFood[] = [
  makeCity("heilongjiang-harbin", "哈尔滨市", [
    {
      id: "harbin-red-sausage",
      name: "哈尔滨红肠",
      englishName: "Harbin Red Sausage",
      category: "熟食",
      taste: "蒜香烟熏、咸香紧实、肉香浓郁",
      profile: "以猪肉、蒜、香辛料和烟熏工艺制成，切开后肉质紧实，蒜香和熏香非常明显，是哈尔滨最有辨识度的伴手礼之一",
      scene: "它常出现在中央大街、熟食店、家庭冷盘和游客行李箱里，既可直接冷食，也可夹面包或配啤酒",
      recommendedSeason: "四季皆宜，冬季旅行和节庆伴手礼最常见",
      ingredients: ["猪肉", "大蒜", "肠衣", "香辛料"],
      imageKeywords: ["哈尔滨红肠", "Harbin red sausage"]
    },
    {
      id: "harbin-guobaorou",
      name: "锅包肉",
      englishName: "Guo Bao Rou",
      category: "名菜",
      taste: "酸甜酥脆、外焦里嫩、果香醒口",
      profile: "以猪里脊挂糊炸制后烹入酸甜汁，成菜金黄透亮，入口先酥后嫩，酸甜味干净利落",
      scene: "它是哈尔滨餐馆中点单率极高的东北名菜，也常被游客作为认识黑龙江菜的第一道菜",
      recommendedSeason: "四季皆宜，节庆聚餐尤其常见",
      ingredients: ["猪里脊", "淀粉", "白糖", "米醋"],
      imageKeywords: ["锅包肉", "Guo Bao Rou"]
    },
    {
      id: "harbin-madiel-ice-pop",
      name: "马迭尔冰棍",
      englishName: "Modern Ice Lolly",
      category: "甜点",
      taste: "奶香浓郁、冰凉细腻、甜度温和",
      profile: "以牛奶、奶油和糖制成，口感朴素而奶味突出，即使在寒冷冬天也常被游客拿在中央大街上品尝",
      scene: "它连接哈尔滨欧陆街区、老字号冷饮和冰雪旅游体验，是城市消费场景中非常有记忆点的甜味符号",
      recommendedSeason: "四季皆宜，冬季冰雪旅游时最有哈尔滨氛围",
      ingredients: ["牛奶", "奶油", "白糖", "水"],
      imageKeywords: ["马迭尔冰棍", "Modern ice lolly"]
    },
    {
      id: "harbin-dalieba",
      name: "大列巴",
      englishName: "Harbin Dalieba Bread",
      category: "面点",
      taste: "麦香浓、外皮韧、微酸扎实",
      profile: "是一种受俄式面包影响的圆形大面包，个头大、质地紧实，带有发酵麦香和轻微酸味",
      scene: "它适合搭配红肠、黄油、果酱或热汤，能体现哈尔滨中西饮食交汇的城市气质",
      recommendedSeason: "四季皆宜，秋冬配热饮更合适",
      ingredients: ["面粉", "酵母", "牛奶", "黄油"],
      imageKeywords: ["哈尔滨大列巴", "Harbin dalieba bread"]
    },
    {
      id: "harbin-shazhucai",
      name: "杀猪菜",
      englishName: "Northeast Pork and Sauerkraut Stew",
      category: "家常菜",
      taste: "酸香厚重、肉香浓、热汤暖身",
      profile: "以酸菜、白肉、血肠、粉条和猪肉汤组合而成，汤味浓厚，酸菜解腻，白肉和血肠各有口感",
      scene: "它常见于冬季农家院和东北餐馆，适合多人围桌分享，是黑龙江寒冷季节的热乎硬菜",
      recommendedSeason: "冬季最佳",
      ingredients: ["酸菜", "猪五花肉", "血肠", "粉条"],
      imageKeywords: ["杀猪菜", "Northeast pork sauerkraut stew"]
    },
    {
      id: "harbin-demoli-stewed-fish",
      name: "得莫利炖鱼",
      englishName: "Demoli Stewed Fish",
      category: "鱼鲜",
      taste: "酱香浓厚、鱼肉鲜嫩、粉条入味",
      profile: "以松花江鱼类与豆腐、粉条、白菜等同炖，汤汁浓郁，鱼肉鲜嫩，是哈尔滨周边非常有名的江鱼菜",
      scene: "它适合自驾途中、家庭聚餐和冬季热菜场景，体现松花江水系带来的鱼鲜资源",
      recommendedSeason: "秋冬最佳，江鱼肥美时更香",
      ingredients: ["江鱼", "豆腐", "粉条", "大酱"],
      imageKeywords: ["得莫利炖鱼", "Demoli stewed fish"]
    },
    {
      id: "harbin-laodingfeng-pastry",
      name: "老鼎丰糕点",
      englishName: "Laodingfeng Pastries",
      category: "甜点",
      taste: "酥香甜润、老式糕点香、口感细腻",
      profile: "以传统中式糕点、月饼、酥点和点心闻名，甜味朴素，适合茶点和伴手礼",
      scene: "它承载哈尔滨老字号记忆，常在节庆馈赠、家庭茶桌和游客采购中出现",
      recommendedSeason: "四季皆宜，春节和中秋前后最常见",
      ingredients: ["面粉", "白糖", "鸡蛋", "植物油"],
      imageKeywords: ["老鼎丰糕点", "Laodingfeng pastries"]
    },
    {
      id: "harbin-russian-western-food",
      name: "俄式西餐",
      englishName: "Russian-Style Western Food",
      category: "俄式风味",
      taste: "奶香浓、酸甜咸香、肉菜扎实",
      profile: "包括红菜汤、罐焖牛肉、俄式沙拉、面包和烤肉等，受哈尔滨近代城市历史和俄式餐饮影响明显",
      scene: "它常出现在中央大街周边餐馆和老字号西餐厅中，是哈尔滨区别于其他东北城市的重要餐饮名片",
      recommendedSeason: "四季皆宜，冬季配热汤和面包更有氛围",
      ingredients: ["牛肉", "土豆", "奶油", "红菜头"],
      imageKeywords: ["哈尔滨俄式西餐", "Harbin Russian cuisine"]
    }
  ]),
  makeCity("heilongjiang-qiqihar", "齐齐哈尔市", [
    {
      id: "qiqihar-barbecue",
      name: "齐齐哈尔烤肉",
      englishName: "Qiqihar Barbecue",
      category: "烧烤",
      taste: "肉香浓、蘸料丰富、炭火焦香",
      profile: "以大片牛肉、洋葱和蘸料为特色，常在烤盘或炭火上现烤，肉香和蒜香、孜然香交织",
      scene: "它是齐齐哈尔最具城市辨识度的餐饮名片，适合朋友聚会、家庭外食和游客打卡",
      recommendedSeason: "四季皆宜，冬季围炉烤肉更暖身",
      ingredients: ["牛肉", "洋葱", "孜然", "蘸料"],
      imageKeywords: ["齐齐哈尔烤肉", "Qiqihar barbecue"]
    },
    {
      id: "qiqihar-bukui-air-dried-sausage",
      name: "卜奎风干肠",
      englishName: "Bukui Air-Dried Sausage",
      category: "熟食",
      taste: "咸香紧实、肉味集中、风干香明显",
      profile: "以肉馅灌肠后风干制成，口感紧实，肉香集中，适合切片冷食或蒸热食用",
      scene: "它常作为齐齐哈尔伴手礼和家庭冷盘出现，体现北方寒地保存肉食的传统",
      recommendedSeason: "秋冬最佳，四季可食",
      ingredients: ["猪肉", "肠衣", "盐", "香辛料"],
      imageKeywords: ["卜奎风干肠", "Bukui air dried sausage"]
    },
    {
      id: "qiqihar-kedong-fermented-beancurd",
      name: "克东腐乳",
      englishName: "Kedong Fermented Beancurd",
      category: "调味特产",
      taste: "咸鲜醇厚、豆香浓、发酵香明显",
      profile: "以豆腐发酵制成，质地细腻，味道咸鲜，常用于配粥、蘸食、炖菜和调味",
      scene: "它是齐齐哈尔克东的地方特产，适合日常餐桌，也能代表东北豆制品发酵风味",
      recommendedSeason: "四季皆宜",
      ingredients: ["黄豆", "盐", "酒曲", "辣椒"],
      imageKeywords: ["克东腐乳", "Kedong fermented beancurd"]
    },
    {
      id: "qiqihar-nehe-potato-feast",
      name: "讷河马铃薯宴",
      englishName: "Nehe Potato Feast",
      category: "特产",
      taste: "粉糯清香、做法多样、饱腹感强",
      profile: "围绕讷河马铃薯制作，可炖、蒸、炸、泥、饼多种呈现，口感粉糯，带有清晰土豆香",
      scene: "它体现齐齐哈尔北部农业物产优势，适合农家菜和地方餐馆展示",
      recommendedSeason: "秋季新土豆上市最佳",
      ingredients: ["马铃薯", "牛肉", "胡萝卜", "黄油"],
      imageKeywords: ["讷河马铃薯宴", "Nehe potato feast"]
    },
    {
      id: "qiqihar-longjiang-millet-porridge",
      name: "龙江小米粥",
      englishName: "Longjiang Millet Porridge",
      category: "主食",
      taste: "谷香温润、软糯清甜、暖胃耐饱",
      profile: "以当地小米慢熬成粥，米香柔和，可搭配咸菜、馒头、鸡蛋或炖菜",
      scene: "它是齐齐哈尔日常早餐和家庭餐桌中的朴素味道，能展现黑土地杂粮饮食传统",
      recommendedSeason: "四季皆宜，秋冬清晨最暖胃",
      ingredients: ["小米", "清水", "南瓜", "红枣"],
      imageKeywords: ["龙江小米粥", "Longjiang millet porridge"]
    }
  ]),
  makeCity("heilongjiang-jixi", "鸡西市", [
    {
      id: "jixi-cold-noodles",
      name: "鸡西冷面",
      englishName: "Jixi Cold Noodles",
      category: "面食",
      taste: "酸甜清凉、筋道爽口、微辣开胃",
      profile: "以冷面、冷汤、辣椒油、牛肉片和泡菜等搭配，口感筋道，汤味酸甜爽口",
      scene: "它是鸡西非常有代表性的城市小吃，常和鸡西辣菜一起出现在餐桌上",
      recommendedSeason: "夏季最佳，四季都有人气",
      ingredients: ["冷面", "牛肉", "泡菜", "辣椒油"],
      imageKeywords: ["鸡西冷面", "Jixi cold noodles"]
    },
    {
      id: "jixi-spicy-vegetables",
      name: "鸡西辣菜",
      englishName: "Jixi Spicy Vegetables",
      category: "小菜",
      taste: "香辣爽口、蒜香明显、开胃下饭",
      profile: "以干豆腐、桔梗、海带、黄瓜等拌入辣椒、蒜和调味汁，味道浓烈，选择多样",
      scene: "它常与冷面、烧烤和主食搭配，是鸡西街头餐饮里最有记忆点的配菜",
      recommendedSeason: "四季皆宜，夏季配冷面最爽口",
      ingredients: ["干豆腐", "桔梗", "辣椒", "大蒜"],
      imageKeywords: ["鸡西辣菜", "Jixi spicy vegetables"]
    },
    {
      id: "jixi-daoxiao-noodles",
      name: "刀削面",
      englishName: "Knife-Cut Noodles",
      category: "面食",
      taste: "面条筋道、汤卤浓香、咸鲜耐吃",
      profile: "以削面入锅煮熟，搭配肉卤、辣椒油和蔬菜，面片厚薄有层次，饱腹感强",
      scene: "它适合矿区城市的日常快餐和寒冷天气的热汤主食，体现鸡西朴实耐吃的餐饮性格",
      recommendedSeason: "四季皆宜，冬季热食更暖身",
      ingredients: ["面粉", "猪肉卤", "青菜", "辣椒油"],
      imageKeywords: ["鸡西刀削面", "Jixi knife cut noodles"]
    },
    {
      id: "jixi-xingkai-lake-fish",
      name: "密山兴凯湖鱼",
      englishName: "Mishan Xingkai Lake Fish",
      category: "鱼鲜",
      taste: "鱼肉鲜嫩、湖鲜味足、汤汁清醇",
      profile: "依托兴凯湖水域鱼鲜资源，可清炖、酱焖或红烧，鱼肉细嫩，鲜味突出",
      scene: "它适合湖区旅游和家庭宴请，展现鸡西东部湖泊物产的一面",
      recommendedSeason: "春秋最佳",
      ingredients: ["兴凯湖鱼", "豆腐", "葱姜", "大酱"],
      imageKeywords: ["密山兴凯湖鱼", "Xingkai Lake fish"]
    },
    {
      id: "jixi-barbecue",
      name: "鸡西烧烤",
      englishName: "Jixi Barbecue",
      category: "烧烤",
      taste: "炭香浓、咸辣鲜香、夜市感强",
      profile: "常见肉串、鸡架、蔬菜和豆制品，调味直接，配辣菜和冷面尤其有本地特色",
      scene: "它是鸡西夜间餐饮和朋友聚会的重要选择，带有很强的城市烟火气",
      recommendedSeason: "夏秋夜晚最佳",
      ingredients: ["羊肉", "鸡架", "孜然", "辣椒"],
      imageKeywords: ["鸡西烧烤", "Jixi barbecue"]
    }
  ]),
  makeCity("heilongjiang-hegang", "鹤岗市", [
    {
      id: "hegang-small-skewers",
      name: "小串烧烤",
      englishName: "Small Skewer Barbecue",
      category: "烧烤",
      taste: "焦香微辣、肉香直接、烟火气足",
      profile: "以小份肉串和多样小串为特色，炭火烤制后撒孜然辣椒，适合边烤边聊",
      scene: "它是鹤岗夜宵和朋友聚会中很常见的选择，价格亲民，城市烟火气鲜明",
      recommendedSeason: "夏秋夜晚最佳",
      ingredients: ["猪肉", "羊肉", "孜然", "辣椒"],
      imageKeywords: ["鹤岗小串烧烤", "Hegang small skewer barbecue"]
    },
    {
      id: "hegang-stew",
      name: "鹤岗炖菜",
      englishName: "Hegang Stew",
      category: "家常菜",
      taste: "酱香厚重、软烂入味、热乎下饭",
      profile: "常以白菜、土豆、粉条、猪肉或豆腐同炖，汤汁浓厚，分量实在",
      scene: "它适合寒冷季节和家庭餐桌，体现黑龙江城市家常菜重热量和分享的特点",
      recommendedSeason: "秋冬最佳",
      ingredients: ["猪肉", "土豆", "白菜", "粉条"],
      imageKeywords: ["鹤岗炖菜", "Hegang stew"]
    },
    {
      id: "hegang-luobei-rice",
      name: "萝北大米",
      englishName: "Luobei Rice",
      category: "特产",
      taste: "米香清雅、软糯回甘、颗粒饱满",
      profile: "依托萝北农业和水稻种植条件，蒸熟后米香明显，适合搭配炖菜和江鱼",
      scene: "它展示鹤岗周边黑土地农产品优势，是日常主食和地方伴手礼",
      recommendedSeason: "秋季新米最佳",
      ingredients: ["萝北大米", "清水", "杂粮", "稻米"],
      imageKeywords: ["萝北大米", "Luobei rice"]
    },
    {
      id: "hegang-songhua-river-fish",
      name: "松花江鱼",
      englishName: "Songhua River Fish",
      category: "鱼鲜",
      taste: "鱼肉鲜嫩、汤味清醇、江鲜味足",
      profile: "以松花江水系鱼鲜为基础，可清炖、红烧或酱焖，鱼肉细嫩，汤汁鲜美",
      scene: "它适合家庭宴请和江边餐馆，呈现鹤岗北国江河物产",
      recommendedSeason: "春秋最佳",
      ingredients: ["松花江鱼", "豆腐", "葱姜", "大酱"],
      imageKeywords: ["松花江鱼", "Songhua River fish"]
    },
    {
      id: "hegang-sticky-bean-buns",
      name: "东北粘豆包",
      englishName: "Northeast Sticky Bean Buns",
      category: "面点",
      taste: "软糯香甜、豆香浓、耐饱暖身",
      profile: "以糯性粮食面团包入红豆馅蒸制，口感黏糯，豆沙香甜，是黑龙江冬季常见主食点心",
      scene: "它适合春节前后和冬季家庭储备，体现东北年节和寒地饮食传统",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["黄米面", "糯米粉", "红豆", "白糖"],
      imageKeywords: ["东北粘豆包", "Northeast sticky bean buns"]
    }
  ]),
  makeCity("heilongjiang-shuangyashan", "双鸭山市", [
    {
      id: "shuangyashan-raohe-salmon",
      name: "饶河大马哈鱼",
      englishName: "Raohe Salmon",
      category: "鱼鲜",
      taste: "鱼肉紧实、鲜香浓、江鲜味明显",
      profile: "依托乌苏里江流域鱼类资源，可炖、烤、酱焖或加工成鱼制品，肉质紧实",
      scene: "它适合边境水域旅游和地方宴请，展示双鸭山东部江河物产",
      recommendedSeason: "秋季洄游季和春秋最佳",
      ingredients: ["大马哈鱼", "葱姜", "大酱", "豆腐"],
      imageKeywords: ["饶河大马哈鱼", "Raohe salmon"]
    },
    {
      id: "shuangyashan-baoqing-pumpkin",
      name: "宝清大白板南瓜",
      englishName: "Baoqing Pumpkin",
      category: "特产",
      taste: "粉糯香甜、瓜香浓、口感细腻",
      profile: "以宝清特色南瓜为核心，可蒸、炖、做粥或糕点，口感粉糯，甜香明显",
      scene: "它展现双鸭山农业物产优势，也适合秋季家庭餐桌和伴手礼加工",
      recommendedSeason: "秋季最佳",
      ingredients: ["南瓜", "小米", "白糖", "糯米粉"],
      imageKeywords: ["宝清大白板南瓜", "Baoqing pumpkin"]
    },
    {
      id: "shuangyashan-barbecue",
      name: "双鸭山烧烤",
      englishName: "Shuangyashan Barbecue",
      category: "烧烤",
      taste: "炭香浓、咸辣鲜香、肉香直接",
      profile: "以肉串、鸡架、豆制品和蔬菜为常见内容，调味浓烈，适合夜间聚餐",
      scene: "它是双鸭山城市夜宵的一部分，带有东北烧烤直接热烈的风格",
      recommendedSeason: "夏秋夜晚最佳",
      ingredients: ["羊肉", "鸡架", "孜然", "辣椒"],
      imageKeywords: ["双鸭山烧烤", "Shuangyashan barbecue"]
    },
    {
      id: "shuangyashan-sauerkraut-pork",
      name: "东北酸菜炖肉",
      englishName: "Northeast Sauerkraut Stewed Pork",
      category: "家常菜",
      taste: "酸香厚重、肉香浓、粉条入味",
      profile: "以酸菜、猪肉和粉条同炖，酸菜吸收肉香，汤汁开胃，适合寒冷天气",
      scene: "它是双鸭山家庭冬季餐桌常见热菜，体现黑龙江冬储酸菜传统",
      recommendedSeason: "冬季最佳",
      ingredients: ["酸菜", "猪肉", "粉条", "葱姜"],
      imageKeywords: ["东北酸菜炖肉", "Northeast sauerkraut stewed pork"]
    },
    {
      id: "shuangyashan-wusuli-fish-feast",
      name: "乌苏里江鱼宴",
      englishName: "Wusuli River Fish Feast",
      category: "鱼鲜",
      taste: "鱼鲜浓郁、做法多样、汤味醇厚",
      profile: "以乌苏里江多种鱼类组成宴席，可清炖、酱焖、红烧或做鱼汤，呈现江鲜多样性",
      scene: "它适合饶河等地旅游和宴请，展现双鸭山边境水系的餐桌特色",
      recommendedSeason: "春秋最佳",
      ingredients: ["乌苏里江鱼", "豆腐", "葱姜", "大酱"],
      imageKeywords: ["乌苏里江鱼宴", "Wusuli River fish feast"]
    }
  ]),
  makeCity("heilongjiang-daqing", "大庆市", [
    {
      id: "daqing-pit-roast",
      name: "大庆坑烤",
      englishName: "Daqing Pit Roast",
      category: "烧烤",
      taste: "焦香浓郁、肉质鲜嫩、烟火味足",
      profile: "以坑炉或土法烤制肉类、土豆和玉米等食材，受热均匀，外香内嫩",
      scene: "它适合朋友聚会和户外餐饮，展现大庆城市豪爽实在的饮食气质",
      recommendedSeason: "夏秋最佳",
      ingredients: ["羊肉", "土豆", "玉米", "孜然"],
      imageKeywords: ["大庆坑烤", "Daqing pit roast"]
    },
    {
      id: "daqing-zhaozhou-sunflower-seeds",
      name: "肇州大瓜子",
      englishName: "Zhaozhou Sunflower Seeds",
      category: "特产",
      taste: "香脆饱满、坚果香浓、咸香耐吃",
      profile: "以肇州葵花籽炒制而成，籽仁饱满，口感香脆，适合作为休闲零食和伴手礼",
      scene: "它体现大庆周边农业物产，也常出现在旅行途中和家庭茶几上",
      recommendedSeason: "秋季新籽上市最佳，四季可食",
      ingredients: ["葵花籽", "盐", "香料", "清水"],
      imageKeywords: ["肇州大瓜子", "Zhaozhou sunflower seeds"]
    },
    {
      id: "daqing-lindian-roast-whole-lamb",
      name: "林甸烤全羊",
      englishName: "Lindian Roast Whole Lamb",
      category: "名菜",
      taste: "外皮焦香、肉质鲜嫩、脂香浓郁",
      profile: "以整羊腌制后烤制，外皮金黄，肉质鲜嫩，常用于宴请和草原风味餐",
      scene: "它与林甸温泉旅游和草原农牧资源相结合，适合多人共享",
      recommendedSeason: "夏秋和节庆宴席最佳",
      ingredients: ["整羊", "盐", "孜然", "葱姜"],
      imageKeywords: ["林甸烤全羊", "Lindian roast whole lamb"]
    },
    {
      id: "daqing-dorbod-fish-feast",
      name: "杜尔伯特全鱼宴",
      englishName: "Dorbod Whole Fish Feast",
      category: "鱼鲜",
      taste: "鱼味鲜美、汤汁醇厚、做法丰富",
      profile: "依托杜尔伯特湖泡水域鱼鲜资源，以多种鱼类组合成宴，可炖、烧、炸、蒸",
      scene: "它适合湖区旅游和地方宴请，体现大庆西部水域与蒙古族自治县风味",
      recommendedSeason: "春秋最佳",
      ingredients: ["湖鱼", "豆腐", "葱姜", "大酱"],
      imageKeywords: ["杜尔伯特全鱼宴", "Dorbod whole fish feast"]
    },
    {
      id: "daqing-braised-chicken",
      name: "大庆扒鸡",
      englishName: "Daqing Braised Chicken",
      category: "熟食",
      taste: "肉质软烂、咸香入味、香料味浓",
      profile: "以整鸡卤制或扒制，肉质软烂，香料味深入骨肉，冷食热食都适合",
      scene: "它常作为熟食冷盘和家庭餐桌硬菜，适合节庆和日常加餐",
      recommendedSeason: "四季皆宜",
      ingredients: ["整鸡", "老汤", "酱油", "香料"],
      imageKeywords: ["大庆扒鸡", "Daqing braised chicken"]
    }
  ]),
  makeCity("heilongjiang-yichun", "伊春市", [
    {
      id: "yichun-wild-feast",
      name: "伊春山珍宴",
      englishName: "Yichun Wild Mountain Feast",
      category: "山珍",
      taste: "菌香浓、山野味足、鲜香多层次",
      profile: "以森林蘑菇、木耳、山野菜、松籽等入菜，做法可炖、炒、凉拌或入汤",
      scene: "它是伊春林区餐饮最有代表性的组合，适合森林旅游和宴请体验",
      recommendedSeason: "夏秋山珍丰富时最佳",
      ingredients: ["蘑菇", "木耳", "山野菜", "松籽"],
      imageKeywords: ["伊春山珍宴", "Yichun wild mountain feast"]
    },
    {
      id: "yichun-blueberry",
      name: "林都蓝莓",
      englishName: "Yichun Blueberries",
      category: "特产",
      taste: "酸甜清香、果香浓、汁水充足",
      profile: "依托小兴安岭森林生态，蓝莓可鲜食，也可制作果酱、果汁、甜点和伴手礼",
      scene: "它适合夏季旅行采摘和伴手礼购买，展示伊春林果资源",
      recommendedSeason: "夏季最佳",
      ingredients: ["蓝莓", "白糖", "酸奶", "蜂蜜"],
      imageKeywords: ["林都蓝莓", "Yichun blueberries"]
    },
    {
      id: "yichun-pine-nuts",
      name: "红松籽",
      englishName: "Korean Pine Nuts",
      category: "特产",
      taste: "坚果香浓、油润细腻、回味甘香",
      profile: "来自红松林资源，松籽可直接食用，也可入糕点、炒菜和坚果礼盒",
      scene: "它是伊春森林物产的重要名片，适合作为旅行伴手礼和节庆礼品",
      recommendedSeason: "秋季采收后最佳",
      ingredients: ["红松籽", "盐", "蜂蜜", "坚果仁"],
      imageKeywords: ["红松籽", "Korean pine nuts"]
    },
    {
      id: "yichun-iron-pot-river-fish",
      name: "铁锅炖江鱼",
      englishName: "Iron Pot Stewed River Fish",
      category: "鱼鲜",
      taste: "酱香浓厚、鱼肉鲜嫩、锅气足",
      profile: "以江河鱼放入铁锅与豆腐、粉条、白菜同炖，汤汁浓郁，鱼肉入味",
      scene: "它适合林区农家和冬季热菜场景，体现伊春江河物产与东北铁锅炖传统",
      recommendedSeason: "秋冬最佳",
      ingredients: ["江鱼", "豆腐", "粉条", "大酱"],
      imageKeywords: ["铁锅炖江鱼", "iron pot stewed river fish"]
    },
    {
      id: "yichun-mushroom-stewed-chicken",
      name: "东北蘑菇炖鸡",
      englishName: "Northeast Mushroom Stewed Chicken",
      category: "名菜",
      taste: "菌香浓、鸡肉软嫩、汤味醇厚",
      profile: "以林区蘑菇与鸡肉同炖，菌香融入汤汁，鸡肉软嫩，适合家庭聚餐",
      scene: "它展示伊春森林蘑菇资源和东北炖菜火候，是秋冬餐桌上的暖身菜",
      recommendedSeason: "秋冬最佳",
      ingredients: ["蘑菇", "鸡肉", "粉条", "葱姜"],
      imageKeywords: ["东北蘑菇炖鸡", "Northeast mushroom stewed chicken"]
    }
  ]),
  makeCity("heilongjiang-jiamusi", "佳木斯市", [
    {
      id: "jiamusi-hezhe-fish-feast",
      name: "赫哲族鱼宴",
      englishName: "Hezhe Fish Feast",
      category: "鱼鲜",
      taste: "鱼鲜浓郁、做法多样、民族风味明显",
      profile: "以江鱼为核心，可生拌、炖煮、烤制或做鱼汤，呈现赫哲族依江而食的饮食传统",
      scene: "它适合佳木斯和同江旅游体验，展现黑龙江东部民族文化和江河物产",
      recommendedSeason: "春秋最佳",
      ingredients: ["江鱼", "葱姜", "辣椒", "鱼汤"],
      imageKeywords: ["赫哲族鱼宴", "Hezhe fish feast"]
    },
    {
      id: "jiamusi-tongjiang-salmon",
      name: "同江大马哈鱼",
      englishName: "Tongjiang Salmon",
      category: "鱼鲜",
      taste: "鱼肉紧实、鲜香浓、江鲜味明显",
      profile: "依托黑龙江与松花江交汇水域，大马哈鱼可炖、烤、酱焖或加工成鱼制品",
      scene: "它是佳木斯东部江鲜代表，适合秋季鱼鲜餐桌和边境旅游",
      recommendedSeason: "秋季最佳",
      ingredients: ["大马哈鱼", "葱姜", "大酱", "豆腐"],
      imageKeywords: ["同江大马哈鱼", "Tongjiang salmon"]
    },
    {
      id: "jiamusi-mixed-noodles",
      name: "佳木斯拌面",
      englishName: "Jiamusi Mixed Noodles",
      category: "面食",
      taste: "酱香浓、面条筋道、配菜爽口",
      profile: "以面条拌入酱汁、肉丝、蔬菜和辣椒油，口味直接，适合快餐和家常餐桌",
      scene: "它体现佳木斯城市日常饮食的实在风格，也适合学生和上班族简餐",
      recommendedSeason: "四季皆宜，夏季凉拌更爽口",
      ingredients: ["面条", "肉丝", "黄瓜", "辣椒油"],
      imageKeywords: ["佳木斯拌面", "Jiamusi mixed noodles"]
    },
    {
      id: "jiamusi-fujin-rice",
      name: "富锦大米",
      englishName: "Fujin Rice",
      category: "特产",
      taste: "米香清雅、软糯回甘、颗粒饱满",
      profile: "依托三江平原稻作环境，富锦大米蒸熟后米香明显，适合搭配江鱼和炖菜",
      scene: "它展示佳木斯黑土地农业优势，是当地家庭餐桌的重要主食",
      recommendedSeason: "秋季新米最佳",
      ingredients: ["富锦大米", "清水", "稻米", "杂粮"],
      imageKeywords: ["富锦大米", "Fujin rice"]
    },
    {
      id: "jiamusi-songhua-river-fish",
      name: "松花江鱼",
      englishName: "Songhua River Fish",
      category: "鱼鲜",
      taste: "鱼肉鲜嫩、汤味清醇、江鲜味足",
      profile: "以松花江鱼类为基础，可清炖、酱焖、红烧或做鱼汤，鱼肉细嫩",
      scene: "它适合江边餐馆和家庭宴请，呈现佳木斯水系物产",
      recommendedSeason: "春秋最佳",
      ingredients: ["松花江鱼", "豆腐", "葱姜", "大酱"],
      imageKeywords: ["松花江鱼", "Songhua River fish"]
    }
  ]),
  makeCity("heilongjiang-qitaihe", "七台河市", [
    {
      id: "qitaihe-barbecue",
      name: "七台河烧烤",
      englishName: "Qitaihe Barbecue",
      category: "烧烤",
      taste: "炭香浓、咸辣鲜香、夜宵感强",
      profile: "以肉串、鸡架、豆制品和蔬菜为常见内容，调味直接，适合夜间聚餐",
      scene: "它是七台河城市夜生活中的烟火味，也延续黑龙江各地热爱的烧烤传统",
      recommendedSeason: "夏秋夜晚最佳",
      ingredients: ["羊肉", "鸡架", "孜然", "辣椒"],
      imageKeywords: ["七台河烧烤", "Qitaihe barbecue"]
    },
    {
      id: "qitaihe-boli-red-sausage",
      name: "勃利红肠",
      englishName: "Boli Red Sausage",
      category: "熟食",
      taste: "蒜香烟熏、咸香紧实、肉味浓",
      profile: "以肉馅、肠衣、蒜和香辛料制成，带有烟熏香，适合冷切、煎烤或夹面包",
      scene: "它适合作为七台河伴手礼和家庭冷盘，体现黑龙江熟食加工传统",
      recommendedSeason: "四季皆宜",
      ingredients: ["猪肉", "大蒜", "肠衣", "香辛料"],
      imageKeywords: ["勃利红肠", "Boli red sausage"]
    },
    {
      id: "qitaihe-dongbei-stew",
      name: "东北炖菜",
      englishName: "Northeast Chinese Stew",
      category: "家常菜",
      taste: "酱香厚重、软烂入味、热乎下饭",
      profile: "常以猪肉、土豆、白菜、粉条和豆腐同炖，汤汁浓厚，分量实在",
      scene: "它适合七台河寒冷季节和家庭餐桌，体现东北城市家常菜的温暖感",
      recommendedSeason: "秋冬最佳",
      ingredients: ["猪肉", "土豆", "白菜", "粉条"],
      imageKeywords: ["东北炖菜", "Northeast Chinese stew"]
    },
    {
      id: "qitaihe-boli-grapes",
      name: "勃利葡萄",
      englishName: "Boli Grapes",
      category: "特产",
      taste: "酸甜多汁、果香清新、皮薄肉嫩",
      profile: "以勃利地区葡萄种植为基础，可鲜食，也可制作果汁、果酱和葡萄制品",
      scene: "它适合夏秋采摘和伴手礼，展示七台河农业物产的一面",
      recommendedSeason: "夏末秋初最佳",
      ingredients: ["葡萄", "白糖", "酸奶", "蜂蜜"],
      imageKeywords: ["勃利葡萄", "Boli grapes"]
    },
    {
      id: "qitaihe-sticky-bean-buns",
      name: "粘豆包",
      englishName: "Sticky Bean Buns",
      category: "面点",
      taste: "软糯香甜、豆香浓、耐饱暖身",
      profile: "以糯性粮食面团包入豆馅蒸制，入口黏糯，豆沙香甜，是黑龙江冬季常见面点",
      scene: "它适合春节前后和冬季家庭储备，带有浓厚东北年味",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["黄米面", "糯米粉", "红豆", "白糖"],
      imageKeywords: ["粘豆包", "sticky bean buns"]
    }
  ]),
  makeCity("heilongjiang-mudanjiang", "牡丹江市", [
    {
      id: "mudanjiang-jingpo-lake-fish-feast",
      name: "镜泊湖鱼宴",
      englishName: "Jingpo Lake Fish Feast",
      category: "鱼鲜",
      taste: "鱼肉鲜嫩、湖鲜味足、汤汁清醇",
      profile: "以镜泊湖鱼类为核心，可清炖、红烧、酱焖或做全鱼宴，突出湖鲜风味",
      scene: "它适合镜泊湖旅游和宴请，是牡丹江最有自然景观联想的美食之一",
      recommendedSeason: "春秋最佳",
      ingredients: ["镜泊湖鱼", "豆腐", "葱姜", "大酱"],
      imageKeywords: ["镜泊湖鱼宴", "Jingpo Lake fish feast"]
    },
    {
      id: "mudanjiang-korean-cold-noodles",
      name: "朝鲜族冷面",
      englishName: "Korean Cold Noodles",
      category: "面食",
      taste: "酸甜清凉、筋道微辣、爽口解腻",
      profile: "以冷汤、面条、辣酱、牛肉、鸡蛋和泡菜组成，口感清爽，适合夏季食用",
      scene: "它体现牡丹江朝鲜族饮食影响，也能与烧烤和热菜形成清爽对比",
      recommendedSeason: "夏季最佳",
      ingredients: ["冷面", "牛肉", "泡菜", "鸡蛋"],
      imageKeywords: ["朝鲜族冷面", "Korean cold noodles"]
    },
    {
      id: "mudanjiang-barbecue",
      name: "牡丹江烧烤",
      englishName: "Mudanjiang Barbecue",
      category: "烧烤",
      taste: "炭香浓、咸辣鲜香、肉香直接",
      profile: "以肉串、海鲜、鸡架、豆制品和蔬菜为常见内容，调味浓烈，夜晚烟火气足",
      scene: "它是牡丹江夜宵和朋友聚会的重要选择，也体现东北城市烧烤文化",
      recommendedSeason: "夏秋夜晚最佳",
      ingredients: ["羊肉", "鸡架", "孜然", "辣椒"],
      imageKeywords: ["牡丹江烧烤", "Mudanjiang barbecue"]
    },
    {
      id: "mudanjiang-suifenhe-russian-food",
      name: "绥芬河俄式食品",
      englishName: "Suifenhe Russian-Style Food",
      category: "俄式风味",
      taste: "奶香浓、肉香足、面包麦香明显",
      profile: "包括俄式面包、红肠、罐焖肉、沙拉和甜点等，受边境贸易和俄式饮食影响明显",
      scene: "它适合绥芬河边境旅游和伴手礼采购，展现牡丹江东部口岸城市风味",
      recommendedSeason: "四季皆宜，冬季配热汤更有氛围",
      ingredients: ["面包", "红肠", "牛肉", "奶油"],
      imageKeywords: ["绥芬河俄式食品", "Suifenhe Russian food"]
    },
    {
      id: "mudanjiang-linkou-hazelnut-mushroom",
      name: "林口榛蘑",
      englishName: "Linkou Hazelnut Mushroom",
      category: "山珍",
      taste: "菌香浓郁、口感滑嫩、山野味足",
      profile: "以林口林区榛蘑为代表，可炖鸡、炒菜或入汤，菌香浓厚，是东北山珍典型食材",
      scene: "它适合秋冬炖菜和伴手礼，展现牡丹江林区物产优势",
      recommendedSeason: "秋季采收后最佳",
      ingredients: ["榛蘑", "鸡肉", "粉条", "葱姜"],
      imageKeywords: ["林口榛蘑", "Linkou hazelnut mushroom"]
    }
  ]),
  makeCity("heilongjiang-heihe", "黑河市", [
    {
      id: "heihe-russian-western-food",
      name: "黑河俄式西餐",
      englishName: "Heihe Russian-Style Western Food",
      category: "俄式风味",
      taste: "奶香浓、酸甜咸香、肉菜扎实",
      profile: "受中俄边境交流影响，包括红菜汤、俄式面包、沙拉、烤肉和炖菜等",
      scene: "它是黑河边境城市气质的重要餐饮表达，适合游客体验中俄饮食交汇",
      recommendedSeason: "四季皆宜，冬季配热汤更合适",
      ingredients: ["牛肉", "红菜头", "奶油", "面包"],
      imageKeywords: ["黑河俄式西餐", "Heihe Russian cuisine"]
    },
    {
      id: "heihe-wudalianchi-mineral-fish",
      name: "五大连池矿泉鱼",
      englishName: "Wudalianchi Mineral Spring Fish",
      category: "鱼鲜",
      taste: "鱼肉细嫩、汤味清鲜、矿泉风味清爽",
      profile: "依托五大连池矿泉和湖泊资源，以清炖、红烧或鱼汤方式呈现，口味清鲜",
      scene: "它适合五大连池旅游餐桌，展现火山矿泉与地方鱼鲜结合的特色",
      recommendedSeason: "春秋最佳，夏季旅游季也常见",
      ingredients: ["湖鱼", "矿泉水", "豆腐", "葱姜"],
      imageKeywords: ["五大连池矿泉鱼", "Wudalianchi mineral spring fish"]
    },
    {
      id: "heihe-xunke-agate-banquet",
      name: "逊克玛瑙宴",
      englishName: "Xunke Agate Banquet",
      category: "宴席菜",
      taste: "造型精巧、地方特产感强、咸甜兼具",
      profile: "以逊克玛瑙文化为创意符号，将地方菜、点心和摆盘组合成主题宴席，强调观赏性与地域性",
      scene: "它适合旅游接待和主题宴请，展示黑河逊克物产文化与餐饮创意",
      recommendedSeason: "四季皆宜，旅游接待和节庆宴席更常见",
      ingredients: ["鱼肉", "山野菜", "糕点", "果蔬"],
      imageKeywords: ["逊克玛瑙宴", "Xunke agate banquet"]
    },
    {
      id: "heihe-cold-water-fish",
      name: "黑河冷水鱼",
      englishName: "Heihe Cold-Water Fish",
      category: "鱼鲜",
      taste: "肉质紧实、鲜味清爽、汤汁醇厚",
      profile: "以黑龙江流域冷水鱼类为主，常清炖、酱焖或红烧，鱼肉紧实，鲜味突出",
      scene: "它适合江边餐馆和家庭宴请，体现黑河北境江河物产",
      recommendedSeason: "春秋最佳",
      ingredients: ["冷水鱼", "豆腐", "葱姜", "大酱"],
      imageKeywords: ["黑河冷水鱼", "Heihe cold water fish"]
    },
    {
      id: "heihe-shazhucai",
      name: "东北杀猪菜",
      englishName: "Northeast Pork and Sauerkraut Stew",
      category: "家常菜",
      taste: "酸香厚重、肉香浓、热汤暖身",
      profile: "以酸菜、白肉、血肠和粉条同煮，汤味浓厚，适合寒冷天气多人分享",
      scene: "它是黑河冬季家庭和农家餐桌常见热菜，带有浓厚东北年味",
      recommendedSeason: "冬季最佳",
      ingredients: ["酸菜", "猪五花肉", "血肠", "粉条"],
      imageKeywords: ["东北杀猪菜", "Northeast pork sauerkraut stew"]
    }
  ]),
  makeCity("heilongjiang-suihua", "绥化市", [
    {
      id: "suihua-fresh-corn",
      name: "绥化鲜食玉米",
      englishName: "Suihua Fresh Corn",
      category: "特产",
      taste: "清甜软糯、谷物香浓、颗粒饱满",
      profile: "依托黑土地玉米种植条件，鲜食玉米甜糯适中，可煮、烤、入菜或加工",
      scene: "它是绥化农业物产的重要名片，适合夏秋季节作为伴手礼和日常主食",
      recommendedSeason: "夏末秋初最佳",
      ingredients: ["鲜玉米", "清水", "盐", "黄油"],
      imageKeywords: ["绥化鲜食玉米", "Suihua fresh corn"]
    },
    {
      id: "suihua-zhaodong-pancake",
      name: "肇东小饼",
      englishName: "Zhaodong Pancake",
      category: "面点",
      taste: "麦香浓、外酥内软、咸香朴实",
      profile: "以面粉烙制小饼，可单吃，也可夹肉、夹菜或蘸酱，朴素耐饱",
      scene: "它适合早餐和便携主食，体现绥化民间面食的家常属性",
      recommendedSeason: "四季皆宜",
      ingredients: ["面粉", "葱花", "植物油", "盐"],
      imageKeywords: ["肇东小饼", "Zhaodong pancake"]
    },
    {
      id: "suihua-anda-dairy",
      name: "安达奶制品",
      englishName: "Anda Dairy Products",
      category: "奶制品",
      taste: "奶香浓郁、口感醇厚、甜润清爽",
      profile: "依托安达乳业基础，常见鲜奶、酸奶、奶粉和奶酪等，乳香明显",
      scene: "它展示绥化农牧结合和乳制品产业优势，也适合家庭早餐和伴手礼",
      recommendedSeason: "四季皆宜",
      ingredients: ["牛奶", "乳酸菌", "奶油", "白糖"],
      imageKeywords: ["安达奶制品", "Anda dairy products"]
    },
    {
      id: "suihua-lanxi-pork",
      name: "兰西民猪肉",
      englishName: "Lanxi Min Pig Pork",
      category: "肉食",
      taste: "肉香浓、脂香明显、口感细嫩",
      profile: "以兰西民猪相关肉品为代表，适合炖、烧、酱卤和做东北硬菜，肉味厚实",
      scene: "它体现绥化地方畜产品资源，适合家宴和农家菜场景",
      recommendedSeason: "秋冬最佳",
      ingredients: ["猪肉", "大酱", "葱姜", "八角"],
      imageKeywords: ["兰西民猪肉", "Lanxi Min pig pork"]
    },
    {
      id: "suihua-sauerkraut-pork-belly",
      name: "东北酸菜白肉",
      englishName: "Northeast Sauerkraut Pork Belly",
      category: "名菜",
      taste: "酸香解腻、白肉鲜香、汤味醇厚",
      profile: "以酸菜和猪五花肉同煮，白肉肥而不腻，酸菜吸油后特别开胃",
      scene: "它适合绥化冬季家庭餐桌，体现东北冬储酸菜和热汤菜传统",
      recommendedSeason: "冬季最佳",
      ingredients: ["酸菜", "猪五花肉", "粉条", "蒜泥"],
      imageKeywords: ["东北酸菜白肉", "Northeast sauerkraut pork belly"]
    }
  ]),
  makeCity("heilongjiang-daxinganling", "大兴安岭地区", [
    {
      id: "daxinganling-blueberry",
      name: "大兴安岭蓝莓",
      englishName: "Daxing'anling Blueberries",
      category: "特产",
      taste: "酸甜清香、果香浓、汁水充足",
      profile: "依托寒地森林生态，蓝莓可鲜食，也可制作果酱、果汁、果酒和甜点",
      scene: "它适合夏季采摘和伴手礼，展示大兴安岭林区浆果资源",
      recommendedSeason: "夏季最佳",
      ingredients: ["蓝莓", "白糖", "酸奶", "蜂蜜"],
      imageKeywords: ["大兴安岭蓝莓", "Daxing'anling blueberries"]
    },
    {
      id: "daxinganling-wild-mushroom-chicken",
      name: "野生蘑菇炖鸡",
      englishName: "Wild Mushroom Stewed Chicken",
      category: "山珍",
      taste: "菌香浓、鸡肉软嫩、汤味醇厚",
      profile: "以林区野生蘑菇与鸡肉同炖，菌香融入汤汁，鸡肉软嫩，是林区家常硬菜",
      scene: "它适合秋冬家庭聚餐和林区农家体验，体现大兴安岭森林物产",
      recommendedSeason: "秋冬最佳",
      ingredients: ["野生蘑菇", "鸡肉", "粉条", "葱姜"],
      imageKeywords: ["野生蘑菇炖鸡", "wild mushroom stewed chicken"]
    },
    {
      id: "daxinganling-cold-water-fish",
      name: "冷水鱼",
      englishName: "Cold-Water Fish",
      category: "鱼鲜",
      taste: "肉质紧实、鲜味清爽、汤汁鲜美",
      profile: "以林区河流冷水鱼类为主，可清炖、红烧或酱焖，鱼肉紧实，鲜味突出",
      scene: "它适合林区旅行和家庭宴请，呈现北方冷水河流的物产特色",
      recommendedSeason: "春秋最佳",
      ingredients: ["冷水鱼", "豆腐", "葱姜", "香菜"],
      imageKeywords: ["大兴安岭冷水鱼", "Daxing'anling cold water fish"]
    },
    {
      id: "daxinganling-roe-deer-flavor",
      name: "狍子肉风味",
      englishName: "Roe Deer Meat Flavor",
      category: "肉食",
      taste: "肉香浓、纤维紧实、山野味明显",
      profile: "以林区传统野味记忆为风味符号，现代餐饮多强调合规养殖或替代食材，突出山林肉食印象",
      scene: "它适合展示大兴安岭林区饮食文化，但实际消费应遵守野生动物保护和食品安全规定",
      recommendedSeason: "秋冬最佳",
      ingredients: ["合规肉类", "葱姜", "香料", "土豆"],
      imageKeywords: ["狍子肉风味", "roe deer meat flavor"]
    },
    {
      id: "daxinganling-forest-iron-pot-stew",
      name: "林区铁锅炖",
      englishName: "Forest Iron Pot Stew",
      category: "家常菜",
      taste: "酱香浓厚、热乎实在、食材丰富",
      profile: "以铁锅炖煮鸡肉、鱼、排骨、土豆、粉条和蘑菇等食材，锅气足，分量大",
      scene: "它适合林区冬季和多人聚餐，展现寒地餐桌追求热量和分享的特点",
      recommendedSeason: "秋冬最佳",
      ingredients: ["鸡肉", "土豆", "粉条", "蘑菇"],
      imageKeywords: ["林区铁锅炖", "forest iron pot stew"]
    }
  ])
]
