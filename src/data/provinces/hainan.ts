import type { CityFood, Food } from "../types"

const province = "海南"
const provinceId = "hainan"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。海南饮食受热带海岛气候、南海渔业、琼北骑楼商埠、琼南旅游餐饮、黎苗乡土传统、侨乡往来和椰林稻作共同影响，形成了清鲜、甘甜、酸爽、椰香、海味和药食清补并存的味觉气质。许多菜点看似轻盈，却在鸡肉熟度、米粉卤汁、海鲜鲜度、椰浆香气、蘸料酸辣、糯米蒸制和凉品配料中体现细节；有的适合炎热午后消暑，有的适合海边夜市聚餐，有的常在节令宴席和家庭待客中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解海岛物产、生活节奏、族群风俗和南海烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的海岛物产、港口往来、民间节令和本地餐饮传统密切相关。${seed.history}经过茶店粉摊、海鲜排档、老字号、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

function makeCity(id: string, city: string, foods: FoodSeed[], adminType = "地级市"): CityFood {
  return {
    id,
    provinceId,
    province,
    city,
    adminType,
    foods: foods.map((item) => makeFood(id, city, item))
  }
}

export const hainan: CityFood[] = [
  makeCity("hainan-haikou", "海口市", [
    food("hainan-haikou-hainanfen", "海南粉", "Hainan Rice Noodles", "米粉", "卤汁浓香、粉条柔韧、配料丰富", "以细米粉配卤汁、牛肉干、花生、芝麻、酸菜、香菜和辣椒等拌食，入口香而不腻，是海口清晨和夜宵都常见的地方粉品", "海南粉在琼北地区流行已久，米粉、卤汁和多样配料结合了本地稻米饮食与商埠小吃传统，海口粉店让它成为城市日常标志。", "四季皆宜，早餐和夜宵最常见", ["米粉", "卤汁", "花生", "牛肉干"], ["海口海南粉", "Hainan rice noodles"]),
    food("hainan-haikou-qingbuliang", "清补凉", "Hainan Qingbuliang Dessert", "甜品", "清甜冰爽、椰香浓郁、配料丰富", "以椰奶、红豆、绿豆、薏米、芋圆、西瓜、龟苓膏和冰沙等组合而成，清凉解暑，是海口街头最受欢迎的消暑甜品之一", "清补凉源于岭南清润甜品和海南热带气候下的消暑需求，海口夜市与甜品店把它发展出椰奶、糖水和冰沙等多种版本。", "夏季最佳，夜市冰镇后最清爽", ["椰奶", "红豆", "绿豆", "西瓜"], ["海口清补凉", "Hainan qingbuliang dessert"]),
    food("hainan-haikou-yezi-fan", "椰子饭", "Coconut Rice", "米食", "椰香清甜、糯米软糯、口感温润", "以椰壳盛装糯米、椰汁和少量糖蒸制，米粒吸收椰汁后香甜柔润，是海南宴席和游客餐桌上很有海岛气质的主食甜点", "椰子饭依托海南椰林物产和糯米蒸食传统形成，既可作为节庆食品，也常在旅游餐饮中展示海岛风味。", "四季皆宜，椰子新鲜时更香", ["椰子", "糯米", "椰汁", "白糖"], ["海口椰子饭", "coconut rice"]),
    food("hainan-haikou-zhaicai-bao", "斋菜煲", "Hainan Vegetarian Claypot", "素食", "清鲜温润、豆香菜香、汤汁醇和", "以腐竹、粉丝、木耳、黄花菜、豆腐、时蔬等入煲，讲究素菜合味和汤汁清润，是海口节令餐桌上很有代表性的素煲", "斋菜煲与海南民间初一十五、春节和祭祀后的素食习俗相关，海口家庭和老茶店常把它作为清净又丰盛的节令菜。", "春节和农历初一十五最常见", ["腐竹", "粉丝", "木耳", "黄花菜"], ["海口斋菜煲", "Hainan vegetarian claypot"]),
    food("hainan-haikou-laobacha", "老爸茶", "Laoba Tea", "茶点", "茶香温和、点心多样、市井气息浓", "以茶水、咖啡、奶茶搭配包点、糕点、粉面和小吃，重在慢坐闲聊，是海口骑楼老街和社区茶店中极具生活感的饮食方式", "老爸茶与海口侨乡商埠、骑楼文化和市民社交有关，茶店既供应饮品点心，也承载邻里聊天、商务会面和休闲时光。", "四季皆宜，下午茶和早餐最有氛围", ["茶叶", "咖啡", "包点", "糕点"], ["海口老爸茶", "Laoba tea"]),
    food("hainan-haikou-hainan-jifan", "海南鸡饭", "Hainanese Chicken Rice", "主食", "鸡肉嫩滑、米饭油香、蘸料酸辣", "以白切鸡配鸡油香米饭、鸡汤和姜蓉辣椒蘸料，鸡肉清鲜，米饭吸收鸡油香气，是海南本土与南洋传播共同塑造的经典", "海南鸡饭源于海南文昌鸡和华侨南下带出的饮食记忆，海口餐馆常以本地鸡和蘸料呈现更接近原乡的版本。", "四季皆宜，午晚餐最常见", ["鸡", "大米", "鸡油", "姜蓉"], ["海口海南鸡饭", "Hainanese chicken rice"]),
    food("hainan-haikou-yezi-ji", "椰子鸡", "Coconut Chicken Hot Pot", "火锅", "汤清甘甜、鸡肉嫩滑、椰香自然", "以新鲜椰子水为汤底，加入鸡肉和椰肉煮食，汤味清甜，常配沙姜、青桔和酱油蘸料，是海口很受欢迎的清爽火锅", "椰子鸡利用海南椰子和本地鸡两种优势物产，现代餐饮把它发展成适合家庭和游客聚餐的海岛火锅。", "四季皆宜，夏季清爽版本最受欢迎", ["椰子水", "鸡肉", "椰肉", "沙姜"], ["海口椰子鸡", "coconut chicken hot pot"]),
    food("hainan-haikou-wenchangji", "文昌鸡", "Wenchang Chicken", "名菜", "皮爽肉嫩、鸡味清甜、蘸料提香", "以文昌鸡白切或清蒸呈现，讲究鸡肉刚熟、皮滑肉嫩，配沙姜、蒜蓉、青桔和酱油蘸料，是海南四大名菜之一", "文昌鸡发源于文昌并在海口餐饮中广泛供应，因品种、饲养和白切技法而成名，是海南宴席与旅游餐饮的重要标志。", "四季皆宜，秋冬鸡味更足", ["文昌鸡", "沙姜", "青桔", "酱油"], ["海口文昌鸡", "Wenchang chicken"])
  ]),
  makeCity("hainan-sanya", "三亚市", [
    food("hainan-sanya-haixian", "三亚海鲜", "Sanya Seafood", "海鲜", "海味鲜甜、品类丰富、做法清爽", "以南海鱼、虾、蟹、贝、螺和龙虾等为主，常用清蒸、白灼、椒盐、蒜蓉和烧烤呈现，是三亚旅游餐桌最直观的海岛风味", "三亚海鲜依托热带海湾、渔港和旅游餐饮发展，海鲜市场与加工店共同塑造了游客熟悉的城市用餐体验。", "四季皆宜，休渔期后种类更丰富", ["海鱼", "鲜虾", "螃蟹", "贝类"], ["三亚海鲜", "Sanya seafood"]),
    food("hainan-sanya-yezi-ji", "椰子鸡", "Coconut Chicken Hot Pot", "火锅", "椰香清甜、鸡肉嫩滑、汤汁清润", "以椰子水和椰肉煮鸡，汤底甘甜透明，鸡肉清嫩，蘸料常用沙姜、青桔和小米椒，是三亚家庭与游客都喜爱的清爽火锅", "椰子鸡把海南椰子和本地鸡结合，适合热带气候下轻负担聚餐，随着三亚旅游餐饮传播成为热门海岛菜。", "四季皆宜，夏季和海边聚餐最适合", ["椰子水", "鸡肉", "椰肉", "沙姜"], ["三亚椰子鸡", "coconut chicken hot pot"]),
    food("hainan-sanya-qingbuliang", "清补凉", "Hainan Qingbuliang Dessert", "甜品", "冰爽清甜、椰奶浓香、配料丰富", "以椰奶、糖水、红豆、绿豆、薏米、芋圆、水果和冰沙组合，清凉解暑，是三亚夜市和海边小店常见甜品", "清补凉适应海南炎热潮湿气候，三亚把它发展成游客夜游、海边散步后最容易亲近的消暑甜品。", "夏季最佳，夜市冰镇后最清爽", ["椰奶", "红豆", "绿豆", "水果"], ["三亚清补凉", "Hainan qingbuliang dessert"]),
    food("hainan-sanya-baoluo-fen", "抱罗粉", "Baoluo Rice Noodles", "米粉", "汤鲜粉滑、卤汁醇香、配料扎实", "以粗粉或细粉配牛肉、猪肉、花生、酸菜和汤卤，粉条柔滑，味道鲜香，是海南文昌风味在三亚常见的粉品", "抱罗粉发源于文昌抱罗一带，随海南岛内流动和旅游餐饮进入三亚，成为游客认识海南粉食的重要一碗。", "四季皆宜，早餐和午餐最常见", ["米粉", "牛肉", "花生", "酸菜"], ["三亚抱罗粉", "Baoluo rice noodles"]),
    food("hainan-sanya-lingshui-suanfen", "陵水酸粉", "Lingshui Sour Rice Noodles", "米粉", "酸甜鲜辣、粉条细滑、海味微鲜", "以细米粉配酸甜卤汁、鱼饼、鱿鱼丝、花生、芝麻和香菜，入口酸爽开胃，是三亚常见的海南特色粉品", "陵水酸粉源于陵水民间粉食，酸甜卤汁适应热带气候，因三亚旅游餐饮传播而被更多人熟悉。", "夏季最佳，冷拌酸爽最开胃", ["米粉", "酸甜卤汁", "鱼饼", "花生"], ["三亚陵水酸粉", "Lingshui sour rice noodles"]),
    food("hainan-sanya-hele-xie", "和乐蟹", "Hele Crab", "海鲜名菜", "蟹肉鲜甜、蟹膏丰润、清蒸原味", "以万宁和乐蟹为食材，常清蒸后蘸姜醋或蒜蓉汁，蟹膏饱满，肉质鲜甜，是海南四大名菜之一", "和乐蟹虽以万宁产地闻名，但在三亚海鲜餐馆和旅游宴席中十分常见，代表海南人对鲜活蟹类的重视。", "秋冬最佳，蟹膏丰腴时最香", ["和乐蟹", "姜", "香醋", "蒜蓉"], ["三亚和乐蟹", "Hele crab"]),
    food("hainan-sanya-yezi-fan", "椰子饭", "Coconut Rice", "米食", "椰香清甜、糯米软糯、海岛气息足", "以椰壳盛装糯米、椰汁和糖蒸制，米粒吸收椰汁后香甜柔润，是三亚旅游餐桌上辨识度很高的海南主食甜点", "椰子饭依托海南椰林物产和黎苗糯米食俗，旅游餐饮把它做成可分享、可拍照的海岛风味。", "四季皆宜，新鲜椰子季更香", ["椰子", "糯米", "椰汁", "白糖"], ["三亚椰子饭", "coconut rice"]),
    food("hainan-sanya-lijia-zhutongfan", "黎家竹筒饭", "Li Bamboo Tube Rice", "民族米食", "竹香清雅、糯米软香、山野气息明显", "以糯米、椰浆或肉类装入竹筒烤制，米饭带竹香和烟火气，是三亚周边黎族风情餐中常见的传统米食", "黎家竹筒饭源于黎族山地生活和竹材利用传统，竹筒既是炊具也是香气来源，常在节庆和民族风情餐中出现。", "四季皆宜，春秋户外风味更好", ["糯米", "竹筒", "椰浆", "猪肉"], ["黎家竹筒饭", "Li bamboo tube rice"])
  ]),
  makeCity("hainan-sansha", "三沙市", [
    food("hainan-sansha-nanhai-haixian", "南海海鲜", "South China Sea Seafood", "海鲜", "海味清鲜、品类珍贵、原味突出", "以南海鱼、虾、蟹、贝和螺类为主，强调新鲜和简单烹调，常清蒸、白灼或煮汤，是三沙海岛餐饮的核心风味", "南海海鲜与三沙独特的海洋地理环境和渔业生活相关，食材来源和保鲜条件决定其珍贵性，也让原味烹调格外重要。", "四季皆宜，渔获新鲜时最佳", ["海鱼", "鲜虾", "海螺", "贝类"], ["三沙南海海鲜", "South China Sea seafood"]),
    food("hainan-sansha-qingzheng-shibanyu", "清蒸石斑鱼", "Steamed Grouper", "海鲜名菜", "鱼肉细嫩、清鲜甘甜、酱香轻柔", "以新鲜石斑鱼清蒸，配姜葱和蒸鱼豉油，最大程度保留鱼肉细嫩鲜甜，是南海鱼鲜最经典的吃法之一", "石斑鱼是南海常见优质鱼类，清蒸做法承接广东海南沿海食鱼传统，强调鲜活度和火候。", "四季皆宜，鱼获新鲜时最鲜", ["石斑鱼", "姜", "葱", "蒸鱼豉油"], ["三沙清蒸石斑鱼", "steamed grouper"]),
    food("hainan-sansha-haidan-zhengdan", "海胆蒸蛋", "Sea Urchin Steamed Egg", "海鲜蒸菜", "蛋羹嫩滑、海胆鲜甜、口感细腻", "以海胆黄和鸡蛋液同蒸，蛋羹细嫩，海胆带来浓郁海味，是海岛餐桌上精致而清鲜的蒸菜", "海胆蒸蛋利用南海海胆鲜味和家常蒸蛋技法结合，做法简洁，却很依赖食材新鲜和蒸制火候。", "春夏最佳，海胆肥美时更香", ["海胆", "鸡蛋", "清水", "葱花"], ["三沙海胆蒸蛋", "sea urchin steamed egg"]),
    food("hainan-sansha-hailuo-tang", "海螺汤", "Sea Snail Soup", "汤羹", "汤味清甜、螺肉弹韧、海味自然", "以海螺配姜片、青菜或椰子水煮汤，汤色清亮，螺肉鲜弹，是三沙海岛饮食中质朴清鲜的汤品", "海螺汤来自海边人家对贝螺类食材的日常利用，简单煮汤既保留鲜味，也适合炎热海岛环境中的清爽饮食。", "四季皆宜，秋冬热汤更舒服", ["海螺", "姜", "青菜", "清水"], ["三沙海螺汤", "sea snail soup"]),
    food("hainan-sansha-yexiang-haixianfan", "椰香海鲜饭", "Coconut Seafood Rice", "海鲜主食", "椰香清甜、海鲜鲜美、米饭油润", "以椰汁或椰浆煮米饭，加入鱼虾贝类和少量香料，米粒吸收椰香与海味，是很有南海海岛感的主食", "椰香海鲜饭结合海南椰子资源和海岛渔获，属于旅游餐饮与家庭创意都容易呈现的海岛风味。", "四季皆宜，海鲜新鲜时最佳", ["大米", "椰浆", "鲜虾", "贝类"], ["三沙椰香海鲜饭", "coconut seafood rice"])
  ]),
  makeCity("hainan-danzhou", "儋州市", [
    food("hainan-danzhou-milan", "儋州米烂", "Danzhou Milan Rice Noodles", "米粉", "米香柔滑、卤汁鲜香、配料朴实", "以米浆制成细软粉条，搭配卤汁、花生、芝麻、酸菜、肉末或海味，口感柔润，是儋州极具地方性的粉食", "儋州米烂承接琼西米制品传统，制作讲究米浆发酵和粉条口感，是本地人早餐和节庆餐桌都熟悉的味道。", "四季皆宜，早餐最地道", ["米浆", "卤汁", "花生", "酸菜"], ["儋州米烂", "Danzhou milan rice noodles"]),
    food("hainan-danzhou-dongpo-zong", "东坡粽", "Dongpo Zongzi", "粽子", "糯米软香、肉馅浓郁、粽叶清香", "以糯米包入五花肉、咸蛋黄、绿豆等馅料蒸煮，常与苏东坡贬儋文化联系在一起，是儋州节令食品代表", "东坡粽借儋州东坡文化而得名，粽子本身承载端午和节庆礼俗，文化故事让它更具地方辨识度。", "端午和春节前后最佳", ["糯米", "五花肉", "咸蛋黄", "绿豆"], ["儋州东坡粽", "Dongpo zongzi"]),
    food("hainan-danzhou-zongzi", "儋州粽子", "Danzhou Zongzi", "粽子", "粽香浓郁、馅料丰厚、咸香耐吃", "以糯米、猪肉、绿豆、蛋黄和香料包制，个头扎实，蒸煮后米香和肉香交融，是儋州家庭节庆常备食品", "儋州粽子与海南端午、春节和走亲访友习俗相关，家庭制作和市场售卖共同保持了地方节令味道。", "端午前后最佳，春节也常见", ["糯米", "猪肉", "绿豆", "粽叶"], ["儋州粽子", "Danzhou zongzi"]),
    food("hainan-danzhou-nada-gourou-fengwei", "那大狗肉风味", "Nada Dog Meat Style", "地方风味", "香料浓郁、肉味厚重、汤汁下饭", "以那大一带传统肉食风味为代表，常通过香料、姜蒜和蘸料突出浓郁口感，是儋州部分乡镇餐饮中具有地方记忆的菜式", "那大狗肉风味与琼西乡镇集市、民间进补和地方餐馆传统相关，不同店家会根据季节、客群和习惯调整香料与蘸料。", "秋冬较常见，聚餐时更适合", ["本地肉类", "姜", "蒜", "香料"], ["那大狗肉风味", "Nada dog meat style"]),
    food("hainan-danzhou-guangcun-shachong", "光村沙虫", "Guangcun Sandworms", "海鲜", "鲜甜清爽、口感脆嫩、海味细腻", "以光村沿海沙虫为食材，可煮粥、煲汤、白灼或爆炒，鲜味清甜，是儋州滨海地区很有特色的海味", "光村沙虫依托儋州西部海岸滩涂资源和渔民采捕传统，沙虫干和鲜沙虫都常用于汤粥，体现海边人家的鲜味经验。", "秋冬最佳，沙虫肥美时更鲜", ["沙虫", "大米", "姜丝", "葱花"], ["光村沙虫", "Guangcun sandworms"])
  ])
]
