import type { CityFood, Food } from "../types"

const province = "西藏"
const provinceId = "xizang"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。西藏饮食深受高原气候、牧业生产、青稞种植、藏传佛教生活节奏、茶马古道往来和家庭待客传统影响，形成了重能量、重香气、重耐饱感，也重视食材本味的风格。许多食物看似朴素，却在酥油、青稞、牦牛肉、奶制品、茶汤、风干肉和高原菌菇的搭配中呈现出层次。它既能出现在日常餐桌，也常见于节庆、转山、旅途补给和亲友相聚场景。对第一次认识${city}的人来说，这道美食不仅是一种味道，也是一条理解高原物产、藏族生活方式、地方礼俗和城市烟火气的线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的高原物产、牧区生活、寺院周边市集和家庭饮食传统密切相关。${seed.history}在长期传播中，它既保留了藏族饮食重视茶、奶、青稞和肉食的基础，也随着城镇餐馆、旅游餐桌和现代加工方式发展出更稳定的做法。`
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

export const xizang: CityFood[] = [
  makeCity("xizang-lhasa", "拉萨市", [
    food("xizang-lhasa-suyoucha", "酥油茶", "Butter Tea", "饮品", "咸香醇厚、奶脂浓郁、茶味温润", "以砖茶熬煮茶汤，加入酥油和盐反复搅打，入口温热厚实，能补充高原环境下所需的热量，是拉萨家庭、茶馆和旅途待客中非常重要的饮品", "酥油茶与藏族牧业生活和茶马古道输入的茶叶密切相关，长期承担待客、早餐和旅途补给功能。", "四季皆宜，秋冬和清晨饮用最能暖身", ["砖茶", "酥油", "盐", "清水"], ["拉萨酥油茶", "Tibetan butter tea"]),
    food("xizang-lhasa-zanba", "糌粑", "Tsampa", "主食", "麦香浓、耐饱、口感朴实", "以炒熟青稞磨粉制成，常与酥油茶、酥油、奶渣或糖拌食，方便携带且能量充足，是拉萨乃至整个高原地区最具基础性的传统主食之一", "糌粑依托青稞种植和高原农牧生活形成，因便携、耐储存、易调食而长期流行。", "四季皆宜，旅途和早餐场景最常见", ["青稞粉", "酥油茶", "酥油", "奶渣"], ["拉萨糌粑", "Tibetan tsampa"]),
    food("xizang-lhasa-zangmian", "藏面", "Tibetan Noodles", "面食", "汤鲜面韧、咸香清爽", "常以碱水面或手工面配牛骨汤、牦牛肉汤、葱花和辣椒食用，面条爽滑有韧劲，汤底清亮温热，是拉萨茶馆、早点铺和街头餐馆中很受欢迎的日常食物", "藏面在拉萨城镇餐饮中长期流行，与茶馆文化、清晨用餐和小吃店经营密切相关。", "四季皆宜，早餐和午餐最常见", ["面条", "牛骨汤", "牦牛肉", "葱花"], ["拉萨藏面", "Tibetan noodles"]),
    food("xizang-lhasa-tiancha", "甜茶", "Tibetan Sweet Tea", "饮品", "奶香柔和、甜润顺口、茶味轻盈", "以红茶、牛奶和糖调制，口感比酥油茶更柔和，常与藏面、炸土豆和小点心搭配，是拉萨甜茶馆中极具生活气息的饮品", "甜茶随拉萨城镇茶馆文化兴盛而普及，逐渐成为市民社交、休闲和游客体验高原慢生活的重要载体。", "四季皆宜，下午茶和茶馆闲坐最适合", ["红茶", "牛奶", "白糖", "清水"], ["拉萨甜茶", "Tibetan sweet tea"]),
    food("xizang-lhasa-yak-jerky", "牦牛肉干", "Yak Jerky", "肉食", "肉香浓、嚼劲足、咸香耐嚼", "选用高原牦牛肉切条腌制后风干或烘干，肉味集中，适合旅途携带和日常零食，也是拉萨市场、特产店和旅游伴手礼中常见的代表食品", "牦牛肉干源自牧区肉食保存经验，风干方式适应高原干燥寒冷气候，后来逐渐进入城市特产市场。", "秋冬最佳，风干肉香更集中", ["牦牛肉", "食盐", "花椒", "辣椒"], ["拉萨牦牛肉干", "yak jerky"]),
    food("xizang-lhasa-zangshi-huoguo", "藏式火锅", "Tibetan Hot Pot", "火锅", "汤味醇厚、食材丰富、暖身耐吃", "常以牦牛肉汤或骨汤为底，加入牦牛肉、羊肉、土豆、萝卜、粉条、菌菇和时蔬，热气腾腾，适合多人分享，是拉萨冬季聚餐中很有代表性的高原火锅", "藏式火锅融合牧区肉食、城镇餐馆聚餐和高原蔬菜食材，逐渐形成适合家庭和游客共享的餐桌形式。", "秋冬最佳，寒冷天气和聚餐场景更常见", ["牦牛肉", "牛骨汤", "土豆", "萝卜"], ["拉萨藏式火锅", "Tibetan hot pot"]),
    food("xizang-lhasa-yogurt", "酸奶", "Tibetan Yogurt", "奶制品", "酸香浓郁、奶味厚实、清爽开胃", "多以牦牛奶或牛奶自然发酵制成，口感浓稠，常加白糖、蜂蜜或青稞粒食用，是拉萨街头、家庭和节庆餐桌上都很常见的奶制品", "藏式酸奶与高原畜牧和奶食传统相关，在寺院节庆、市集和家庭制作中长期保留。", "夏秋最佳，冷食更显清爽", ["牦牛奶", "乳酸菌", "白糖", "蜂蜜"], ["拉萨藏式酸奶", "Tibetan yogurt"]),
    food("xizang-lhasa-qingkejiu", "青稞酒", "Highland Barley Wine", "酒饮", "酒香清冽、谷物香明显、入口柔和", "以青稞发酵酿制，酒度通常不高，带有清爽谷物香，常在节庆、婚礼、待客和家庭聚会中出现，是拉萨饮食礼俗中很重要的传统酒饮", "青稞酒依托高原青稞种植和藏族礼仪文化形成，长期用于节庆祝福、待客敬酒和家庭宴席。", "四季皆宜，节庆和聚会时最有氛围", ["青稞", "酒曲", "清水", "酵母"], ["拉萨青稞酒", "highland barley wine"])
  ], "自治区首府"),
  makeCity("xizang-shigatse", "日喀则市", [
    food("xizang-shigatse-pengbi", "朋必", "Pengbi Pea Jelly", "小吃", "豆香浓、口感细滑、酸辣开胃", "常以豌豆粉或豆类淀粉制成凉粉状食品，搭配辣椒、醋、蒜汁和调料食用，口感柔滑清爽，是日喀则街头和集市中具有地方辨识度的小吃", "朋必与日喀则民间豆类加工和集市小吃传统相关，适合高原城镇日常餐饮。", "春夏最佳，凉拌食用更清爽", ["豌豆粉", "辣椒", "醋", "蒜汁"], ["日喀则朋必", "Pengbi pea jelly"]),
    food("xizang-shigatse-qingke-zanba", "青稞糌粑", "Shigatse Tsampa", "主食", "麦香朴实、耐饱、能量充足", "以当地青稞炒熟磨粉，常拌酥油茶或奶制品食用，既是日喀则家庭早餐，也是旅途和牧区生活中方便补给的传统主食", "青稞糌粑与后藏地区农业和农牧交流关系密切，是长期适应高原生活的基础食物。", "四季皆宜，早餐和旅途补给最常见", ["青稞粉", "酥油茶", "奶渣", "白糖"], ["日喀则青稞糌粑", "Shigatse tsampa"]),
    food("xizang-shigatse-yak-soup", "牦牛肉汤", "Yak Meat Soup", "汤食", "汤味鲜厚、肉香明显、暖身耐饱", "以牦牛肉和骨汤慢煮，加入萝卜、土豆或少量香料，汤色清亮或微浓，肉质紧实，是日喀则寒冷季节很受欢迎的热食", "牦牛肉汤源于牧区肉食和高原御寒需求，后来在城镇餐馆中形成更适合日常用餐的版本。", "秋冬最佳，清晨和晚餐更暖身", ["牦牛肉", "牛骨汤", "萝卜", "土豆"], ["日喀则牦牛肉汤", "yak meat soup"]),
    food("xizang-shigatse-blood-sausage", "藏式血肠", "Tibetan Blood Sausage", "肉食", "咸香厚重、肉香浓郁、口感紧实", "多以羊血、牦牛血或畜肉碎与青稞粉、香料灌入肠衣煮制，切片后可蘸调料食用，是后藏地区节庆和牧区饮食中较有特色的肉食", "藏式血肠与牲畜宰杀后的综合利用和节庆宴食相关，体现了高原饮食珍惜食材的传统。", "秋冬最佳，节庆宴席和牧区聚餐常见", ["羊血", "肠衣", "青稞粉", "香料"], ["日喀则藏式血肠", "Tibetan blood sausage"]),
    food("xizang-shigatse-sweet-tea", "日喀则甜茶", "Shigatse Sweet Tea", "饮品", "甜润奶香、茶味柔和、温热顺口", "以红茶、牛奶和糖调制，常在茶馆中搭配藏面、馍馍或小吃，是日喀则城镇生活中亲切而日常的饮品", "甜茶随城镇茶馆和居民社交空间发展，在日喀则形成了与拉萨相近但更具后藏生活气息的饮用场景。", "四季皆宜，茶馆闲坐和早餐最常见", ["红茶", "牛奶", "白糖", "清水"], ["日喀则甜茶", "Shigatse sweet tea"])
  ]),
  makeCity("xizang-chamdo", "昌都市", [
    food("xizang-chamdo-yak-meat", "昌都牦牛肉", "Chamdo Yak Meat", "肉食", "肉质紧实、鲜香浓郁、高原风味足", "多用于炖煮、清汤、手抓或风干，肉味浓而不腻，体现昌都山地牧区的肉食传统，是当地餐桌上辨识度很高的基础食材", "昌都牦牛肉依托横断山区牧业和高原草场资源，长期是家庭待客和牧区生活的重要肉食。", "秋冬最佳，风干或炖煮都更显香气", ["牦牛肉", "食盐", "姜片", "花椒"], ["昌都牦牛肉", "Chamdo yak meat"]),
    food("xizang-chamdo-suyoucha", "酥油茶", "Chamdo Butter Tea", "饮品", "咸香浓郁、奶脂饱满、茶味厚实", "以砖茶、酥油和盐调制，适合昌都高山峡谷地区寒凉气候，常用于早餐、待客和旅途补给，入口温热而耐饱", "酥油茶在昌都与牧区生活、茶叶流通和家庭待客礼仪联系紧密，是日常饮食中的核心饮品。", "四季皆宜，秋冬和清晨最适合", ["砖茶", "酥油", "盐", "清水"], ["昌都酥油茶", "Chamdo butter tea"]),
    food("xizang-chamdo-noodle-slices", "藏式面片", "Tibetan Noodle Slices", "面食", "面片筋道、汤味温和、肉香清润", "将面团揪成片状下入肉汤或蔬菜汤中，搭配牦牛肉、土豆、葱花和少量调料，既耐饱又暖身，是昌都家庭和小馆常见的热汤面食", "藏式面片融合藏地面食和山地家庭汤食经验，适合寒冷地区快速制作和多人分享。", "秋冬最佳，晚餐和旅途热食更常见", ["面粉", "牦牛肉汤", "土豆", "葱花"], ["昌都藏式面片", "Tibetan noodle slices"]),
    food("xizang-chamdo-qingkejiu", "青稞酒", "Chamdo Highland Barley Wine", "酒饮", "谷香清冽、微酸微甜、入口柔和", "以青稞发酵酿制，酒香带有谷物气息，常在昌都节庆、家庭宴席和亲友来访时饮用，是当地礼俗中重要的传统酒饮", "青稞酒与昌都农牧交错地区的青稞种植和待客习俗相关，长期用于祝福和聚会。", "四季皆宜，节庆宴席最常见", ["青稞", "酒曲", "清水", "酵母"], ["昌都青稞酒", "Chamdo highland barley wine"]),
    food("xizang-chamdo-zangxiangzhu", "藏香猪", "Tibetan Fragrant Pig", "肉食", "肉香细腻、脂香明显、风味浓郁", "以藏香猪肉烤制、炖煮或炒食，肉质紧实而香气足，常与土豆、辣椒或本地香料搭配，是昌都山地物产中很有特色的肉食", "藏香猪适应高原山地环境，民间长期以放养和家庭烹饪方式利用，逐渐成为地方特色食材。", "秋冬最佳，炖煮和烤制更显脂香", ["藏香猪肉", "土豆", "辣椒", "姜蒜"], ["昌都藏香猪", "Tibetan fragrant pig"])
  ]),
  makeCity("xizang-nyingchi", "林芝市", [
    food("xizang-nyingchi-stone-pot-chicken", "石锅鸡", "Nyingchi Stone Pot Chicken", "名菜", "汤鲜菌香、鸡肉细嫩、暖润滋补", "多以当地鸡肉、手掌参或菌菇放入石锅慢炖，汤味清鲜而浓郁，是林芝最具旅游辨识度的代表菜之一", "石锅鸡与林芝石锅器具、峡谷物产和旅游餐饮发展有关，逐渐成为鲁朗一带招牌菜。", "秋冬最佳，雨季菌菇丰富时也很受欢迎", ["鸡肉", "石锅", "手掌参", "松茸"], ["林芝石锅鸡", "Nyingchi stone pot chicken"]),
    food("xizang-nyingchi-zangxiangzhu", "藏香猪", "Nyingchi Tibetan Fragrant Pig", "肉食", "肉质紧实、脂香柔和、山野气息足", "以林芝山地放养藏香猪为食材，可烤、炖、炒，肉味浓郁而不粗糙，常见于当地农家餐和特色餐馆", "林芝藏香猪依托森林山地环境和传统放养方式，逐渐发展为当地重要的特色农牧产品。", "秋冬最佳，烤制和炖煮更显香气", ["藏香猪肉", "辣椒", "姜蒜", "土豆"], ["林芝藏香猪", "Nyingchi Tibetan fragrant pig"]),
    food("xizang-nyingchi-matsutake-chicken", "松茸炖鸡", "Matsutake Stewed Chicken", "汤食", "菌香清雅、鸡汤鲜甜、口感温润", "以林芝松茸与鸡肉同炖，汤味清鲜，菌香明显，适合突出高原森林物产的自然风味，是当地山珍菜中的代表", "松茸炖鸡与林芝森林资源和雨季采菌传统有关，餐馆常将其作为展示高原山珍的菜肴。", "夏秋最佳，松茸上市季风味最佳", ["松茸", "鸡肉", "姜片", "清水"], ["林芝松茸炖鸡", "matsutake stewed chicken"]),
    food("xizang-nyingchi-lulang-grilled-fish", "鲁朗烤鱼", "Lulang Grilled Fish", "鱼鲜", "外香内嫩、烟火气足、鲜味清爽", "常选用当地冷水鱼或河鱼腌制后烤制，搭配辣椒、香料和本地蔬菜，既有鱼肉鲜味，也有炭火香气", "鲁朗烤鱼与林芝河谷水产和旅游餐饮相关，适合在山地旅行和家庭聚餐中分享。", "春夏秋较佳，鱼鲜供应充足时更适合", ["冷水鱼", "辣椒", "香料", "葱姜"], ["鲁朗烤鱼", "Lulang grilled fish"]),
    food("xizang-nyingchi-apple-banquet", "林芝苹果宴", "Nyingchi Apple Banquet", "水果特产", "果香清甜、酸甜适口、做法多样", "以林芝苹果入菜或制成甜品、果汁、烤苹果和配菜，展现河谷地区水果物产的清甜风味，是当地农旅餐桌上常见的特色表达", "林芝苹果依托较温润的河谷气候发展，近年来常与旅游、采摘和农产品推广结合。", "秋季最佳，苹果成熟季风味最突出", ["苹果", "蜂蜜", "青稞粉", "酸奶"], ["林芝苹果宴", "Nyingchi apple banquet"])
  ]),
  makeCity("xizang-shannan", "山南市", [
    food("xizang-shannan-zedang-zanba", "泽当糌粑", "Zedang Tsampa", "主食", "青稞香浓、朴实耐饱、口感细腻", "以山南青稞炒熟磨粉制成，常与酥油茶、奶渣和糖拌食，是泽当及周边地区家庭餐桌中非常基础的主食", "泽当糌粑与雅砻河谷青稞种植和藏族家庭饮食传统相关，是山南地域文化中的日常食物。", "四季皆宜，早餐和旅途补给最常见", ["青稞粉", "酥油茶", "奶渣", "白糖"], ["泽当糌粑", "Zedang tsampa"]),
    food("xizang-shannan-yogurt", "藏式酸奶", "Shannan Tibetan Yogurt", "奶制品", "酸香浓郁、奶味厚实、清爽开胃", "以牛奶或牦牛奶发酵而成，口感浓稠，常加糖或蜂蜜食用，是山南家庭、餐馆和节庆饮食中常见的奶制品", "藏式酸奶与山南农牧生活和奶食加工经验有关，长期作为待客和日常小食保存。", "夏秋最佳，冷食更清爽", ["牦牛奶", "乳酸菌", "白糖", "蜂蜜"], ["山南藏式酸奶", "Shannan Tibetan yogurt"]),
    food("xizang-shannan-yak-hotpot", "牦牛肉火锅", "Yak Meat Hot Pot", "火锅", "汤厚肉香、暖身耐吃、食材丰富", "以牦牛肉和骨汤为底，加入土豆、萝卜、粉条和时蔬，适合多人围坐分享，是山南寒冷季节和家庭聚餐中常见的热食", "牦牛肉火锅融合高原肉食、家庭炖煮和城镇餐馆聚餐形式，逐渐成为当地代表性餐桌菜。", "秋冬最佳，家庭聚餐和节庆宴席更常见", ["牦牛肉", "牛骨汤", "土豆", "萝卜"], ["山南牦牛肉火锅", "yak meat hot pot"]),
    food("xizang-shannan-qingke-bing", "青稞饼", "Highland Barley Cake", "面点", "麦香质朴、外香内韧、耐饱", "以青稞粉或青稞面团烙制，可单吃，也可配酥油茶、肉汤和奶制品，是山南地区简单而实用的传统面点", "青稞饼依托山南青稞物产和家庭炉灶制作经验，适合农牧生活中的快速主食需求。", "四季皆宜，早餐和旅途携带最适合", ["青稞粉", "面粉", "酥油", "清水"], ["山南青稞饼", "highland barley cake"]),
    food("xizang-shannan-air-dried-meat", "山南风干肉", "Shannan Air Dried Meat", "肉食", "肉香集中、咸香耐嚼、风味厚重", "多以牦牛肉或羊肉切条风干，适合储存和携带，既可直接食用，也能炖汤或炒菜，是山南高原饮食中重要的肉食保存方式", "风干肉源于高原寒冷干燥环境下的肉类保存经验，长期服务于牧区生活和旅途补给。", "秋冬最佳，风干条件好且肉香更集中", ["牦牛肉", "羊肉", "食盐", "花椒"], ["山南风干肉", "Shannan air dried meat"])
  ]),
  makeCity("xizang-nagqu", "那曲市", [
    food("xizang-nagqu-yak-meat", "那曲牦牛肉", "Nagqu Yak Meat", "肉食", "肉质紧实、脂香清爽、高原味浓", "选用藏北牧区牦牛肉，可清煮、手抓、风干或炖汤，肉味纯正，是那曲最具代表性的高原牧区食材", "那曲牦牛肉依托藏北草原牧业，是当地家庭饮食、市场供应和特色农牧产品的重要组成。", "秋冬最佳，清煮和风干都很常见", ["牦牛肉", "食盐", "姜片", "花椒"], ["那曲牦牛肉", "Nagqu yak meat"]),
    food("xizang-nagqu-hand-grabbed-meat", "藏北手抓肉", "Northern Tibetan Hand Grabbed Meat", "肉食", "原味鲜香、肉质厚实、吃法豪爽", "多将羊肉或牦牛肉清煮后切块上桌，蘸盐或简单调料食用，突出肉本身的鲜香，是藏北牧区待客和聚餐中很有代表性的吃法", "手抓肉源自牧区生活和待客传统，强调食材本味和分享氛围。", "秋冬最佳，牧区节庆和家庭聚餐常见", ["羊肉", "牦牛肉", "食盐", "清水"], ["藏北手抓肉", "Northern Tibetan hand grabbed meat"]),
    food("xizang-nagqu-suyoucha", "酥油茶", "Nagqu Butter Tea", "饮品", "咸香厚实、奶脂浓郁、暖身耐饱", "以砖茶、酥油和盐调制，特别适合藏北高寒环境，常与糌粑、奶渣和肉食搭配，是那曲日常饮食中的核心饮品", "酥油茶在那曲牧区承担补充热量、待客和旅途饮用功能，与高寒草原生活高度适配。", "四季皆宜，冬季和清晨最适合", ["砖茶", "酥油", "盐", "清水"], ["那曲酥油茶", "Nagqu butter tea"]),
    food("xizang-nagqu-qingke-zanba", "青稞糌粑", "Nagqu Tsampa", "主食", "麦香浓郁、方便耐饱、能量充足", "以青稞炒熟磨粉，拌酥油茶后食用，便于携带，适合牧区劳作和旅途补给，是那曲饮食中非常基础的主食", "糌粑与藏北青稞、茶饮和牧区生活密切相关，长期作为高原环境下稳定可靠的能量来源。", "四季皆宜，旅途和早餐最常见", ["青稞粉", "酥油茶", "奶渣", "白糖"], ["那曲青稞糌粑", "Nagqu tsampa"]),
    food("xizang-nagqu-naizha", "藏式奶渣", "Tibetan Milk Curd", "奶制品", "酸香浓、奶味厚、口感紧实", "由牛奶或牦牛奶加工后形成，可直接食用，也可与糌粑、茶饮或糖搭配，是那曲牧区常见的奶食之一", "奶渣源自藏族牧区对奶源的综合利用，便于保存和携带，是传统奶制品体系的重要部分。", "夏秋奶源充足时最佳，四季可食", ["牦牛奶", "酸奶", "乳清", "白糖"], ["那曲藏式奶渣", "Tibetan milk curd"])
  ]),
  makeCity("xizang-ngari", "阿里地区", [
    food("xizang-ngari-air-dried-meat", "阿里风干肉", "Ngari Air Dried Meat", "肉食", "肉香集中、咸香耐嚼、风味粗犷", "多以牦牛肉或羊肉在寒冷干燥环境中自然风干，适合长期保存和旅途携带，是阿里高寒地区很有代表性的肉食", "阿里风干肉与高寒干燥气候、牧区生活和远距离旅途补给有关，体现当地保存肉类的传统智慧。", "秋冬最佳，风干条件好且肉味更集中", ["牦牛肉", "羊肉", "食盐", "花椒"], ["阿里风干肉", "Ngari air dried meat"]),
    food("xizang-ngari-lamb-soup", "藏式羊肉汤", "Tibetan Lamb Soup", "汤食", "汤味鲜厚、羊肉香浓、暖身耐饱", "以羊肉和骨汤慢煮，常加入萝卜、土豆或少量香料，汤热肉香，适合阿里高海拔寒冷环境下补充能量", "藏式羊肉汤与阿里牧业和寒冷气候相关，长期是家庭待客、旅途热食和牧区餐桌中的重要汤食。", "秋冬最佳，晚餐和旅途热食更常见", ["羊肉", "羊骨汤", "萝卜", "土豆"], ["阿里藏式羊肉汤", "Tibetan lamb soup"]),
    food("xizang-ngari-suyoucha", "酥油茶", "Ngari Butter Tea", "饮品", "咸香浓厚、奶脂饱满、暖身明显", "以砖茶、酥油和盐调制，适合阿里高寒、干燥和长途行旅环境，常与糌粑、风干肉和奶制品搭配", "酥油茶在阿里既是日常饮品，也是待客礼仪和旅途补给的重要组成。", "四季皆宜，寒冷清晨和旅途最适合", ["砖茶", "酥油", "盐", "清水"], ["阿里酥油茶", "Ngari butter tea"]),
    food("xizang-ngari-zanba", "糌粑", "Ngari Tsampa", "主食", "青稞香浓、便携耐饱、口感朴实", "以青稞粉拌酥油茶食用，制作简单、能量充足，适合阿里高海拔地区日常生活和旅途补给，是当地极重要的基础主食", "糌粑在阿里长期服务于农牧生活、朝圣路线和高原旅行，因耐储存和易食用而不可或缺。", "四季皆宜，早餐和旅途补给最常见", ["青稞粉", "酥油茶", "奶渣", "白糖"], ["阿里糌粑", "Ngari tsampa"]),
    food("xizang-ngari-qingkejiu", "青稞酒", "Ngari Highland Barley Wine", "酒饮", "谷香清冽、入口柔和、微酸微甜", "以青稞发酵酿制，常在节庆、亲友来访和家庭聚会中饮用，带有高原谷物香，是阿里礼俗餐桌中的传统酒饮", "青稞酒依托阿里地区青稞种植和藏族待客文化，在节庆祝福、聚餐敬酒和家庭宴席中长期流传。", "四季皆宜，节庆和家庭聚会最常见", ["青稞", "酒曲", "清水", "酵母"], ["阿里青稞酒", "Ngari highland barley wine"])
  ], "地区")
]
