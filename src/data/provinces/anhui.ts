import type { CityFood, Food } from "../types"

const province = "安徽"
const provinceId = "anhui"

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

function makeIntro(city: string, seed: FoodSeed) {
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。安徽饮食横跨皖中湖泊、皖南徽州山地、皖北平原、长江沿岸和淮河流域，既有徽菜重油、重色、重火功的传统，也有早点摊、茶馆、酒席、夜市和农家锅灶里形成的日常风味。许多菜点依靠本地水产、豆制品、米面、禽肉、腌腊、山珍、药食资源或酒文化来建立辨识度，味道往往朴实却有层次。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地物产、历史记忆、待客方式和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、商贸往来、民间节令和本地餐饮传统密切相关。${seed.history}经过餐馆、街头摊点、老字号、乡镇集市和家庭厨房的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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
    adminType: "地级市",
    foods: foods.map((food) => makeFood(id, city, food))
  }
}

export const anhui: CityFood[] = [
  makeCity("anhui-hefei", "合肥市", [
    {
      id: "anhui-hefei-luzhou-kaoya",
      name: "庐州烤鸭",
      englishName: "Luzhou Roast Duck",
      category: "名菜",
      taste: "皮香肉嫩、卤汁咸鲜、回味微甜",
      profile: "以肥嫩鸭子烤制后搭配卤汁食用，鸭皮油润，鸭肉细嫩，味道比北方烤鸭更偏温和鲜香，是合肥传统熟食和宴席中很有识别度的鸭馔",
      history: "庐州是合肥旧称，庐州烤鸭承接本地食鸭传统和城市熟食店技艺，长期在老字号与街头熟食铺中流传。",
      recommendedSeason: "四季皆宜，秋冬热食更香",
      ingredients: ["鸭肉", "卤汁", "葱姜", "麦芽糖"],
      imageKeywords: ["庐州烤鸭", "Luzhou roast duck"]
    },
    {
      id: "anhui-hefei-lihongzhang-zahui",
      name: "李鸿章杂烩",
      englishName: "Li Hongzhang Hodgepodge",
      category: "宴席菜",
      taste: "汤汁醇厚、配料丰盛、咸鲜浓郁",
      profile: "以鸡肉、海参、鱼肚、火腿、笋片等多种食材烩制，汤汁厚而不浊，菜品层次丰富，是合肥宴席上很具故事性的传统菜",
      history: "李鸿章杂烩常与晚清名臣李鸿章的宴饮传说相连，后来被合肥餐饮界整理为地方名菜。",
      recommendedSeason: "秋冬宴席最佳，节庆聚餐常见",
      ingredients: ["鸡肉", "海参", "火腿", "笋片"],
      imageKeywords: ["李鸿章杂烩", "Li Hongzhang hodgepodge"]
    },
    {
      id: "anhui-hefei-caocaoji",
      name: "曹操鸡",
      englishName: "Cao Cao Chicken",
      category: "名菜",
      taste: "药香微润、鸡肉酥嫩、咸鲜醇厚",
      profile: "以整鸡配药材和香料卤煮或焖制，鸡肉软烂入味，香气复合，常带有滋补意味，是合肥传统名菜中历史故事色彩较浓的一道",
      history: "曹操鸡借三国人物传说增强地方记忆，现代做法多由餐馆和熟食店规范，成为合肥特色菜之一。",
      recommendedSeason: "秋冬最佳，滋补宴席常见",
      ingredients: ["土鸡", "党参", "黄芪", "葱姜"],
      imageKeywords: ["合肥曹操鸡", "Cao Cao chicken"]
    },
    {
      id: "anhui-hefei-sanhe-mijiao",
      name: "三河米饺",
      englishName: "Sanhe Rice Dumplings",
      category: "小吃",
      taste: "外皮酥脆、馅心咸香、米香明显",
      profile: "以籼米粉制皮，包入肉馅、豆干、虾米或蔬菜馅后油炸，外壳金黄酥香，内馅鲜咸，是三河古镇最有代表性的小吃",
      history: "三河米饺依托水乡古镇米食传统和集市小吃文化，因旅游传播成为合肥周边特色名点。",
      recommendedSeason: "四季皆宜，刚炸出锅最佳",
      ingredients: ["籼米粉", "猪肉", "豆干", "虾米"],
      imageKeywords: ["三河米饺", "Sanhe rice dumplings"]
    },
    {
      id: "anhui-hefei-wushan-gonge",
      name: "吴山贡鹅",
      englishName: "Wushan Tribute Goose",
      category: "名菜",
      taste: "卤香浓郁、鹅肉紧实、咸鲜回甘",
      profile: "以鹅肉经卤制而成，皮肉紧实，卤味深入，适合冷切或热食，是合肥长丰吴山一带很有名气的传统卤味",
      history: "吴山贡鹅带有贡品传说和地方卤鹅技艺积累，长期出现在合肥熟食市场和节庆餐桌上。",
      recommendedSeason: "秋冬最佳，年节馈赠常见",
      ingredients: ["鹅肉", "卤料", "八角", "桂皮"],
      imageKeywords: ["吴山贡鹅", "Wushan tribute goose"]
    },
    {
      id: "anhui-hefei-yayou-shaobing",
      name: "鸭油烧饼",
      englishName: "Duck Fat Shaobing",
      category: "面点",
      taste: "层层酥香、鸭油浓郁、咸香耐嚼",
      profile: "以面粉加鸭油制酥，烘烤后外皮酥脆、内里层次分明，常与鸭汤、鸭血粉丝或熟食搭配，是合肥早点和小吃场景中的香口选择",
      history: "鸭油烧饼与江淮地区食鸭传统和烧饼摊点文化相连，廉价耐饱又香气突出。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["面粉", "鸭油", "芝麻", "盐"],
      imageKeywords: ["合肥鸭油烧饼", "duck fat shaobing"]
    },
    {
      id: "anhui-hefei-longxia",
      name: "合肥龙虾",
      englishName: "Hefei Crayfish",
      category: "河鲜",
      taste: "麻辣鲜香、虾肉弹嫩、夜市风味浓",
      profile: "以小龙虾配蒜蓉、麻辣、十三香等口味烧制，汤汁浓郁，适合夜宵聚餐，是合肥夏季餐饮中人气很高的风味",
      history: "合肥龙虾随小龙虾养殖、夜市经济和城市餐饮发展兴起，逐渐成为夏夜社交型美食。",
      recommendedSeason: "夏季最佳，五月至八月最热闹",
      ingredients: ["小龙虾", "蒜", "辣椒", "香料"],
      imageKeywords: ["合肥龙虾", "Hefei crayfish"]
    },
    {
      id: "anhui-hefei-baogong-yu",
      name: "包公鱼",
      englishName: "Bao Gong Fish",
      category: "名菜",
      taste: "鱼肉细嫩、汤汁鲜醇、口味清雅",
      profile: "以合肥包河一带鱼类为主，常以清蒸、红烧或炖煮方式呈现，借包公文化形成地方记忆，是合肥传统名菜体系中的文化菜",
      history: "包公鱼依托合肥包公文化、包河水域和地方餐馆叙事，被赋予清正廉洁的文化寓意。",
      recommendedSeason: "春秋鱼鲜时最佳",
      ingredients: ["鲜鱼", "葱姜", "黄酒", "高汤"],
      imageKeywords: ["合肥包公鱼", "Bao Gong fish"]
    }
  ]),
  makeCity("anhui-wuhu", "芜湖市", [
    {
      id: "anhui-wuhu-xiazimen",
      name: "芜湖虾籽面",
      englishName: "Wuhu Shrimp Roe Noodles",
      category: "面食",
      taste: "面条筋道、虾籽鲜香、汤味清醇",
      profile: "以细面配虾籽、酱油和高汤，虾籽带来明显海河鲜香，面条爽滑，是芜湖老城早点和面馆中的经典味道",
      history: "芜湖地处长江水运要地，虾籽面结合江鲜物产和码头面馆文化，形成小而精的地方面食。",
      recommendedSeason: "四季皆宜，清晨热汤面最佳",
      ingredients: ["面条", "虾籽", "高汤", "酱油"],
      imageKeywords: ["芜湖虾籽面", "Wuhu shrimp roe noodles"]
    },
    {
      id: "anhui-wuhu-wuwei-banya",
      name: "无为板鸭",
      englishName: "Wuwei Smoked Duck",
      category: "名菜",
      taste: "烟香卤香、鸭肉紧实、咸鲜入味",
      profile: "以鸭子经腌制、熏制和卤煮而成，皮色油亮，肉质紧实，香味复合，是芜湖无为地区最有名气的传统鸭馔",
      history: "无为板鸭制作历史悠久，结合熏制和卤制技艺，长期作为地方熟食和节礼流传。",
      recommendedSeason: "秋冬最佳，年节馈赠常见",
      ingredients: ["鸭肉", "香料", "盐", "茶叶或木屑"],
      imageKeywords: ["无为板鸭", "Wuwei smoked duck"]
    },
    {
      id: "anhui-wuhu-xiaolong-tangbao",
      name: "芜湖小笼汤包",
      englishName: "Wuhu Soup Dumplings",
      category: "面点",
      taste: "皮薄汤多、肉馅鲜嫩、口感柔润",
      profile: "以薄皮包入鲜肉和皮冻，蒸熟后汤汁充盈，入口先吸汤再吃馅，是芜湖早点铺和点心店中很受欢迎的面点",
      history: "芜湖小笼汤包吸收江南汤包技艺，又在本地早茶和早点场景中形成稳定消费。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["面粉", "猪肉", "皮冻", "葱姜"],
      imageKeywords: ["芜湖小笼汤包", "Wuhu soup dumplings"]
    },
    {
      id: "anhui-wuhu-yijiang-yangrou",
      name: "弋江羊肉",
      englishName: "Yijiang Mutton",
      category: "名菜",
      taste: "羊香醇厚、汤汁鲜美、肉质酥嫩",
      profile: "以羊肉炖煮、红烧或煲汤，常配萝卜、粉丝和香料，肉味浓而不燥，是芜湖江南与皖中口味交汇的冬令菜",
      history: "弋江羊肉与芜湖本地乡镇饮食和冬季进补习惯有关，常在羊肉馆和家庭聚餐中出现。",
      recommendedSeason: "冬季最佳，立冬后最受欢迎",
      ingredients: ["羊肉", "萝卜", "粉丝", "葱姜"],
      imageKeywords: ["弋江羊肉", "Yijiang mutton"]
    },
    {
      id: "anhui-wuhu-chidou-jiuniang",
      name: "芜湖赤豆酒酿",
      englishName: "Wuhu Red Bean Fermented Rice",
      category: "甜点",
      taste: "甜润软糯、酒香轻柔、豆香温和",
      profile: "以赤豆、酒酿和小圆子或糯米制成，汤羹温润，甜味柔和，是芜湖街头甜品和饭后小食中的传统选择",
      history: "赤豆酒酿结合江南甜羹与米酒发酵传统，长期在芜湖小吃店和家庭厨房中流行。",
      recommendedSeason: "秋冬热食最佳，四季可作甜品",
      ingredients: ["赤豆", "酒酿", "糯米圆子", "白糖"],
      imageKeywords: ["芜湖赤豆酒酿", "Wuhu red bean fermented rice"]
    }
  ]),
  makeCity("anhui-bengbu", "蚌埠市", [
    {
      id: "anhui-bengbu-shaobing-liji",
      name: "蚌埠烧饼夹里脊",
      englishName: "Bengbu Shaobing with Pork Tenderloin",
      category: "小吃",
      taste: "烧饼酥香、里脊鲜嫩、酱辣开胃",
      profile: "以烤热烧饼夹入炸里脊、蔬菜和酱料，外脆里嫩，香辣有层次，是蚌埠街头早餐和夜宵都常见的高人气小吃",
      history: "烧饼夹里脊随蚌埠学校周边、夜市和小吃摊发展走红，成为年轻人记忆很深的城市味道。",
      recommendedSeason: "四季皆宜，现炸现夹最佳",
      ingredients: ["烧饼", "猪里脊", "辣酱", "生菜"],
      imageKeywords: ["蚌埠烧饼夹里脊", "Bengbu shaobing pork tenderloin"]
    },
    {
      id: "anhui-bengbu-hugou-shaobing",
      name: "湖沟烧饼",
      englishName: "Hugou Shaobing",
      category: "面点",
      taste: "外焦里软、麦香浓郁、咸香耐嚼",
      profile: "以面粉发酵后贴炉烘烤，饼面焦香，内部柔韧，可单吃也可夹肉夹菜，是蚌埠固镇湖沟地区的传统面点",
      history: "湖沟烧饼来自乡镇炉烤面食传统，因制作朴实、耐饱便携而长期在集市和早点摊流传。",
      recommendedSeason: "四季皆宜，清晨出炉最佳",
      ingredients: ["面粉", "芝麻", "盐", "酵母"],
      imageKeywords: ["湖沟烧饼", "Hugou shaobing"]
    },
    {
      id: "anhui-bengbu-tuohu-pangxie",
      name: "沱湖螃蟹",
      englishName: "Tuohu Lake Crab",
      category: "河鲜",
      taste: "蟹肉鲜甜、蟹黄丰厚、湖味清美",
      profile: "以沱湖出产螃蟹清蒸或红烧，蟹肉细甜，蟹黄油润，是蚌埠湖区最具代表性的水产美食",
      history: "沱湖螃蟹依托五河县沱湖水域和养殖传统，秋季食蟹逐渐形成地方餐饮品牌。",
      recommendedSeason: "秋季最佳，蟹肥时最鲜美",
      ingredients: ["螃蟹", "姜", "香醋", "黄酒"],
      imageKeywords: ["沱湖螃蟹", "Tuohu Lake crab"]
    },
    {
      id: "anhui-bengbu-huaiyuan-shiliu-yan",
      name: "怀远石榴宴",
      englishName: "Huaiyuan Pomegranate Banquet",
      category: "宴席菜",
      taste: "果香清甜、酸甜开胃、菜式清爽",
      profile: "以怀远石榴入菜、入甜品或作宴席点缀，常与肉菜、凉菜、甜羹结合，酸甜果香突出，是当地农产特产的餐桌化呈现",
      history: "怀远石榴种植历史较久，石榴宴随着特色农产品推广和乡村旅游发展而形成。",
      recommendedSeason: "秋季石榴成熟时最佳",
      ingredients: ["怀远石榴", "鸡肉", "莲藕", "蜂蜜"],
      imageKeywords: ["怀远石榴宴", "Huaiyuan pomegranate banquet"]
    },
    {
      id: "anhui-bengbu-maxiajie-longxia",
      name: "蚌埠蚂虾街小龙虾",
      englishName: "Bengbu Maxiajie Crayfish",
      category: "河鲜",
      taste: "麻辣鲜香、虾肉紧实、夜市气息浓",
      profile: "以小龙虾配多种香料烧制，蒜蓉、麻辣和十三香口味常见，因蚂虾街夜宵氛围而具有鲜明城市记忆",
      history: "蚂虾街小龙虾随蚌埠夜市餐饮兴起而走红，集中体现了城市夏夜聚餐文化。",
      recommendedSeason: "夏季最佳，夜宵时段最热闹",
      ingredients: ["小龙虾", "蒜", "辣椒", "十三香"],
      imageKeywords: ["蚌埠蚂虾街小龙虾", "Bengbu Maxiajie crayfish"]
    }
  ]),
  makeCity("anhui-huainan", "淮南市", [
    {
      id: "anhui-huainan-niuroutang",
      name: "淮南牛肉汤",
      englishName: "Huainan Beef Soup",
      category: "汤羹",
      taste: "汤鲜微辣、牛肉香浓、粉丝爽滑",
      profile: "以牛骨汤为底，加入牛肉片、粉丝、豆皮和辣油，汤味浓而不腻，是淮南最具全国知名度的早餐和正餐美食",
      history: "淮南牛肉汤依托皖北牛羊肉饮食、矿区城市早点文化和餐饮连锁传播，成为安徽小吃代表。",
      recommendedSeason: "四季皆宜，冬季热汤最暖身",
      ingredients: ["牛肉", "牛骨汤", "粉丝", "豆皮"],
      imageKeywords: ["淮南牛肉汤", "Huainan beef soup"]
    },
    {
      id: "anhui-huainan-bagongshan-doufu",
      name: "八公山豆腐",
      englishName: "Bagongshan Tofu",
      category: "特产",
      taste: "豆香细腻、质地嫩滑、清鲜温和",
      profile: "以八公山一带豆腐最具名气，豆香纯正，适合红烧、炖汤、煎炸或入宴，是淮南豆腐文化的核心食材",
      history: "八公山豆腐常与淮南王刘安和豆腐起源传说相连，地方豆制品技艺让它成为城市名片。",
      recommendedSeason: "四季皆宜，春秋清淡烹调最佳",
      ingredients: ["黄豆", "石膏或卤水", "清水"],
      imageKeywords: ["八公山豆腐", "Bagongshan tofu"]
    },
    {
      id: "anhui-huainan-shouxian-dajiujia",
      name: "寿县大救驾",
      englishName: "Shouxian Dajiujia Pastry",
      category: "甜点",
      taste: "酥皮层叠、甜香细腻、入口松化",
      profile: "以油酥皮包入糖馅或果仁馅烘烤，外层酥松，内馅甜润，是寿县传统点心中名字最有故事感的一种",
      history: "大救驾常与赵匡胤相关民间传说相连，寿县糕点铺长期制作，使其成为地方伴手礼。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["面粉", "猪油", "白糖", "芝麻"],
      imageKeywords: ["寿县大救驾", "Shouxian Dajiujia pastry"]
    },
    {
      id: "anhui-huainan-yangroutang",
      name: "淮南羊肉汤",
      englishName: "Huainan Mutton Soup",
      category: "汤羹",
      taste: "汤白鲜浓、羊肉酥嫩、胡椒暖胃",
      profile: "以羊骨和羊肉慢熬成汤，配粉丝、香菜和辣油，汤色乳白，肉香明显，是淮南冬季餐桌和早市中的暖身选择",
      history: "淮南羊肉汤承接皖北羊肉汤传统，与本地早市、集镇和冬令进补习惯密切相关。",
      recommendedSeason: "冬季最佳，寒冷清晨尤其适合",
      ingredients: ["羊肉", "羊骨", "粉丝", "香菜"],
      imageKeywords: ["淮南羊肉汤", "Huainan mutton soup"]
    },
    {
      id: "anhui-huainan-jiaoganghu-yuyan",
      name: "焦岗湖鱼宴",
      englishName: "Jiaogang Lake Fish Banquet",
      category: "宴席菜",
      taste: "湖鲜清甜、菜式丰富、汤味鲜醇",
      profile: "以焦岗湖鱼虾蟹等水产组成宴席，可清蒸、红烧、炖汤或做鱼丸，突出湖区鲜味，是淮南水乡餐饮代表",
      history: "焦岗湖鱼宴依托湖区渔业、湿地旅游和农家乐餐饮发展，逐渐形成地方品牌。",
      recommendedSeason: "春秋最佳，秋季鱼蟹更肥美",
      ingredients: ["湖鱼", "河虾", "螃蟹", "豆腐"],
      imageKeywords: ["焦岗湖鱼宴", "Jiaogang Lake fish banquet"]
    }
  ]),
  makeCity("anhui-maanshan", "马鞍山市", [
    {
      id: "anhui-maanshan-dangtu-daroumian",
      name: "当涂大肉面",
      englishName: "Dangtu Pork Noodles",
      category: "面食",
      taste: "面条筋道、肉块酥烂、汤汁浓香",
      profile: "以面条搭配大块红烧肉或卤肉，汤汁酱香，肉质软烂，分量实在，是当涂和马鞍山地区很有饱腹感的地方面",
      history: "当涂大肉面来自本地面馆和集镇饮食，适合工商业城市快节奏又讲究实惠的用餐场景。",
      recommendedSeason: "四季皆宜，秋冬热食更满足",
      ingredients: ["面条", "猪肉", "酱油", "青菜"],
      imageKeywords: ["当涂大肉面", "Dangtu pork noodles"]
    },
    {
      id: "anhui-maanshan-caishiji-chagan",
      name: "采石矶茶干",
      englishName: "Caishiji Dried Tofu",
      category: "特产",
      taste: "豆香浓郁、咸甜适口、质地紧实",
      profile: "以豆腐干经卤制和压制而成，口感紧实，咸香中带微甜，可佐茶、佐酒或入菜，是采石矶一带的传统豆制品",
      history: "采石矶茶干依托长江名胜、豆制品作坊和码头茶食文化，逐渐成为马鞍山伴手礼。",
      recommendedSeason: "四季皆宜，春秋佐茶最佳",
      ingredients: ["黄豆", "酱油", "香料", "白糖"],
      imageKeywords: ["采石矶茶干", "Caishiji dried tofu"]
    },
    {
      id: "anhui-maanshan-hanshan-laoetang",
      name: "含山老鹅汤",
      englishName: "Hanshan Old Goose Soup",
      category: "汤羹",
      taste: "汤白鲜醇、鹅肉酥嫩、香气温润",
      profile: "以老鹅慢炖成汤，常配粉丝、豆腐或蔬菜，汤味浓厚，肉质耐嚼，是含山地区冬令滋补和家宴中的代表",
      history: "含山老鹅汤与皖中乡村养鹅传统、冬季进补和农家宴席习惯有关，常见于鹅汤馆。",
      recommendedSeason: "冬季最佳，立冬后最受欢迎",
      ingredients: ["老鹅", "粉丝", "豆腐", "葱姜"],
      imageKeywords: ["含山老鹅汤", "Hanshan old goose soup"]
    },
    {
      id: "anhui-maanshan-hexian-zhamaque",
      name: "和县炸麻雀",
      englishName: "Hexian Fried Sparrow-Style Snack",
      category: "传统小吃",
      taste: "外酥里嫩、椒盐香浓、咸香下酒",
      profile: "这是和县传统名目中较有地方记忆的一类小吃，现代餐饮呈现更强调合规食材和替代做法，通常以小禽类或相近风味复刻酥炸口感",
      history: "和县炸麻雀作为地方老味道名称保留在饮食记忆中，随着现代食材规范变化，更多成为传统风味和烹调技法的文化指代。",
      recommendedSeason: "秋冬热食较适合，聚餐小酌常见",
      ingredients: ["合规禽肉", "面糊", "椒盐", "香料"],
      imageKeywords: ["和县炸麻雀", "Hexian fried sparrow style snack"]
    },
    {
      id: "anhui-maanshan-jiangxian",
      name: "马鞍山江鲜",
      englishName: "Maanshan Yangtze River Freshwater Delicacies",
      category: "河鲜",
      taste: "江鲜清甜、肉质细嫩、做法多样",
      profile: "依托长江沿岸水产，常以鱼、虾、蟹等江鲜清蒸、红烧、炖汤或干烧，强调鲜活和火候，是马鞍山沿江餐饮的重要组成",
      history: "马鞍山江鲜与长江渔业、码头饮食和沿江饭馆传统相连，形成因季节而变化的水产餐桌。",
      recommendedSeason: "春秋最佳，江鲜肥美时最适合",
      ingredients: ["江鱼", "河虾", "螃蟹", "葱姜"],
      imageKeywords: ["马鞍山江鲜", "Maanshan Yangtze river fish"]
    }
  ]),
  makeCity("anhui-huaibei", "淮北市", [
    {
      id: "anhui-huaibei-kouzijiao-jiuwenhua-cai",
      name: "濉溪口子窖酒文化菜",
      englishName: "Suixi Kouzijiao Wine Cuisine",
      category: "宴席菜",
      taste: "酒香醇厚、咸鲜浓郁、菜式丰盛",
      profile: "围绕口子窖白酒文化形成的宴席菜组合，常以酒香入味或配佐酒菜，肉菜、凉菜和汤菜兼具，体现淮北酒乡待客风格",
      history: "濉溪口子窖酒文化历史悠久，地方餐饮将酒香调味、宴席礼仪和皖北菜肴结合，形成具有地域标签的餐桌体验。",
      recommendedSeason: "秋冬宴席最佳，节庆聚餐常见",
      ingredients: ["口子窖酒", "猪肉", "鸡肉", "香料"],
      imageKeywords: ["濉溪口子窖酒文化菜", "Suixi Kouzijiao wine cuisine"]
    },
    {
      id: "anhui-huaibei-tangmian",
      name: "淮北烫面",
      englishName: "Huaibei Hot-Water Dough Noodles",
      category: "面食",
      taste: "面香柔韧、口感温润、家常味足",
      profile: "以热水和面制成面食，可做面条、饼或蒸制点心，口感比普通冷水面更柔韧，是淮北家庭和早点摊中常见的面食基础",
      history: "淮北烫面承接皖北小麦主食传统，适应家常快做和集市售卖需求，形成朴素耐吃的地方味道。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["面粉", "热水", "盐", "葱花"],
      imageKeywords: ["淮北烫面", "Huaibei hot water dough noodles"]
    },
    {
      id: "anhui-huaibei-linhuan-peirurou",
      name: "临涣培乳肉",
      englishName: "Linhuan Fermented Bean Curd Pork",
      category: "名菜",
      taste: "乳香浓郁、肉质酥烂、咸鲜回甜",
      profile: "以猪肉搭配腐乳或地方培乳调味蒸烧，肉香与乳香结合，口感软糯，是临涣古镇茶馆和家宴中有地方特色的肉菜",
      history: "临涣培乳肉与古镇茶馆文化、豆制品发酵和乡土宴席习惯有关，味道带有浓厚皖北记忆。",
      recommendedSeason: "秋冬最佳，配茶配饭都适合",
      ingredients: ["五花肉", "腐乳", "酱油", "葱姜"],
      imageKeywords: ["临涣培乳肉", "Linhuan fermented bean curd pork"]
    },
    {
      id: "anhui-huaibei-yangroutang",
      name: "淮北羊肉汤",
      englishName: "Huaibei Mutton Soup",
      category: "汤羹",
      taste: "汤白味浓、羊肉鲜香、胡椒暖胃",
      profile: "以羊骨和羊肉熬成白汤，配香菜、辣油和烧饼，汤味浓而有力，是淮北冬季早市和街头餐馆的暖身美食",
      history: "淮北羊肉汤承接皖北、鲁南一带羊肉汤传统，适合煤城和集镇冬日饮食需求。",
      recommendedSeason: "冬季最佳，寒冷清晨最受欢迎",
      ingredients: ["羊肉", "羊骨", "香菜", "胡椒"],
      imageKeywords: ["淮北羊肉汤", "Huaibei mutton soup"]
    },
    {
      id: "anhui-huaibei-suixi-youcha",
      name: "濉溪油茶",
      englishName: "Suixi Youcha",
      category: "早点",
      taste: "咸香浓稠、谷香油润、暖胃耐饱",
      profile: "以面粉、芝麻、花生、油和香料炒制后冲煮成糊，口感浓稠，常配馓子或烧饼，是濉溪一带传统早餐",
      history: "濉溪油茶来自皖北民间早餐和集市饮食，便于快速补充热量，长期服务于早起劳作人群。",
      recommendedSeason: "秋冬最佳，清晨热饮最暖",
      ingredients: ["面粉", "芝麻", "花生", "馓子"],
      imageKeywords: ["濉溪油茶", "Suixi youcha"]
    }
  ]),
  makeCity("anhui-tongling", "铜陵市", [
    {
      id: "anhui-tongling-baijiang",
      name: "铜陵白姜",
      englishName: "Tongling White Ginger",
      category: "特产",
      taste: "姜香清脆、辛味柔和、回味微甜",
      profile: "以铜陵白姜鲜嫩脆爽著称，可腌渍、入菜或制成姜糖，辛辣感相对温和，是当地最具代表性的农产特产",
      history: "铜陵白姜种植历史较久，因色白、皮薄、肉嫩而成名，常用于地方菜和伴手礼开发。",
      recommendedSeason: "夏秋鲜姜上市时最佳",
      ingredients: ["白姜", "盐", "白糖", "米醋"],
      imageKeywords: ["铜陵白姜", "Tongling white ginger"]
    },
    {
      id: "anhui-tongling-sutang",
      name: "铜陵酥糖",
      englishName: "Tongling Crispy Candy",
      category: "甜点",
      taste: "酥松香甜、芝麻花生香浓、入口易化",
      profile: "以芝麻、花生、麦芽糖和白糖制成，口感酥松，甜香不腻，是铜陵传统糕糖和节庆馈赠食品",
      history: "铜陵酥糖与地方糕点作坊和年节礼俗相关，因便于保存和馈赠而长期流行。",
      recommendedSeason: "秋冬最佳，春节前后常见",
      ingredients: ["芝麻", "花生", "麦芽糖", "白糖"],
      imageKeywords: ["铜陵酥糖", "Tongling crispy candy"]
    },
    {
      id: "anhui-tongling-shunan-sutang",
      name: "顺安酥糖",
      englishName: "Shunan Crispy Candy",
      category: "甜点",
      taste: "酥脆细腻、香甜浓郁、层次松散",
      profile: "以顺安地区传统糖点技艺制作，常用芝麻、花生和糖浆反复折叠成酥，入口香酥，是铜陵乡镇糕糖代表",
      history: "顺安酥糖源于地方糖坊手艺，年节赶集和走亲访友场景让它成为乡土伴手礼。",
      recommendedSeason: "秋冬和春节最佳",
      ingredients: ["白糖", "芝麻", "花生", "麦芽糖"],
      imageKeywords: ["顺安酥糖", "Shunan crispy candy"]
    },
    {
      id: "anhui-tongling-datong-chagan",
      name: "大通茶干",
      englishName: "Datong Dried Tofu",
      category: "特产",
      taste: "豆香紧实、卤味咸鲜、嚼劲明显",
      profile: "以豆腐干经卤制压制而成，适合佐茶、佐酒或入菜，豆香和卤香结合，是铜陵大通古镇传统豆制品",
      history: "大通茶干与长江古镇商贸、茶食文化和豆腐作坊传统有关，常作为地方小吃和伴手礼。",
      recommendedSeason: "四季皆宜，春秋佐茶最佳",
      ingredients: ["黄豆", "酱油", "香料", "盐"],
      imageKeywords: ["大通茶干", "Datong dried tofu"]
    },
    {
      id: "anhui-tongling-jiangxian",
      name: "铜陵江鲜",
      englishName: "Tongling Yangtze River Freshwater Delicacies",
      category: "河鲜",
      taste: "江鲜清甜、肉质细嫩、汤味鲜美",
      profile: "依托长江铜陵段水产，鱼、虾、蟹等常以清蒸、红烧、炖汤呈现，强调鲜活和时令，是沿江城市餐桌的重要风味",
      history: "铜陵江鲜与长江渔业、码头饮食和沿江饭馆传统相连，随季节变化形成不同水产菜式。",
      recommendedSeason: "春秋最佳，江鲜肥美时最适合",
      ingredients: ["江鱼", "河虾", "螃蟹", "葱姜"],
      imageKeywords: ["铜陵江鲜", "Tongling Yangtze river fish"]
    }
  ]),
  makeCity("anhui-anqing", "安庆市", [
    {
      id: "anhui-anqing-jiangmao-shuijiao",
      name: "江毛水饺",
      englishName: "Jiangmao Dumplings",
      category: "小吃",
      taste: "皮薄馅嫩、汤鲜味美、咸鲜适口",
      profile: "以薄皮包入鲜肉馅，煮熟后配汤食用，馅心细嫩多汁，是安庆老字号小吃中很有代表性的水饺",
      history: "江毛水饺由安庆老字号发展成名，承载了老城早点和小吃店的城市记忆。",
      recommendedSeason: "四季皆宜，清晨和夜宵都适合",
      ingredients: ["面粉", "猪肉", "葱姜", "高汤"],
      imageKeywords: ["安庆江毛水饺", "Jiangmao dumplings"]
    },
    {
      id: "anhui-anqing-shanfen-yuanzi-shaorou",
      name: "山粉圆子烧肉",
      englishName: "Sweet Potato Starch Balls with Braised Pork",
      category: "名菜",
      taste: "圆子筋韧、肉香浓郁、酱汁厚重",
      profile: "以山粉圆子与红烧肉同烧，圆子吸收肉汁后弹韧入味，猪肉酥烂，是安庆及皖西南地区乡土宴席中的经典菜",
      history: "山粉圆子烧肉来自山区番薯粉利用和年节待客传统，常在农家酒席和家庭团圆饭中出现。",
      recommendedSeason: "秋冬最佳，春节家宴常见",
      ingredients: ["山粉圆子", "五花肉", "酱油", "葱姜"],
      imageKeywords: ["山粉圆子烧肉", "sweet potato starch balls braised pork"]
    },
    {
      id: "anhui-anqing-huaining-gonggao",
      name: "怀宁贡糕",
      englishName: "Huaining Tribute Cake",
      category: "甜点",
      taste: "糕体细腻、甜香温和、入口绵软",
      profile: "以糯米粉、白糖、芝麻或桂花等制成，糕体洁白细腻，切片整齐，是怀宁传统糕点和安庆伴手礼",
      history: "怀宁贡糕带有贡品传说和地方糕点作坊技艺，常在年节、婚庆和馈赠场景中出现。",
      recommendedSeason: "春节前后最应景，四季可作茶点",
      ingredients: ["糯米粉", "白糖", "芝麻", "桂花"],
      imageKeywords: ["怀宁贡糕", "Huaining tribute cake"]
    },
    {
      id: "anhui-anqing-tongcheng-shuiwan",
      name: "桐城水碗",
      englishName: "Tongcheng Shuiwan Banquet Bowls",
      category: "宴席菜",
      taste: "汤菜丰盛、咸鲜温润、乡土味浓",
      profile: "以多道蒸碗、汤碗和烩菜组合成席，常见肉丸、酥肉、豆腐、粉丝等，讲究热气腾腾和待客丰盛",
      history: "桐城水碗与皖西南乡村宴席、宗族聚会和年节待客传统有关，体现地方礼俗。",
      recommendedSeason: "秋冬和年节宴席最佳",
      ingredients: ["猪肉", "豆腐", "粉丝", "肉丸"],
      imageKeywords: ["桐城水碗", "Tongcheng Shuiwan banquet bowls"]
    },
    {
      id: "anhui-anqing-huntun",
      name: "安庆馄饨",
      englishName: "Anqing Wontons",
      category: "小吃",
      taste: "汤清味鲜、皮滑馅嫩、口感轻盈",
      profile: "以薄皮包入鲜肉馅，汤中常加葱花、虾皮、紫菜或胡椒，清爽热乎，是安庆早餐和夜宵里的常见选择",
      history: "安庆馄饨承接江淮小吃传统，老城小店和早点摊让它成为平民化的日常味道。",
      recommendedSeason: "四季皆宜，秋冬热汤最佳",
      ingredients: ["馄饨皮", "猪肉", "虾皮", "葱花"],
      imageKeywords: ["安庆馄饨", "Anqing wontons"]
    }
  ]),
  makeCity("anhui-huangshan", "黄山市", [
    {
      id: "anhui-huangshan-chouguiyu",
      name: "臭鳜鱼",
      englishName: "Fermented Mandarin Fish",
      category: "名菜",
      taste: "闻臭吃香、肉质紧实、酱香浓郁",
      profile: "以鳜鱼轻度腌制发酵后红烧，鱼肉蒜瓣状，香气独特，入口鲜咸，是徽菜中最具代表性的名菜之一",
      history: "臭鳜鱼源于徽州山区运输保鲜与腌制经验，后来被徽菜馆标准化，成为黄山餐桌的核心名片。",
      recommendedSeason: "四季皆宜，秋冬红烧最香",
      ingredients: ["鳜鱼", "盐", "姜蒜", "辣椒"],
      imageKeywords: ["黄山臭鳜鱼", "fermented mandarin fish"]
    },
    {
      id: "anhui-huangshan-maodoufu",
      name: "毛豆腐",
      englishName: "Hairy Tofu",
      category: "小吃",
      taste: "外焦内嫩、豆香浓郁、发酵香独特",
      profile: "以豆腐自然发酵长出细密白色菌丝后煎炸或红烧，口感外脆内嫩，常配辣酱，是徽州地区很有辨识度的发酵豆制品",
      history: "毛豆腐体现徽州山区豆制品发酵和保存智慧，街头摊点与徽菜馆都常见。",
      recommendedSeason: "秋冬热食最佳，四季可尝",
      ingredients: ["豆腐", "辣酱", "葱", "食用油"],
      imageKeywords: ["徽州毛豆腐", "hairy tofu"]
    },
    {
      id: "anhui-huangshan-shaobing",
      name: "黄山烧饼",
      englishName: "Huangshan Sesame Flatbread",
      category: "面点",
      taste: "酥脆咸香、梅干菜香浓、便携耐嚼",
      profile: "以小圆饼包入梅干菜肉馅烘烤，外壳酥脆，馅心咸香，是黄山游客常买的传统点心和伴手礼",
      history: "黄山烧饼承接徽州炉烤点心传统，因适合旅途携带和馈赠而广泛传播。",
      recommendedSeason: "四季皆宜，刚烤出炉最佳",
      ingredients: ["面粉", "梅干菜", "猪肉", "芝麻"],
      imageKeywords: ["黄山烧饼", "Huangshan sesame flatbread"]
    },
    {
      id: "anhui-huangshan-wenzheng-shansun",
      name: "问政山笋",
      englishName: "Wenzheng Mountain Bamboo Shoots",
      category: "山珍",
      taste: "笋香清鲜、口感脆嫩、汤味雅致",
      profile: "以黄山问政山一带竹笋入菜，可炖、烧、煨或配火腿，笋味清鲜，体现徽州山地春季物产",
      history: "问政山笋依托徽州山林竹笋资源和徽菜重山珍的传统，常与火腿、腌肉共同入菜。",
      recommendedSeason: "春季鲜笋上市时最佳",
      ingredients: ["竹笋", "火腿", "鸡汤", "葱姜"],
      imageKeywords: ["问政山笋", "Wenzheng mountain bamboo shoots"]
    },
    {
      id: "anhui-huangshan-huizhou-yipinguo",
      name: "徽州一品锅",
      englishName: "Huizhou Yipin Hotpot",
      category: "宴席菜",
      taste: "层次丰盛、汤味醇厚、咸鲜浓郁",
      profile: "以锅中分层码放肉、蛋饺、豆腐、笋、菌菇和蔬菜炖煮，食材丰富，热气腾腾，是徽州家宴和冬季宴席代表",
      history: "徽州一品锅与徽州聚族而居、宴席礼俗和山地食材组合有关，象征丰盛团圆。",
      recommendedSeason: "冬季和年节最佳",
      ingredients: ["猪肉", "蛋饺", "豆腐", "竹笋"],
      imageKeywords: ["徽州一品锅", "Huizhou Yipin hotpot"]
    }
  ]),
  makeCity("anhui-chuzhou", "滁州市", [
    {
      id: "anhui-chuzhou-langya-sutang",
      name: "琅琊酥糖",
      englishName: "Langya Crispy Candy",
      category: "甜点",
      taste: "酥松香甜、芝麻花生香浓、入口易化",
      profile: "以芝麻、花生、糖浆等制成，质地酥松，甜香浓郁，是滁州琅琊山周边常见的传统糕糖和伴手礼",
      history: "琅琊酥糖借琅琊山名胜和地方糕糖作坊传播，常在年节和旅游场景中出现。",
      recommendedSeason: "秋冬最佳，春节馈赠常见",
      ingredients: ["芝麻", "花生", "麦芽糖", "白糖"],
      imageKeywords: ["琅琊酥糖", "Langya crispy candy"]
    },
    {
      id: "anhui-chuzhou-fengyang-niangdoufu",
      name: "凤阳酿豆腐",
      englishName: "Fengyang Stuffed Tofu",
      category: "名菜",
      taste: "豆腐嫩滑、肉馅鲜香、汤汁醇和",
      profile: "以豆腐块挖孔填入肉馅，煎后炖煮或蒸制，豆香与肉香结合，是凤阳民间家宴和餐馆中的传统菜",
      history: "凤阳酿豆腐体现皖东豆制品和家常宴席传统，食材朴素却讲究成型和入味。",
      recommendedSeason: "四季皆宜，秋冬热炖最佳",
      ingredients: ["豆腐", "猪肉", "葱姜", "高汤"],
      imageKeywords: ["凤阳酿豆腐", "Fengyang stuffed tofu"]
    },
    {
      id: "anhui-chuzhou-laian-huahong",
      name: "来安花红",
      englishName: "Lai'an Crabapple",
      category: "特产",
      taste: "果香酸甜、清脆爽口、回味清新",
      profile: "以来安花红果为核心，可鲜食、入甜品、制果脯或入菜点缀，酸甜清爽，是滁州地方农产品风味代表",
      history: "来安花红种植传统较久，因地方果品推广和农旅融合，被更多食客认识。",
      recommendedSeason: "夏秋果实成熟时最佳",
      ingredients: ["花红果", "冰糖", "蜂蜜", "糯米"],
      imageKeywords: ["来安花红", "Lai'an crabapple"]
    },
    {
      id: "anhui-chuzhou-quanjiao-guanba-niurou",
      name: "全椒管坝牛肉",
      englishName: "Quanjiao Guanba Beef",
      category: "名菜",
      taste: "牛肉紧实、卤香浓郁、咸鲜耐嚼",
      profile: "以牛肉经卤制或酱制而成，切片后香气浓郁，肉质紧实，是全椒管坝一带很有名气的熟食",
      history: "管坝牛肉与当地牛肉加工、集镇熟食和节庆馈赠习惯有关，逐渐形成地方品牌。",
      recommendedSeason: "四季皆宜，秋冬佐酒最佳",
      ingredients: ["牛肉", "酱油", "八角", "桂皮"],
      imageKeywords: ["全椒管坝牛肉", "Quanjiao Guanba beef"]
    },
    {
      id: "anhui-chuzhou-tianchang-ganlubing",
      name: "天长甘露饼",
      englishName: "Tianchang Ganlu Cake",
      category: "面点",
      taste: "外酥内软、甜香温和、层次分明",
      profile: "以面粉、糖和油酥制成，外皮酥松，馅心甜润，是天长传统糕饼和茶点代表",
      history: "天长甘露饼与地方糕饼铺、茶食和年节馈赠习俗有关，名称带有吉祥寓意。",
      recommendedSeason: "四季皆宜，秋冬配茶更香",
      ingredients: ["面粉", "白糖", "芝麻", "食用油"],
      imageKeywords: ["天长甘露饼", "Tianchang Ganlu cake"]
    }
  ]),
  makeCity("anhui-fuyang", "阜阳市", [
    {
      id: "anhui-fuyang-gelatiao",
      name: "阜阳格拉条",
      englishName: "Fuyang Gela Noodles",
      category: "面食",
      taste: "面条筋道、芝麻酱香、辣味开胃",
      profile: "以粗面条拌芝麻酱、辣油、豆芽和蒜汁，口感筋道，酱香浓郁，是阜阳街头最具人气的日常面食",
      history: "格拉条源于阜阳本地小吃摊和早点文化，粗犷耐饱的口感契合皖北面食传统。",
      recommendedSeason: "四季皆宜，夏季凉拌尤其受欢迎",
      ingredients: ["面条", "芝麻酱", "豆芽", "辣油"],
      imageKeywords: ["阜阳格拉条", "Fuyang Gela noodles"]
    },
    {
      id: "anhui-fuyang-taihe-banmian",
      name: "太和板面",
      englishName: "Taihe Banmian",
      category: "面食",
      taste: "汤红香辣、面条宽韧、牛肉味厚",
      profile: "以宽面条配牛肉、辣油和香料汤底，面条劲道，汤味浓烈，是太和最具知名度的地方面食之一",
      history: "太和板面从皖北面馆和流动餐饮中发展，凭借香辣实惠的特点传播到许多城市。",
      recommendedSeason: "四季皆宜，秋冬热汤最佳",
      ingredients: ["宽面", "牛肉", "辣椒", "香料"],
      imageKeywords: ["太和板面", "Taihe Banmian noodles"]
    },
    {
      id: "anhui-fuyang-zhentoumo",
      name: "枕头馍",
      englishName: "Pillow Steamed Bun",
      category: "面点",
      taste: "麦香浓郁、质地扎实、越嚼越甜",
      profile: "以小麦面粉发酵蒸制，个头大、形似枕头，口感扎实耐嚼，是阜阳及皖北地区传统主食和馈赠食品",
      history: "枕头馍来自皖北小麦主食传统，适合储存和远行携带，旧时也常出现在节庆和婚嫁礼俗中。",
      recommendedSeason: "四季皆宜，春节前后常见",
      ingredients: ["面粉", "酵母", "水", "碱面"],
      imageKeywords: ["阜阳枕头馍", "pillow steamed bun"]
    },
    {
      id: "anhui-fuyang-juanmo",
      name: "阜阳卷馍",
      englishName: "Fuyang Juanmo Wrap",
      category: "小吃",
      taste: "馍皮柔韧、馅料丰富、酱香微辣",
      profile: "以薄馍卷入豆芽、面筋、鸡蛋、火腿或酱料，口感软韧又有层次，是阜阳街头和学校周边常见的便餐小吃",
      history: "阜阳卷馍结合皖北面食和街头快餐需求，因可自由搭配馅料而流行。",
      recommendedSeason: "四季皆宜，早餐和夜宵都常见",
      ingredients: ["薄馍", "豆芽", "面筋", "鸡蛋"],
      imageKeywords: ["阜阳卷馍", "Fuyang Juanmo wrap"]
    },
    {
      id: "anhui-fuyang-linquan-zhengji",
      name: "临泉蒸鸡",
      englishName: "Linquan Steamed Chicken",
      category: "名菜",
      taste: "鸡肉鲜嫩、汤汁原香、口味清润",
      profile: "以整鸡或鸡块加葱姜、黄酒和香料蒸制，保留鸡肉本味，汤汁清鲜，是临泉家宴和节庆待客中的传统菜",
      history: "临泉蒸鸡依托皖北家禽养殖和家常蒸菜传统，重视原汁原味和待客体面。",
      recommendedSeason: "秋冬最佳，家宴四季常见",
      ingredients: ["土鸡", "葱姜", "黄酒", "香料"],
      imageKeywords: ["临泉蒸鸡", "Linquan steamed chicken"]
    }
  ]),
  makeCity("anhui-suzhou", "宿州市", [
    {
      id: "anhui-suzhou-fuliji-shaoji",
      name: "符离集烧鸡",
      englishName: "Fuliji Roast Chicken",
      category: "名菜",
      taste: "皮香肉烂、卤味浓郁、骨酥入味",
      profile: "以整鸡经卤煮、焖制和香料调味，成品色泽油亮，肉质酥烂，香味深入，是宿州最具全国知名度的传统名吃",
      history: "符离集烧鸡源于宿州符离集镇，依托津浦铁路和集镇商贸传播，成为安徽熟食名片。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["鸡肉", "老卤", "八角", "桂皮"],
      imageKeywords: ["符离集烧鸡", "Fuliji roast chicken"]
    },
    {
      id: "anhui-suzhou-xiaoxian-mianpi",
      name: "萧县面皮",
      englishName: "Xiaoxian Liangpi",
      category: "小吃",
      taste: "爽滑筋道、酸辣开胃、蒜香明显",
      profile: "以面浆蒸制成皮，切条后拌入辣油、醋、蒜汁和面筋，口感爽滑，是萧县及宿州街头常见凉食",
      history: "萧县面皮承接皖北和中原凉皮类小吃传统，因制作快捷、适合夏季而广受欢迎。",
      recommendedSeason: "夏季最佳，四季可食",
      ingredients: ["面粉", "面筋", "辣油", "香醋"],
      imageKeywords: ["萧县面皮", "Xiaoxian Liangpi"]
    },
    {
      id: "anhui-suzhou-dangshan-suli-yan",
      name: "砀山酥梨宴",
      englishName: "Dangshan Pear Banquet",
      category: "宴席菜",
      taste: "梨香清甜、菜式清润、酸甜开胃",
      profile: "以砀山酥梨入凉菜、甜品、炖品和热菜，梨香清爽，适合与肉类、银耳、蜂蜜等搭配，是地方水果特产的宴席化呈现",
      history: "砀山酥梨种植历史悠久，酥梨宴随着特色农产品推广和乡村旅游发展而形成。",
      recommendedSeason: "秋季梨熟时最佳",
      ingredients: ["砀山酥梨", "蜂蜜", "银耳", "猪肉"],
      imageKeywords: ["砀山酥梨宴", "Dangshan pear banquet"]
    },
    {
      id: "anhui-suzhou-lingbi-yangroutang",
      name: "灵璧羊肉汤",
      englishName: "Lingbi Mutton Soup",
      category: "汤羹",
      taste: "汤白鲜浓、羊肉酥嫩、香气暖胃",
      profile: "以羊骨和羊肉慢熬，配香菜、胡椒和辣油，汤色乳白，肉香浓郁，是灵璧冬季早餐和集市餐饮中的代表",
      history: "灵璧羊肉汤承接皖北羊肉汤传统，因地方羊肉馆和早市文化而广泛流行。",
      recommendedSeason: "冬季最佳，寒冷清晨最适合",
      ingredients: ["羊肉", "羊骨", "香菜", "胡椒"],
      imageKeywords: ["灵璧羊肉汤", "Lingbi mutton soup"]
    },
    {
      id: "anhui-suzhou-sa-tang",
      name: "宿州SA汤",
      englishName: "Suzhou Anhui Sa Soup",
      category: "汤羹",
      taste: "汤汁浓稠、胡椒辛香、谷肉香融合",
      profile: "以鸡汤或骨汤为底，加入麦仁、鸡丝、蛋花和胡椒等熬成，汤体浓稠，辛香暖胃，是宿州早晨很有地方感的一碗汤",
      history: "SA汤也常写作撒汤、sa汤，流行于皖北和苏鲁豫皖交界地区，宿州版本体现本地早餐文化。",
      recommendedSeason: "秋冬最佳，清晨热饮最暖",
      ingredients: ["鸡汤", "麦仁", "鸡丝", "胡椒"],
      imageKeywords: ["宿州SA汤", "Suzhou Anhui Sa soup"]
    }
  ]),
  makeCity("anhui-luan", "六安市", [
    {
      id: "anhui-luan-jiangya",
      name: "六安酱鸭",
      englishName: "Lu'an Soy-Braised Duck",
      category: "名菜",
      taste: "酱香浓郁、鸭肉紧实、咸鲜回甜",
      profile: "以鸭肉经腌制、酱卤和风干或熟制而成，色泽红亮，肉香浓厚，是六安传统熟食和节庆餐桌中的代表",
      history: "六安酱鸭与皖西食鸭、酱卤熟食和年节馈赠习惯有关，常见于老字号和熟食店。",
      recommendedSeason: "秋冬最佳，年节馈赠常见",
      ingredients: ["鸭肉", "酱油", "香料", "黄酒"],
      imageKeywords: ["六安酱鸭", "Lu'an soy braised duck"]
    },
    {
      id: "anhui-luan-huoshan-shihu-yan",
      name: "霍山石斛宴",
      englishName: "Huoshan Dendrobium Banquet",
      category: "宴席菜",
      taste: "清润微甘、山珍鲜美、口味雅致",
      profile: "以霍山石斛入汤、炖品、甜品和热菜，常搭配土鸡、菌菇、山药等，突出药食同源和大别山山珍特色",
      history: "霍山石斛是大别山特色资源，石斛宴随药膳文化、生态旅游和地方特产推广而成形。",
      recommendedSeason: "秋冬滋补宴最佳，四季可尝",
      ingredients: ["霍山石斛", "土鸡", "山药", "菌菇"],
      imageKeywords: ["霍山石斛宴", "Huoshan dendrobium banquet"]
    },
    {
      id: "anhui-luan-jinzhai-diaoguo",
      name: "金寨吊锅",
      englishName: "Jinzhai Hanging Hotpot",
      category: "火锅",
      taste: "汤味浓厚、食材丰盛、山乡烟火足",
      profile: "以吊锅方式炖煮腊肉、豆腐、山笋、野菜和肉类，热气腾腾，适合多人围坐，是金寨大别山地区冬季代表美食",
      history: "金寨吊锅来自山区取暖、聚餐和农家烹饪传统，吊锅器具和围炉场景保留了乡土生活记忆。",
      recommendedSeason: "冬季最佳，围炉聚餐最合适",
      ingredients: ["腊肉", "豆腐", "竹笋", "野菜"],
      imageKeywords: ["金寨吊锅", "Jinzhai hanging hotpot"]
    },
    {
      id: "anhui-luan-shucheng-xiaolanhua-cha-yan",
      name: "舒城小兰花茶宴",
      englishName: "Shucheng Xiaolanhua Tea Banquet",
      category: "宴席菜",
      taste: "茶香清雅、菜味鲜爽、回甘明显",
      profile: "以舒城小兰花茶入菜或佐餐，常搭配土鸡、鱼、豆腐和时蔬，茶香柔和，展现六安茶乡的清润风味",
      history: "舒城小兰花是安徽名茶之一，茶宴随茶旅融合和地方餐饮创新逐渐形成。",
      recommendedSeason: "春季新茶上市时最佳",
      ingredients: ["舒城小兰花茶", "土鸡", "豆腐", "时蔬"],
      imageKeywords: ["舒城小兰花茶宴", "Shucheng Xiaolanhua tea banquet"]
    },
    {
      id: "anhui-luan-haozi-baba",
      name: "六安蒿子粑粑",
      englishName: "Lu'an Mugwort Rice Cake",
      category: "小吃",
      taste: "草木清香、外焦里糯、咸甜皆宜",
      profile: "以蒿子或艾草与米粉、糯米粉揉合后煎制，可做咸馅或甜味，带有清明前后的草木香，是皖西民间节令小吃",
      history: "蒿子粑粑与清明食俗、山野植物利用和农家糕粑传统有关，六安乡镇至今常见。",
      recommendedSeason: "春季清明前后最佳",
      ingredients: ["蒿子", "糯米粉", "米粉", "腊肉"],
      imageKeywords: ["六安蒿子粑粑", "Lu'an mugwort rice cake"]
    }
  ]),
  makeCity("anhui-bozhou", "亳州市", [
    {
      id: "anhui-bozhou-niuroumo",
      name: "亳州牛肉馍",
      englishName: "Bozhou Beef Pancake",
      category: "小吃",
      taste: "外皮焦香、牛肉鲜香、层次酥韧",
      profile: "以面皮包入牛肉、粉丝和调味料，入锅煎烙成大饼，外脆内香，分量扎实，是亳州早点和街头小吃代表",
      history: "亳州牛肉馍来自皖北面食和牛肉饮食传统，适合赶集、早餐和便餐场景。",
      recommendedSeason: "四季皆宜，清晨现烙最佳",
      ingredients: ["面粉", "牛肉", "粉丝", "葱姜"],
      imageKeywords: ["亳州牛肉馍", "Bozhou beef pancake"]
    },
    {
      id: "anhui-bozhou-guoyang-gankoumian",
      name: "涡阳干扣面",
      englishName: "Guoyang Dry Tossed Noodles",
      category: "面食",
      taste: "酱香浓郁、面条筋道、辣香开胃",
      profile: "以面条煮熟后干拌酱汁、辣油、蒜汁和浇头，香气集中，口感利落，是涡阳和亳州地区很受欢迎的日常面食",
      history: "涡阳干扣面依托本地面馆和早午餐文化发展，干拌形式适合快节奏用餐。",
      recommendedSeason: "四季皆宜，午餐便餐最常见",
      ingredients: ["面条", "辣油", "蒜汁", "酱油"],
      imageKeywords: ["涡阳干扣面", "Guoyang dry tossed noodles"]
    },
    {
      id: "anhui-bozhou-mengcheng-yousu-shaobing",
      name: "蒙城油酥烧饼",
      englishName: "Mengcheng Crispy Shaobing",
      category: "面点",
      taste: "层层酥脆、麦香油润、咸香耐嚼",
      profile: "以油酥面团烘烤，外皮酥脆，内里层次清晰，可单吃或夹菜夹肉，是蒙城早点摊常见面点",
      history: "蒙城油酥烧饼承接皖北炉烤面食传统，因便宜耐饱、香气突出而长期流行。",
      recommendedSeason: "四季皆宜，刚出炉时最佳",
      ingredients: ["面粉", "食用油", "芝麻", "盐"],
      imageKeywords: ["蒙城油酥烧饼", "Mengcheng crispy shaobing"]
    },
    {
      id: "anhui-bozhou-yaoshan",
      name: "亳州药膳",
      englishName: "Bozhou Herbal Cuisine",
      category: "药膳",
      taste: "药香温和、汤味醇厚、滋补感强",
      profile: "以亳州中药材入汤、炖品和宴席菜，常与鸡、羊肉、鸽子、山药等搭配，强调药食同源，是药都城市的餐饮表达",
      history: "亳州是中国重要药材集散地，药膳随着药市文化、养生消费和地方餐饮结合而发展。",
      recommendedSeason: "秋冬滋补最佳，四季可按体感选择",
      ingredients: ["中药材", "土鸡", "山药", "枸杞"],
      imageKeywords: ["亳州药膳", "Bozhou herbal cuisine"]
    },
    {
      id: "anhui-bozhou-lixin-satang",
      name: "利辛撒汤",
      englishName: "Lixin Sa Soup",
      category: "汤羹",
      taste: "汤体浓稠、胡椒辛香、谷肉香浓",
      profile: "以鸡汤或骨汤加麦仁、鸡丝、蛋花和胡椒熬成，口感浓稠暖胃，是利辛及皖北地区很有代表性的早餐汤",
      history: "撒汤流行于皖北多地，利辛版本承接集镇早餐传统，适合清晨搭配烧饼、馍类食用。",
      recommendedSeason: "秋冬最佳，清晨热饮最舒服",
      ingredients: ["鸡汤", "麦仁", "鸡丝", "胡椒"],
      imageKeywords: ["利辛撒汤", "Lixin Sa soup"]
    }
  ]),
  makeCity("anhui-chizhou", "池州市", [
    {
      id: "anhui-chizhou-xiaoba",
      name: "池州小粑",
      englishName: "Chizhou Stuffed Rice Cake",
      category: "小吃",
      taste: "外皮软糯、馅料咸香、米香朴实",
      profile: "以米粉或糯米粉制皮，包入萝卜丝、肉末、豆干等馅料后蒸或煎，个头小巧，是池州民间常见糕粑小吃",
      history: "池州小粑与皖南米食、节令点心和家庭手作传统有关，常见于集市和农家餐桌。",
      recommendedSeason: "春秋最佳，清晨热食最香",
      ingredients: ["米粉", "萝卜丝", "猪肉", "豆干"],
      imageKeywords: ["池州小粑", "Chizhou stuffed rice cake"]
    },
    {
      id: "anhui-chizhou-guichi-xiaodaomian",
      name: "贵池小刀面",
      englishName: "Guichi Knife-Cut Noodles",
      category: "面食",
      taste: "面条筋韧、汤味鲜香、口感利落",
      profile: "以手工切制面条入汤或干拌，面条宽窄自然，配肉丝、青菜或浇头，是贵池本地面馆中的日常风味",
      history: "贵池小刀面来自手工面食传统，名字体现切面技法，适合早点和简餐。",
      recommendedSeason: "四季皆宜，秋冬热汤面最佳",
      ingredients: ["面粉", "猪肉丝", "青菜", "高汤"],
      imageKeywords: ["贵池小刀面", "Guichi knife cut noodles"]
    },
    {
      id: "anhui-chizhou-shitai-yipinguo",
      name: "石台一品锅",
      englishName: "Shitai Yipin Hotpot",
      category: "宴席菜",
      taste: "山珍浓郁、汤味厚实、食材丰盛",
      profile: "以肉类、豆腐、笋干、菌菇和蔬菜分层入锅炖煮，热气腾腾，适合多人分享，是石台山区家宴代表",
      history: "石台一品锅承接徽州一品锅和皖南山区吊锅传统，体现山地物产和团圆宴席文化。",
      recommendedSeason: "冬季和年节最佳",
      ingredients: ["猪肉", "豆腐", "笋干", "菌菇"],
      imageKeywords: ["石台一品锅", "Shitai Yipin hotpot"]
    },
    {
      id: "anhui-chizhou-dongzhi-mijiao",
      name: "东至米饺",
      englishName: "Dongzhi Rice Dumplings",
      category: "小吃",
      taste: "外皮柔韧、馅心咸香、米香清晰",
      profile: "以米粉制皮，包入肉丁、豆干、萝卜或笋干等馅料，可蒸可煎，是东至县民间米食中的代表",
      history: "东至米饺来自皖南米食传统和节令手作习惯，常在春节、待客和集市中出现。",
      recommendedSeason: "冬春和春节前后最佳",
      ingredients: ["米粉", "猪肉", "萝卜", "豆干"],
      imageKeywords: ["东至米饺", "Dongzhi rice dumplings"]
    },
    {
      id: "anhui-chizhou-jiuhua-suzhai",
      name: "九华素斋",
      englishName: "Jiuhua Vegetarian Cuisine",
      category: "素食",
      taste: "清淡鲜雅、菌菇香浓、禅意温和",
      profile: "以九华山佛教文化和山地素食为基础，常用豆制品、菌菇、笋、山野菜入菜，口味清雅，是池州文旅餐饮的重要体验",
      history: "九华素斋与九华山佛教饮食、香客往来和山珍物产相连，形成具有宗教文化气质的素食体系。",
      recommendedSeason: "四季皆宜，春秋游山时最佳",
      ingredients: ["豆腐", "菌菇", "竹笋", "山野菜"],
      imageKeywords: ["九华素斋", "Jiuhua vegetarian cuisine"]
    }
  ]),
  makeCity("anhui-xuancheng", "宣城市", [
    {
      id: "anhui-xuancheng-jixi-chouguiyu",
      name: "绩溪臭鳜鱼",
      englishName: "Jixi Fermented Mandarin Fish",
      category: "名菜",
      taste: "闻臭吃香、肉质紧实、酱香鲜辣",
      profile: "以鳜鱼经轻度发酵后红烧，鱼肉紧实，香气独特，绩溪版本更强调徽州山地与家常烧法的结合",
      history: "绩溪是徽菜重要发源地之一，臭鳜鱼由腌鲜技法发展而来，是徽州菜传播最广的代表。",
      recommendedSeason: "四季皆宜，秋冬红烧最香",
      ingredients: ["鳜鱼", "盐", "辣椒", "姜蒜"],
      imageKeywords: ["绩溪臭鳜鱼", "Jixi fermented mandarin fish"]
    },
    {
      id: "anhui-xuancheng-jixi-taguo",
      name: "绩溪挞粿",
      englishName: "Jixi Taguo Pancake",
      category: "小吃",
      taste: "外皮焦香、馅料咸鲜、口感软韧",
      profile: "以面皮包入梅干菜、豆干、肉丁或时蔬，压扁烙制，外焦内香，是绩溪民间很有代表性的主食小吃",
      history: "绩溪挞粿来自徽州山区家常面食和节令小吃传统，便于携带，适合赶路和劳作间食用。",
      recommendedSeason: "四季皆宜，清晨现烙最佳",
      ingredients: ["面粉", "梅干菜", "豆干", "猪肉"],
      imageKeywords: ["绩溪挞粿", "Jixi Taguo pancake"]
    },
    {
      id: "anhui-xuancheng-shuiyang-sanbao",
      name: "水阳三宝",
      englishName: "Shuiyang Three Treasures",
      category: "特产",
      taste: "水乡鲜香、品类丰富、口感清爽",
      profile: "通常围绕水阳地区水产和农产组合呈现，常见鸭脚包、干子和水产风味，既可作小吃也可入宴，是宣城水乡物产代表",
      history: "水阳三宝依托宣城水阳江流域物产、集镇加工和地方伴手礼文化形成，具有鲜明地域标签。",
      recommendedSeason: "秋冬最佳，节庆馈赠常见",
      ingredients: ["鸭脚包", "茶干", "水产", "香料"],
      imageKeywords: ["水阳三宝", "Shuiyang three treasures"]
    },
    {
      id: "anhui-xuancheng-ningguo-shanhetao-yan",
      name: "宁国山核桃宴",
      englishName: "Ningguo Hickory Banquet",
      category: "宴席菜",
      taste: "坚果香浓、菜式清润、回味甘香",
      profile: "以宁国山核桃入菜、入点心或作调味，常与鸡、鱼、糕点和甜品搭配，坚果香突出，是地方林特产品的餐桌化表达",
      history: "宁国山核桃是皖南山区重要特产，山核桃宴随农产品品牌化和乡村旅游逐渐形成。",
      recommendedSeason: "秋季山核桃上市时最佳",
      ingredients: ["山核桃", "土鸡", "鱼肉", "糯米"],
      imageKeywords: ["宁国山核桃宴", "Ningguo hickory banquet"]
    },
    {
      id: "anhui-xuancheng-guotie",
      name: "宣城锅贴",
      englishName: "Xuancheng Pot Stickers",
      category: "小吃",
      taste: "底部焦脆、馅心多汁、咸香适口",
      profile: "以面皮包入鲜肉或蔬菜馅，平锅煎至底部金黄焦脆，外脆内嫩，是宣城早点摊和小吃店中常见的热食",
      history: "宣城锅贴承接江淮煎饺和早点文化，做法朴素，因现煎香气和饱腹感而长期受欢迎。",
      recommendedSeason: "四季皆宜，清晨现煎最佳",
      ingredients: ["面粉", "猪肉", "葱姜", "食用油"],
      imageKeywords: ["宣城锅贴", "Xuancheng pot stickers"]
    }
  ])
]
