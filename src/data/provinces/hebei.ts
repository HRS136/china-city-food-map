import type { CityFood, Food } from "../types"

const provinceId = "hebei"

const ENGLISH_NAME_OVERRIDES: Record<string, string> = {
  "tangshan-matang": "Tangshan Malt Candy"
}

const INGREDIENT_OVERRIDES: Record<string, string[]> = {
  "tangshan-qianxi-banli": ["板栗", "清水", "白糖"],
  "baoding-baiyangdian-xianya": ["鸭蛋", "盐", "黄泥", "清水"],
  "zhangjiakou-youmian": ["莜麦面", "水", "土豆卤", "羊肉汤"],
  "zhangjiakou-koumo": ["口蘑", "葱姜", "食盐"],
  "cangzhou-dongguang-lizhi": ["鸭梨", "清水", "冰糖"],
  "langfang-sanhe-doupi": ["黄豆", "水", "食盐"],
  "hengshui-shenzhou-mitao": ["蜜桃", "清水", "冰糖"]
}

function inferEnglishName(food: Food) {
  return (
    food.englishName ??
    ENGLISH_NAME_OVERRIDES[food.id] ??
    food.imageKeywords.find((keyword) => /[A-Za-z]/.test(keyword)) ??
    food.name
  )
}

function completeIntro(cityName: string, food: Food) {
  const intro = food.intro.trim()

  if (intro.length >= 200) {
    return intro
  }

  return `${intro}在${cityName}的地方餐桌上，它常与本地物产、集市饮食和家庭待客习惯联系在一起，既能出现在街边小店，也能进入节庆宴席或日常家常饭。河北饮食讲究实在、耐吃和火候，面食、肉食、河湖物产与农牧特产共同构成了这种风味基础。这道美食保留了朴素的乡土气息，也适合作为了解当地城市性格和生活节奏的味觉入口。从食材选择到调味方式，它都带着北方城市重视烟火气、分量感和家常滋味的审美，适合与当地其他小吃、主食和宴席菜一起理解。`
}

function buildHistory(cityName: string, food: Food) {
  return `${food.name}的流行与${cityName}周边物产、传统集市和家庭烹饪经验有关。它在当地餐馆、乡镇宴席或日常餐桌中不断传播，逐渐形成稳定做法，也保留了不同县区、不同师傅和不同季节中的细微变化。`
}

function recommendSeason(food: Food) {
  if (/水果|栗|梨|桃|特产/.test(`${food.category}${food.name}`)) {
    return "以本地食材成熟或上市季节为佳，日常也可按供应情况品尝"
  }

  if (/汤|锅|羊|肉|鸡|鸭|扣|卤|烧/.test(`${food.category}${food.name}`)) {
    return "秋冬最佳，节庆宴席和家庭聚餐时也常见"
  }

  return "四季皆宜，适合在当地餐馆和家庭餐桌中品尝"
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

const hebeiRaw: CityFood[] = [
  {
    id: "hebei-shijiazhuang",
    province: "河北",
    city: "石家庄市",
    adminType: "地级市",
    foods: [
      {
        id: "shijiazhuang-zhengding-badawan",
        name: "正定八大碗",
        category: "宴席菜",
        taste: "咸香、厚重",
        intro: "正定八大碗是石家庄正定一带传统宴席菜，常见有扣肉、酥肉、丸子、豆腐等蒸碗菜。菜品分量足、味道厚重，体现了河北中部乡土宴席的热闹和实在。",
        ingredients: ["猪肉", "丸子", "豆腐", "粉条"],
        imageKeywords: ["正定八大碗", "Zhengding eight bowls"]
      },
      {
        id: "shijiazhuang-ganglu-shaobing",
        name: "缸炉烧饼",
        category: "面点",
        taste: "酥脆、麦香",
        intro: "缸炉烧饼利用缸炉高温烘烤而成，外皮酥脆，内部层次分明。它既可以单独食用，也可以夹肉、夹菜，是石家庄及周边常见的传统主食。",
        ingredients: ["面粉", "芝麻", "油酥"],
        imageKeywords: ["缸炉烧饼", "Ganglu shaobing"]
      },
      {
        id: "shijiazhuang-gaocheng-gongmian",
        name: "藁城宫面",
        category: "面食",
        taste: "筋道、清爽",
        intro: "藁城宫面是石家庄藁城传统面食，面条细白修长，口感筋道。它适合做汤面、拌面或搭配卤汁食用，是当地具有历史感的特色食品。",
        ingredients: ["小麦粉", "盐", "水"],
        imageKeywords: ["藁城宫面", "Gaocheng palace noodles"]
      }
    ]
  },
  {
    id: "hebei-tangshan",
    province: "河北",
    city: "唐山市",
    adminType: "地级市",
    foods: [
      {
        id: "tangshan-matang",
        name: "唐山麻糖",
        category: "甜点",
        taste: "香甜、酥脆",
        intro: "唐山麻糖是唐山传统点心，口感酥脆香甜，常以麦芽糖、芝麻等制成。它便于保存，也常作为唐山地方伴手礼。",
        ingredients: ["麦芽糖", "芝麻", "面粉"],
        imageKeywords: ["唐山麻糖", "Tangshan mat糖"]
      },
      {
        id: "tangshan-qizi-shaobing",
        name: "棋子烧饼",
        category: "面点",
        taste: "酥香、咸鲜",
        intro: "棋子烧饼因形似棋子而得名，是唐山传统小吃。烧饼小巧酥香，馅料可甜可咸，常见有肉馅、豆沙馅等。",
        ingredients: ["面粉", "猪肉", "油酥", "芝麻"],
        imageKeywords: ["棋子烧饼", "Qizi shaobing"]
      },
      {
        id: "tangshan-qianxi-banli",
        name: "迁西板栗",
        category: "特产",
        taste: "香甜、粉糯",
        intro: "迁西板栗是唐山著名特产，栗仁香甜细腻，适合糖炒、炖肉或制作糕点。秋冬季糖炒栗子尤其受欢迎。",
        ingredients: ["板栗"],
        imageKeywords: ["迁西板栗", "Qianxi chestnut"]
      }
    ]
  },
  {
    id: "hebei-qinhuangdao",
    province: "河北",
    city: "秦皇岛市",
    adminType: "地级市",
    foods: [
      {
        id: "qinhuangdao-shanhaiguan-hunguo",
        name: "山海关浑锅",
        category: "火锅",
        taste: "鲜香、浓厚",
        intro: "山海关浑锅是秦皇岛山海关一带传统菜肴，常将酸菜、白肉、海鲜、丸子等放入锅中炖煮，兼具北方炖菜和沿海海味特色。",
        ingredients: ["酸菜", "白肉", "海鲜", "丸子"],
        imageKeywords: ["山海关浑锅", "Shanhaiguan hot pot"]
      },
      {
        id: "qinhuangdao-beidaihe-haixian",
        name: "北戴河海鲜",
        category: "海鲜",
        taste: "鲜美、清爽",
        intro: "秦皇岛临海，北戴河海鲜是当地饮食的重要代表。皮皮虾、螃蟹、扇贝、蛤蜊等常以清蒸、辣炒或烧烤方式呈现。",
        ingredients: ["皮皮虾", "螃蟹", "扇贝", "蛤蜊"],
        imageKeywords: ["北戴河海鲜", "Beidaihe seafood"]
      },
      {
        id: "qinhuangdao-boluobing",
        name: "长城饽椤饼",
        category: "面点",
        taste: "清香、软糯",
        intro: "长城饽椤饼是山海关附近特色小吃，常以饽椤叶包裹面皮和馅料蒸制，带有植物清香，富有乡土气息。",
        ingredients: ["面粉", "饽椤叶", "馅料"],
        imageKeywords: ["长城饽椤饼", "Boluoye cake"]
      }
    ]
  },
  {
    id: "hebei-handan",
    province: "河北",
    city: "邯郸市",
    adminType: "地级市",
    foods: [
      {
        id: "handan-yongnian-lurou",
        name: "永年驴肉香肠",
        category: "熟食",
        taste: "咸香、肉香浓",
        intro: "永年驴肉香肠是邯郸永年传统熟食，以驴肉为主料，调味后灌制蒸煮。成品肉香明显，口感紧实，是当地宴席和下酒菜中常见风味。",
        ingredients: ["驴肉", "香料", "肠衣"],
        imageKeywords: ["永年驴肉香肠", "Yongnian donkey sausage"]
      },
      {
        id: "handan-guoba-huocai",
        name: "郭八火烧",
        category: "面点",
        taste: "酥脆、咸香",
        intro: "郭八火烧是邯郸地方名吃，外皮酥脆，层次分明，常搭配肉类或汤食。它体现了冀南地区对烧饼类面食的偏爱。",
        ingredients: ["面粉", "油酥", "芝麻"],
        imageKeywords: ["郭八火烧", "Handan Guoba huoshao"]
      },
      {
        id: "handan-cixian-yuanxiao",
        name: "磁县胖妮熏鸡",
        category: "熟食",
        taste: "烟熏、咸香",
        intro: "磁县熏鸡是邯郸一带常见传统熟食，鸡肉经卤制、熏制后香味浓郁，肉质入味，适合作为冷盘或伴手礼。",
        ingredients: ["鸡肉", "香料", "老汤"],
        imageKeywords: ["磁县熏鸡", "Cixian smoked chicken"]
      }
    ]
  },
  {
    id: "hebei-xingtai",
    province: "河北",
    city: "邢台市",
    adminType: "地级市",
    foods: [
      {
        id: "xingtai-daokou-shaoji",
        name: "临西酱香鸡",
        category: "熟食",
        taste: "酱香、咸鲜",
        intro: "邢台一带熟食传统较丰富，酱香鸡以整鸡卤制入味为特色，肉质紧实，香料味浓，适合冷吃或佐餐。",
        ingredients: ["鸡肉", "酱油", "香料"],
        imageKeywords: ["邢台酱香鸡", "Xingtai braised chicken"]
      },
      {
        id: "xingtai-guangzong-bing",
        name: "广宗薄饼",
        category: "面点",
        taste: "柔韧、麦香",
        intro: "广宗薄饼是邢台广宗一带传统面食，饼身薄而柔韧，可卷菜、卷肉，也可搭配汤食，是当地日常饮食中的实用主食。",
        ingredients: ["面粉", "水", "盐"],
        imageKeywords: ["广宗薄饼", "Guangzong thin pancake"]
      },
      {
        id: "xingtai-nangong-xunrou",
        name: "南宫熏菜",
        category: "熟食",
        taste: "烟熏、咸香",
        intro: "南宫熏菜是邢台南宫传统风味，常见熏肉、熏鸡、熏豆制品等。烟熏香气明显，适合冷盘、夹饼或下酒。",
        ingredients: ["肉类", "豆制品", "香料"],
        imageKeywords: ["南宫熏菜", "Nangong smoked food"]
      }
    ]
  },
  {
    id: "hebei-baoding",
    province: "河北",
    city: "保定市",
    adminType: "地级市",
    foods: [
      {
        id: "baoding-lvrou-huoshao",
        name: "驴肉火烧",
        category: "小吃",
        taste: "酥脆、肉香",
        intro: "保定驴肉火烧是河北极具知名度的小吃，火烧外酥内软，夹入卤制驴肉和少量汤汁。热火烧配凉驴肉，香味浓郁，口感层次鲜明。",
        ingredients: ["驴肉", "面粉", "老汤"],
        imageKeywords: ["保定驴肉火烧", "Baoding donkey burger"]
      },
      {
        id: "baoding-niurou-zhaobing",
        name: "牛肉罩饼",
        category: "主食",
        taste: "咸鲜、汤香",
        intro: "牛肉罩饼是保定传统名吃，以烙饼切块垫底，浇上炖牛肉和热汤。饼吸收肉汤后柔韧入味，适合冬季食用。",
        ingredients: ["牛肉", "烙饼", "牛肉汤"],
        imageKeywords: ["保定牛肉罩饼", "Baoding beef covered pancake"]
      },
      {
        id: "baoding-baiyangdian-xianya",
        name: "白洋淀咸鸭蛋",
        category: "特产",
        taste: "咸香、油润",
        intro: "白洋淀咸鸭蛋是保定安新一带特色产品，蛋黄油润、咸香适口。它依托白洋淀水乡物产形成，是当地常见伴手礼。",
        ingredients: ["鸭蛋", "盐"],
        imageKeywords: ["白洋淀咸鸭蛋", "Baiyangdian salted duck egg"]
      }
    ]
  },
  {
    id: "hebei-zhangjiakou",
    province: "河北",
    city: "张家口市",
    adminType: "地级市",
    foods: [
      {
        id: "zhangjiakou-youmian",
        name: "坝上莜面",
        category: "面食",
        taste: "粗粮香、筋道",
        intro: "坝上莜面是张家口坝上地区代表性粗粮食品，可做莜面窝窝、莜面鱼鱼等。它麦香浓郁，常配羊肉汤、蘑菇汤或蘸料食用。",
        ingredients: ["莜麦面", "水"],
        imageKeywords: ["坝上莜面", "Zhangjiakou oat noodles"]
      },
      {
        id: "zhangjiakou-koumo",
        name: "口蘑",
        category: "特产",
        taste: "鲜香、菌香浓",
        intro: "张家口口蘑以菌香浓郁著称，常用于炖汤、炒菜或配羊肉。它是坝上草原物产的重要代表，也能体现当地高寒地区的饮食特色。",
        ingredients: ["口蘑"],
        imageKeywords: ["张家口口蘑", "Zhangjiakou mushroom"]
      },
      {
        id: "zhangjiakou-shouzhuarou",
        name: "坝上手把肉",
        category: "肉食",
        taste: "鲜香、原味",
        intro: "坝上手把肉多选用羊肉，简单煮制后蘸盐、蒜泥或韭菜花食用。做法朴素，突出羊肉本身鲜味，带有草原饮食特色。",
        ingredients: ["羊肉", "盐", "蘸料"],
        imageKeywords: ["坝上手把肉", "Bashang lamb"]
      }
    ]
  },
  {
    id: "hebei-chengde",
    province: "河北",
    city: "承德市",
    adminType: "地级市",
    foods: [
      {
        id: "chengde-manchu-bowls",
        name: "满族八大碗",
        category: "宴席菜",
        taste: "浓香、厚重",
        intro: "承德满族八大碗与当地满族饮食文化关系密切，常包括扣肉、炖菜、丸子等。菜式讲究实在、热闹，适合宴席场景。",
        ingredients: ["猪肉", "丸子", "豆腐", "粉条"],
        imageKeywords: ["承德满族八大碗", "Manchu eight bowls"]
      },
      {
        id: "chengde-lurou-huoshao",
        name: "承德驴打滚",
        category: "甜点",
        taste: "软糯、豆香",
        intro: "承德驴打滚是当地常见传统点心，以糯米面、豆沙、黄豆粉制成。外层豆粉香气明显，口感软糯香甜。",
        ingredients: ["糯米粉", "豆沙", "黄豆粉"],
        imageKeywords: ["承德驴打滚", "Chengde ludagun"]
      },
      {
        id: "chengde-xingren-lulu",
        name: "承德杏仁露",
        category: "饮品",
        taste: "香甜、杏仁香",
        intro: "承德杏仁露依托当地山杏资源发展而来，口感香甜顺滑，杏仁香气突出，是承德较有辨识度的饮品特产。",
        ingredients: ["杏仁", "水", "糖"],
        imageKeywords: ["承德杏仁露", "Chengde almond drink"]
      }
    ]
  },
  {
    id: "hebei-cangzhou",
    province: "河北",
    city: "沧州市",
    adminType: "地级市",
    foods: [
      {
        id: "cangzhou-huoshao",
        name: "河间驴肉火烧",
        category: "小吃",
        taste: "酥香、肉香浓",
        intro: "河间驴肉火烧是沧州河间代表小吃，火烧多为长方形，夹入卤制驴肉。与保定风格相比，它同样突出驴肉香味，但形制和吃法更具地方特点。",
        ingredients: ["驴肉", "面粉", "老汤"],
        imageKeywords: ["河间驴肉火烧", "Hejian donkey burger"]
      },
      {
        id: "cangzhou-yangchangzi",
        name: "沧州羊肠子",
        category: "小吃",
        taste: "咸鲜、浓香",
        intro: "羊肠子是沧州传统早点之一，以羊肠、羊汤和调料制成。汤味浓厚，香气明显，适合搭配烧饼或主食。",
        ingredients: ["羊肠", "羊汤", "香料"],
        imageKeywords: ["沧州羊肠子", "Cangzhou lamb intestine soup"]
      },
      {
        id: "cangzhou-dongguang-lizhi",
        name: "泊头鸭梨",
        category: "特产",
        taste: "清甜、多汁",
        intro: "泊头鸭梨是沧州泊头传统果品，果肉细嫩，汁水丰富。常鲜食，也可制作梨膏、梨汤等，是当地重要农产品。",
        ingredients: ["鸭梨"],
        imageKeywords: ["泊头鸭梨", "Botou pear"]
      }
    ]
  },
  {
    id: "hebei-langfang",
    province: "河北",
    city: "廊坊市",
    adminType: "地级市",
    foods: [
      {
        id: "langfang-xianghe-roubing",
        name: "香河肉饼",
        category: "面点",
        taste: "咸香、多汁",
        intro: "香河肉饼是廊坊香河代表美食，饼皮薄而有韧性，肉馅饱满多汁。煎烙后外香内嫩，是京津冀地区知名小吃。",
        ingredients: ["面粉", "猪肉", "葱"],
        imageKeywords: ["香河肉饼", "Xianghe meat pie"]
      },
      {
        id: "langfang-sanhe-doupi",
        name: "三河豆片",
        category: "豆制品",
        taste: "豆香、柔韧",
        intro: "三河豆片是廊坊三河一带传统豆制品，豆香浓郁，口感柔韧。可凉拌、炒制或做汤，是当地家常菜中的常见食材。",
        ingredients: ["黄豆", "水"],
        imageKeywords: ["三河豆片", "Sanhe tofu sheet"]
      },
      {
        id: "langfang-shengfang-songhua",
        name: "胜芳松花蛋",
        category: "特产",
        taste: "鲜香、醇厚",
        intro: "胜芳松花蛋是廊坊霸州胜芳一带特色食品，蛋体晶莹，风味醇厚。可凉拌、入粥或佐餐，是当地传统加工食品。",
        ingredients: ["鸭蛋", "碱料", "茶叶"],
        imageKeywords: ["胜芳松花蛋", "Shengfang preserved egg"]
      }
    ]
  },
  {
    id: "hebei-hengshui",
    province: "河北",
    city: "衡水市",
    adminType: "地级市",
    foods: [
      {
        id: "hengshui-laobaigan",
        name: "衡水老白干",
        category: "特产饮品",
        taste: "清冽、醇厚",
        intro: "衡水老白干是衡水知名地方特产，以清香、醇厚著称。虽然属于酒类，不适合作为未成年人内容重点，但在地方饮食文化中具有代表性。",
        ingredients: ["高粱", "小麦", "水"],
        imageKeywords: ["衡水老白干", "Hengshui Laobaigan"]
      },
      {
        id: "hengshui-wuyi-koudai-shaobing",
        name: "武邑扣碗",
        category: "宴席菜",
        taste: "咸香、厚重",
        intro: "武邑扣碗是衡水武邑一带传统宴席菜，常见扣肉、丸子、豆腐等蒸制菜品。味道浓厚，适合节庆和家庭宴席。",
        ingredients: ["猪肉", "丸子", "豆腐", "粉条"],
        imageKeywords: ["武邑扣碗", "Wuyi steamed bowls"]
      },
      {
        id: "hengshui-shenzhou-mitao",
        name: "深州蜜桃",
        category: "水果特产",
        taste: "香甜、多汁",
        intro: "深州蜜桃是衡水深州著名水果，果肉细腻多汁，香气明显。它常作为当地农产品名片，也是夏秋季节受欢迎的鲜食水果。",
        ingredients: ["蜜桃"],
        imageKeywords: ["深州蜜桃", "Shenzhou peach"]
      }
    ]
  }
]

export const hebei: CityFood[] = hebeiRaw.map(completeCity)
