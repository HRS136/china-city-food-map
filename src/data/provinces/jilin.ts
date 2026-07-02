import type { CityFood, Food } from "../types"

const provinceId = "jilin"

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
  return `${name}是${city}很有代表性的地方美食，${profile}。它的味道并不只是单一菜品的风味，也连接着吉林省寒冷气候、东北城镇生活、满族与朝鲜族饮食传统、松花江流域物产和黑土地农耕习惯。当地人常在家庭聚餐、节庆宴席、早市夜市或朋友小聚时品尝它，不同店铺会在火候、配料、蘸料、汤底和呈现方式上形成自己的细节。把它放进城市美食地图，既能展示这座城市的物产基础，也能让外地游客理解吉林餐桌重视热乎、实在、鲜香和分享的饮食性格。${scene}，因此它适合作为认识${city}的一道味觉入口。`
}

function makeHistory(city: string, name: string) {
  return `${name}的形成与${city}的城市发展、民族交流、农牧物产和民间餐饮传统有关。它在家庭餐桌、老字号饭馆、市集小摊或地方宴席中长期流传，经过本地人口味调整后，逐渐成为具有城市识别度的代表风味。`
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
    province: "吉林",
    city,
    adminType: city.endsWith("自治州") ? "自治州" : "地级市",
    foods: foods.map((food) => makeFood(id, city, food))
  }
}

export const jilin: CityFood[] = [
  makeCity("jilin-changchun", "长春市", [
    {
      id: "changchun-jiangrou",
      name: "长春酱肉",
      englishName: "Changchun Braised Pork",
      category: "熟食",
      taste: "酱香浓郁、肉质软嫩、咸鲜入味",
      profile: "以猪肉经酱卤、慢煮和收汁制成，色泽红亮，肉香与酱香融合，冷切热食都适合",
      scene: "它常见于熟食铺、家庭冷盘和节庆餐桌，适合搭配米饭、馒头或东北小菜",
      recommendedSeason: "四季皆宜，秋冬作冷盘和下酒菜更常见",
      ingredients: ["猪肉", "酱油", "八角", "葱姜"],
      imageKeywords: ["长春酱肉", "Changchun braised pork"]
    },
    {
      id: "changchun-xueyi-dousha",
      name: "雪衣豆沙",
      englishName: "Snow-Coated Red Bean Paste",
      category: "甜点",
      taste: "外层蓬松、内馅甜润、入口轻盈",
      profile: "以豆沙馅裹蛋清糊炸制，外层洁白松软如雪，内里豆沙细腻香甜，是东北宴席甜菜代表",
      scene: "它常出现在传统饭馆和节庆宴席中，甜而不腻，适合作为一桌热菜后的收尾",
      recommendedSeason: "四季皆宜，节庆宴席最佳",
      ingredients: ["豆沙", "鸡蛋清", "淀粉", "白糖"],
      imageKeywords: ["雪衣豆沙", "snow coated red bean paste"]
    },
    {
      id: "changchun-dingfengzhen-pastry",
      name: "鼎丰真糕点",
      englishName: "Dingfengzhen Pastries",
      category: "甜点",
      taste: "酥香甜润、层次细腻、老式糕点香",
      profile: "以传统中式糕点为主，常见炉果、槽子糕、月饼和酥点，口味朴素耐吃，带有老字号茶点气息",
      scene: "它适合作为伴手礼、下午茶和节日点心，承载很多长春人关于老字号的城市记忆",
      recommendedSeason: "四季皆宜，中秋和春节前后最有氛围",
      ingredients: ["面粉", "白糖", "鸡蛋", "植物油"],
      imageKeywords: ["鼎丰真糕点", "Dingfengzhen pastries"]
    },
    {
      id: "changchun-tihua-si",
      name: "长春蹄花丝",
      englishName: "Changchun Pork Trotter Strips",
      category: "熟食",
      taste: "筋道爽口、蒜香咸鲜、胶质丰富",
      profile: "多以猪蹄或蹄筋处理后切丝凉拌，口感弹韧，配蒜汁、醋和酱油后十分开胃",
      scene: "它常作为凉菜、下酒菜或家宴前菜，能体现东北熟食冷盘讲究口感和调味的特点",
      recommendedSeason: "四季皆宜，夏季凉拌更爽口",
      ingredients: ["猪蹄", "蒜", "陈醋", "酱油"],
      imageKeywords: ["长春蹄花丝", "Changchun pork trotter strips"]
    },
    {
      id: "changchun-guobaorou",
      name: "锅包肉",
      englishName: "Guo Bao Rou",
      category: "名菜",
      taste: "酸甜酥脆、外焦里嫩、果香醒口",
      profile: "以猪里脊挂糊炸制后烹入酸甜汁，色泽金黄，入口先酥后嫩，是东北餐馆点单率很高的菜",
      scene: "它适合家庭聚餐、朋友小聚和游客打卡，能快速呈现东北菜明快直接的味型",
      recommendedSeason: "四季皆宜，节庆聚餐尤其常见",
      ingredients: ["猪里脊", "淀粉", "白糖", "米醋"],
      imageKeywords: ["锅包肉", "Guo Bao Rou"]
    },
    {
      id: "changchun-manchu-eight-bowls",
      name: "满族八大碗",
      englishName: "Manchu Eight Bowls",
      category: "宴席菜",
      taste: "浓香厚重、蒸扣软烂、家宴感强",
      profile: "通常由扣肉、丸子、豆腐、粉条和炖菜等组成，讲究蒸扣成席，分量充足，味道厚重",
      scene: "它适合节庆宴席和家庭团聚，能体现长春及吉林满族饮食文化和东北家宴的丰盛感",
      recommendedSeason: "秋冬和节庆宴席最佳",
      ingredients: ["猪肉", "丸子", "豆腐", "粉条"],
      imageKeywords: ["满族八大碗", "Manchu eight bowls"]
    },
    {
      id: "changchun-korean-cold-noodles",
      name: "朝鲜族冷面",
      englishName: "Korean Cold Noodles",
      category: "面食",
      taste: "酸甜清凉、筋道爽口、微辣开胃",
      profile: "以荞麦或淀粉面条配冷汤、辣酱、牛肉、鸡蛋和泡菜，面条筋道，汤味清爽",
      scene: "它在夏季尤其受欢迎，也呈现长春与朝鲜族饮食文化之间的城市联系",
      recommendedSeason: "夏季最佳，春秋也适合解腻",
      ingredients: ["冷面", "牛肉", "泡菜", "鸡蛋"],
      imageKeywords: ["朝鲜族冷面", "Korean cold noodles"]
    },
    {
      id: "changchun-dongbei-stew",
      name: "东北炖菜",
      englishName: "Northeast Chinese Stew",
      category: "家常菜",
      taste: "酱香厚重、软烂入味、分量实在",
      profile: "常以猪肉、土豆、白菜、粉条、豆角或酸菜同炖，汤汁浓厚，适合多人围桌共享",
      scene: "它体现长春家庭餐桌重火候、重分量和重热乎的特点，是冬季最有亲切感的家常味道",
      recommendedSeason: "秋冬最佳",
      ingredients: ["猪肉", "土豆", "白菜", "粉条"],
      imageKeywords: ["东北炖菜", "Northeast Chinese stew"]
    }
  ]),
  makeCity("jilin-jilin-city", "吉林市", [
    {
      id: "jilin-city-wula-manchu-hotpot",
      name: "乌拉满族火锅",
      englishName: "Wula Manchu Hot Pot",
      category: "火锅",
      taste: "酸香浓厚、白肉鲜香、热汤暖身",
      profile: "常以酸菜、白肉、血肠、冻豆腐和粉条入锅，热汤久煮后味道醇厚，适合寒冷天气",
      scene: "它与吉林市乌拉街满族文化联系紧密，是冬季围桌聚餐非常有代表性的热菜",
      recommendedSeason: "冬季最佳",
      ingredients: ["酸菜", "白肉", "血肠", "冻豆腐"],
      imageKeywords: ["乌拉满族火锅", "Wula Manchu hot pot"]
    },
    {
      id: "jilin-city-guobaorou",
      name: "吉林锅包肉",
      englishName: "Jilin Guo Bao Rou",
      category: "名菜",
      taste: "酸甜酥脆、外焦里嫩、清爽开胃",
      profile: "以猪里脊炸制后挂酸甜汁，色泽金黄，口感酥脆，吉林市餐馆常有自己的汁味和火候",
      scene: "它适合家庭聚餐和饭店点单，也常被外地游客用来认识东北酸甜口名菜",
      recommendedSeason: "四季皆宜",
      ingredients: ["猪里脊", "淀粉", "米醋", "白糖"],
      imageKeywords: ["吉林锅包肉", "Jilin Guo Bao Rou"]
    },
    {
      id: "jilin-city-niandoubao",
      name: "粘豆包",
      englishName: "Sticky Bean Buns",
      category: "面点",
      taste: "软糯香甜、豆香浓、耐饱暖身",
      profile: "以糯性粮食面团包入红豆馅蒸制，口感黏糯，豆沙香甜，是东北冬季常见主食点心",
      scene: "它适合春节前后和冬季家庭储备，能体现吉林黑土地粮食和传统年俗味道",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["糯米粉", "黄米面", "红豆", "白糖"],
      imageKeywords: ["粘豆包", "sticky bean buns"]
    },
    {
      id: "jilin-city-bairou-xuechang",
      name: "白肉血肠",
      englishName: "Pork Belly and Blood Sausage",
      category: "名菜",
      taste: "肉香醇厚、血肠细嫩、酸菜解腻",
      profile: "以煮白肉、血肠和酸菜组合成菜，肥而不腻，常搭蒜泥酱油食用，是东北传统大菜",
      scene: "它适合冬季宴席和家庭聚餐，也能体现满族和东北杀猪菜传统的影响",
      recommendedSeason: "秋冬最佳",
      ingredients: ["猪五花肉", "血肠", "酸菜", "蒜泥"],
      imageKeywords: ["白肉血肠", "pork belly blood sausage"]
    },
    {
      id: "jilin-city-songhua-lake-fish-feast",
      name: "松花湖鱼宴",
      englishName: "Songhua Lake Fish Feast",
      category: "鱼鲜",
      taste: "鱼肉鲜嫩、汤味清醇、做法多样",
      profile: "以松花湖鱼类为核心，可清炖、红烧、酱焖或做鱼汤，突出江湖鱼鲜的细嫩和鲜味",
      scene: "它适合湖区旅游和家庭宴请，展现吉林市依托松花江水系形成的河湖饮食特色",
      recommendedSeason: "春秋最佳",
      ingredients: ["松花湖鱼", "豆腐", "葱姜", "高汤"],
      imageKeywords: ["松花湖鱼宴", "Songhua Lake fish feast"]
    }
  ]),
  makeCity("jilin-siping", "四平市", [
    {
      id: "siping-liliangui-bacon-pancake",
      name: "李连贵熏肉大饼",
      englishName: "Li Liangui Smoked Pork Pancake",
      category: "面点",
      taste: "饼香酥软、熏肉咸香、酱香浓郁",
      profile: "以熏肉、大饼和甜面酱搭配为核心，饼皮柔韧，熏肉肥瘦相间，卷食后层次清晰",
      scene: "它是四平非常知名的老字号风味，兼具主食和肉菜属性，适合午餐和旅途小吃",
      recommendedSeason: "四季皆宜",
      ingredients: ["面粉", "熏猪肉", "甜面酱", "葱丝"],
      imageKeywords: ["李连贵熏肉大饼", "Li Liangui smoked pork pancake"]
    },
    {
      id: "siping-barbecue",
      name: "四平烧烤",
      englishName: "Siping Barbecue",
      category: "烧烤",
      taste: "炭香浓、咸辣鲜香、肉香明显",
      profile: "以肉串、鸡架、筋皮子、蔬菜和豆制品为常见内容，撒孜然辣椒后香气浓烈",
      scene: "它是四平夜宵和朋友小聚的重要选择，也展示东北城市烧烤的热闹气氛",
      recommendedSeason: "夏秋夜晚最佳",
      ingredients: ["羊肉", "牛肉", "孜然", "辣椒"],
      imageKeywords: ["四平烧烤", "Siping barbecue"]
    },
    {
      id: "siping-yitong-roast-pigeon",
      name: "伊通烧鸽子",
      englishName: "Yitong Roast Pigeon",
      category: "名菜",
      taste: "皮香肉嫩、咸香入味、禽肉鲜美",
      profile: "以鸽子腌制后烧烤或烤制，成品外皮焦香，肉质细嫩，是伊通一带较有特色的禽肉菜",
      scene: "它适合宴请和特色餐馆点单，能体现四平周边满族文化与地方食材的结合",
      recommendedSeason: "四季皆宜，秋冬热食更香",
      ingredients: ["鸽子", "蜂蜜", "酱油", "香料"],
      imageKeywords: ["伊通烧鸽子", "Yitong roast pigeon"]
    },
    {
      id: "siping-manchu-hotpot",
      name: "满族火锅",
      englishName: "Manchu Hot Pot",
      category: "火锅",
      taste: "酸菜开胃、汤味浓厚、肉香暖身",
      profile: "以酸菜、白肉、血肠、冻豆腐和粉条入锅，适合多人围坐慢煮，热气足且分量实在",
      scene: "它在四平冬季餐桌上很有亲切感，也能体现吉林中部满族饮食传统",
      recommendedSeason: "冬季最佳",
      ingredients: ["酸菜", "白肉", "血肠", "冻豆腐"],
      imageKeywords: ["满族火锅", "Manchu hot pot"]
    },
    {
      id: "siping-gongzhuling-corn",
      name: "公主岭玉米",
      englishName: "Gongzhuling Corn",
      category: "特产",
      taste: "清甜软糯、谷物香浓、颗粒饱满",
      profile: "依托黑土地农业条件，玉米颗粒饱满，可鲜食、煮食、烤食，也可加工成玉米制品",
      scene: "它是四平农产品名片之一，适合在夏秋季节作为旅行伴手礼和家常主食",
      recommendedSeason: "夏末秋初最佳",
      ingredients: ["玉米", "清水", "盐", "黄油"],
      imageKeywords: ["公主岭玉米", "Gongzhuling corn"]
    }
  ]),
  makeCity("jilin-liaoyuan", "辽源市", [
    {
      id: "liaoyuan-dawan-cai",
      name: "辽源大碗菜",
      englishName: "Liaoyuan Big Bowl Dishes",
      category: "家常菜",
      taste: "分量足、酱香厚重、热乎下饭",
      profile: "常以炖肉、粉条、白菜、豆腐和土豆等组合成大碗热菜，味道浓厚，适合多人共享",
      scene: "它体现辽源家庭餐馆和东北家常菜重实惠、重热乎的餐桌性格",
      recommendedSeason: "秋冬最佳",
      ingredients: ["猪肉", "白菜", "粉条", "土豆"],
      imageKeywords: ["辽源大碗菜", "Liaoyuan big bowl dishes"]
    },
    {
      id: "liaoyuan-dongfeng-deer-banquet",
      name: "东丰梅花鹿宴",
      englishName: "Dongfeng Sika Deer Banquet",
      category: "宴席菜",
      taste: "肉香细嫩、滋味醇厚、地方特产感强",
      profile: "围绕东丰梅花鹿相关食材设计，常见鹿肉炖煮、烧烤或汤菜，强调特产和宴席体验",
      scene: "它适合特色餐馆和旅游接待，呈现辽源东丰梅花鹿产业与地方餐饮的结合",
      recommendedSeason: "秋冬和节庆宴席最佳",
      ingredients: ["鹿肉", "枸杞", "葱姜", "高汤"],
      imageKeywords: ["东丰梅花鹿宴", "Dongfeng sika deer banquet"]
    },
    {
      id: "liaoyuan-barbecue",
      name: "辽源烧烤",
      englishName: "Liaoyuan Barbecue",
      category: "烧烤",
      taste: "炭香浓、咸辣鲜香、夜宵感强",
      profile: "以肉串、鸡翅、烤豆制品和蔬菜为常见内容，调味直接，适合夜间聚餐",
      scene: "它是辽源城市夜生活中的烟火味，也延续东北各地都热爱的烧烤传统",
      recommendedSeason: "夏秋夜晚最佳",
      ingredients: ["羊肉", "鸡翅", "孜然", "辣椒"],
      imageKeywords: ["辽源烧烤", "Liaoyuan barbecue"]
    },
    {
      id: "liaoyuan-nianhuoshao",
      name: "粘火勺",
      englishName: "Sticky Rice Griddle Cake",
      category: "面点",
      taste: "软糯香甜、外皮微焦、豆香浓",
      profile: "常以糯性粮食面团包入豆沙或糖馅，经烙制后外层微焦，内部软糯",
      scene: "它适合冬季和节庆食用，带有东北家庭制作年节面点的温暖记忆",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["糯米粉", "红豆", "白糖", "植物油"],
      imageKeywords: ["粘火勺", "sticky rice griddle cake"]
    },
    {
      id: "liaoyuan-sauerkraut-pork",
      name: "酸菜白肉",
      englishName: "Sauerkraut with Pork Belly",
      category: "名菜",
      taste: "酸香解腻、白肉鲜香、汤味醇厚",
      profile: "以东北酸菜和猪五花肉同煮，酸菜吸收肉香，白肉肥而不腻，是冬季常见热菜",
      scene: "它适合辽源家庭聚餐和寒冷季节，体现东北冬储酸菜与肉食传统",
      recommendedSeason: "冬季最佳",
      ingredients: ["酸菜", "猪五花肉", "粉条", "蒜泥"],
      imageKeywords: ["酸菜白肉", "sauerkraut pork belly"]
    }
  ]),
  makeCity("jilin-tonghua", "通化市", [
    {
      id: "tonghua-wine",
      name: "通化葡萄酒",
      englishName: "Tonghua Wine",
      category: "特产饮品",
      taste: "果香浓郁、酸甜平衡、酒体柔和",
      profile: "依托当地葡萄种植和酿造传统，常见甜型、半甜型和山葡萄酒，适合作为餐酒和伴手礼",
      scene: "它展现通化山地气候与葡萄酒产业，也让吉林美食地图拥有饮品维度",
      recommendedSeason: "秋冬和节庆餐桌最佳",
      ingredients: ["山葡萄", "葡萄汁", "酵母", "清水"],
      imageKeywords: ["通化葡萄酒", "Tonghua wine"]
    },
    {
      id: "tonghua-jian-korean-brazier",
      name: "集安高丽火盆",
      englishName: "Jian Korean Brazier",
      category: "火锅",
      taste: "热辣鲜香、肉菜丰富、锅气浓",
      profile: "以炭火或热锅盛装肉类、豆制品、粉条和蔬菜，口味热烈，兼具朝鲜族风味和东北热菜特色",
      scene: "它适合集安旅游和多人聚餐，能体现边境文化和朝鲜族餐饮影响",
      recommendedSeason: "秋冬最佳",
      ingredients: ["牛肉", "粉条", "豆腐", "辣椒酱"],
      imageKeywords: ["集安高丽火盆", "Jian Korean brazier"]
    },
    {
      id: "tonghua-korean-rice-cake",
      name: "朝鲜族打糕",
      englishName: "Korean Rice Cake",
      category: "甜点",
      taste: "软糯香甜、米香明显、蘸粉细腻",
      profile: "以糯米蒸熟后反复捶打成糕，常蘸黄豆粉或糖食用，口感柔韧",
      scene: "它适合节庆和民俗体验，展现通化地区朝鲜族饮食文化",
      recommendedSeason: "四季皆宜，节庆时更常见",
      ingredients: ["糯米", "黄豆粉", "白糖", "盐"],
      imageKeywords: ["朝鲜族打糕", "Korean rice cake"]
    },
    {
      id: "tonghua-wild-vegetables",
      name: "通化山野菜",
      englishName: "Tonghua Wild Vegetables",
      category: "山珍",
      taste: "清香爽口、微苦回甘、解腻开胃",
      profile: "依托长白山余脉林地资源，常见刺嫩芽、蕨菜、猴腿菜等，可凉拌、蘸酱或炒肉",
      scene: "它适合春夏餐桌，也能平衡肉食和火锅的厚重感",
      recommendedSeason: "春夏最佳",
      ingredients: ["刺嫩芽", "蕨菜", "猴腿菜", "大酱"],
      imageKeywords: ["通化山野菜", "Tonghua wild vegetables"]
    },
    {
      id: "tonghua-ginseng-chicken-soup",
      name: "人参鸡汤",
      englishName: "Ginseng Chicken Soup",
      category: "汤食",
      taste: "汤味醇厚、参香淡雅、鸡肉鲜嫩",
      profile: "以人参和鸡肉同炖，汤味温润，带有长白山人参的草本香气，是通化滋补型菜肴代表",
      scene: "它适合秋冬和家庭宴席，也体现通化人参产区的物产优势",
      recommendedSeason: "秋冬最佳",
      ingredients: ["鸡肉", "人参", "枸杞", "姜片"],
      imageKeywords: ["人参鸡汤", "ginseng chicken soup"]
    }
  ]),
  makeCity("jilin-baishan", "白山市", [
    {
      id: "baishan-changbai-mountain-feast",
      name: "长白山山珍宴",
      englishName: "Changbai Mountain Wild Feast",
      category: "山珍",
      taste: "菌香浓、山野味足、鲜香多层次",
      profile: "以蘑菇、木耳、山野菜和林下特产入菜，做法可炖、炒、凉拌或入汤，突出山林物产",
      scene: "它适合长白山旅游和宴请，展现白山最具识别度的自然资源",
      recommendedSeason: "夏秋山珍丰富时最佳",
      ingredients: ["蘑菇", "木耳", "山野菜", "林下参"],
      imageKeywords: ["长白山山珍宴", "Changbai Mountain wild feast"]
    },
    {
      id: "baishan-fusong-ginseng-banquet",
      name: "抚松人参宴",
      englishName: "Fusong Ginseng Banquet",
      category: "宴席菜",
      taste: "参香淡雅、汤味醇厚、滋味温润",
      profile: "围绕抚松人参设计菜品，可炖鸡、入汤、做甜品或配药膳，突出长白山人参香气",
      scene: "它适合特色餐馆和旅游接待，是白山人参产业与餐饮结合的代表",
      recommendedSeason: "秋冬和节庆宴席最佳",
      ingredients: ["人参", "鸡肉", "枸杞", "蜂蜜"],
      imageKeywords: ["抚松人参宴", "Fusong ginseng banquet"]
    },
    {
      id: "baishan-korean-cold-noodles",
      name: "朝鲜族冷面",
      englishName: "Korean Cold Noodles",
      category: "面食",
      taste: "酸甜清凉、筋道微辣、爽口解腻",
      profile: "以冷汤、面条、辣酱、牛肉、鸡蛋和泡菜组成，口感清爽，适合夏季食用",
      scene: "它展现白山地区朝鲜族饮食影响，也能平衡山珍宴和肉食的厚重",
      recommendedSeason: "夏季最佳",
      ingredients: ["冷面", "牛肉", "泡菜", "鸡蛋"],
      imageKeywords: ["朝鲜族冷面", "Korean cold noodles"]
    },
    {
      id: "baishan-songhua-river-fish",
      name: "松花江鱼",
      englishName: "Songhua River Fish",
      category: "鱼鲜",
      taste: "鱼肉鲜嫩、汤味清醇、江鲜味足",
      profile: "以松花江流域鱼鲜为基础，可清炖、红烧或酱焖，鱼肉细嫩，汤汁鲜美",
      scene: "它适合江边餐馆和家庭宴请，呈现白山山水之间的鱼鲜资源",
      recommendedSeason: "春秋最佳",
      ingredients: ["松花江鱼", "豆腐", "葱姜", "香菜"],
      imageKeywords: ["松花江鱼", "Songhua River fish"]
    },
    {
      id: "baishan-blueberry",
      name: "长白山蓝莓",
      englishName: "Changbai Mountain Blueberries",
      category: "特产",
      taste: "酸甜清香、果香浓、汁水充足",
      profile: "依托长白山生态环境，蓝莓可鲜食，也可加工成果酱、果汁和甜点，风味清新",
      scene: "它适合作为夏秋旅行伴手礼，也展示白山林果物产的清爽一面",
      recommendedSeason: "夏季最佳",
      ingredients: ["蓝莓", "白糖", "酸奶", "蜂蜜"],
      imageKeywords: ["长白山蓝莓", "Changbai Mountain blueberries"]
    }
  ]),
  makeCity("jilin-songyuan", "松原市", [
    {
      id: "songyuan-chagan-lake-fish-feast",
      name: "查干湖鱼宴",
      englishName: "Chagan Lake Fish Feast",
      category: "鱼鲜",
      taste: "鱼肉鲜嫩、汤味醇厚、湖鲜味足",
      profile: "以查干湖胖头鱼等湖鲜为核心，可炖、烧、酱焖或做全鱼宴，分量足且鲜味明显",
      scene: "它与查干湖冬捕和旅游体验紧密相连，是松原最有代表性的地方宴席之一",
      recommendedSeason: "冬捕季和春秋最佳",
      ingredients: ["查干湖鱼", "豆腐", "葱姜", "大酱"],
      imageKeywords: ["查干湖鱼宴", "Chagan Lake fish feast"]
    },
    {
      id: "songyuan-mongolian-hand-meat",
      name: "蒙古族手把肉",
      englishName: "Mongolian Hand-Grasped Meat",
      category: "肉食",
      taste: "原味鲜香、肉质紧实、蘸盐清爽",
      profile: "常以羊肉清水煮熟后大块上桌，蘸盐、韭菜花或蒜泥食用，突出肉质本味",
      scene: "它体现松原前郭等地蒙古族饮食传统，适合节庆和多人待客",
      recommendedSeason: "秋冬最佳，夏季草原旅游也常见",
      ingredients: ["羊肉", "盐", "韭菜花", "葱"],
      imageKeywords: ["蒙古族手把肉", "Mongolian hand-grasped meat"]
    },
    {
      id: "songyuan-qianguo-roast-lamb-leg",
      name: "前郭烤羊腿",
      englishName: "Qianguo Roast Lamb Leg",
      category: "名菜",
      taste: "外焦里嫩、孜然香浓、肉香厚实",
      profile: "以羊腿腌制后烤制，外层焦香，内里鲜嫩，常配孜然、辣椒和洋葱",
      scene: "它适合草原旅游、夜间聚餐和宴请，展现松原蒙古族风味",
      recommendedSeason: "夏秋和节庆宴席最佳",
      ingredients: ["羊腿", "孜然", "辣椒", "洋葱"],
      imageKeywords: ["前郭烤羊腿", "Qianguo roast lamb leg"]
    },
    {
      id: "songyuan-rice",
      name: "松原大米",
      englishName: "Songyuan Rice",
      category: "特产",
      taste: "米香清雅、软糯回甘、颗粒饱满",
      profile: "依托松嫩平原稻作条件，蒸熟后米香明显，适合搭配鱼宴、炖菜和家常炒菜",
      scene: "它展示松原农业物产优势，也是当地家庭餐桌最基础的主食风味",
      recommendedSeason: "秋季新米最佳",
      ingredients: ["松原大米", "清水", "杂粮", "稻米"],
      imageKeywords: ["松原大米", "Songyuan rice"]
    },
    {
      id: "songyuan-sauerkraut-vermicelli",
      name: "酸菜炖粉条",
      englishName: "Sauerkraut Stewed Vermicelli",
      category: "家常菜",
      taste: "酸香开胃、粉条入味、汤汁浓厚",
      profile: "以东北酸菜、粉条和猪肉同炖，酸菜吸油解腻，粉条吸收汤汁后柔韧入味",
      scene: "它适合冬季家庭餐桌，是松原和东北各地都熟悉的热乎炖菜",
      recommendedSeason: "冬季最佳",
      ingredients: ["酸菜", "粉条", "猪肉", "葱姜"],
      imageKeywords: ["酸菜炖粉条", "sauerkraut stewed vermicelli"]
    }
  ]),
  makeCity("jilin-baicheng", "白城市", [
    {
      id: "baicheng-taonan-xiangjiu",
      name: "洮南香酒",
      englishName: "Taonan Xiangjiu",
      category: "特产饮品",
      taste: "酒香清冽、粮香明显、回味柔和",
      profile: "以粮食酿造为基础，香气清雅，常作为地方特产和宴席饮品出现",
      scene: "它展示白城洮南地区酿造传统，也适合作为节庆伴手礼",
      recommendedSeason: "四季皆宜，节庆宴席更常见",
      ingredients: ["高粱", "小麦", "清水", "酒曲"],
      imageKeywords: ["洮南香酒", "Taonan Xiangjiu"]
    },
    {
      id: "baicheng-roast-lamb-leg",
      name: "白城烤羊腿",
      englishName: "Baicheng Roast Lamb Leg",
      category: "名菜",
      taste: "外焦里嫩、孜然香浓、肉香明显",
      profile: "以羊腿腌制后烤制，外皮焦香，内里鲜嫩，适合多人分享",
      scene: "它体现白城草原和农牧交错地区的肉食传统，也常见于夜间餐饮和宴请",
      recommendedSeason: "夏秋和节庆宴席最佳",
      ingredients: ["羊腿", "孜然", "辣椒", "洋葱"],
      imageKeywords: ["白城烤羊腿", "Baicheng roast lamb leg"]
    },
    {
      id: "baicheng-zhenlai-rice",
      name: "镇赉大米",
      englishName: "Zhenlai Rice",
      category: "特产",
      taste: "米香清雅、软糯回甘、颗粒饱满",
      profile: "依托嫩江流域和湿地稻作条件，蒸熟后口感软糯，适合搭配炖菜和鱼肉",
      scene: "它是白城农业物产的重要代表，也让当地餐桌有了细腻主食风味",
      recommendedSeason: "秋季新米最佳",
      ingredients: ["镇赉大米", "清水", "稻米", "杂粮"],
      imageKeywords: ["镇赉大米", "Zhenlai rice"]
    },
    {
      id: "baicheng-taobei-grain-pancake",
      name: "洮北杂粮煎饼",
      englishName: "Taobei Multigrain Pancake",
      category: "面点",
      taste: "谷物香浓、薄脆耐嚼、咸香朴实",
      profile: "以玉米、高粱、荞麦等杂粮制成煎饼，可夹菜、卷肉或蘸酱食用，饱腹耐吃",
      scene: "它体现白城旱作杂粮传统，适合作为早餐和便携主食",
      recommendedSeason: "四季皆宜",
      ingredients: ["玉米面", "荞麦面", "高粱面", "大酱"],
      imageKeywords: ["洮北杂粮煎饼", "Taobei multigrain pancake"]
    },
    {
      id: "baicheng-mongolian-milk-tea",
      name: "蒙古族奶茶",
      englishName: "Mongolian Milk Tea",
      category: "奶制品",
      taste: "咸香醇厚、奶香明显、茶味温和",
      profile: "以砖茶、牛奶和少量盐煮成，可加入炒米或奶皮子，兼具饮品和早餐功能",
      scene: "它体现白城西部草原文化和蒙古族待客传统，适合寒冷清晨饮用",
      recommendedSeason: "秋冬最佳，四季可饮",
      ingredients: ["砖茶", "牛奶", "盐", "炒米"],
      imageKeywords: ["蒙古族奶茶", "Mongolian milk tea"]
    }
  ]),
  makeCity("jilin-yanbian", "延边朝鲜族自治州", [
    {
      id: "yanbian-yanji-cold-noodles",
      name: "延吉冷面",
      englishName: "Yanji Cold Noodles",
      category: "面食",
      taste: "酸甜清凉、筋道爽口、微辣开胃",
      profile: "以冷汤、荞麦或淀粉面、牛肉、鸡蛋、梨片和泡菜组成，汤味清爽，面条筋道",
      scene: "它是延边最具知名度的美食之一，夏季尤其受欢迎，也适合搭配烤肉解腻",
      recommendedSeason: "夏季最佳",
      ingredients: ["冷面", "牛肉", "泡菜", "鸡蛋"],
      imageKeywords: ["延吉冷面", "Yanji cold noodles"]
    },
    {
      id: "yanbian-barbecue",
      name: "延边烤肉",
      englishName: "Yanbian Barbecue",
      category: "烧烤",
      taste: "炭香浓、肉香鲜明、蘸料丰富",
      profile: "以牛肉、猪肉和内脏等烤制，常配苏子叶、蒜片、辣酱和泡菜，风味热烈",
      scene: "它是延边夜间餐饮和朋友聚会的重要选择，也展现朝鲜族餐桌的分享感",
      recommendedSeason: "四季皆宜，夏秋夜晚最佳",
      ingredients: ["牛肉", "苏子叶", "蒜片", "辣酱"],
      imageKeywords: ["延边烤肉", "Yanbian barbecue"]
    },
    {
      id: "yanbian-korean-rice-cake",
      name: "朝鲜族打糕",
      englishName: "Korean Rice Cake",
      category: "甜点",
      taste: "软糯香甜、米香明显、蘸粉细腻",
      profile: "以糯米蒸熟后捶打成糕，常蘸黄豆粉或糖食用，是朝鲜族节庆和日常点心代表",
      scene: "它适合民俗体验、节日餐桌和伴手礼，体现延边朝鲜族饮食文化",
      recommendedSeason: "四季皆宜，节庆时更常见",
      ingredients: ["糯米", "黄豆粉", "白糖", "盐"],
      imageKeywords: ["朝鲜族打糕", "Korean rice cake"]
    },
    {
      id: "yanbian-bibimbap",
      name: "石锅拌饭",
      englishName: "Stone Pot Bibimbap",
      category: "主食",
      taste: "酱香浓、锅巴焦香、配菜丰富",
      profile: "以米饭、蔬菜、鸡蛋、肉类和辣酱放入热石锅拌食，锅底形成焦香锅巴",
      scene: "它在延边餐馆中很常见，适合单人正餐，也能展现朝鲜族饮食的色彩和搭配",
      recommendedSeason: "四季皆宜，冬季热石锅更暖身",
      ingredients: ["米饭", "鸡蛋", "蔬菜", "辣酱"],
      imageKeywords: ["石锅拌饭", "stone pot bibimbap"]
    },
    {
      id: "yanbian-sundae",
      name: "米肠",
      englishName: "Korean Blood Sausage",
      category: "小吃",
      taste: "软糯咸香、米香和血肠香融合、蘸料开胃",
      profile: "以肠衣包入糯米、猪血和调料蒸煮而成，切片后蘸盐、辣椒粉或酱料食用",
      scene: "它常见于延边市场、小吃店和朝鲜族餐桌，是很有地方辨识度的风味小吃",
      recommendedSeason: "四季皆宜",
      ingredients: ["糯米", "猪血", "肠衣", "葱"],
      imageKeywords: ["米肠", "Korean blood sausage"]
    },
    {
      id: "yanbian-kimchi",
      name: "辣白菜",
      englishName: "Kimchi",
      category: "小菜",
      taste: "酸辣爽脆、蒜香浓、发酵香明显",
      profile: "以白菜、辣椒粉、蒜、姜和调味料发酵制成，酸辣开胃，是延边餐桌高频小菜",
      scene: "它可搭配冷面、烤肉、米饭和汤菜，几乎贯穿朝鲜族日常饮食",
      recommendedSeason: "四季皆宜，秋冬腌制季最有氛围",
      ingredients: ["白菜", "辣椒粉", "大蒜", "姜"],
      imageKeywords: ["辣白菜", "kimchi"]
    },
    {
      id: "yanbian-pollack",
      name: "明太鱼",
      englishName: "Pollack",
      category: "鱼鲜",
      taste: "鱼香浓、干香耐嚼、辣味开胃",
      profile: "可做干明太鱼、辣拌明太鱼或汤菜，鱼肉紧实，调味后咸辣鲜香",
      scene: "它常作为下酒菜、小菜或汤料出现，体现延边朝鲜族海产加工和调味传统",
      recommendedSeason: "四季皆宜，冬季干制品更常见",
      ingredients: ["明太鱼", "辣椒酱", "蒜", "芝麻"],
      imageKeywords: ["明太鱼", "pollack"]
    },
    {
      id: "yanbian-samgyetang",
      name: "参鸡汤",
      englishName: "Samgyetang",
      category: "汤食",
      taste: "汤味温润、参香淡雅、鸡肉软嫩",
      profile: "以整鸡、糯米、人参、红枣和蒜同炖，汤味清润，带有滋补意味",
      scene: "它适合秋冬和家庭宴席，也把延边朝鲜族汤食与吉林人参资源联系起来",
      recommendedSeason: "秋冬最佳",
      ingredients: ["鸡肉", "人参", "糯米", "红枣"],
      imageKeywords: ["参鸡汤", "samgyetang"]
    }
  ])
]
