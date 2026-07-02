import type { CityFood, Food } from "../types"

const province = "青海"
const provinceId = "qinghai"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。青海饮食受青藏高原气候、河湟农耕、牧区畜产、回族清真餐饮、藏族传统食俗、蒙古族饮食记忆和丝路商旅往来共同影响，形成了羊肉鲜香、牦牛肉厚实、奶食浓郁、青稞麦香、汤食暖身、酸香开胃的风味。许多菜点看似朴素，却在清炖、手抓、拉面、揪面片、发酵、风干、熬汤和奶制品加工中体现经验。它既能出现在早市、面馆、牧区家庭、茶馆和夜市，也常见于节庆待客、旅途补给和高原旅游餐桌。对第一次认识${city}的人来说，这道美食不仅是一份地方味道，也是一条理解高原物产、民族交往和城市烟火气的线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的高原物产、农牧结构、民族往来、集市贸易和家庭烹饪传统密切相关。${seed.history}经过清真餐馆、藏餐馆、牧区家庭、乡镇集市和旅游餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同族群和不同季节中的细微变化。`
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

export const qinghai: CityFood[] = [
  makeCity("qinghai-xining", "西宁市", [
    food("qinghai-xining-shouzhuayangrou", "手抓羊肉", "Xining Hand Grabbed Mutton", "肉食", "肉质鲜嫩、原味突出、咸香清爽", "多选用青海羊肉清煮后切块上桌，蘸椒盐、蒜泥或辣椒食用，突出羊肉本味，是西宁清真餐饮和高原待客中最具代表性的肉食之一", "手抓羊肉与河湟地区回族、撒拉族和牧区羊肉食用传统密切相关，长期出现在节庆、聚餐和日常餐馆中。", "秋冬最佳，羊肉肥美时风味更足", ["羊肉", "食盐", "花椒", "蒜泥"], ["西宁手抓羊肉", "Xining hand grabbed mutton"]),
    food("qinghai-xining-yangchangmian", "羊肠面", "Lamb Intestine Noodles", "面食", "汤香浓厚、面条筋道、羊味鲜明", "以羊肠、羊汤和面条搭配，汤味浓郁，面条吸收羊汤后鲜香耐吃，是西宁街头和早餐小馆中很有地方特色的一碗面", "羊肠面与西宁清真小吃、羊杂利用和早市热汤面传统有关，体现高原城市早餐的厚实风格。", "秋冬最佳，清晨热食最暖身", ["羊肠", "面条", "羊汤", "辣椒油"], ["西宁羊肠面", "lamb intestine noodles"]),
    food("qinghai-xining-niangpi", "酿皮", "Qinghai Liangpi", "小吃", "酸辣爽滑、蒜香明显、口感筋道", "以面浆蒸制成皮，切条后拌辣椒油、香醋、蒜汁和面筋，口感爽滑开胃，是西宁街头很常见的凉食小吃", "酿皮在河湟地区流行已久，与面粉加工、夏季凉食和集市小吃传统有关。", "春夏最佳，凉拌食用最清爽", ["酿皮", "面筋", "辣椒油", "香醋"], ["西宁酿皮", "Qinghai liangpi"]),
    food("qinghai-xining-tianpei", "甜醅", "Sweet Fermented Barley", "甜品", "酒香清甜、麦粒柔韧、清凉解暑", "以青稞或莜麦等谷物发酵制成，带有轻微酒香和自然甜味，常作为西宁夏季消暑甜品和街头小吃出现", "甜醅源于西北谷物发酵食品传统，在西宁夜市、小吃店和家庭中长期保存。", "夏季最佳，冰镇后更清爽", ["青稞", "酒曲", "白糖", "清水"], ["西宁甜醅", "sweet fermented barley"]),
    food("qinghai-xining-gamianpian", "尕面片", "Ga Noodle Slices", "面食", "面片筋滑、汤味鲜香、家常耐饱", "将面团揪成小面片下入羊肉汤或蔬菜汤中，配土豆、萝卜、牛羊肉和葱花，是西宁家常餐馆常见的热汤面食", "尕面片与河湟地区手工面食和家庭汤饭传统相关，适合高原寒凉天气下快速做成一餐。", "四季皆宜，秋冬热汤版更受欢迎", ["面粉", "羊肉汤", "土豆", "萝卜"], ["西宁尕面片", "Qinghai noodle slices"]),
    food("qinghai-xining-yogurt", "酸奶", "Qinghai Yogurt", "奶制品", "酸香浓郁、奶味厚实、口感细腻", "多以牛奶或牦牛奶发酵制成，口感浓稠，常加白糖、蜂蜜或青稞粒食用，是西宁街头和餐馆常见的高原奶制品", "青海酸奶与高原畜牧和奶食加工传统有关，在西宁市场和家庭餐桌中都很常见。", "夏秋最佳，冷食更清爽", ["牛奶", "乳酸菌", "白糖", "蜂蜜"], ["西宁酸奶", "Qinghai yogurt"]),
    food("qinghai-xining-zasuitang", "杂碎汤", "Offal Soup", "汤食", "汤味浓厚、杂碎鲜香、辣香暖身", "以牛羊杂、粉条、葱花和辣椒油煮成热汤，味道厚实，是西宁清晨和寒冷天气中很受欢迎的早餐热食", "杂碎汤与青海清真餐饮和牛羊肉综合利用传统有关，长期在早市和小馆中流行。", "秋冬最佳，清晨热汤最舒服", ["牛羊杂", "粉条", "高汤", "辣椒油"], ["西宁杂碎汤", "offal soup"]),
    food("qinghai-xining-tu-huoguo", "青海土火锅", "Qinghai Clay Hot Pot", "火锅", "汤味厚重、食材丰盛、暖身耐吃", "以铜锅或砂锅盛装羊肉、牛肉、丸子、粉条、豆腐和蔬菜，炭火或明火加热，热气腾腾，是西宁冬季聚餐代表", "青海土火锅融合高原肉食、河湟宴席和家庭围炉传统，讲究食材丰盛和共享氛围。", "秋冬最佳，家庭聚餐和节庆最常见", ["羊肉", "牛肉", "粉条", "豆腐"], ["青海土火锅", "Qinghai clay hot pot"])
  ], "省会城市"),
  makeCity("qinghai-haidong", "海东市", [
    food("qinghai-haidong-xunhua-salar-mianpian", "循化撒拉面片", "Xunhua Salar Noodle Slices", "面食", "面片筋滑、汤味鲜香、民族风味明显", "以手揪面片配羊肉汤、番茄、土豆和调料，面片柔韧，汤味鲜香，是循化撒拉族地区很有代表性的面食", "循化撒拉面片与撒拉族饮食、河湟面食和清真汤饭传统有关，常见于家庭餐桌和小馆。", "四季皆宜，秋冬热汤版最暖身", ["面粉", "羊肉汤", "土豆", "番茄"], ["循化撒拉面片", "Xunhua Salar noodle slices"]),
    food("qinghai-haidong-huzhu-bameizhurou", "互助八眉猪肉", "Huzhu Bamei Pork", "肉食", "肉香浓郁、脂香柔和、口感细嫩", "以互助八眉猪肉炖煮、红烧或炒制，肉质细嫩，风味浓郁，是海东农牧特产餐桌中的代表", "八眉猪是青海地方猪种之一，互助地区长期保留养殖和家常烹饪传统。", "秋冬最佳，炖煮和红烧更显肉香", ["八眉猪肉", "葱姜", "酱油", "香料"], ["互助八眉猪肉", "Huzhu Bamei pork"]),
    food("qinghai-haidong-minhe-yangrou", "民和羊肉", "Minhe Mutton", "肉食", "肉质鲜嫩、羊香自然、汤味清厚", "以民和羊肉清炖、手抓或红烧，肉味鲜美，常见于海东清真餐馆和家庭待客餐桌", "民和羊肉依托河湟谷地农牧资源和清真饮食传统，是当地重要的肉食代表。", "秋冬最佳，清炖和手抓最常见", ["羊肉", "食盐", "花椒", "葱姜"], ["民和羊肉", "Minhe mutton"]),
    food("qinghai-haidong-hualong-lamian", "化隆拉面", "Hualong Hand Pulled Noodles", "面食", "面条筋道、汤清肉香、辣油醇厚", "以手工拉面、牛肉汤、牛肉片、蒜苗和辣椒油组成，面条细长筋道，是化隆餐饮品牌和海东美食名片", "化隆拉面与当地回族清真餐饮和外出经营传统有关，逐渐成为全国知名的拉面品牌。", "四季皆宜，早餐和午餐最常见", ["面粉", "牛肉", "牛骨汤", "辣椒油"], ["化隆拉面", "Hualong hand pulled noodles"]),
    food("qinghai-haidong-ledu-chili-banquet", "乐都长辣椒宴", "Ledu Long Chili Banquet", "特产宴", "椒香鲜明、微辣开胃、菜式多样", "以乐都长辣椒入菜，可炒肉、拌菜、做酱或配面，突出河湟蔬菜物产的鲜辣香气", "乐都长辣椒依托当地蔬菜种植传统，辣椒宴是农特产进入餐饮和旅游场景后的表达。", "夏秋最佳，辣椒成熟季风味最足", ["长辣椒", "羊肉", "面粉", "蒜"], ["乐都长辣椒宴", "Ledu long chili banquet"])
  ]),
  makeCity("qinghai-haibei", "海北藏族自治州", [
    food("qinghai-haibei-menyuan-naipi", "门源奶皮", "Menyuan Milk Skin", "奶制品", "奶香浓郁、口感柔韧、脂香明显", "以牛奶或牦牛奶加热后取其表层奶皮制成，可直接食用，也可配茶、糌粑和甜食，是门源很有高原奶食特色的食品", "门源奶皮与海北牧业奶源和藏族、回族奶食加工经验有关，长期作为家庭奶制品保存。", "夏秋奶源充足时最佳", ["牛奶", "牦牛奶", "白糖", "酥油"], ["门源奶皮", "Menyuan milk skin"]),
    food("qinghai-haibei-qilian-huangmogu-yangrou", "祁连黄蘑菇炖羊肉", "Qilian Yellow Mushroom Stewed Mutton", "汤食", "菌香清雅、羊肉鲜香、汤味醇厚", "以祁连黄蘑菇和羊肉同炖，菌香融入肉汤，汤味鲜厚，是海北山地草原物产结合的代表菜", "祁连黄蘑菇炖羊肉与祁连山草原菌菇采集和羊肉炖汤传统有关，常见于家庭和餐馆。", "夏秋菌菇季和秋冬炖汤季都适合", ["黄蘑菇", "羊肉", "姜片", "清水"], ["祁连黄蘑菇炖羊肉", "Qilian yellow mushroom stewed mutton"]),
    food("qinghai-haibei-gangcha-huyu", "刚察湖鱼", "Gangcha Lake Fish", "鱼鲜", "鱼肉细嫩、汤鲜味美、湖鲜清爽", "以青海湖周边鱼鲜清炖、红烧或做汤，鱼肉细嫩，适合展现刚察湖区水产风味", "刚察湖鱼与青海湖周边水域物产和牧区城镇餐饮有关，近年来更强调生态保护和规范供应。", "春夏秋较佳，鱼鲜供应适宜时品尝", ["湖鱼", "姜片", "葱花", "辣椒"], ["刚察湖鱼", "Gangcha lake fish"]),
    food("qinghai-haibei-zangshi-zanba", "藏式糌粑", "Tibetan Tsampa", "主食", "青稞香浓、耐饱方便、口感朴实", "以炒熟青稞磨粉，拌酥油茶、奶渣或白糖食用，便于携带，是海北藏区日常主食之一", "藏式糌粑依托青稞种植和藏族农牧生活形成，适合高原环境下储存和快速食用。", "四季皆宜，早餐和旅途补给最常见", ["青稞粉", "酥油茶", "奶渣", "白糖"], ["海北藏式糌粑", "Tibetan tsampa"]),
    food("qinghai-haibei-yak-meat", "海北牦牛肉", "Haibei Yak Meat", "肉食", "肉质紧实、鲜香浓郁、高原味足", "以牦牛肉清炖、手抓、风干或红烧，肉味厚实，是海北草原牧区最具代表性的肉食之一", "海北牦牛肉与祁连草原牧业和藏族家庭饮食传统有关，长期用于待客和节庆餐桌。", "秋冬最佳，清炖和风干都常见", ["牦牛肉", "食盐", "花椒", "姜片"], ["海北牦牛肉", "Haibei yak meat"])
  ], "自治州"),
  makeCity("qinghai-huangnan", "黄南藏族自治州", [
    food("qinghai-huangnan-tongren-yak-meat", "同仁牦牛肉", "Tongren Yak Meat", "肉食", "肉香浓郁、质地紧实、原味突出", "以同仁及周边牧区牦牛肉炖煮、风干或手抓，肉味厚实，是黄南藏区餐桌上很有代表性的肉食", "同仁牦牛肉与黄南草原牧业和藏族家庭待客传统相关，是当地肉食基础。", "秋冬最佳，清炖和风干最常见", ["牦牛肉", "食盐", "花椒", "姜片"], ["同仁牦牛肉", "Tongren yak meat"]),
    food("qinghai-huangnan-regong-zangcan", "热贡藏餐", "Regong Tibetan Cuisine", "民族餐", "奶香肉香并重、风味厚实、礼俗感强", "通常包含糌粑、酥油茶、牦牛肉、奶渣、青稞饼等组合，体现热贡地区藏族餐桌的完整风味", "热贡藏餐与同仁热贡文化、寺院周边市集和藏族家庭饮食礼俗相关，常用于待客和旅游体验。", "四季皆宜，节庆和待客场景最有氛围", ["糌粑", "牦牛肉", "酥油茶", "奶渣"], ["热贡藏餐", "Regong Tibetan cuisine"]),
    food("qinghai-huangnan-suyoucha", "酥油茶", "Butter Tea", "饮品", "咸香醇厚、奶脂浓郁、茶味温润", "以砖茶、酥油和盐调制，入口温热厚实，常与糌粑、奶渣和肉食搭配，是黄南藏区日常饮食中的重要饮品", "酥油茶与藏族牧区生活、茶叶流通和待客礼仪相关，长期承担早餐和旅途补给功能。", "四季皆宜，秋冬和清晨最适合", ["砖茶", "酥油", "盐", "清水"], ["黄南酥油茶", "butter tea"]),
    food("qinghai-huangnan-qingke-bing", "青稞饼", "Highland Barley Cake", "面点", "麦香质朴、外香内韧、耐饱", "以青稞粉或青稞面团烙制，可配酥油茶、牦牛肉汤和奶制品，是黄南藏区朴素实用的传统面点", "青稞饼依托高原青稞种植和家庭炉灶制作经验，适合农牧生活中的主食需求。", "四季皆宜，早餐和旅途携带都适合", ["青稞粉", "面粉", "酥油", "清水"], ["黄南青稞饼", "highland barley cake"]),
    food("qinghai-huangnan-zangshi-yogurt", "藏式酸奶", "Tibetan Yogurt", "奶制品", "酸香浓郁、奶味厚实、清爽开胃", "以牦牛奶或牛奶发酵制成，口感浓稠，常加白糖或蜂蜜食用，是黄南家庭和藏餐馆中常见奶食", "藏式酸奶与黄南牧区奶源和藏族奶食加工传统有关，长期作为待客和日常小食保存。", "夏秋最佳，冷食更清爽", ["牦牛奶", "乳酸菌", "白糖", "蜂蜜"], ["黄南藏式酸奶", "Tibetan yogurt"])
  ], "自治州"),
  makeCity("qinghai-hainan", "海南藏族自治州", [
    food("qinghai-hainan-gonghe-shouzhuayangrou", "共和手抓羊肉", "Gonghe Hand Grabbed Mutton", "肉食", "羊肉鲜嫩、原味突出、咸香清爽", "以共和及周边草原羊肉清煮后切块，蘸盐或蒜泥食用，突出肉本味，是海南州待客和餐馆中常见肉食", "共和手抓羊肉与青海湖南岸牧业和藏回餐饮交流有关，长期用于聚餐和节庆。", "秋冬最佳，羊肉肥美时更香", ["羊肉", "食盐", "花椒", "蒜泥"], ["共和手抓羊肉", "Gonghe hand grabbed mutton"]),
    food("qinghai-hainan-guide-huanghe-liyu", "贵德黄河鲤鱼", "Guide Yellow River Carp", "鱼鲜", "鱼肉细嫩、汤鲜味美、河鲜清爽", "以贵德黄河水域鲤鱼清炖、红烧或糖醋制作，鱼肉细嫩，体现黄河上游水域风味", "贵德黄河鲤鱼与黄河谷地水产和地方餐馆传统有关，是海南州区别于草原肉食的河鲜代表。", "春夏秋较佳，鱼鲜供应适宜时品尝", ["黄河鲤鱼", "姜片", "葱花", "香醋"], ["贵德黄河鲤鱼", "Guide Yellow River carp"]),
    food("qinghai-hainan-yak-yogurt", "海南牦牛酸奶", "Hainan Prefecture Yak Yogurt", "奶制品", "酸香浓郁、奶味厚实、口感细腻", "以牦牛奶发酵制成，口感浓稠，奶香饱满，常加糖或蜂蜜食用，是海南州牧区奶食代表", "海南牦牛酸奶依托青海湖南岸牧业奶源和传统发酵经验，常见于家庭和旅游餐桌。", "夏秋最佳，冷食更清爽", ["牦牛奶", "乳酸菌", "白糖", "蜂蜜"], ["海南牦牛酸奶", "yak yogurt"]),
    food("qinghai-hainan-qingkejiu", "青稞酒", "Highland Barley Wine", "酒饮", "谷香清冽、入口柔和、微酸微甜", "以青稞发酵酿制，带有清爽谷物香，常在节庆、待客和家庭聚会中饮用，是海南州藏族礼俗餐桌的重要酒饮", "青稞酒与海南州青稞种植、藏族待客和节庆祝福传统相关，长期在家庭宴席中流传。", "四季皆宜，节庆和聚会最常见", ["青稞", "酒曲", "清水", "酵母"], ["海南青稞酒", "highland barley wine"]),
    food("qinghai-hainan-zangshi-mianpian", "藏式面片", "Tibetan Noodle Slices", "面食", "面片筋滑、汤味温和、肉香清润", "将面团揪成片状下入牛羊肉汤或蔬菜汤中，配土豆、萝卜和葱花，耐饱暖身，是海南州家常热汤面食", "藏式面片融合藏地汤食和河湟手工面传统，适合高原寒凉天气下快速做成一餐。", "秋冬最佳，热汤版更受欢迎", ["面粉", "牛羊肉汤", "土豆", "葱花"], ["海南藏式面片", "Tibetan noodle slices"])
  ], "自治州"),
  makeCity("qinghai-guoluo", "果洛藏族自治州", [
    food("qinghai-guoluo-yak-jerky", "果洛牦牛肉干", "Guoluo Yak Jerky", "肉食", "肉香集中、嚼劲足、咸香耐吃", "以果洛牧区牦牛肉切条腌制后风干或烘干，肉味浓缩，适合旅途携带和日常零食，是当地高原特产", "果洛牦牛肉干源自牧区肉类保存经验，适应高寒干燥环境和远途放牧需求。", "秋冬最佳，风干肉香更集中", ["牦牛肉", "食盐", "花椒", "辣椒"], ["果洛牦牛肉干", "Guoluo yak jerky"]),
    food("qinghai-guoluo-suyoucha", "酥油茶", "Guoluo Butter Tea", "饮品", "咸香浓厚、奶脂饱满、暖身耐饱", "以砖茶、酥油和盐调制，常与糌粑、奶渣和牦牛肉搭配，是果洛牧区日常生活中非常重要的饮品", "酥油茶在果洛承担补充热量、待客和旅途饮用功能，与高寒草原生活高度适配。", "四季皆宜，冬季和清晨最适合", ["砖茶", "酥油", "盐", "清水"], ["果洛酥油茶", "Guoluo butter tea"]),
    food("qinghai-guoluo-zanba", "糌粑", "Guoluo Tsampa", "主食", "青稞香浓、方便耐饱、能量充足", "以炒熟青稞磨粉，拌酥油茶或奶制品食用，便于携带，是果洛牧区早餐和旅途补给的重要主食", "糌粑与果洛藏族农牧生活和青稞食用传统密切相关，是高原环境下稳定可靠的能量来源。", "四季皆宜，早餐和旅途补给最常见", ["青稞粉", "酥油茶", "奶渣", "白糖"], ["果洛糌粑", "Guoluo tsampa"]),
    food("qinghai-guoluo-naizha", "藏式奶渣", "Tibetan Milk Curd", "奶制品", "酸香浓、奶味厚、口感紧实", "由牦牛奶加工形成，可直接食用，也可与糌粑、茶饮或糖搭配，是果洛牧区常见的传统奶食", "藏式奶渣源自牧区对奶源的综合利用，便于保存和携带，是传统奶制品体系的重要部分。", "夏秋奶源充足时最佳，四季可食", ["牦牛奶", "酸奶", "乳清", "白糖"], ["果洛藏式奶渣", "Tibetan milk curd"]),
    food("qinghai-guoluo-maqin-yangroutang", "玛沁羊肉汤", "Maqin Mutton Soup", "汤食", "汤味鲜厚、羊肉香浓、暖身耐饱", "以羊肉和骨汤慢煮，加入萝卜、土豆或少量香料，汤热肉香，适合果洛高寒地区补充能量", "玛沁羊肉汤与果洛牧业和寒冷气候相关，长期是家庭待客和牧区餐桌中的重要汤食。", "秋冬最佳，清晨和晚餐更暖身", ["羊肉", "羊骨汤", "萝卜", "土豆"], ["玛沁羊肉汤", "Maqin mutton soup"])
  ], "自治州"),
  makeCity("qinghai-yushu", "玉树藏族自治州", [
    food("qinghai-yushu-yak-meat", "玉树牦牛肉", "Yushu Yak Meat", "肉食", "肉质紧实、鲜香浓郁、高原味足", "以玉树牧区牦牛肉清炖、手抓、风干或红烧，肉味厚实，是当地最具代表性的高原肉食", "玉树牦牛肉与三江源牧业和藏族家庭饮食传统有关，长期用于待客和节庆餐桌。", "秋冬最佳，清炖和风干都常见", ["牦牛肉", "食盐", "花椒", "姜片"], ["玉树牦牛肉", "Yushu yak meat"]),
    food("qinghai-yushu-zanba", "糌粑", "Yushu Tsampa", "主食", "青稞香浓、便携耐饱、口感朴实", "以青稞粉拌酥油茶食用，制作简单、能量充足，适合玉树高海拔地区日常生活和旅途补给", "糌粑在玉树长期服务于农牧生活和高原旅行，因耐储存和易食用而不可或缺。", "四季皆宜，早餐和旅途补给最常见", ["青稞粉", "酥油茶", "奶渣", "白糖"], ["玉树糌粑", "Yushu tsampa"]),
    food("qinghai-yushu-suyoucha", "酥油茶", "Yushu Butter Tea", "饮品", "咸香浓厚、奶脂饱满、暖身明显", "以砖茶、酥油和盐调制，适合玉树高寒、干燥和长途行旅环境，常与糌粑、肉干和奶制品搭配", "酥油茶在玉树既是日常饮品，也是待客礼仪和旅途补给的重要组成。", "四季皆宜，寒冷清晨和旅途最适合", ["砖茶", "酥油", "盐", "清水"], ["玉树酥油茶", "Yushu butter tea"]),
    food("qinghai-yushu-blood-sausage", "藏式血肠", "Tibetan Blood Sausage", "肉食", "咸香厚重、肉香浓郁、口感紧实", "多以畜血、青稞粉、肉碎和香料灌入肠衣煮制，切片食用，是玉树牧区节庆和家庭餐桌中较有特色的肉食", "藏式血肠与牲畜宰杀后的综合利用和牧区节庆宴食相关，体现高原饮食珍惜食材的传统。", "秋冬最佳，节庆宴席和牧区聚餐常见", ["畜血", "肠衣", "青稞粉", "香料"], ["玉树藏式血肠", "Tibetan blood sausage"]),
    food("qinghai-yushu-qingkejiu", "青稞酒", "Yushu Highland Barley Wine", "酒饮", "谷香清冽、入口柔和、微酸微甜", "以青稞发酵酿制，常在节庆、亲友来访和家庭聚会中饮用，带有高原谷物香，是玉树礼俗餐桌中的传统酒饮", "青稞酒依托玉树地区青稞食用和藏族待客文化，在节庆祝福和家庭宴席中长期流传。", "四季皆宜，节庆和家庭聚会最常见", ["青稞", "酒曲", "清水", "酵母"], ["玉树青稞酒", "Yushu highland barley wine"])
  ], "自治州"),
  makeCity("qinghai-haixi", "海西蒙古族藏族自治州", [
    food("qinghai-haixi-delingha-kangyangpai", "德令哈炕羊排", "Delingha Griddled Lamb Ribs", "肉食", "外香内嫩、羊肉鲜香、炕烤味足", "以羊排腌制后炕烤或煎烤，表面焦香，肉质鲜嫩，是德令哈及海西餐馆中很受欢迎的羊肉菜", "德令哈炕羊排与柴达木盆地羊肉食材和西北炕烤技法有关，适合聚餐共享。", "秋冬最佳，羊肉肥美时更香", ["羊排", "孜然", "辣椒", "洋葱"], ["德令哈炕羊排", "Delingha griddled lamb ribs"]),
    food("qinghai-haixi-chaidamu-gouqi-yan", "柴达木枸杞宴", "Qaidam Goji Berry Banquet", "特产宴", "果香清甜、菜式多样、滋味清润", "以柴达木枸杞入菜、入茶、入甜品或炖品，突出盆地特产的清甜和药食同源气质", "柴达木枸杞依托盆地光照、昼夜温差和产业发展，枸杞宴是地方农特产进入餐饮的代表。", "夏秋最佳，枸杞成熟季风味更好", ["枸杞", "鸡肉", "蜂蜜", "青稞"], ["柴达木枸杞宴", "Qaidam goji berry banquet"]),
    food("qinghai-haixi-chaka-yanhu-yangrou", "茶卡盐湖羊肉", "Chaka Salt Lake Mutton", "肉食", "肉香自然、咸鲜适口、风味清爽", "以茶卡周边羊肉清炖、手抓或烤制，肉味鲜美，常被旅游餐馆作为盐湖旅行中的地方肉食", "茶卡盐湖羊肉与海西牧业、盐湖旅游和高原餐饮服务相关，逐渐成为旅途餐桌上的特色菜。", "秋冬最佳，清炖和手抓最常见", ["羊肉", "食盐", "花椒", "葱姜"], ["茶卡盐湖羊肉", "Chaka Salt Lake mutton"]),
    food("qinghai-haixi-mongolian-milk-tea", "蒙古奶茶", "Mongolian Milk Tea", "饮品", "咸香醇厚、奶香明显、茶味柔和", "以砖茶、牛奶或羊奶和少量盐熬煮，可搭配炒米、奶皮和肉食，是海西蒙古族饮食中很有代表性的茶饮", "蒙古奶茶源自草原游牧生活和奶食传统，在海西蒙古族家庭和餐馆中长期保留。", "四季皆宜，秋冬热饮更暖身", ["砖茶", "牛奶", "食盐", "炒米"], ["海西蒙古奶茶", "Mongolian milk tea"]),
    food("qinghai-haixi-shouzhuarou", "海西手抓肉", "Haixi Hand Grabbed Meat", "肉食", "肉质厚实、原味鲜香、吃法豪爽", "多以羊肉或牦牛肉清煮后切块上桌，蘸盐或简单调料食用，突出草原肉食本味，是海西聚餐和待客代表", "海西手抓肉与蒙古族、藏族牧区生活和共享餐桌传统有关，强调食材本味和待客气氛。", "秋冬最佳，牧区节庆和家庭聚餐常见", ["羊肉", "牦牛肉", "食盐", "清水"], ["海西手抓肉", "Haixi hand grabbed meat"])
  ], "自治州")
]
