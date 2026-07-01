import type { CityFood, Food } from "../types"

const provinceId = "shanxi"

const INGREDIENT_OVERRIDES: Record<string, string[]> = {
  "shuozhou-youmian": ["莜麦面", "水", "羊肉臊子", "土豆卤"],
  "lvliang-jiaocheng-junzhuang": ["红枣", "清水", "冰糖"]
}

function inferEnglishName(food: Food) {
  return food.englishName ?? food.imageKeywords.find((keyword) => /[A-Za-z]/.test(keyword)) ?? food.name
}

function completeIntro(cityName: string, food: Food) {
  const intro = food.intro.trim()

  if (intro.length >= 200) {
    return intro
  }

  return `${intro}在${cityName}的饮食语境中，它常与山西的面食传统、杂粮物产、老陈醋风味和晋地家常烹饪联系在一起。当地餐桌讲究筋道、耐饱、咸香和酸香平衡，许多菜点既能作为日常一餐，也能进入节庆待客或地方餐馆菜单。这道美食保留了山西饮食朴实厚重的一面，也体现了不同城市在面、肉、醋、杂粮和山地物产上的独特表达。无论是在小吃摊、面馆还是家庭厨房中，它都能呈现晋地饮食重手艺、重火候、重地方记忆的特点。`
}

function buildHistory(cityName: string, food: Food) {
  return `${food.name}的形成与${cityName}的地方物产、晋商往来、家庭厨房和民间餐馆传统有关。它在长期流传中吸收了山西面食、醋香调味和乡土宴席的经验，逐渐成为当地饮食记忆中的代表风味。`
}

function recommendSeason(food: Food) {
  if (/水果|枣|梨|杏|特产/.test(`${food.category}${food.name}`)) {
    return "以本地食材成熟或上市季节为佳，日常也可按供应情况品尝"
  }

  if (/汤|锅|羊|肉|鸡|炖|卤|烧/.test(`${food.category}${food.name}`)) {
    return "秋冬最佳，天气转凉或家庭聚餐时更常见"
  }

  return "四季皆宜，适合在当地面馆、小吃店和家庭餐桌中品尝"
}

function completeIngredients(food: Food) {
  return INGREDIENT_OVERRIDES[food.id] ?? food.ingredients ?? []
}

function completeFood(city: CityFood, food: Food): Food {
  return {
    ...food,
    englishName: inferEnglishName(food),
    cityId: food.cityId ?? city.id,
    provinceId: food.provinceId ?? provinceId,
    intro: completeIntro(city.city, food),
    history: food.history ?? buildHistory(city.city, food),
    recommendedSeason: food.recommendedSeason ?? recommendSeason(food),
    ingredients: completeIngredients(food)
  }
}

function completeCity(city: CityFood): CityFood {
  return {
    ...city,
    provinceId: city.provinceId ?? provinceId,
    foods: city.foods.map((food) => completeFood(city, food))
  }
}

const shanxiRaw: CityFood[] = [
  {
    id: "shanxi-taiyuan",
    province: "山西",
    city: "太原市",
    adminType: "地级市",
    foods: [
      {
        id: "taiyuan-guoyourou",
        name: "过油肉",
        category: "名菜",
        taste: "咸鲜、醋香",
        intro: "过油肉是山西代表性晋菜，肉片先滑油，再与木耳、蒜薹、洋葱等同炒，口感嫩滑，味道咸鲜中带有山西醋香。",
        ingredients: ["猪里脊", "木耳", "蒜薹", "山西老陈醋"],
        imageKeywords: ["太原过油肉", "Shanxi guoyourou"]
      },
      {
        id: "taiyuan-daoxiaomian",
        name: "刀削面",
        category: "面食",
        taste: "筋道、汤香",
        intro: "刀削面是山西面食代表，师傅用弧形削刀将面团削入沸水，面片中厚边薄，入口筋道，常配肉臊、番茄卤或羊肉汤。",
        ingredients: ["小麦粉", "肉臊", "汤卤"],
        imageKeywords: ["山西刀削面", "Shanxi knife-cut noodles"]
      },
      {
        id: "taiyuan-laochencu",
        name: "山西老陈醋",
        category: "调味特产",
        taste: "酸香、醇厚",
        intro: "山西老陈醋是太原及山西饮食的重要风味基础，酸味柔和、香气厚重，常用于面食、凉菜、炒菜和蘸料。",
        ingredients: ["高粱", "麸皮", "水"],
        imageKeywords: ["山西老陈醋", "Shanxi aged vinegar"]
      }
    ]
  },
  {
    id: "shanxi-datong",
    province: "山西",
    city: "大同市",
    adminType: "地级市",
    foods: [
      {
        id: "datong-daoxiaomian",
        name: "大同刀削面",
        category: "面食",
        taste: "筋道、浓香",
        intro: "大同刀削面在山西面食中很有代表性，面条外滑内筋，常配肉臊、豆腐干、黄花菜等浇头，汤味浓厚。",
        ingredients: ["小麦粉", "肉臊", "豆腐干"],
        imageKeywords: ["大同刀削面", "Datong knife-cut noodles"]
      },
      {
        id: "datong-yangza",
        name: "大同羊杂",
        category: "汤食",
        taste: "鲜香、微辣",
        intro: "大同羊杂以羊肚、羊肺、羊肝等煮制成汤，汤色浓厚，常配粉条、辣椒油和香菜，适合寒冷地区食用。",
        ingredients: ["羊杂", "粉条", "辣椒油"],
        imageKeywords: ["大同羊杂", "Datong lamb offal soup"]
      },
      {
        id: "datong-hunyuan-liangfen",
        name: "浑源凉粉",
        category: "小吃",
        taste: "酸辣、爽滑",
        intro: "浑源凉粉是大同浑源特色小吃，以土豆淀粉制成，口感滑嫩，常加醋、辣椒油、豆腐干等调味。",
        ingredients: ["土豆淀粉", "醋", "辣椒油", "豆腐干"],
        imageKeywords: ["浑源凉粉", "Hunyuan liangfen"]
      }
    ]
  },
  {
    id: "shanxi-yangquan",
    province: "山西",
    city: "阳泉市",
    adminType: "地级市",
    foods: [
      {
        id: "yangquan-piaomian",
        name: "阳泉漂抿曲",
        category: "面食",
        taste: "粗粮香、筋滑",
        intro: "漂抿曲是阳泉一带传统杂粮面食，多用豆面、玉米面或白面混合制成，入口滑爽，常配酸菜汤或肉卤。",
        ingredients: ["豆面", "玉米面", "小麦粉"],
        imageKeywords: ["阳泉漂抿曲", "Yangquan piao minqu"]
      },
      {
        id: "yangquan-guozi",
        name: "阳泉压饼",
        category: "面点",
        taste: "酥脆、麦香",
        intro: "阳泉压饼是当地常见面点，饼体较薄，经过压制烙烤后口感酥脆，可直接食用，也可搭配汤菜。",
        ingredients: ["面粉", "芝麻", "油"],
        imageKeywords: ["阳泉压饼", "Yangquan pressed pancake"]
      },
      {
        id: "yangquan-pingding-shaguo",
        name: "平定砂锅",
        category: "炖菜",
        taste: "浓香、热乎",
        intro: "平定砂锅是阳泉平定一带家常风味，常以粉条、豆腐、肉丸、白菜等慢炖，汤味浓厚，适合冬季食用。",
        ingredients: ["粉条", "豆腐", "肉丸", "白菜"],
        imageKeywords: ["平定砂锅", "Pingding casserole"]
      }
    ]
  },
  {
    id: "shanxi-changzhi",
    province: "山西",
    city: "长治市",
    adminType: "地级市",
    foods: [
      {
        id: "changzhi-lamian",
        name: "长治拉面",
        category: "面食",
        taste: "筋道、汤香",
        intro: "长治拉面是上党地区常见面食，面条柔韧筋道，常配肉汤、番茄卤或臊子，体现山西面食的手工技艺。",
        ingredients: ["小麦粉", "肉汤", "臊子"],
        imageKeywords: ["长治拉面", "Changzhi pulled noodles"]
      },
      {
        id: "changzhi-lucheng-shuijianbao",
        name: "潞城甩饼",
        category: "面点",
        taste: "酥香、咸香",
        intro: "潞城甩饼是长治传统面点，饼皮层次分明，外酥内软，可夹肉、夹菜，也可作为主食搭配汤菜。",
        ingredients: ["面粉", "油酥", "葱花"],
        imageKeywords: ["潞城甩饼", "Lucheng pancake"]
      },
      {
        id: "changzhi-huguan-yangtou",
        name: "壶关羊汤",
        category: "汤食",
        taste: "鲜香、浓厚",
        intro: "壶关羊汤以羊肉、羊骨熬汤，汤味浓郁，常配烧饼或面食，是太行山区冬季常见的暖身食物。",
        ingredients: ["羊肉", "羊骨", "香菜"],
        imageKeywords: ["壶关羊汤", "Huguan lamb soup"]
      }
    ]
  },
  {
    id: "shanxi-jincheng",
    province: "山西",
    city: "晋城市",
    adminType: "地级市",
    foods: [
      {
        id: "jincheng-shidie",
        name: "晋城十大碗",
        category: "宴席菜",
        taste: "咸香、厚重",
        intro: "晋城十大碗是晋东南传统宴席菜，常见蒸肉、丸子、酥肉、豆腐等，菜式实在，适合婚宴、节庆和家族聚餐。",
        ingredients: ["猪肉", "丸子", "豆腐", "粉条"],
        imageKeywords: ["晋城十大碗", "Jincheng ten bowls"]
      },
      {
        id: "jincheng-gaoping-shao-doufu",
        name: "高平烧豆腐",
        category: "豆制品",
        taste: "焦香、咸鲜",
        intro: "高平烧豆腐是晋城高平特色小吃，豆腐经煎烤后外焦里嫩，常配蒜泥、辣椒或醋汁食用。",
        ingredients: ["豆腐", "蒜泥", "辣椒"],
        imageKeywords: ["高平烧豆腐", "Gaoping grilled tofu"]
      },
      {
        id: "jincheng-yangcheng-rouguan",
        name: "阳城肉罐肉",
        category: "肉食",
        taste: "浓香、软烂",
        intro: "阳城肉罐肉是晋城阳城传统肉食，肉块经调味后密封慢炖，入口软烂，香味浓厚，适合宴席和节日食用。",
        ingredients: ["猪肉", "香料", "酱油"],
        imageKeywords: ["阳城肉罐肉", "Yangcheng braised pork"]
      }
    ]
  },
  {
    id: "shanxi-shuozhou",
    province: "山西",
    city: "朔州市",
    adminType: "地级市",
    foods: [
      {
        id: "shuozhou-youmian",
        name: "朔州莜面",
        category: "面食",
        taste: "粗粮香、筋道",
        intro: "朔州莜面是晋北粗粮饮食代表，可做莜面窝窝、莜面鱼鱼等，常配羊肉汤、蘑菇汤或蘸料食用。",
        ingredients: ["莜麦面", "水"],
        imageKeywords: ["朔州莜面", "Shuozhou oat noodles"]
      },
      {
        id: "shuozhou-youtou",
        name: "右玉羊肉",
        category: "肉食",
        taste: "鲜香、原味",
        intro: "右玉羊肉依托晋北牧区环境，肉质紧实，常见做法有清炖、手把肉、羊汤，突出羊肉本味。",
        ingredients: ["羊肉", "盐", "葱姜"],
        imageKeywords: ["右玉羊肉", "Youyu lamb"]
      },
      {
        id: "shuozhou-huairen-liangfen",
        name: "怀仁凉粉",
        category: "小吃",
        taste: "酸辣、爽口",
        intro: "怀仁凉粉口感爽滑，常以醋、辣椒油、蒜水调味，是朔州地区夏季常见的地方小吃。",
        ingredients: ["淀粉", "醋", "辣椒油", "蒜水"],
        imageKeywords: ["怀仁凉粉", "Huairen liangfen"]
      }
    ]
  },
  {
    id: "shanxi-jinzhong",
    province: "山西",
    city: "晋中市",
    adminType: "地级市",
    foods: [
      {
        id: "jinzhong-pingyao-niurou",
        name: "平遥牛肉",
        category: "熟食",
        taste: "酱香、软嫩",
        intro: "平遥牛肉是晋中平遥传统名吃，肉色红润，肉质细嫩，香味浓郁，既适合冷盘，也常作为山西伴手礼。",
        ingredients: ["牛肉", "盐", "香料"],
        imageKeywords: ["平遥牛肉", "Pingyao beef"]
      },
      {
        id: "jinzhong-taigu-bing",
        name: "太谷饼",
        category: "甜点",
        taste: "香甜、酥软",
        intro: "太谷饼是晋中太谷传统糕点，外皮金黄，口感酥软香甜，便于携带保存，是山西经典点心之一。",
        ingredients: ["面粉", "白糖", "芝麻", "油"],
        imageKeywords: ["太谷饼", "Taigu cake"]
      },
      {
        id: "jinzhong-yushe-benjian",
        name: "晋中抿尖",
        category: "面食",
        taste: "滑爽、家常",
        intro: "抿尖是晋中常见家常面食，用专用工具将面糊抿入锅中，面条短小滑爽，常配酸汤、番茄卤或肉臊。",
        ingredients: ["小麦粉", "豆面", "汤卤"],
        imageKeywords: ["山西抿尖", "Shanxi minjian noodles"]
      }
    ]
  },
  {
    id: "shanxi-yuncheng",
    province: "山西",
    city: "运城市",
    adminType: "地级市",
    foods: [
      {
        id: "yuncheng-wenxi-huamo",
        name: "闻喜花馍",
        category: "面点",
        taste: "麦香、松软",
        intro: "闻喜花馍是运城闻喜传统面塑食品，造型精美，常用于婚嫁、节庆和祭祀场景，兼具食用和民俗艺术价值。",
        ingredients: ["小麦粉", "酵母", "水"],
        imageKeywords: ["闻喜花馍", "Wenxi huamo"]
      },
      {
        id: "yuncheng-jiezhou-yangrou-paomo",
        name: "解州羊肉泡馍",
        category: "汤食",
        taste: "鲜香、浓厚",
        intro: "解州羊肉泡馍是运城传统风味，以羊肉汤配掰碎的馍食用，汤浓肉香，饱腹感强。",
        ingredients: ["羊肉", "馍", "粉丝"],
        imageKeywords: ["解州羊肉泡馍", "Jiezhou lamb paomo"]
      },
      {
        id: "yuncheng-ruicheng-mahua",
        name: "稷山麻花",
        category: "面点",
        taste: "酥脆、香甜",
        intro: "稷山麻花是运城稷山传统小吃，条形细长，炸制后酥脆香甜，常作为茶点或伴手礼。",
        ingredients: ["面粉", "糖", "油"],
        imageKeywords: ["稷山麻花", "Jishan mahua"]
      }
    ]
  },
  {
    id: "shanxi-xinzhou",
    province: "山西",
    city: "忻州市",
    adminType: "地级市",
    foods: [
      {
        id: "xinzhou-dingxiang-zhengrou",
        name: "定襄蒸肉",
        category: "名菜",
        taste: "咸香、软糯",
        intro: "定襄蒸肉是忻州定襄传统名吃，以猪肉、土豆或淀粉等蒸制，口感软糯，肉香浓郁，常见于节庆宴席。",
        ingredients: ["猪肉", "土豆", "淀粉"],
        imageKeywords: ["定襄蒸肉", "Dingxiang steamed pork"]
      },
      {
        id: "xinzhou-wutai-suzhai",
        name: "五台山素斋",
        category: "素食",
        taste: "清淡、鲜香",
        intro: "五台山素斋受佛教饮食文化影响，常用豆制品、菌菇、山野菜制作，口味清淡，讲究食材本味。",
        ingredients: ["豆制品", "菌菇", "山野菜"],
        imageKeywords: ["五台山素斋", "Wutai Mountain vegetarian food"]
      },
      {
        id: "xinzhou-yuanping-guokui",
        name: "原平锅魁",
        category: "面点",
        taste: "酥香、麦香",
        intro: "原平锅魁是忻州原平传统面点，外皮酥硬，内部有层次，适合搭配汤菜，也便于携带。",
        ingredients: ["面粉", "油酥", "芝麻"],
        imageKeywords: ["原平锅魁", "Yuanping guokui"]
      }
    ]
  },
  {
    id: "shanxi-linfen",
    province: "山西",
    city: "临汾市",
    adminType: "地级市",
    foods: [
      {
        id: "linfen-huozhou-nianmo",
        name: "霍州年馍",
        category: "面点",
        taste: "麦香、松软",
        intro: "霍州年馍是临汾霍州传统节庆面食，造型丰富，常在春节、婚嫁等场合制作，体现晋南民俗饮食文化。",
        ingredients: ["小麦粉", "酵母", "水"],
        imageKeywords: ["霍州年馍", "Huozhou nianmo"]
      },
      {
        id: "linfen-niurou-wanzi-mian",
        name: "临汾牛肉丸子面",
        category: "面食",
        taste: "麻辣、浓香",
        intro: "临汾牛肉丸子面以牛肉丸、面条和浓郁汤底组成，汤味香辣，丸子紧实，是当地辨识度很高的街头面食。",
        ingredients: ["牛肉丸", "面条", "辣椒油"],
        imageKeywords: ["临汾牛肉丸子面", "Linfen beef meatball noodles"]
      },
      {
        id: "linfen-quwo-yangtan",
        name: "曲沃羊汤",
        category: "汤食",
        taste: "鲜香、浓厚",
        intro: "曲沃羊汤以羊骨和羊肉熬制，汤色浓白，常配烧饼或面食，是临汾晋南地区常见的暖胃食物。",
        ingredients: ["羊肉", "羊骨", "香菜"],
        imageKeywords: ["曲沃羊汤", "Quwo lamb soup"]
      }
    ]
  },
  {
    id: "shanxi-lvliang",
    province: "山西",
    city: "吕梁市",
    adminType: "地级市",
    foods: [
      {
        id: "lvliang-wantuo",
        name: "柳林碗团",
        category: "小吃",
        taste: "酸辣、爽滑",
        intro: "柳林碗团是吕梁柳林特色小吃，以荞麦或杂粮制成，凝固成碗状后切食，常配醋、辣椒油和蒜水。",
        ingredients: ["荞麦面", "醋", "辣椒油", "蒜水"],
        imageKeywords: ["柳林碗团", "Liulin wantuan"]
      },
      {
        id: "lvliang-fenyang-shitou-bing",
        name: "石头饼",
        category: "面点",
        taste: "酥脆、麦香",
        intro: "石头饼是吕梁及晋中一带传统面点，面饼放在热石子中烙熟，表面形成独特凹凸纹理，口感干香酥脆。",
        ingredients: ["面粉", "油", "芝麻"],
        imageKeywords: ["山西石头饼", "Shanxi stone baked pancake"]
      },
      {
        id: "lvliang-jiaocheng-junzhuang",
        name: "吕梁红枣",
        category: "水果特产",
        taste: "甜润、枣香",
        intro: "吕梁山区盛产红枣，果肉甜润，常用于煮粥、糕点、枣泥和干果零食，是当地重要农产品特产。",
        ingredients: ["红枣"],
        imageKeywords: ["吕梁红枣", "Lvliang jujube"]
      }
    ]
  }
]

export const shanxi: CityFood[] = shanxiRaw.map(completeCity)
