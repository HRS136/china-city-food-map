import type { CityFood, Food } from "../types"

const province = "河南"
const provinceId = "henan"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。河南饮食受中原农耕、黄河与淮河水系、古都宴饮、豫东平原、豫西山地和南阳盆地物产共同影响，讲究汤香、面香、麦香、肉香和朴实厚重的饱腹感，也重视早市、夜市、集市、老字号和家庭餐桌中反复传承的日常味道。许多菜点看似简单，却把高汤、面食、香料、羊牛肉、豆制品、蒸碗、烧鸡和地方农产处理得层次分明；有的适合清晨热乎入口，有的常在宴席和节令聚会中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地物产、历史记忆、待客方式和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、交通往来、民间节令和本地餐饮传统密切相关。${seed.history}经过饭庄、街头摊点、老字号、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const henan: CityFood[] = [
  makeCity("henan-zhengzhou", "郑州市", [
    {
      id: "henan-zhengzhou-huimian",
      name: "烩面",
      englishName: "Zhengzhou Huimian Noodles",
      category: "面食",
      taste: "汤浓面筋、羊肉鲜香、滋味醇厚",
      profile: "以宽厚手工面片配羊肉高汤、海带丝、千张、粉条和香菜，汤白味浓，面片筋道，是郑州乃至河南最具代表性的汤面之一",
      history: "烩面在郑州城市餐饮中影响极大，融合中原面食和羊肉汤传统，老店、夜市和连锁餐馆共同推动它成为河南味道名片。",
      recommendedSeason: "四季皆宜，秋冬热汤面最佳",
      ingredients: ["面粉", "羊肉汤", "海带丝", "千张"],
      imageKeywords: ["郑州烩面", "Zhengzhou Huimian noodles"]
    },
    {
      id: "henan-zhengzhou-hulatang",
      name: "胡辣汤",
      englishName: "Henan Spicy Pepper Soup",
      category: "早点",
      taste: "胡椒辛香、汤体浓稠、配料丰富",
      profile: "以骨汤或牛羊肉汤为底，加入面筋、粉条、木耳、黄花菜和胡椒香料熬成，汤体浓稠暖胃，是郑州清晨最常见的早餐之一",
      history: "胡辣汤流行于河南多地，郑州作为省会汇聚多种流派，早市摊点和社区小店让它成为城市早餐核心。",
      recommendedSeason: "秋冬最佳，清晨热饮最舒服",
      ingredients: ["高汤", "面筋", "粉条", "胡椒"],
      imageKeywords: ["郑州胡辣汤", "Henan spicy pepper soup"]
    },
    {
      id: "henan-zhengzhou-geji-menbing",
      name: "葛记焖饼",
      englishName: "Geji Braised Pancake",
      category: "小吃",
      taste: "饼丝柔韧、肉香浓郁、汤汁入味",
      profile: "以烙饼切丝后与肉片、青菜和高汤焖制，饼丝吸收汤汁后柔韧入味，是郑州老字号小吃中很有城市记忆的一道",
      history: "葛记焖饼源于郑州老字号经营和中原烙饼主食传统，因做法扎实、味道稳定而长期受到本地人喜爱。",
      recommendedSeason: "四季皆宜，秋冬热焖最香",
      ingredients: ["烙饼", "猪肉", "青菜", "高汤"],
      imageKeywords: ["葛记焖饼", "Geji braised pancake"]
    },
    {
      id: "henan-zhengzhou-huanghe-liyu",
      name: "黄河鲤鱼",
      englishName: "Yellow River Carp",
      category: "河鲜",
      taste: "鱼肉鲜嫩、汤汁醇厚、酸甜咸鲜皆宜",
      profile: "以黄河鲤鱼清蒸、红烧、糖醋或炖汤，鱼肉细嫩，常作为宴席大菜出现，是郑州黄河文化和中原河鲜的代表",
      history: "黄河鲤鱼依托黄河水系和河南宴席传统成名，历来带有吉祥寓意，也常被用于展示地方物产。",
      recommendedSeason: "春秋鱼鲜时最佳",
      ingredients: ["鲤鱼", "葱姜", "香醋", "高汤"],
      imageKeywords: ["黄河鲤鱼", "Yellow River carp"]
    },
    {
      id: "henan-zhengzhou-tongziji",
      name: "桶子鸡",
      englishName: "Tongzi Chicken",
      category: "熟食",
      taste: "鸡肉紧实、卤香清雅、咸鲜入味",
      profile: "以整鸡经卤煮或熏卤而成，皮色黄亮，肉质细嫩，冷切热食皆宜，是郑州熟食店和家宴中常见的传统禽肉风味",
      history: "桶子鸡在河南多地流传，郑州版本受老字号熟食和中原卤味传统影响，常作为宴席冷盘或节日食品。",
      recommendedSeason: "四季皆宜，年节宴席常见",
      ingredients: ["鸡肉", "老卤", "葱姜", "香料"],
      imageKeywords: ["郑州桶子鸡", "Tongzi chicken"]
    },
    {
      id: "henan-zhengzhou-tieguodan",
      name: "铁锅蛋",
      englishName: "Iron Pot Eggs",
      category: "名菜",
      taste: "蛋香浓郁、外焦内嫩、咸鲜适口",
      profile: "以鸡蛋液配火腿、虾仁或葱花等入铁锅加热成菜，边缘焦香，内部柔嫩，是豫菜中具有老派饭庄气质的传统菜",
      history: "铁锅蛋与郑州传统饭庄和豫菜烹调技法有关，讲究锅具火候和蛋液成熟度，曾是宴席中的特色菜式。",
      recommendedSeason: "四季皆宜，宴席和家常都适合",
      ingredients: ["鸡蛋", "火腿", "葱花", "高汤"],
      imageKeywords: ["郑州铁锅蛋", "iron pot eggs"]
    },
    {
      id: "henan-zhengzhou-shaokao",
      name: "郑州烧烤",
      englishName: "Zhengzhou Barbecue",
      category: "烧烤",
      taste: "炭火焦香、孜然浓郁、鲜辣过瘾",
      profile: "以羊肉串、烤筋、烤饼、烤蔬菜和各类小串为主，调味偏孜然、辣椒和盐香，是郑州夜市和朋友聚餐中很有存在感的风味",
      history: "郑州烧烤随着夜市经济、铁路枢纽城市人口流动和中原宵夜文化发展，形成兼容南北口味的城市烧烤风格。",
      recommendedSeason: "春夏秋夜宵最佳",
      ingredients: ["羊肉", "孜然", "辣椒面", "烤饼"],
      imageKeywords: ["郑州烧烤", "Zhengzhou barbecue"]
    },
    {
      id: "henan-zhengzhou-youmotou",
      name: "油馍头",
      englishName: "Henan Fried Dough Sticks",
      category: "早点",
      taste: "外酥内软、麦香油润、咸香耐吃",
      profile: "以发酵面团切段油炸而成，个头小巧，外皮焦香，常配胡辣汤、豆腐脑或粥，是郑州早餐摊中最经典的搭配之一",
      history: "油馍头承接中原油炸面点传统，因便宜、热乎、适合配汤而在河南早市长期流行。",
      recommendedSeason: "四季皆宜，清晨刚炸出锅最佳",
      ingredients: ["面粉", "酵母", "食用油", "盐"],
      imageKeywords: ["河南油馍头", "Henan fried dough sticks"]
    }
  ]),
  makeCity("henan-kaifeng", "开封市", [
    {
      id: "henan-kaifeng-guantangbao",
      name: "灌汤包",
      englishName: "Kaifeng Soup Dumplings",
      category: "面点",
      taste: "皮薄汤多、肉馅鲜嫩、口感细腻",
      profile: "以薄皮包入鲜肉馅和皮冻，蒸熟后汤汁充盈，吃时讲究先开窗、再喝汤、后吃馅，是开封最具知名度的传统点心",
      history: "开封灌汤包与北宋都城饮食和老字号点心铺传统相连，长期作为开封小吃和旅游美食代表。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["面粉", "猪肉", "皮冻", "葱姜"],
      imageKeywords: ["开封灌汤包", "Kaifeng soup dumplings"]
    },
    {
      id: "henan-kaifeng-tongziji",
      name: "桶子鸡",
      englishName: "Kaifeng Tongzi Chicken",
      category: "熟食",
      taste: "卤香清雅、鸡肉紧实、咸鲜入味",
      profile: "以整鸡经卤制后成菜，皮黄肉嫩，香气温和，冷切最能体现细嫩口感，是开封老字号熟食中的代表",
      history: "开封桶子鸡传承当地卤鸡和宴席冷盘传统，因古城老店和游客市场传播而广为人知。",
      recommendedSeason: "四季皆宜，年节和宴席常见",
      ingredients: ["鸡肉", "老卤", "花椒", "葱姜"],
      imageKeywords: ["开封桶子鸡", "Kaifeng Tongzi chicken"]
    },
    {
      id: "henan-kaifeng-liyu-beimian",
      name: "鲤鱼焙面",
      englishName: "Sweet and Sour Carp with Fried Noodles",
      category: "名菜",
      taste: "鱼肉酸甜、焙面酥脆、汤汁浓亮",
      profile: "以糖醋鲤鱼搭配细如发丝的油炸焙面，鱼肉鲜嫩，焙面吸汁后酥中带软，是开封宴席中最具观赏性的传统菜",
      history: "鲤鱼焙面源于开封传统豫菜和黄河鲤鱼食俗，结合炸烹和面点技法，带有古都宴饮气质。",
      recommendedSeason: "春秋鱼鲜时最佳，宴席四季常见",
      ingredients: ["鲤鱼", "细面", "香醋", "白糖"],
      imageKeywords: ["开封鲤鱼焙面", "sweet and sour carp fried noodles"]
    },
    {
      id: "henan-kaifeng-chaoliangfen",
      name: "炒凉粉",
      englishName: "Kaifeng Fried Mung Bean Jelly",
      category: "小吃",
      taste: "外焦内软、蒜香酱香、微辣开胃",
      profile: "以凉粉切块后在铁锅中煎炒，加入蒜汁、酱料、辣椒和葱花，表面焦香，内里滑嫩，是开封夜市和街头小吃中的经典",
      history: "炒凉粉来自开封市井小吃和夜市传统，因食材朴素、锅气明显而长期受到本地人喜爱。",
      recommendedSeason: "四季皆宜，夜市现炒最佳",
      ingredients: ["凉粉", "蒜汁", "辣椒", "酱料"],
      imageKeywords: ["开封炒凉粉", "Kaifeng fried mung bean jelly"]
    },
    {
      id: "henan-kaifeng-yangrou-kangmo",
      name: "羊肉炕馍",
      englishName: "Mutton Kangmo Flatbread",
      category: "面点",
      taste: "饼皮焦香、羊肉鲜香、孜然味足",
      profile: "以面饼夹入羊肉馅或羊肉片，在鏊子上炕烙至外皮焦脆，肉香和麦香交融，是开封夜市极具人气的小吃",
      history: "羊肉炕馍融合中原烙饼和羊肉饮食传统，随开封夜市文化兴盛而成为游客必尝风味。",
      recommendedSeason: "秋冬热食最佳，夜市四季常见",
      ingredients: ["面粉", "羊肉", "孜然", "葱花"],
      imageKeywords: ["羊肉炕馍", "mutton Kangmo flatbread"]
    }
  ]),
  makeCity("henan-luoyang", "洛阳市", [
    {
      id: "henan-luoyang-shuixi",
      name: "洛阳水席",
      englishName: "Luoyang Water Banquet",
      category: "宴席菜",
      taste: "汤菜连绵、酸辣鲜香、层次丰富",
      profile: "以多道汤菜组成宴席，热菜一道接一道如流水上席，常见燕菜、连汤肉片、焦炸丸子等，是洛阳最具代表性的古都宴席",
      history: "洛阳水席与古都宴饮、民间婚宴和汤菜传统有关，名称既指菜品多带汤，也指上菜流程如流水。",
      recommendedSeason: "秋冬宴席最佳，四季可品",
      ingredients: ["高汤", "萝卜", "肉片", "丸子"],
      imageKeywords: ["洛阳水席", "Luoyang water banquet"]
    },
    {
      id: "henan-luoyang-niuroutang",
      name: "牛肉汤",
      englishName: "Luoyang Beef Soup",
      category: "汤羹",
      taste: "汤白味浓、牛肉鲜香、胡椒暖胃",
      profile: "以牛骨和牛肉熬汤，配薄切牛肉、葱花、香菜和饼丝，汤味醇厚，是洛阳清晨最具存在感的早餐之一",
      history: "洛阳牛肉汤与中原牛肉汤文化、早市摊点和城市作息关系密切，很多老店清晨排队最能体现人气。",
      recommendedSeason: "秋冬最佳，清晨热汤最舒服",
      ingredients: ["牛肉", "牛骨汤", "香菜", "饼丝"],
      imageKeywords: ["洛阳牛肉汤", "Luoyang beef soup"]
    },
    {
      id: "henan-luoyang-yangroutang",
      name: "羊肉汤",
      englishName: "Luoyang Mutton Soup",
      category: "汤羹",
      taste: "羊汤鲜浓、肉香醇厚、辛香暖身",
      profile: "以羊骨和羊肉慢熬白汤，配葱花、香菜、辣椒油和饼，汤味浓而不膻，是洛阳冬季早市和汤馆的传统选择",
      history: "洛阳羊肉汤承接豫西羊肉汤和集市早餐传统，与牛肉汤共同构成洛阳汤文化的重要部分。",
      recommendedSeason: "冬季最佳，寒冷清晨最受欢迎",
      ingredients: ["羊肉", "羊骨", "胡椒", "香菜"],
      imageKeywords: ["洛阳羊肉汤", "Luoyang mutton soup"]
    },
    {
      id: "henan-luoyang-bufantang",
      name: "不翻汤",
      englishName: "Luoyang Bufan Soup",
      category: "小吃",
      taste: "汤酸微辣、饼皮柔软、配料丰富",
      profile: "以薄饼不翻面烙制后入汤，配粉丝、海带、豆腐皮、丸子和酸辣汤底，口感丰富，是洛阳老城小吃代表",
      history: "不翻汤因饼皮烙制时不翻面得名，源于洛阳街头汤食和夜市文化，适合清晨或夜间热食。",
      recommendedSeason: "四季皆宜，秋冬热汤最佳",
      ingredients: ["薄饼", "粉丝", "海带", "酸辣汤"],
      imageKeywords: ["洛阳不翻汤", "Luoyang Bufan soup"]
    },
    {
      id: "henan-luoyang-mudan-yancai",
      name: "牡丹燕菜",
      englishName: "Luoyang Peony Yan Cai",
      category: "名菜",
      taste: "酸辣清鲜、萝卜细嫩、造型雅致",
      profile: "以白萝卜切丝蒸制成燕窝状，再配高汤、肉丝和酸辣味，造型常似牡丹花，是洛阳水席中的招牌菜",
      history: "牡丹燕菜与洛阳牡丹文化和水席传统紧密相连，既讲究刀工造型，也体现汤菜酸辣清鲜的古都风味。",
      recommendedSeason: "四季皆宜，牡丹花会期间最应景",
      ingredients: ["白萝卜", "高汤", "肉丝", "香醋"],
      imageKeywords: ["洛阳牡丹燕菜", "Luoyang peony Yan Cai"]
    }
  ]),
  makeCity("henan-pingdingshan", "平顶山市", [
    {
      id: "henan-pingdingshan-jiaxian-hele",
      name: "郏县饸饹面",
      englishName: "Jiaxian Hele Noodles",
      category: "面食",
      taste: "面条筋道、羊汤鲜浓、辣香开胃",
      profile: "以饸饹床压制面条，配羊肉汤、辣椒油、葱花和香菜，面条筋韧爽滑，是郏县和鲁山一带很有代表性的汤面",
      history: "郏县饸饹面承接豫西南小麦面食和羊肉汤传统，集镇面馆和早市让其长期流行。",
      recommendedSeason: "四季皆宜，秋冬热汤面最佳",
      ingredients: ["面粉", "羊肉汤", "辣椒油", "香菜"],
      imageKeywords: ["郏县饸饹面", "Jiaxian Hele noodles"]
    },
    {
      id: "henan-pingdingshan-lushan-languocai",
      name: "鲁山揽锅菜",
      englishName: "Lushan Languo Stew",
      category: "名菜",
      taste: "汤菜丰盛、肉香浓郁、家常厚重",
      profile: "以粉条、白菜、豆腐、肉片、丸子和时蔬一锅炖煮，热气腾腾，滋味浓厚，是鲁山地区宴席和家常聚餐代表",
      history: "鲁山揽锅菜来自豫西乡土炖菜传统，适合多人围坐分享，体现中原待客重实惠和热闹的风格。",
      recommendedSeason: "秋冬最佳，年节家宴常见",
      ingredients: ["粉条", "白菜", "豆腐", "猪肉"],
      imageKeywords: ["鲁山揽锅菜", "Lushan Languo stew"]
    },
    {
      id: "henan-pingdingshan-wugang-redoufu",
      name: "舞钢热豆腐",
      englishName: "Wugang Hot Tofu",
      category: "小吃",
      taste: "豆腐细嫩、汤汁清鲜、辣香柔和",
      profile: "以刚点制的热豆腐搭配辣椒汁、蒜汁、香菜或卤汁食用，豆香浓郁，口感温润，是舞钢本地早市和小摊常见风味",
      history: "舞钢热豆腐依托地方豆制品作坊和早餐文化，强调现做现吃的新鲜豆香。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["黄豆", "卤水", "辣椒汁", "香菜"],
      imageKeywords: ["舞钢热豆腐", "Wugang hot tofu"]
    },
    {
      id: "henan-pingdingshan-yexian-huimian",
      name: "叶县烩面",
      englishName: "Yexian Huimian Noodles",
      category: "面食",
      taste: "汤浓面筋、羊肉鲜香、配菜丰富",
      profile: "以宽面片配羊肉汤、海带、豆腐皮和粉条，汤味醇厚，面片筋道，是叶县本地汤面馆中的常见主食",
      history: "叶县烩面承接河南烩面大传统，又保留本地汤头和配菜习惯，常见于早午餐和夜宵。",
      recommendedSeason: "四季皆宜，秋冬热食最佳",
      ingredients: ["面粉", "羊肉汤", "海带", "豆腐皮"],
      imageKeywords: ["叶县烩面", "Yexian Huimian noodles"]
    },
    {
      id: "henan-pingdingshan-shaoji",
      name: "平顶山烧鸡",
      englishName: "Pingdingshan Braised Chicken",
      category: "熟食",
      taste: "卤香浓郁、鸡肉酥烂、咸鲜入味",
      profile: "以整鸡经炸制、卤煮或焖制而成，色泽油亮，肉质酥烂，是平顶山熟食铺和家宴中常见的传统禽肉菜",
      history: "平顶山烧鸡承接河南烧鸡和卤味传统，适合节日馈赠、宴席冷盘和日常佐餐。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["鸡肉", "老卤", "八角", "桂皮"],
      imageKeywords: ["平顶山烧鸡", "Pingdingshan braised chicken"]
    }
  ]),
  makeCity("henan-anyang", "安阳市", [
    {
      id: "henan-anyang-daokou-shaoji",
      name: "道口烧鸡",
      englishName: "Daokou Braised Chicken",
      category: "名菜",
      taste: "骨酥肉烂、卤香浓郁、咸鲜醇厚",
      profile: "以整鸡经多道香料卤煮而成，肉质酥烂，骨肉易离，香味深入，是安阳滑县道口最具全国知名度的传统烧鸡",
      history: "道口烧鸡历史悠久，依托老字号卤制技艺和交通商贸传播，成为河南熟食名片。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["鸡肉", "老卤", "八角", "桂皮"],
      imageKeywords: ["道口烧鸡", "Daokou braised chicken"]
    },
    {
      id: "henan-anyang-bianfencai",
      name: "扁粉菜",
      englishName: "Anyang Flat Vermicelli Stew",
      category: "早点",
      taste: "汤浓微辣、粉条爽滑、豆香肉香兼具",
      profile: "以宽粉条、豆腐、青菜、动物血或肉汤同煮，配辣椒油和蒜汁，热乎耐饱，是安阳早餐和街头小吃代表",
      history: "扁粉菜源于安阳市井早点传统，适合清晨快速补充热量，与油饼、馍类常成固定搭配。",
      recommendedSeason: "秋冬最佳，清晨热食最舒服",
      ingredients: ["宽粉条", "豆腐", "青菜", "辣椒油"],
      imageKeywords: ["安阳扁粉菜", "Anyang flat vermicelli stew"]
    },
    {
      id: "henan-anyang-sanxun",
      name: "安阳三熏",
      englishName: "Anyang Three Smoked Delicacies",
      category: "熟食",
      taste: "烟熏浓郁、卤香入味、咸鲜耐嚼",
      profile: "通常指安阳传统熏制肉食组合，常见熏鸡、熏肠、熏肉等，香气厚重，适合冷切佐酒或宴席拼盘",
      history: "安阳三熏与豫北熟食铺、熏卤技艺和节令待客传统有关，体现老城熟食风味。",
      recommendedSeason: "秋冬最佳，年节冷盘常见",
      ingredients: ["鸡肉", "猪肉", "香料", "熏料"],
      imageKeywords: ["安阳三熏", "Anyang three smoked delicacies"]
    },
    {
      id: "henan-anyang-neihuang-guanchang",
      name: "内黄灌肠",
      englishName: "Neihuang Stuffed Sausage",
      category: "小吃",
      taste: "蒜香浓郁、口感筋韧、咸鲜微辣",
      profile: "以淀粉、肉末或调料灌制成肠状，蒸熟后切片煎炒或凉拌，配蒜汁、辣椒和醋，口感弹韧，是内黄地方小吃代表",
      history: "内黄灌肠来自豫北民间熟食和集市小吃传统，食材朴素，调味重蒜香和酸辣。",
      recommendedSeason: "四季皆宜，夏季凉拌更爽口",
      ingredients: ["淀粉", "肉末", "蒜汁", "辣椒"],
      imageKeywords: ["内黄灌肠", "Neihuang stuffed sausage"]
    },
    {
      id: "henan-anyang-fenjiangfan",
      name: "粉浆饭",
      englishName: "Anyang Fermented Mung Bean Porridge",
      category: "早点",
      taste: "酸香浓稠、谷豆香明显、暖胃耐饱",
      profile: "以绿豆粉浆发酵后煮成粥饭，常加入小米、花生、芹菜或面条，带自然酸香，是安阳传统早餐和家常粥食",
      history: "粉浆饭承接豫北节俭朴素的豆类发酵饮食传统，旧时常用作家常早饭，至今仍有地方记忆。",
      recommendedSeason: "秋冬热食最佳，四季可食",
      ingredients: ["绿豆粉浆", "小米", "花生", "芹菜"],
      imageKeywords: ["安阳粉浆饭", "Anyang fermented mung bean porridge"]
    }
  ]),
  makeCity("henan-hebi", "鹤壁市", [
    {
      id: "henan-hebi-xunxian-zimo",
      name: "浚县子馍",
      englishName: "Xunxian Zimo Flatbread",
      category: "面点",
      taste: "外皮焦香、馅料咸香、麦香浓郁",
      profile: "以面皮夹入鸡蛋、粉条、蔬菜或肉馅烙制，外皮焦香，内馅热乎，是浚县古城和鹤壁地区很有代表性的面食",
      history: "浚县子馍与古城庙会、集市和民间烙馍传统有关，常在街头小摊和早餐店中出现。",
      recommendedSeason: "四季皆宜，清晨现烙最佳",
      ingredients: ["面粉", "鸡蛋", "粉条", "葱花"],
      imageKeywords: ["浚县子馍", "Xunxian Zimo flatbread"]
    },
    {
      id: "henan-hebi-qixian-chansi-yadan",
      name: "淇县缠丝鸭蛋",
      englishName: "Qixian Striped Duck Egg",
      category: "特产",
      taste: "蛋黄油润、咸香细腻、口感沙糯",
      profile: "以淇县鸭蛋腌制而成，切开后蛋黄纹理细密，油润咸香，可佐粥、入菜或作礼品，是鹤壁地方禽蛋特产",
      history: "淇县缠丝鸭蛋与淇河水域养鸭和传统腌蛋技艺有关，因独特蛋黄纹理和风味成名。",
      recommendedSeason: "四季皆宜，端午和年节常见",
      ingredients: ["鸭蛋", "盐", "黄泥或盐水", "白酒"],
      imageKeywords: ["淇县缠丝鸭蛋", "Qixian striped duck egg"]
    },
    {
      id: "henan-hebi-fenpi",
      name: "鹤壁粉皮",
      englishName: "Hebi Mung Bean Sheet Jelly",
      category: "小吃",
      taste: "爽滑筋韧、蒜香酸辣、清爽开胃",
      profile: "以绿豆淀粉或红薯淀粉制成薄粉皮，切条后可凉拌、炒制或入汤，口感滑韧，是鹤壁家常和集市小吃常见食材",
      history: "鹤壁粉皮承接豫北淀粉加工和凉拌小吃传统，适合夏季佐餐，也常进入家常炒菜。",
      recommendedSeason: "夏季凉拌最佳，四季可食",
      ingredients: ["绿豆淀粉", "蒜汁", "香醋", "辣椒油"],
      imageKeywords: ["鹤壁粉皮", "Hebi mung bean sheet jelly"]
    },
    {
      id: "henan-hebi-qihe-jiyu",
      name: "淇河鲫鱼",
      englishName: "Qi River Crucian Carp",
      category: "河鲜",
      taste: "鱼肉细嫩、汤味清鲜、河鲜味足",
      profile: "以淇河鲫鱼清炖、红烧或煲汤，鱼肉细嫩，汤汁鲜美，是鹤壁淇河水系物产的代表性菜肴",
      history: "淇河鲫鱼与淇河水域渔业和地方家常鱼菜传统有关，常被用于展示鹤壁山水物产。",
      recommendedSeason: "春秋鱼鲜时最佳",
      ingredients: ["鲫鱼", "葱姜", "豆腐", "高汤"],
      imageKeywords: ["淇河鲫鱼", "Qi River crucian carp"]
    },
    {
      id: "henan-hebi-xunxian-badawan",
      name: "浚县八大碗",
      englishName: "Xunxian Eight Bowls",
      category: "宴席菜",
      taste: "蒸菜厚重、汤汁醇和、乡土味浓",
      profile: "以扣肉、酥肉、丸子、豆腐、粉条等蒸碗菜组合成席，分量实在，热气腾腾，是浚县乡村宴席和年节待客代表",
      history: "浚县八大碗与豫北乡土宴席、庙会和婚丧嫁娶礼俗有关，强调丰盛、团圆和待客体面。",
      recommendedSeason: "冬季和年节最佳",
      ingredients: ["猪肉", "丸子", "豆腐", "粉条"],
      imageKeywords: ["浚县八大碗", "Xunxian eight bowls"]
    }
  ]),
  makeCity("henan-xinxiang", "新乡市", [
    {
      id: "henan-xinxiang-hongmen-yangrou",
      name: "红焖羊肉",
      englishName: "Xinxiang Braised Mutton",
      category: "名菜",
      taste: "羊肉酥嫩、酱香微辣、汤汁浓郁",
      profile: "以羊肉配辣椒、香料和酱汁焖烧，肉质软烂，汤汁浓厚，可配面、饼和蔬菜，是新乡很有代表性的热锅菜",
      history: "红焖羊肉在新乡餐饮中影响很大，融合豫北羊肉和火锅式焖烧吃法，后来传播到河南多地。",
      recommendedSeason: "秋冬最佳，聚餐热锅最适合",
      ingredients: ["羊肉", "辣椒", "香料", "葱姜"],
      imageKeywords: ["新乡红焖羊肉", "Xinxiang braised mutton"]
    },
    {
      id: "henan-xinxiang-yuanyang-dami-yan",
      name: "原阳大米宴",
      englishName: "Yuanyang Rice Banquet",
      category: "宴席菜",
      taste: "米香清雅、菜式温润、主食精细",
      profile: "以原阳大米蒸饭、煮粥、做糕点或搭配肉菜成席，米粒洁白软糯，香气清雅，是新乡原阳农产特产的餐桌表达",
      history: "原阳大米依托黄河冲积平原和稻作资源成名，大米宴随特色农产品推广和乡村旅游逐渐形成。",
      recommendedSeason: "秋季新米上市时最佳",
      ingredients: ["原阳大米", "清水", "鸡肉", "时蔬"],
      imageKeywords: ["原阳大米宴", "Yuanyang rice banquet"]
    },
    {
      id: "henan-xinxiang-yanjin-huoshao",
      name: "延津火烧",
      englishName: "Yanjin Huoshao Flatbread",
      category: "面点",
      taste: "外皮焦香、麦香浓郁、咸香耐嚼",
      profile: "以面团烤制成厚薄适中的火烧，可单吃，也可夹肉、夹菜或配汤，口感扎实，是延津传统面食代表",
      history: "延津火烧承接豫北小麦面食和炉烤传统，适合赶集、早餐和旅途携带。",
      recommendedSeason: "四季皆宜，清晨出炉最佳",
      ingredients: ["面粉", "芝麻", "盐", "酵母"],
      imageKeywords: ["延津火烧", "Yanjin Huoshao flatbread"]
    },
    {
      id: "henan-xinxiang-fengqiu-juanjian",
      name: "封丘卷尖",
      englishName: "Fengqiu Juanjian Rolls",
      category: "名菜",
      taste: "外皮柔韧、肉馅鲜香、汤汁醇和",
      profile: "以蛋皮或豆皮卷入肉馅，蒸熟后切片，可入汤、红烧或做扣碗，是封丘传统宴席中常见的精细菜",
      history: "封丘卷尖与豫北蒸碗、扣碗和年节宴席传统有关，常用于待客和喜宴。",
      recommendedSeason: "秋冬和年节最佳",
      ingredients: ["猪肉", "蛋皮", "葱姜", "高汤"],
      imageKeywords: ["封丘卷尖", "Fengqiu Juanjian rolls"]
    },
    {
      id: "henan-xinxiang-shaoji",
      name: "新乡烧鸡",
      englishName: "Xinxiang Braised Chicken",
      category: "熟食",
      taste: "卤香浓郁、鸡肉酥烂、咸鲜入味",
      profile: "以整鸡经卤煮和焖制而成，色泽油亮，肉质酥烂，适合冷切或热食，是新乡熟食铺和年节餐桌常见风味",
      history: "新乡烧鸡承接河南烧鸡和卤味传统，因适合馈赠和佐餐而在本地长期流传。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["鸡肉", "老卤", "八角", "桂皮"],
      imageKeywords: ["新乡烧鸡", "Xinxiang braised chicken"]
    }
  ]),
  makeCity("henan-jiaozuo", "焦作市", [
    {
      id: "henan-jiaozuo-huaifu-naotang-lvrou",
      name: "怀府闹汤驴肉",
      englishName: "Huaifu Donkey Meat Soup",
      category: "传统肉食",
      taste: "汤香肉嫩、卤味浓郁、咸鲜暖胃",
      profile: "以驴肉和驴骨汤为主，配香料熬煮，肉质紧实，汤味醇厚，是焦作怀府地区很有代表性的传统肉食",
      history: "怀府闹汤驴肉与沁阳、焦作一带驴肉饮食和集镇汤食传统有关，适合早市和冬令进补。",
      recommendedSeason: "秋冬最佳，清晨热汤最舒服",
      ingredients: ["驴肉", "驴骨汤", "香料", "葱姜"],
      imageKeywords: ["怀府闹汤驴肉", "Huaifu donkey meat soup"]
    },
    {
      id: "henan-jiaozuo-wuzhi-youcha",
      name: "武陟油茶",
      englishName: "Wuzhi Youcha",
      category: "早点",
      taste: "咸香浓稠、谷香油润、暖胃耐饱",
      profile: "以面粉、芝麻、花生、油和香料炒制后冲煮成糊，口感浓稠，常配麻花或烧饼，是武陟最有名的传统早餐",
      history: "武陟油茶历史较久，承接中原早餐和干粮冲饮传统，因便于携带、冲泡和补充热量而流传。",
      recommendedSeason: "秋冬最佳，清晨热饮最暖",
      ingredients: ["面粉", "芝麻", "花生", "麻花"],
      imageKeywords: ["武陟油茶", "Wuzhi Youcha"]
    },
    {
      id: "henan-jiaozuo-boai-zaban",
      name: "博爱杂拌",
      englishName: "Boai Mixed Stew",
      category: "名菜",
      taste: "汤菜丰盛、咸鲜浓郁、配料多样",
      profile: "以丸子、酥肉、豆腐、粉条、木耳和蔬菜烩成，汤汁醇厚，食材丰富，是博爱家宴和小馆中的传统烩菜",
      history: "博爱杂拌与豫北烩菜、蒸碗和乡土宴席传统有关，强调一锅多味和待客丰盛。",
      recommendedSeason: "秋冬最佳，年节家宴常见",
      ingredients: ["丸子", "酥肉", "豆腐", "粉条"],
      imageKeywords: ["博爱杂拌", "Boai mixed stew"]
    },
    {
      id: "henan-jiaozuo-shibing-yan",
      name: "焦作柿饼宴",
      englishName: "Jiaozuo Persimmon Banquet",
      category: "宴席菜",
      taste: "柿香甜润、菜式清雅、果味明显",
      profile: "以焦作及周边柿饼入甜品、凉菜、炖品和肉菜，甜润不腻，适合与山药、莲子、鸡肉等搭配，是地方果品特产的餐桌化呈现",
      history: "焦作柿饼宴依托太行山南麓柿子种植和农产品推广，随乡村旅游与地方餐饮创新逐渐形成。",
      recommendedSeason: "秋冬柿饼上市时最佳",
      ingredients: ["柿饼", "山药", "莲子", "鸡肉"],
      imageKeywords: ["焦作柿饼宴", "Jiaozuo persimmon banquet"]
    },
    {
      id: "henan-jiaozuo-mengzhou-chaomian",
      name: "孟州炒面",
      englishName: "Mengzhou Fried Noodles",
      category: "面食",
      taste: "面条干香、锅气明显、咸鲜下饭",
      profile: "以面条配肉丝、鸡蛋、豆芽、青菜和酱汁大火快炒，面条爽韧入味，是孟州街头和家常餐桌中常见的主食",
      history: "孟州炒面承接中原面食和小炒传统，因出餐快、分量足、口味稳定而长期流行。",
      recommendedSeason: "四季皆宜，午餐夜宵都适合",
      ingredients: ["面条", "鸡蛋", "肉丝", "豆芽"],
      imageKeywords: ["孟州炒面", "Mengzhou fried noodles"]
    }
  ]),
  makeCity("henan-puyang", "濮阳市", [
    {
      id: "henan-puyang-zhuangmo",
      name: "濮阳壮馍",
      englishName: "Puyang Zhuangmo Pancake",
      category: "面点",
      taste: "外皮焦香、馅料厚实、肉香浓郁",
      profile: "以大张面皮包入肉馅、葱花和调料，烙至外皮金黄，个头大、分量足，是濮阳街头和集市中很有代表性的面食",
      history: "濮阳壮馍承接豫东北大饼和肉馅面食传统，名字体现分量和豪爽，适合赶集和便餐。",
      recommendedSeason: "四季皆宜，刚出锅最佳",
      ingredients: ["面粉", "猪肉", "葱花", "酱油"],
      imageKeywords: ["濮阳壮馍", "Puyang Zhuangmo pancake"]
    },
    {
      id: "henan-puyang-guoliangpi",
      name: "裹凉皮",
      englishName: "Wrapped Liangpi",
      category: "小吃",
      taste: "凉皮爽滑、酱香微辣、配菜清爽",
      profile: "以凉皮包裹面筋、黄瓜丝、豆芽、辣椒油和调味汁，卷起食用，口感清爽，适合夏季街头小吃和便餐",
      history: "裹凉皮融合中原凉皮和卷食习惯，濮阳街头摊点将其做成便携小吃，受到年轻食客欢迎。",
      recommendedSeason: "夏季最佳，四季可作小吃",
      ingredients: ["凉皮", "面筋", "黄瓜", "辣椒油"],
      imageKeywords: ["濮阳裹凉皮", "wrapped Liangpi"]
    },
    {
      id: "henan-puyang-huajitang",
      name: "滑脊汤",
      englishName: "Huaji Pork Soup",
      category: "汤羹",
      taste: "汤鲜肉滑、胡椒辛香、口感温润",
      profile: "以猪里脊挂浆后入汤滑熟，配木耳、黄花菜、香菜和胡椒，肉片嫩滑，汤味鲜香，是濮阳传统汤菜",
      history: "滑脊汤与豫东北家常汤菜和宴席汤品传统有关，讲究肉片上浆和汤底火候。",
      recommendedSeason: "秋冬最佳，家宴四季常见",
      ingredients: ["猪里脊", "木耳", "黄花菜", "胡椒"],
      imageKeywords: ["濮阳滑脊汤", "Huaji pork soup"]
    },
    {
      id: "henan-puyang-fanxian-dabaozi",
      name: "范县大包子",
      englishName: "Fanxian Large Steamed Buns",
      category: "面点",
      taste: "面皮暄软、馅料丰厚、咸鲜耐饱",
      profile: "以发面包入肉菜馅，个头较大，蒸熟后松软多汁，是范县早市和乡镇集市中很有饱腹感的传统面点",
      history: "范县大包子承接中原发面和集市早餐传统，强调分量实在和馅料足。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["面粉", "猪肉", "白菜", "葱姜"],
      imageKeywords: ["范县大包子", "Fanxian large steamed buns"]
    },
    {
      id: "henan-puyang-qingfeng-yangroutang",
      name: "清丰羊肉汤",
      englishName: "Qingfeng Mutton Soup",
      category: "汤羹",
      taste: "汤白鲜浓、羊肉酥嫩、胡椒暖胃",
      profile: "以羊骨和羊肉慢熬成汤，配香菜、辣椒油和烧饼，汤味浓而不膻，是清丰冬季早餐和集市餐饮代表",
      history: "清丰羊肉汤承接豫东北羊肉汤传统，与早市、乡镇饭馆和冬令进补习惯密切相关。",
      recommendedSeason: "冬季最佳，寒冷清晨最适合",
      ingredients: ["羊肉", "羊骨", "香菜", "胡椒"],
      imageKeywords: ["清丰羊肉汤", "Qingfeng mutton soup"]
    }
  ]),
  makeCity("henan-xuchang", "许昌市", [
    {
      id: "henan-xuchang-huimian",
      name: "许昌烩面",
      englishName: "Xuchang Huimian Noodles",
      category: "面食",
      taste: "汤浓面筋、羊肉鲜香、配料丰富",
      profile: "以宽面片配羊肉汤、海带、豆腐皮和粉条，汤味醇厚，面片筋道，是许昌本地汤面馆中的常见主食",
      history: "许昌烩面承接河南烩面传统，又保留本地汤头和配菜习惯，常见于早午餐和夜宵。",
      recommendedSeason: "四季皆宜，秋冬热食最佳",
      ingredients: ["面粉", "羊肉汤", "海带", "豆腐皮"],
      imageKeywords: ["许昌烩面", "Xuchang Huimian noodles"]
    },
    {
      id: "henan-xuchang-yuzhou-shisanwan",
      name: "禹州十三碗",
      englishName: "Yuzhou Thirteen Bowls",
      category: "宴席菜",
      taste: "蒸碗丰盛、汤汁醇厚、乡土味浓",
      profile: "以扣肉、丸子、酥肉、豆腐、粉条等多道碗菜组成席面，热气腾腾，讲究分量和礼数，是禹州传统宴席代表",
      history: "禹州十三碗与中原乡村宴席、婚丧嫁娶和年节待客传统有关，体现豫中待客讲究体面的风俗。",
      recommendedSeason: "冬季和年节最佳",
      ingredients: ["猪肉", "丸子", "豆腐", "粉条"],
      imageKeywords: ["禹州十三碗", "Yuzhou thirteen bowls"]
    },
    {
      id: "henan-xuchang-yanling-huaduyan",
      name: "鄢陵花都宴",
      englishName: "Yanling Flower Banquet",
      category: "宴席菜",
      taste: "花香清雅、菜式清爽、口味温和",
      profile: "以鄢陵花木和花卉资源为灵感，将可食花卉、时蔬、点心和汤品组合成宴，口味清雅，视觉感强，是花都文旅餐饮表达",
      history: "鄢陵花都宴依托鄢陵花木产业和旅游推广，将地方花卉文化与现代餐饮结合，形成特色宴席。",
      recommendedSeason: "春季花期和旅游季最佳",
      ingredients: ["可食花卉", "时蔬", "鸡汤", "糕点"],
      imageKeywords: ["鄢陵花都宴", "Yanling flower banquet"]
    },
    {
      id: "henan-xuchang-xiangcheng-menmian",
      name: "襄城焖面",
      englishName: "Xiangcheng Braised Noodles",
      category: "面食",
      taste: "面条入味、豆角清香、肉香浓郁",
      profile: "以面条铺在豆角、肉片和汤汁上焖熟，面条吸收汤汁后干香入味，是襄城家常和小馆中常见的主食",
      history: "襄城焖面承接河南家常焖面传统，适合家庭大锅制作，也常见于午餐小馆。",
      recommendedSeason: "四季皆宜，夏秋豆角鲜嫩时最佳",
      ingredients: ["面条", "豆角", "猪肉", "葱姜"],
      imageKeywords: ["襄城焖面", "Xiangcheng braised noodles"]
    },
    {
      id: "henan-xuchang-fuzhu",
      name: "许昌腐竹",
      englishName: "Xuchang Tofu Skin Sticks",
      category: "特产",
      taste: "豆香浓郁、口感筋韧、吸汁入味",
      profile: "以黄豆浆表面凝结的豆皮晾干制成，泡发后可炒、炖、凉拌，豆香明显，是许昌传统豆制品和家常菜重要食材",
      history: "许昌腐竹与当地黄豆加工和豆制品作坊传统有关，因品质稳定、便于保存而成为地方特产。",
      recommendedSeason: "四季皆宜，秋冬炖菜最佳",
      ingredients: ["黄豆", "清水", "盐", "高汤"],
      imageKeywords: ["许昌腐竹", "Xuchang tofu skin sticks"]
    }
  ]),
  makeCity("henan-luohe", "漯河市", [
    {
      id: "henan-luohe-beiwudu-hulatang",
      name: "北舞渡胡辣汤",
      englishName: "Beiwudu Spicy Pepper Soup",
      category: "早点",
      taste: "胡椒辛香、汤体浓稠、肉香醇厚",
      profile: "以牛羊肉汤、面筋、粉条、木耳、黄花菜和胡椒香料熬成，汤味浓烈，暖胃耐饱，是漯河北舞渡最有名的早餐",
      history: "北舞渡胡辣汤是河南胡辣汤重要流派之一，依托古镇码头和早市传统成名，影响遍及河南多地。",
      recommendedSeason: "秋冬最佳，清晨热饮最舒服",
      ingredients: ["高汤", "面筋", "粉条", "胡椒"],
      imageKeywords: ["北舞渡胡辣汤", "Beiwudu spicy pepper soup"]
    },
    {
      id: "henan-luohe-reganmian",
      name: "漯河热干面",
      englishName: "Luohe Hot Dry Noodles",
      category: "面食",
      taste: "芝麻酱香、面条筋道、咸香微辣",
      profile: "以碱面拌芝麻酱、辣油、酱菜和葱花，口感干香爽利，是漯河街头早餐和简餐中常见的改良面食",
      history: "漯河热干面吸收外来热干面做法，又融入河南早点摊口味，形成适合本地人的快手早餐。",
      recommendedSeason: "四季皆宜，清晨现拌最佳",
      ingredients: ["碱面", "芝麻酱", "酱菜", "辣油"],
      imageKeywords: ["漯河热干面", "Luohe hot dry noodles"]
    },
    {
      id: "henan-luohe-wuyang-gangzimo",
      name: "舞阳杠子馍",
      englishName: "Wuyang Gangzi Steamed Bun",
      category: "面点",
      taste: "麦香浓郁、质地扎实、越嚼越甜",
      profile: "以硬面反复压制后蒸成，馍体紧实耐嚼，麦香明显，适合夹菜、配汤或作主食，是舞阳传统面点",
      history: "舞阳杠子馍承接中原小麦主食传统，杠压工艺让馍更筋道，适合保存和远行携带。",
      recommendedSeason: "四季皆宜，配胡辣汤最常见",
      ingredients: ["面粉", "酵母", "水", "碱面"],
      imageKeywords: ["舞阳杠子馍", "Wuyang Gangzi steamed bun"]
    },
    {
      id: "henan-luohe-linying-dasuan-yan",
      name: "临颍大蒜宴",
      englishName: "Linying Garlic Banquet",
      category: "宴席菜",
      taste: "蒜香鲜明、菜式开胃、咸鲜浓郁",
      profile: "以临颍大蒜入凉菜、热炒、炖菜和调味汁，蒜香突出，能与肉类、面食和蔬菜搭配，是地方农产特产的餐桌化呈现",
      history: "临颍大蒜是当地重要农产品，大蒜宴随农产品推广和乡村旅游发展，将调味食材转化为特色宴席。",
      recommendedSeason: "夏季新蒜上市时最佳",
      ingredients: ["临颍大蒜", "猪肉", "黄瓜", "面食"],
      imageKeywords: ["临颍大蒜宴", "Linying garlic banquet"]
    },
    {
      id: "henan-luohe-lurou",
      name: "漯河卤肉",
      englishName: "Luohe Braised Pork",
      category: "熟食",
      taste: "卤香浓郁、肉质酥烂、咸鲜下饭",
      profile: "以猪肉经老卤慢煮，香料味深入，肉质软烂，可夹馍、配饭或作冷盘，是漯河熟食铺和家庭餐桌常见风味",
      history: "漯河卤肉承接中原熟食和卤味传统，因适合快餐、夜市和家庭佐餐而长期流行。",
      recommendedSeason: "四季皆宜，秋冬热食最佳",
      ingredients: ["猪肉", "老卤", "八角", "桂皮"],
      imageKeywords: ["漯河卤肉", "Luohe braised pork"]
    }
  ]),
  makeCity("henan-sanmenxia", "三门峡市", [
    {
      id: "henan-sanmenxia-lingbao-roujiamo",
      name: "灵宝肉夹馍",
      englishName: "Lingbao Roujiamo",
      category: "小吃",
      taste: "馍香酥脆、肉馅浓香、肥瘦相宜",
      profile: "以烙馍或烧饼夹入卤肉，馍皮焦香，肉馅多汁，风味接近豫陕交界饮食，是灵宝街头很有代表性的便餐",
      history: "灵宝肉夹馍受豫西、关中饮食交流影响，依托三门峡交通位置和地方卤肉传统形成独特风味。",
      recommendedSeason: "四季皆宜，午餐夜宵都适合",
      ingredients: ["面粉", "卤肉", "青椒", "香料"],
      imageKeywords: ["灵宝肉夹馍", "Lingbao Roujiamo"]
    },
    {
      id: "henan-sanmenxia-daying-mahua",
      name: "三门峡大营麻花",
      englishName: "Daying Mahua Twists",
      category: "甜点",
      taste: "酥脆香甜、麦香油润、越嚼越香",
      profile: "以面团搓成长条后拧成麻花油炸，口感酥脆，甜咸皆可，是三门峡大营一带传统糕点和伴手礼",
      history: "大营麻花承接豫西油炸面点和集市糕点传统，因便于保存和馈赠而长期流行。",
      recommendedSeason: "四季皆宜，春节前后常见",
      ingredients: ["面粉", "白糖", "芝麻", "食用油"],
      imageKeywords: ["大营麻花", "Daying Mahua twists"]
    },
    {
      id: "henan-sanmenxia-shanzhou-zaodan",
      name: "陕州糟蛋",
      englishName: "Shanzhou Fermented Eggs",
      category: "特产",
      taste: "酒香浓郁、蛋香细腻、咸甜适口",
      profile: "以鸡蛋或鸭蛋经酒糟、盐和香料腌制而成，蛋白柔嫩，蛋黄醇香，常作佐餐小菜或地方伴手礼",
      history: "陕州糟蛋与豫西酒糟腌制和民间保存食材传统有关，带有黄河沿岸农家风味。",
      recommendedSeason: "四季皆宜，秋冬佐粥佐酒最佳",
      ingredients: ["鸡蛋", "酒糟", "盐", "香料"],
      imageKeywords: ["陕州糟蛋", "Shanzhou fermented eggs"]
    },
    {
      id: "henan-sanmenxia-lushi-jitang",
      name: "卢氏鸡汤",
      englishName: "Lushi Chicken Soup",
      category: "汤羹",
      taste: "汤清味鲜、鸡肉细嫩、山野气息足",
      profile: "以卢氏山区土鸡慢炖，汤味清鲜，常配菌菇、山药或药食食材，是豫西山地滋补汤品代表",
      history: "卢氏鸡汤依托豫西山区土鸡和山珍资源，常见于农家宴、冬令滋补和旅游餐饮。",
      recommendedSeason: "秋冬最佳，山地旅游季也适合",
      ingredients: ["土鸡", "山药", "菌菇", "姜片"],
      imageKeywords: ["卢氏鸡汤", "Lushi chicken soup"]
    },
    {
      id: "henan-sanmenxia-lingbao-pingguo-yan",
      name: "灵宝苹果宴",
      englishName: "Lingbao Apple Banquet",
      category: "宴席菜",
      taste: "果香清甜、酸甜开胃、菜式清爽",
      profile: "以灵宝苹果入凉菜、甜品、肉菜和饮品，苹果清甜多汁，适合与鸡肉、蜂蜜、糕点和沙拉搭配，是当地果品特产的餐桌化呈现",
      history: "灵宝苹果是三门峡重要农产品，苹果宴随果业品牌推广和乡村旅游逐渐形成。",
      recommendedSeason: "秋季苹果成熟时最佳",
      ingredients: ["灵宝苹果", "蜂蜜", "鸡肉", "糯米"],
      imageKeywords: ["灵宝苹果宴", "Lingbao apple banquet"]
    }
  ]),
  makeCity("henan-nanyang", "南阳市", [
    {
      id: "henan-nanyang-fangcheng-huimian",
      name: "方城烩面",
      englishName: "Fangcheng Huimian Noodles",
      category: "面食",
      taste: "汤浓面筋、羊肉鲜香、滋味厚重",
      profile: "以宽面片配羊肉汤、海带、豆腐皮和粉条，方城版本汤味浓厚，面片筋道，是南阳地区最有名的烩面之一",
      history: "方城烩面承接河南烩面传统，并在南阳盆地形成自己的汤头和口味记忆，常被视为当地美食名片。",
      recommendedSeason: "四季皆宜，秋冬热食最佳",
      ingredients: ["面粉", "羊肉汤", "海带", "豆腐皮"],
      imageKeywords: ["方城烩面", "Fangcheng Huimian noodles"]
    },
    {
      id: "henan-nanyang-zhengcai",
      name: "南阳蒸菜",
      englishName: "Nanyang Steamed Dishes",
      category: "家常菜",
      taste: "粉香柔润、菜味清鲜、口感朴实",
      profile: "以时蔬、野菜、肉类裹面粉或米粉上笼蒸制，蒸熟后拌蒜汁、香油和辣椒，保留食材本味，是南阳家常餐桌代表",
      history: "南阳蒸菜源于中原农家蒸食传统，适合处理时令菜和野菜，体现朴素节俭的家庭饮食智慧。",
      recommendedSeason: "春夏时令菜鲜嫩时最佳",
      ingredients: ["时蔬", "面粉", "蒜汁", "香油"],
      imageKeywords: ["南阳蒸菜", "Nanyang steamed dishes"]
    },
    {
      id: "henan-nanyang-tanghe-liangfen",
      name: "唐河凉粉",
      englishName: "Tanghe Liangfen",
      category: "小吃",
      taste: "爽滑清凉、酸辣开胃、蒜香明显",
      profile: "以绿豆或红薯淀粉制成凉粉，切条后拌入醋、蒜汁、辣椒油和香菜，口感滑爽，是唐河夏季街头小吃代表",
      history: "唐河凉粉承接南阳淀粉制品和集市凉食传统，适合炎热季节佐餐解腻。",
      recommendedSeason: "夏季最佳，四季可食",
      ingredients: ["淀粉", "香醋", "蒜汁", "辣椒油"],
      imageKeywords: ["唐河凉粉", "Tanghe Liangfen"]
    },
    {
      id: "henan-nanyang-zhenping-shaoji",
      name: "镇平烧鸡",
      englishName: "Zhenping Braised Chicken",
      category: "熟食",
      taste: "卤香浓郁、鸡肉酥烂、咸鲜入味",
      profile: "以整鸡经卤制和焖制而成，色泽油亮，肉质酥烂，是镇平熟食铺和年节餐桌常见的传统禽肉风味",
      history: "镇平烧鸡承接南阳熟食和河南烧鸡传统，适合馈赠、宴席冷盘和日常佐餐。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["鸡肉", "老卤", "八角", "桂皮"],
      imageKeywords: ["镇平烧鸡", "Zhenping braised chicken"]
    },
    {
      id: "henan-nanyang-xinye-banmian",
      name: "新野板面",
      englishName: "Xinye Banmian Noodles",
      category: "面食",
      taste: "面条宽韧、汤红香辣、牛肉味厚",
      profile: "以宽面配牛肉、辣油和香料汤底，面条劲道，汤味浓烈，是新野和南阳地区很受欢迎的地方面食",
      history: "新野板面承接中原面食和香辣汤面传统，因分量足、口味重而在小面馆和快餐场景中流行。",
      recommendedSeason: "四季皆宜，秋冬热汤最佳",
      ingredients: ["宽面", "牛肉", "辣椒", "香料"],
      imageKeywords: ["新野板面", "Xinye Banmian noodles"]
    }
  ]),
  makeCity("henan-shangqiu", "商丘市", [
    {
      id: "henan-shangqiu-shuijimo",
      name: "商丘水激馍",
      englishName: "Shangqiu Shui Ji Mo",
      category: "小吃",
      taste: "外酥内软、甜香油润、口感独特",
      profile: "以馍块经油炸或复炸后过糖汁或水激处理，外层焦香，内里柔软，是商丘传统小吃和街头甜味面点",
      history: "水激馍承接豫东馍食和油炸点心传统，名字来自制作中激水或糖汁的工序，具有地方辨识度。",
      recommendedSeason: "四季皆宜，刚出锅最佳",
      ingredients: ["馍", "白糖", "食用油", "清水"],
      imageKeywords: ["商丘水激馍", "Shangqiu Shui Ji Mo"]
    },
    {
      id: "henan-shangqiu-duozi-yangrou",
      name: "垛子羊肉",
      englishName: "Stacked Pressed Mutton",
      category: "传统肉食",
      taste: "羊肉紧实、香料浓郁、咸鲜耐嚼",
      profile: "以羊肉经煮制、压制成块后切片，肉质紧实，香气浓郁，常作冷盘或夹馍食用，是商丘传统熟食代表",
      history: "垛子羊肉与豫东羊肉熟食、集镇冷盘和年节待客传统有关，压制成型便于保存和切片。",
      recommendedSeason: "秋冬最佳，佐酒冷盘常见",
      ingredients: ["羊肉", "香料", "盐", "葱姜"],
      imageKeywords: ["垛子羊肉", "stacked pressed mutton"]
    },
    {
      id: "henan-shangqiu-suixian-beihu-zaoyu",
      name: "睢县北湖糟鱼",
      englishName: "Suixian Beihu Fermented Fish",
      category: "河鲜",
      taste: "鱼肉酥香、酒糟浓郁、咸鲜微甜",
      profile: "以北湖鱼类经炸制、糟制或焖制，鱼骨酥软，带酒糟香和酱香，是睢县湖区传统水产风味",
      history: "北湖糟鱼依托睢县北湖水产和民间保存鱼鲜的糟制技艺，常见于节令宴席和地方餐馆。",
      recommendedSeason: "秋冬最佳，湖鱼肥美时最适合",
      ingredients: ["湖鱼", "酒糟", "酱油", "香料"],
      imageKeywords: ["睢县北湖糟鱼", "Suixian Beihu fermented fish"]
    },
    {
      id: "henan-shangqiu-yucheng-jiazhai-doufugan",
      name: "虞城贾寨豆腐干",
      englishName: "Jiazhai Dried Tofu",
      category: "特产",
      taste: "豆香紧实、卤味咸鲜、嚼劲明显",
      profile: "以豆腐干经卤制、压制或熏制而成，口感紧实，可凉拌、炒菜或佐酒，是虞城贾寨传统豆制品",
      history: "贾寨豆腐干与豫东豆制品作坊和集镇熟食传统有关，因便于携带和馈赠而流传。",
      recommendedSeason: "四季皆宜，秋冬佐酒最佳",
      ingredients: ["黄豆", "酱油", "香料", "盐"],
      imageKeywords: ["贾寨豆腐干", "Jiazhai dried tofu"]
    },
    {
      id: "henan-shangqiu-minquan-putaojiu-cai",
      name: "民权葡萄酒菜",
      englishName: "Minquan Wine Cuisine",
      category: "宴席菜",
      taste: "酒香柔和、菜味醇厚、酸甜清爽",
      profile: "以民权葡萄酒入菜或佐餐，常与牛肉、鸡肉、甜品和果蔬搭配，酒香温和，是地方酒文化与现代餐饮结合的表达",
      history: "民权葡萄酒产业历史较久，酒文化菜随着品牌推广和地方宴席创新逐渐形成。",
      recommendedSeason: "秋季葡萄收获和节庆宴席最佳",
      ingredients: ["葡萄酒", "牛肉", "鸡肉", "果蔬"],
      imageKeywords: ["民权葡萄酒菜", "Minquan wine cuisine"]
    }
  ]),
  makeCity("henan-xinyang", "信阳市", [
    {
      id: "henan-xinyang-reganmian",
      name: "信阳热干面",
      englishName: "Xinyang Hot Dry Noodles",
      category: "面食",
      taste: "芝麻酱香、面条筋道、咸香微辣",
      profile: "以碱面拌芝麻酱、辣油、酱菜、葱花和调味汁，口感干香爽利，是信阳早餐和简餐中很常见的面食",
      history: "信阳地处豫鄂交界，热干面做法受区域交流影响，并结合本地早点口味形成自己的街头风味。",
      recommendedSeason: "四季皆宜，清晨现拌最佳",
      ingredients: ["碱面", "芝麻酱", "酱菜", "辣油"],
      imageKeywords: ["信阳热干面", "Xinyang hot dry noodles"]
    },
    {
      id: "henan-xinyang-gushi-ekuai",
      name: "固始鹅块",
      englishName: "Gushi Goose Stew",
      category: "名菜",
      taste: "鹅肉紧实、汤味鲜辣、香气浓郁",
      profile: "以鹅肉切块炖烧，配辣椒、姜蒜和香料，肉香浓郁，汤汁鲜辣，是固始和信阳地区最具代表性的鹅肉菜",
      history: "固始鹅块依托固始鹅养殖和豫南家常炖烧传统，常见于宴席、农家菜和地方餐馆。",
      recommendedSeason: "秋冬最佳，热锅聚餐最适合",
      ingredients: ["鹅肉", "辣椒", "姜蒜", "香料"],
      imageKeywords: ["固始鹅块", "Gushi goose stew"]
    },
    {
      id: "henan-xinyang-luoshan-dachangtang",
      name: "罗山大肠汤",
      englishName: "Luoshan Pork Intestine Soup",
      category: "汤羹",
      taste: "汤鲜浓香、大肠软糯、胡椒暖胃",
      profile: "以处理干净的大肠配高汤、胡椒、香菜和粉条煮成，味道厚实，适合配馍或米饭，是罗山传统汤食",
      history: "罗山大肠汤与豫南早市和熟食汤菜传统有关，讲究清洗、火候和辛香调味。",
      recommendedSeason: "秋冬最佳，清晨热汤最舒服",
      ingredients: ["猪大肠", "高汤", "胡椒", "香菜"],
      imageKeywords: ["罗山大肠汤", "Luoshan pork intestine soup"]
    },
    {
      id: "henan-xinyang-huangchuan-jiayu",
      name: "潢川甲鱼",
      englishName: "Huangchuan Softshell Turtle",
      category: "河鲜",
      taste: "肉质细嫩、汤汁醇厚、滋味鲜美",
      profile: "以潢川甲鱼炖汤、红烧或清蒸，胶质丰富，汤味鲜醇，是信阳水产和滋补宴席中的代表菜",
      history: "潢川甲鱼依托豫南水网和水产养殖资源，随着地方餐饮和特产推广成为信阳名品。",
      recommendedSeason: "秋冬滋补最佳，春秋水产肥美时也适合",
      ingredients: ["甲鱼", "姜片", "黄酒", "高汤"],
      imageKeywords: ["潢川甲鱼", "Huangchuan softshell turtle"]
    },
    {
      id: "henan-xinyang-maojian-cha-yan",
      name: "信阳毛尖茶宴",
      englishName: "Xinyang Maojian Tea Banquet",
      category: "宴席菜",
      taste: "茶香清雅、菜味鲜爽、回甘明显",
      profile: "以信阳毛尖入菜或佐餐，常与虾仁、鸡肉、豆腐、糕点和甜品搭配，茶香清新，是信阳茶乡餐饮代表",
      history: "信阳毛尖是中国名茶，茶宴随茶旅融合和地方餐饮创新逐渐形成，展示豫南茶文化。",
      recommendedSeason: "春季新茶上市时最佳",
      ingredients: ["信阳毛尖", "虾仁", "鸡肉", "豆腐"],
      imageKeywords: ["信阳毛尖茶宴", "Xinyang Maojian tea banquet"]
    }
  ]),
  makeCity("henan-zhoukou", "周口市", [
    {
      id: "henan-zhoukou-xiaoyaozhen-hulatang",
      name: "逍遥镇胡辣汤",
      englishName: "Xiaoyaozhen Spicy Pepper Soup",
      category: "早点",
      taste: "胡椒辛香、汤体浓稠、牛羊肉香浓",
      profile: "以牛羊肉汤、面筋、粉条、木耳和胡椒香料熬成，辛香浓郁，暖胃耐饱，是河南胡辣汤最具知名度的流派之一",
      history: "逍遥镇胡辣汤源于周口西华逍遥镇，依托早市经营和餐饮连锁传播，成为河南早餐文化代表。",
      recommendedSeason: "秋冬最佳，清晨热饮最舒服",
      ingredients: ["牛羊肉汤", "面筋", "粉条", "胡椒"],
      imageKeywords: ["逍遥镇胡辣汤", "Xiaoyaozhen spicy pepper soup"]
    },
    {
      id: "henan-zhoukou-taikang-zhouzi",
      name: "太康肘子",
      englishName: "Taikang Braised Pork Knuckle",
      category: "名菜",
      taste: "皮糯肉烂、酱香浓郁、肥而不腻",
      profile: "以猪肘经卤煮或红烧，肉质酥烂，皮糯入味，常作为宴席硬菜和年节待客菜出现，是太康传统名菜",
      history: "太康肘子与豫东宴席和熟食传统有关，讲究火候、酱色和软烂口感，适合喜庆场合。",
      recommendedSeason: "秋冬和年节最佳",
      ingredients: ["猪肘", "酱油", "冰糖", "香料"],
      imageKeywords: ["太康肘子", "Taikang braised pork knuckle"]
    },
    {
      id: "henan-zhoukou-shaobing",
      name: "周口烧饼",
      englishName: "Zhoukou Shaobing",
      category: "面点",
      taste: "外皮焦香、麦香浓郁、咸香耐嚼",
      profile: "以面团贴炉或烤炉烘烤，表面撒芝麻，外酥内软，可单吃也可夹肉夹菜，是周口早市和街头面食代表",
      history: "周口烧饼承接豫东炉烤面食和集市早点传统，适合赶路、配汤和日常主食。",
      recommendedSeason: "四季皆宜，清晨出炉最佳",
      ingredients: ["面粉", "芝麻", "盐", "酵母"],
      imageKeywords: ["周口烧饼", "Zhoukou Shaobing"]
    },
    {
      id: "henan-zhoukou-shenqiu-gujiamo",
      name: "沈丘顾家馍",
      englishName: "Shenqiu Gujia Steamed Bun",
      category: "面点",
      taste: "麦香浓郁、质地扎实、越嚼越甜",
      profile: "以硬面发酵蒸制，馍体饱满结实，麦香明显，适合配汤、夹菜或作为主食，是沈丘传统面点",
      history: "顾家馍承接豫东小麦主食和手工馍传统，常见于家庭饭桌和乡镇集市。",
      recommendedSeason: "四季皆宜，搭配胡辣汤最常见",
      ingredients: ["面粉", "酵母", "水", "碱面"],
      imageKeywords: ["沈丘顾家馍", "Shenqiu Gujia steamed bun"]
    },
    {
      id: "henan-zhoukou-huaiyang-huanghuacai-yan",
      name: "淮阳黄花菜宴",
      englishName: "Huaiyang Daylily Banquet",
      category: "宴席菜",
      taste: "黄花清香、菜式温润、咸鲜雅致",
      profile: "以淮阳黄花菜入汤、热菜、蒸碗和凉菜，黄花菜柔韧清香，适合与肉类、鸡蛋和豆制品搭配，是地方农产宴席化呈现",
      history: "淮阳黄花菜种植和食用传统较久，黄花菜宴随特色农产品推广和地方餐饮创新逐渐形成。",
      recommendedSeason: "夏季黄花菜采收期最佳，干品四季可食",
      ingredients: ["黄花菜", "鸡蛋", "猪肉", "豆腐"],
      imageKeywords: ["淮阳黄花菜宴", "Huaiyang daylily banquet"]
    }
  ]),
  makeCity("henan-zhumadian", "驻马店市", [
    {
      id: "henan-zhumadian-queshan-liangfen",
      name: "确山凉粉",
      englishName: "Queshan Liangfen",
      category: "小吃",
      taste: "爽滑清凉、酸辣开胃、蒜香明显",
      profile: "以绿豆或红薯淀粉制成凉粉，切条后拌入醋、蒜汁、辣椒油和香菜，口感滑爽，是确山夏季街头小吃代表",
      history: "确山凉粉承接豫南淀粉制品和集市凉食传统，适合炎热季节佐餐解腻。",
      recommendedSeason: "夏季最佳，四季可食",
      ingredients: ["淀粉", "香醋", "蒜汁", "辣椒油"],
      imageKeywords: ["确山凉粉", "Queshan Liangfen"]
    },
    {
      id: "henan-zhumadian-runan-shuan-niudu",
      name: "汝南涮牛肚",
      englishName: "Runan Hotpot Beef Tripe",
      category: "小吃",
      taste: "牛肚脆嫩、麻酱浓香、辣味开胃",
      profile: "以牛肚切片在热汤中涮熟，蘸麻酱、辣椒油、蒜汁和香菜食用，口感脆嫩，是汝南夜市和小吃摊常见风味",
      history: "汝南涮牛肚结合中原牛杂小吃和夜市涮食传统，适合朋友围坐分享。",
      recommendedSeason: "秋冬最佳，夜宵四季常见",
      ingredients: ["牛肚", "麻酱", "辣椒油", "蒜汁"],
      imageKeywords: ["汝南涮牛肚", "Runan hotpot beef tripe"]
    },
    {
      id: "henan-zhumadian-zhengyang-huasheng-yan",
      name: "正阳花生宴",
      englishName: "Zhengyang Peanut Banquet",
      category: "宴席菜",
      taste: "花生香浓、菜式多样、咸甜皆宜",
      profile: "以正阳花生入凉菜、热菜、糕点、汤品和甜品，花生香气突出，是当地农产特产与餐饮结合的代表",
      history: "正阳花生是驻马店重要农产品，花生宴随农产品品牌化和乡村旅游推广逐渐形成。",
      recommendedSeason: "秋季新花生上市时最佳",
      ingredients: ["正阳花生", "鸡肉", "糕点", "蜂蜜"],
      imageKeywords: ["正阳花生宴", "Zhengyang peanut banquet"]
    },
    {
      id: "henan-zhumadian-suiping-tongziji",
      name: "遂平桶子鸡",
      englishName: "Suiping Tongzi Chicken",
      category: "熟食",
      taste: "卤香清雅、鸡肉紧实、咸鲜入味",
      profile: "以整鸡经卤制后成菜，皮黄肉嫩，香气温和，冷切热食皆宜，是遂平熟食铺和家宴中常见的传统禽肉风味",
      history: "遂平桶子鸡承接河南卤鸡和宴席冷盘传统，适合节日馈赠、待客和日常佐餐。",
      recommendedSeason: "四季皆宜，年节宴席常见",
      ingredients: ["鸡肉", "老卤", "花椒", "葱姜"],
      imageKeywords: ["遂平桶子鸡", "Suiping Tongzi chicken"]
    },
    {
      id: "henan-zhumadian-hulatang",
      name: "驻马店胡辣汤",
      englishName: "Zhumadian Spicy Pepper Soup",
      category: "早点",
      taste: "胡椒辛香、汤体浓稠、配料丰富",
      profile: "以高汤、面筋、粉条、木耳、黄花菜和胡椒香料熬成，汤味浓厚，暖胃耐饱，是驻马店清晨常见早餐",
      history: "驻马店胡辣汤承接河南胡辣汤大传统，并结合豫南早市口味，常与油馍头、水煎包和烧饼搭配。",
      recommendedSeason: "秋冬最佳，清晨热饮最舒服",
      ingredients: ["高汤", "面筋", "粉条", "胡椒"],
      imageKeywords: ["驻马店胡辣汤", "Zhumadian spicy pepper soup"]
    }
  ])
]
