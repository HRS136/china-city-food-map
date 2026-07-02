import type { CityFood, Food } from "../types"

const province = "宁夏"
const provinceId = "ningxia"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。宁夏饮食深受黄河灌区、贺兰山与六盘山物产、回族清真餐饮、农牧交错传统、丝路商旅往来和西北面食文化影响，形成了羊肉鲜香、汤味厚实、面食筋道、茶饮清润、枸杞甘甜、杂粮朴实的风味。许多菜点看似家常，却在羊肉处理、汤底熬煮、香料调和、面团醒发、茶料配伍和时令物产运用中体现经验。它既能出现在早茶馆、清真餐厅、夜市、家庭饭桌和乡镇集市，也常进入节庆待客、旅游餐桌和地方伴手礼场景。对第一次认识${city}的人来说，这道美食不仅是一份饱腹滋味，也是一条理解宁夏城市烟火气、民族饮食交流和黄河绿洲物产的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的黄河灌区物产、清真餐饮传统、农牧交流和家庭烹饪经验密切相关。${seed.history}经过早茶馆、小吃摊、清真餐馆、乡镇集市、家庭厨房和旅游餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区和不同师傅手中的细微变化。`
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

export const ningxia: CityFood[] = [
  makeCity("ningxia-yinchuan", "银川市", [
    food("ningxia-yinchuan-shouzhuayangrou", "手抓羊肉", "Yinchuan Hand Grabbed Mutton", "肉食", "肉质鲜嫩、原味突出、咸香清爽", "多选用宁夏滩羊或本地羊肉清煮后切块上桌，蘸椒盐、蒜泥或辣椒食用，突出羊肉本味，是银川清真餐饮和待客餐桌中的代表", "手抓羊肉与宁夏回族清真饮食、黄河灌区牧养和西北待客传统密切相关，长期出现在节庆宴席和日常餐馆中。", "秋冬最佳，羊肉肥美时风味更足", ["羊肉", "食盐", "花椒", "蒜泥"], ["银川手抓羊肉", "Yinchuan hand grabbed mutton"]),
    food("ningxia-yinchuan-yangzasui", "羊杂碎", "Lamb Offal Soup", "汤食", "汤味浓厚、羊香明显、辣香暖身", "以羊肚、羊肺、羊肠等羊杂配粉条、辣椒油和香菜煮成热汤，味道厚实，是银川早市和清真小馆中很受欢迎的热食", "羊杂碎与宁夏羊肉食材综合利用和清真早餐传统有关，适合寒冷清晨补充热量。", "秋冬最佳，清晨热汤最舒服", ["羊杂", "粉条", "羊汤", "辣椒油"], ["银川羊杂碎", "lamb offal soup"]),
    food("ningxia-yinchuan-hui-xiaochi", "烩小吃", "Ningxia Mixed Stew Snacks", "小吃", "汤味鲜香、食材丰富、口感多层", "常以夹板、丸子、粉条、豆腐、羊肉汤和蔬菜同烩，汤菜兼具，内容丰盛，是银川传统宴席和小吃店中常见的一道", "烩小吃与宁夏民间宴席、清真餐饮和节庆待客习俗有关，强调多种食材同锅成味。", "四季皆宜，节庆和家庭聚餐更常见", ["丸子", "粉条", "豆腐", "羊肉汤"], ["银川烩小吃", "Ningxia mixed stew snacks"]),
    food("ningxia-yinchuan-lahuhu", "辣糊糊", "Spicy Huhu Hot Pot", "锅物", "香辣浓稠、蘸煮入味、烟火气足", "以辣味汤底或浓稠料汁涮煮蔬菜、丸子、豆制品和肉类，口味热烈直接，是银川夜市和年轻人聚餐中很有存在感的小吃", "辣糊糊源于宁夏街头麻辣涮煮小吃，随着夜市和小吃店发展，逐渐成为银川城市烟火气的一部分。", "四季皆宜，秋冬和夜市聚餐更受欢迎", ["辣椒", "丸子", "豆皮", "蔬菜"], ["银川辣糊糊", "spicy huhu hot pot"]),
    food("ningxia-yinchuan-babaocha", "宁夏八宝茶", "Ningxia Eight Treasure Tea", "茶饮", "甜润清香、果香药香交织、回甘明显", "以茶叶、枸杞、红枣、桂圆、冰糖、芝麻等多种配料冲泡，香甜温润，是银川早茶和待客文化中极具代表性的茶饮", "八宝茶与宁夏回族茶饮礼俗和西北商旅茶食传统有关，常用于待客、早茶和清真餐厅餐前饮用。", "四季皆宜，秋冬热饮更温润", ["茶叶", "枸杞", "红枣", "冰糖"], ["宁夏八宝茶", "Ningxia eight treasure tea"]),
    food("ningxia-yinchuan-yangrou-saozimian", "羊肉臊子面", "Mutton Saozi Noodles", "面食", "汤香肉香、面条筋道、酸辣开胃", "以面条配羊肉臊子、汤汁、香醋和辣椒油，味道鲜香厚实，是银川家庭和面馆常见的西北风味面食", "羊肉臊子面融合宁夏羊肉食材和西北臊子面传统，适合清真餐馆和家常餐桌。", "四季皆宜，午餐和晚餐最常见", ["面条", "羊肉臊子", "香醋", "辣椒油"], ["银川羊肉臊子面", "mutton saozi noodles"]),
    food("ningxia-yinchuan-haozi-mian", "蒿子面", "Haozi Noodles", "面食", "面条细长、汤味清香、口感筋韧", "以加入蒿籽或相关植物胶性的面团制成细面，面条柔韧耐煮，常配羊肉汤或臊子食用，是宁夏传统面食代表之一", "蒿子面与宁夏民间制面经验和节庆寿面习俗有关，细长面条常带有祝福意味。", "四季皆宜，节庆和家庭待客更常见", ["面粉", "蒿籽", "羊肉汤", "臊子"], ["银川蒿子面", "haozi noodles"]),
    food("ningxia-yinchuan-gouqi-yan", "枸杞宴", "Ningxia Goji Berry Banquet", "特产宴", "果香清甜、菜式多样、滋味清润", "以宁夏枸杞入菜、入茶、入甜品或炖品，突出枸杞甘甜和清润风味，是银川展示地方特产的重要餐桌形式", "枸杞宴依托宁夏枸杞种植和农特产产业发展，常与旅游餐饮、养生菜和伴手礼文化结合。", "夏秋最佳，枸杞成熟季风味更突出", ["枸杞", "鸡肉", "蜂蜜", "红枣"], ["宁夏枸杞宴", "Ningxia goji berry banquet"])
  ], "自治区首府"),
  makeCity("ningxia-shizuishan", "石嘴山市", [
    food("ningxia-shizuishan-dawukou-liangpi", "大武口凉皮", "Dawukou Liangpi", "小吃", "酸辣爽滑、蒜香明显、口感筋道", "以面皮或米皮配辣椒油、香醋、蒜水、黄瓜丝和面筋凉拌，清爽开胃，是石嘴山大武口街头常见小吃", "大武口凉皮与宁夏城市小吃、夏季凉食和西北面粉加工传统有关，在市场和夜市中长期流行。", "春夏最佳，凉拌食用最清爽", ["凉皮", "面筋", "辣椒油", "香醋"], ["大武口凉皮", "Dawukou liangpi"]),
    food("ningxia-shizuishan-yangrou", "石嘴山羊肉", "Shizuishan Mutton", "肉食", "肉质鲜嫩、羊香自然、咸香清爽", "以本地羊肉清炖、手抓或红烧，肉味纯正，常见于石嘴山清真餐馆和家庭待客餐桌", "石嘴山羊肉与宁夏北部农牧交错和清真餐饮传统有关，是当地餐桌重要肉食。", "秋冬最佳，清炖和手抓最常见", ["羊肉", "食盐", "花椒", "葱姜"], ["石嘴山羊肉", "Shizuishan mutton"]),
    food("ningxia-shizuishan-huanghe-liyu", "黄河鲤鱼", "Yellow River Carp", "鱼鲜", "鱼肉细嫩、汤鲜味美、河鲜清爽", "以黄河鲤鱼清炖、红烧或糖醋制作，鱼肉鲜嫩，展现石嘴山沿黄城市的河鲜风味", "黄河鲤鱼与宁夏黄河灌区水产和沿河餐饮传统有关，常在宴席和地方餐馆中出现。", "春夏秋较佳，鱼鲜供应适宜时品尝", ["黄河鲤鱼", "姜片", "葱花", "香醋"], ["石嘴山黄河鲤鱼", "Yellow River carp"]),
    food("ningxia-shizuishan-huinong-yangzasui", "惠农羊杂碎", "Huinong Lamb Offal Soup", "汤食", "汤味浓厚、羊杂鲜香、辣香暖身", "以羊杂、粉条、羊汤和辣椒油煮成热汤，味道厚实，是惠农及石嘴山早餐摊和小馆中常见热食", "惠农羊杂碎与当地羊肉食材综合利用、清真餐饮和早市热汤传统相关。", "秋冬最佳，清晨热汤最暖身", ["羊杂", "粉条", "羊汤", "香菜"], ["惠农羊杂碎", "Huinong lamb offal soup"]),
    food("ningxia-shizuishan-shahu-yuyan", "沙湖鱼宴", "Shahu Fish Banquet", "鱼鲜宴", "鱼鲜清爽、做法多样、湖区风味明显", "以沙湖周边鱼鲜入菜，可清炖、红烧、干炸或做汤，突出湖区水产和旅游餐饮特色", "沙湖鱼宴依托沙湖旅游资源和水产风味发展，成为石嘴山展示湖区物产的代表餐桌。", "春夏秋较佳，旅游季和鱼鲜供应期最常见", ["湖鱼", "姜片", "辣椒", "香葱"], ["沙湖鱼宴", "Shahu fish banquet"])
  ]),
  makeCity("ningxia-wuzhong", "吴忠市", [
    food("ningxia-wuzhong-zaocha", "吴忠早茶", "Wuzhong Morning Tea", "早茶", "茶香温润、点心丰富、清真风味鲜明", "以八宝茶、牛羊肉小吃、面点、汤食和多样茶点组成，讲究慢坐细吃，是吴忠最具城市辨识度的清真早茶文化", "吴忠早茶与当地回族生活、清真餐馆经营和亲友社交传统相关，逐渐发展成宁夏重要饮食名片。", "四季皆宜，清晨和上午最有氛围", ["八宝茶", "面点", "牛羊肉", "小菜"], ["吴忠早茶", "Wuzhong morning tea"]),
    food("ningxia-wuzhong-yanchi-tanyang", "盐池滩羊", "Yanchi Tan Sheep", "肉食", "肉质细嫩、膻味轻、脂香柔和", "以盐池滩羊清炖、手抓、烤制或红烧，肉质鲜嫩，风味清爽，是吴忠和宁夏最有代表性的羊肉品牌之一", "盐池滩羊依托荒漠草原生态和宁夏牧养传统，长期是清真餐饮、宴席和地方特产中的核心食材。", "秋冬最佳，清炖和手抓最能体现本味", ["滩羊肉", "食盐", "花椒", "葱姜"], ["盐池滩羊", "Yanchi Tan sheep"]),
    food("ningxia-wuzhong-shouzhuayangrou", "手抓羊肉", "Wuzhong Hand Grabbed Mutton", "肉食", "原味鲜香、肉质细嫩、咸香清爽", "将羊肉清煮后切块上桌，蘸椒盐、蒜泥或辣椒食用，强调羊肉本味，是吴忠清真餐厅和早茶餐桌中的经典", "吴忠手抓羊肉与回族清真饮食和滩羊资源密切相关，常见于早茶、宴席和家庭待客。", "秋冬最佳，羊肉肥美时更香", ["羊肉", "食盐", "花椒", "蒜泥"], ["吴忠手抓羊肉", "Wuzhong hand grabbed mutton"]),
    food("ningxia-wuzhong-yangrou-saozimian", "羊肉臊子面", "Wuzhong Mutton Saozi Noodles", "面食", "羊肉香浓、汤味酸辣、面条筋道", "以羊肉臊子、面条、香醋和辣椒油组合，汤香肉香明显，是吴忠面馆和家庭餐桌上常见的主食", "羊肉臊子面融合宁夏羊肉食材和西北面食传统，在吴忠清真餐饮中具有稳定地位。", "四季皆宜，午餐和晚餐最常见", ["面条", "羊肉臊子", "香醋", "辣椒油"], ["吴忠羊肉臊子面", "Wuzhong mutton saozi noodles"]),
    food("ningxia-wuzhong-babaocha", "八宝茶", "Eight Treasure Tea", "茶饮", "甜润清香、果香丰富、回甘明显", "以茶叶、枸杞、红枣、冰糖、桂圆等多种配料冲泡，香甜温润，是吴忠早茶和待客礼俗中重要的茶饮", "八宝茶与吴忠回族茶饮文化和早茶馆传统有关，常作为餐前茶和待客茶出现。", "四季皆宜，秋冬热饮更温润", ["茶叶", "枸杞", "红枣", "冰糖"], ["吴忠八宝茶", "eight treasure tea"])
  ]),
  makeCity("ningxia-guyuan", "固原市", [
    food("ningxia-guyuan-yanggaorou", "固原羊羔肉", "Guyuan Lamb", "肉食", "肉质鲜嫩、汤味清香、羊香自然", "以固原山地羊羔肉清炖、手抓或红烧，肉质细嫩，适合表现六盘山地区农牧物产的鲜美", "固原羊羔肉与宁夏南部山地牧养、清真餐饮和家庭待客传统有关，常见于节庆宴席。", "秋冬最佳，清炖和手抓最常见", ["羊羔肉", "食盐", "花椒", "葱姜"], ["固原羊羔肉", "Guyuan lamb"]),
    food("ningxia-guyuan-longde-nuanguo", "隆德暖锅", "Longde Hot Pot", "锅物", "汤味厚重、食材丰盛、暖身耐吃", "以肉类、丸子、粉条、豆腐和蔬菜同锅炖煮，热气腾腾，是隆德冬季家庭聚餐和待客中的代表菜", "隆德暖锅与宁夏南部寒冷季节的围炉聚餐和乡土宴席传统相关，讲究丰盛和共享。", "秋冬最佳，家庭聚餐和节庆最常见", ["羊肉", "丸子", "粉条", "豆腐"], ["隆德暖锅", "Longde hot pot"]),
    food("ningxia-guyuan-xiji-potato-banquet", "西吉马铃薯宴", "Xiji Potato Banquet", "特产宴", "土豆香浓、做法多样、乡土气息足", "以西吉马铃薯制作凉拌、热炒、炖菜、主食和小吃，展示宁夏南部旱作农业和土豆物产特色", "西吉马铃薯宴依托当地马铃薯产业和农家餐饮发展，是农特产进入旅游餐桌的代表。", "秋冬最佳，新洋芋上市后风味更好", ["马铃薯", "面粉", "辣椒", "羊肉"], ["西吉马铃薯宴", "Xiji potato banquet"]),
    food("ningxia-guyuan-jingyuan-zhengji", "泾源蒸鸡", "Jingyuan Steamed Chicken", "名菜", "鸡肉细嫩、汤汁清鲜、香味温和", "以整鸡或鸡块加葱姜、香料蒸制，肉质鲜嫩，汤汁清香，是泾源和固原地区家常待客菜", "泾源蒸鸡与六盘山山区家禽饲养和家庭蒸菜传统有关，常出现在节庆和亲友聚餐中。", "四季皆宜，宴席和家庭聚餐更常见", ["鸡肉", "葱姜", "花椒", "清汤"], ["泾源蒸鸡", "Jingyuan steamed chicken"]),
    food("ningxia-guyuan-qiaomian", "固原荞面", "Guyuan Buckwheat Noodles", "面食", "荞香浓、口感筋韧、酸辣开胃", "以荞麦面制作成面条、饸饹或拌面，配酸汤、辣椒油和臊子，体现固原旱作杂粮的朴实风味", "固原荞面与宁夏南部山区荞麦种植和民间面食传统有关，是当地重要的杂粮主食。", "四季皆宜，秋冬热汤版更受欢迎", ["荞麦面", "酸汤", "辣椒油", "臊子"], ["固原荞面", "Guyuan buckwheat noodles"])
  ]),
  makeCity("ningxia-zhongwei", "中卫市", [
    food("ningxia-zhongwei-haozi-mian", "中卫蒿子面", "Zhongwei Haozi Noodles", "面食", "面条细长、汤味清香、口感筋韧", "以加入蒿籽的面团制成细面，面条柔韧耐煮，常配羊肉臊子或酸汤，是中卫传统面食代表", "中卫蒿子面与宁夏民间制面、寿面寓意和节庆待客传统有关，细长面条常带有祝福意味。", "四季皆宜，节庆和家庭待客更常见", ["面粉", "蒿籽", "羊肉臊子", "酸汤"], ["中卫蒿子面", "Zhongwei haozi noodles"]),
    food("ningxia-zhongwei-shapotou-kaoyangpai", "沙坡头烤羊排", "Shapotou Roasted Lamb Ribs", "烧烤", "外焦里嫩、羊香浓郁、孜然辣香", "以羊排腌制后烤制，表面焦香，肉质鲜嫩，常见于沙坡头旅游餐桌和中卫夜间聚餐", "沙坡头烤羊排与中卫旅游、黄河沙漠风光和宁夏羊肉烧烤传统相关，适合多人分享。", "秋冬最佳，夏秋旅游季也很常见", ["羊排", "孜然", "辣椒", "洋葱"], ["沙坡头烤羊排", "Shapotou roasted lamb ribs"]),
    food("ningxia-zhongwei-xishagua-yan", "硒砂瓜宴", "Selenium Sand Melon Banquet", "水果特产", "瓜香清甜、汁水充足、做法多样", "以中卫硒砂瓜入菜、入甜品或制作饮品，突出瓜瓤清甜多汁和沙地种植特色，是中卫夏季农旅餐桌代表", "硒砂瓜宴依托中卫压砂地种植和地方农产品品牌发展，常与夏季旅游和采摘体验结合。", "夏季最佳，硒砂瓜成熟季最甜", ["硒砂瓜", "酸奶", "蜂蜜", "薄荷"], ["中卫硒砂瓜宴", "selenium sand melon banquet"]),
    food("ningxia-zhongwei-huanghe-liyu", "黄河鲤鱼", "Yellow River Carp", "鱼鲜", "鱼肉细嫩、汤鲜味美、河鲜清爽", "以黄河鲤鱼清炖、红烧或糖醋制作，鱼肉鲜嫩，体现中卫沿黄城市的河鲜风味", "黄河鲤鱼与中卫黄河水域物产和地方餐馆传统有关，常在宴席和旅游餐桌中出现。", "春夏秋较佳，鱼鲜供应适宜时品尝", ["黄河鲤鱼", "姜片", "葱花", "香醋"], ["中卫黄河鲤鱼", "Yellow River carp"]),
    food("ningxia-zhongwei-yangrou-cuomian", "羊肉搓面", "Mutton Cuo Noodles", "面食", "面条筋道、羊汤鲜香、家常耐饱", "将面团搓成长条或小段，配羊肉汤、土豆、萝卜和调料食用，口感扎实，是中卫家常面食和小馆热食", "羊肉搓面与宁夏羊肉汤食和手工面传统有关，适合高原边缘干冷气候下作为热乎正餐。", "秋冬最佳，热汤面更暖身", ["面粉", "羊肉汤", "羊肉", "土豆"], ["中卫羊肉搓面", "mutton cuo noodles"])
  ])
]
