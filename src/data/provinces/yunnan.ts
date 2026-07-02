import type { CityFood, Food } from "../types"

const province = "云南"
const provinceId = "yunnan"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。云南饮食受高原山地、滇池洱海水系、茶马古道、边境商贸、热带雨林、民族村寨和立体气候共同影响，形成了鲜、酸、辣、香、糯、清爽与山野气息并存的味觉性格，也擅长把米线、饵块、野生菌、火腿、酸笋、鲜花、茶叶、稻米、乳制品、香草和高原肉食做出层次。许多菜点看似自然朴实，却在汤底熬煮、菌菇识别、炭火烘烤、糯米蒸制、酸辣蘸水、香草调味和火候掌握中体现经验；有的适合清晨小店，有的适合节庆长桌，有的常在旅行餐桌和家庭待客中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解云南山水物产、民族风俗、历史往来和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、民族往来、茶马古道、边境交通和本地餐饮传统密切相关。${seed.history}经过粉店摊点、老字号、夜市排档、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const yunnan: CityFood[] = [
  makeCity("yunnan-kunming", "昆明市", [
    food("yunnan-kunming-guoqiao-mixian", "过桥米线", "Crossing-the-Bridge Rice Noodles", "米线", "汤鲜滚烫、米线爽滑、配料丰富", "以滚烫鸡汤或骨汤为底，配米线、薄肉片、鹌鹑蛋、蔬菜和香葱，食材入汤即熟，是昆明最具代表性的米线名品", "过桥米线源于云南民间关于送饭保温的故事，后来在昆明餐馆中标准化成套呈现，成为云南米线文化的核心符号。", "四季皆宜，秋冬热汤最舒服", ["米线", "鸡汤", "肉片", "鹌鹑蛋"], ["昆明过桥米线", "crossing the bridge rice noodles"]),
    food("yunnan-kunming-qiguoji", "汽锅鸡", "Steam Pot Chicken", "名菜", "汤清鲜甜、鸡肉嫩滑、原汁原味", "以建水汽锅或陶制汽锅蒸制鸡肉，靠蒸汽凝成原汤，汤味清澈鲜美，是昆明宴席和云南名菜中的经典", "汽锅鸡与云南陶器、蒸汽烹调和鸡汤滋补传统相关，昆明餐馆长期推广，使其成为省内外熟悉的滇菜代表。", "四季皆宜，秋冬热汤更温润", ["土鸡", "姜", "葱", "汽锅"], ["昆明汽锅鸡", "steam pot chicken"]),
    food("yunnan-kunming-xianhuabing", "鲜花饼", "Flower Pastry", "糕点", "玫瑰清香、酥皮松化、甜润不腻", "以酥皮包入玫瑰花酱烘烤，花香明显，外皮层层酥松，是昆明最受欢迎的伴手礼和茶点之一", "鲜花饼依托昆明花卉资源和滇式糕点传统发展，现代包装和旅游消费让它成为云南甜点名片。", "春夏花季最佳，四季佐茶皆宜", ["玫瑰花酱", "面粉", "猪油", "白糖"], ["昆明鲜花饼", "flower pastry"]),
    food("yunnan-kunming-shao-erkuai", "烧饵块", "Grilled Erkuai Rice Cake", "米食", "外焦内糯、米香朴实、酱香咸鲜", "以饵块炭火烤软后刷甜酱、辣酱或腐乳，夹油条、火腿或土豆丝，是昆明街头早餐和夜市小吃", "烧饵块体现云南稻米加工和炭火小吃传统，饵块便携耐饱，长期出现在学校门口、菜市场和街边摊。", "四季皆宜，早餐现烤最香", ["饵块", "甜酱", "辣酱", "油条"], ["昆明烧饵块", "grilled erkuai rice cake"]),
    food("yunnan-kunming-xiaoguo-mixian", "小锅米线", "Small-Pot Rice Noodles", "米线", "汤鲜酸辣、锅气明显、米线滑爽", "以小铜锅或小锅煮米线，加入肉末、酸腌菜、韭菜、番茄和辣椒，现煮现吃，味道热烈鲜活", "小锅米线源于昆明街头粉面小店，一人一锅的做法保证热度和锅气，是本地人日常早餐午餐选择。", "四季皆宜，清晨热食最地道", ["米线", "肉末", "酸腌菜", "韭菜"], ["昆明小锅米线", "small pot rice noodles"]),
    food("yunnan-kunming-guandu-baba", "官渡粑粑", "Guandu Baba Pastry", "糕点", "外皮酥香、馅料甜咸、麦香浓郁", "以面皮包入芝麻、花生、豆沙或咸馅烘烤，饼香浓郁，是昆明官渡古镇传统糕点和游客手信", "官渡粑粑与官渡古镇商贸和滇式面点传统相关，老摊与旅游街区共同延续这份古镇味道。", "四季皆宜，春秋游古镇时最常见", ["面粉", "芝麻", "花生", "豆沙"], ["官渡粑粑", "Guandu baba pastry"]),
    food("yunnan-kunming-yeshengjun-huoguo", "野生菌火锅", "Wild Mushroom Hot Pot", "火锅", "菌香浓郁、汤味鲜甜、山野气息足", "以鸡汤或清汤为底，加入牛肝菌、鸡枞、青头菌、松茸等云南野生菌，煮透后食用，鲜味层次极丰富", "野生菌火锅依托云南雨季菌类资源和山地采菌传统，昆明餐馆把季节性山珍发展成游客必尝的夏季美食。", "雨季最佳，六月至九月菌类最丰富", ["野生菌", "鸡汤", "蒜", "青椒"], ["昆明野生菌火锅", "wild mushroom hot pot"]),
    food("yunnan-kunming-yiliang-kaoya", "宜良烤鸭", "Yiliang Roast Duck", "烤鸭", "皮酥肉嫩、炭香浓郁、油润鲜香", "以宜良鸭经腌制后挂炉或焖炉烤制，外皮酥脆，肉质鲜嫩，是昆明周边极具代表性的地方名菜", "宜良烤鸭历史悠久，受滇中炉烤技法和地方养鸭传统影响，长期作为昆明宴席和旅行餐桌上的招牌。", "四季皆宜，秋冬聚餐更受欢迎", ["鸭", "蜂蜜", "香料", "葱"], ["宜良烤鸭", "Yiliang roast duck"])
  ]),
  makeCity("yunnan-qujing", "曲靖市", [
    food("yunnan-qujing-xuanwei-huotui", "宣威火腿", "Xuanwei Ham", "腊味", "肉香醇厚、咸鲜回甘、熟成味浓", "以猪后腿经腌制、风干和熟成制成，可蒸、炒、炖汤或入菜，是曲靖宣威最具全国知名度的特产", "宣威火腿依托滇东北气候、盐腌技艺和年节储肉传统成名，历史上经商贸流通成为云南重要名产。", "秋冬最佳，年节和炖汤最常见", ["猪后腿", "食盐", "花椒", "白酒"], ["宣威火腿", "Xuanwei ham"]),
    food("yunnan-qujing-zheng-ersi", "曲靖蒸饵丝", "Qujing Steamed Ersi", "米食", "饵丝软韧、酱香油润、配料丰富", "以饵丝蒸热后拌入肉酱、韭菜、酸腌菜、辣椒油和酱汁，口感柔韧，是曲靖早餐代表", "蒸饵丝体现滇东米制品和早点文化，蒸制让饵丝保持韧性，各家酱料和配菜形成不同口碑。", "四季皆宜，早餐最地道", ["饵丝", "肉酱", "酸腌菜", "韭菜"], ["曲靖蒸饵丝", "Qujing steamed ersi"]),
    food("yunnan-qujing-zhanyi-laziji", "沾益辣子鸡", "Zhanyi Spicy Chicken", "滇菜", "辣香浓烈、鸡肉紧实、酱汁下饭", "以鸡肉与大量辣椒、花椒、姜蒜和酱料炒制，味道厚重，是曲靖沾益最具代表性的地方名菜", "沾益辣子鸡依托滇东北重辣家常菜和公路餐饮传播成名，餐馆招牌化后成为曲靖美食名片。", "四季皆宜，秋冬聚餐更合适", ["鸡肉", "辣椒", "花椒", "姜蒜"], ["沾益辣子鸡", "Zhanyi spicy chicken"]),
    food("yunnan-qujing-fuyuan-suancai-zhujiao", "富源酸菜猪脚", "Fuyuan Pork Trotters with Pickled Greens", "炖菜", "酸香开胃、猪脚软糯、汤汁醇厚", "以猪脚和酸菜同炖，酸菜解腻，猪脚胶质丰富，汤味浓而清爽，是富源乡镇餐馆常见风味", "富源酸菜猪脚体现滇东北酸腌菜和猪肉炖菜传统，适合高原凉爽气候和多人聚餐。", "秋冬最佳，热锅炖食最舒服", ["猪脚", "酸菜", "姜", "辣椒"], ["富源酸菜猪脚", "Fuyuan pork trotters pickled greens"]),
    food("yunnan-qujing-huize-xidoufen", "会泽稀豆粉", "Huize Pea Porridge", "小吃", "豆香细腻、口感绵滑、蘸料鲜辣", "以豌豆磨粉熬成稀糊，配油条、饵块或辣椒蘸水食用，温热细滑，是会泽传统早餐小吃", "稀豆粉在滇东北多地流行，会泽版本与古城集市和早市生活紧密相关，便宜暖胃又耐饱。", "秋冬最佳，清晨热食最舒服", ["豌豆粉", "油条", "辣椒", "葱"], ["会泽稀豆粉", "Huize pea porridge"])
  ]),
  makeCity("yunnan-yuxi", "玉溪市", [
    food("yunnan-yuxi-liangmixian", "玉溪凉米线", "Yuxi Cold Rice Noodles", "米线", "酸辣清爽、米线柔滑、配料丰富", "以米线凉拌酸醋、辣椒油、花生、韭菜、豆芽和酱汁，清爽开胃，是玉溪街头小吃和夏季餐桌代表", "玉溪凉米线承接滇中米线文化，凉拌方式适合温暖气候，市场摊点让它成为本地日常味道。", "夏季最佳，凉拌最清爽", ["米线", "香醋", "辣椒油", "花生"], ["玉溪凉米线", "Yuxi cold rice noodles"]),
    food("yunnan-yuxi-tonghai-doumotang", "通海豆末糖", "Tonghai Bean Powder Candy", "甜点", "豆香浓郁、甜润细腻、入口松化", "以豆粉、糖和油脂制成，质地细腻香甜，是通海传统糕点和节庆伴手礼", "通海豆末糖与滇中糕点作坊和节礼往来有关，便于保存携带，常用于走亲访友。", "四季皆宜，春节和中秋赠礼常见", ["豆粉", "白糖", "植物油", "芝麻"], ["通海豆末糖", "Tonghai bean powder candy"]),
    food("yunnan-yuxi-chengjiang-tongguoyu", "澄江铜锅鱼", "Chengjiang Copper Pot Fish", "湖鲜", "鱼汤鲜美、铜锅聚香、鱼肉细嫩", "以抚仙湖鱼鲜放入铜锅煮制，配姜葱、豆腐和时蔬，汤味清鲜，是澄江湖畔餐饮代表", "澄江铜锅鱼依托抚仙湖水产和湖滨旅游餐饮发展，铜锅保温聚鲜，成为游客品尝玉溪湖味的经典。", "春秋最佳，湖鱼肥美时更鲜", ["鲜鱼", "铜锅", "豆腐", "姜"], ["澄江铜锅鱼", "Chengjiang copper pot fish"]),
    food("yunnan-yuxi-jiangchuan-sandaocai", "江川三道菜", "Jiangchuan Three-Course Feast", "宴席菜", "菜式组合丰富、湖鲜家常、乡土味浓", "通常以江川本地鱼鲜、肉菜和蔬菜组合成席面，讲究家常实在，是星云湖周边宴席和待客风味", "江川三道菜与当地湖区物产和乡村宴席传统相关，多道菜组合体现待客礼数和家庭聚餐氛围。", "四季皆宜，节庆和家宴最常见", ["湖鱼", "猪肉", "蔬菜", "豆腐"], ["江川三道菜", "Jiangchuan three course feast"]),
    food("yunnan-yuxi-yimen-yeshengjunyan", "易门野生菌宴", "Yimen Wild Mushroom Banquet", "山珍宴", "菌香浓郁、菜式多样、山野味足", "以易门野生菌入火锅、炒菜、炖汤和凉菜，常见牛肝菌、鸡枞、青头菌等，鲜味浓厚", "易门是云南重要野生菌产区之一，雨季采菌和餐馆菌宴共同塑造了玉溪山珍美食形象。", "雨季最佳，六月至九月最丰富", ["野生菌", "鸡汤", "青椒", "蒜"], ["易门野生菌宴", "Yimen wild mushroom banquet"])
  ]),
  makeCity("yunnan-baoshan", "保山市", [
    food("yunnan-baoshan-dashao", "保山大烧", "Baoshan Roast Pork", "烤肉", "皮脆肉香、油润咸鲜、炭香明显", "以猪肉经腌制后烤制，皮层酥脆，肉质油润，是保山宴席和熟食摊上很有代表性的传统肉食", "保山大烧与滇西火烤肉食和节庆待客传统相关，烤制火候和蘸料决定风味层次。", "秋冬最佳，宴席和下酒最常见", ["猪肉", "盐", "香料", "辣椒蘸水"], ["保山大烧", "Baoshan roast pork"]),
    food("yunnan-baoshan-tengchong-ersi", "腾冲饵丝", "Tengchong Ersi Rice Noodles", "米食", "饵丝柔韧、汤汁鲜香、配料朴实", "以腾冲饵丝配鸡汤、肉片、酸腌菜和葱花，可汤食也可炒食，是腾冲最重要的日常主食之一", "腾冲饵丝依托滇西稻米加工和边地商旅饮食传统，柔韧口感与米香让它成为本地早餐核心。", "四季皆宜，早餐热汤最地道", ["饵丝", "鸡汤", "肉片", "酸腌菜"], ["腾冲饵丝", "Tengchong ersi"]),
    food("yunnan-baoshan-tengchong-dajiujia", "腾冲大救驾", "Tengchong Dajiujia Fried Erkuai", "炒饵块", "锅气浓郁、饵块软韧、咸香微辣", "以饵块切片后与鸡蛋、火腿、番茄、青菜和辣椒炒制，色彩丰富，口感柔韧，是腾冲名小吃", "大救驾相传与明末永历帝逃难故事相关，历史传说和日常炒饵块结合，使其成为腾冲美食名片。", "四季皆宜，午餐和夜宵都适合", ["饵块", "鸡蛋", "火腿", "番茄"], ["腾冲大救驾", "Tengchong Dajiujia"]),
    food("yunnan-baoshan-tuguozi", "土锅子", "Tengchong Earthen Pot Stew", "炖菜", "汤味醇厚、配料丰盛、热气温润", "以土陶锅盛装酥肉、火腿、豆腐、蔬菜、蛋卷和高汤，层层码放炖煮，是保山腾冲宴席热菜代表", "土锅子与滇西土陶器、年节宴席和家庭团圆传统相关，一锅丰盛食材象征热闹和富足。", "冬季和春节前后最佳", ["酥肉", "火腿", "豆腐", "蔬菜"], ["腾冲土锅子", "earthen pot stew"]),
    food("yunnan-baoshan-longling-huangshanyangtang", "龙陵黄山羊汤", "Longling Yellow Goat Soup", "汤锅", "羊汤鲜香、肉质细嫩、暖身滋补", "以龙陵黄山羊肉和羊骨慢熬成汤，配蘸水、薄荷或香菜，汤味醇厚，是保山山地热汤美食", "龙陵黄山羊依托滇西山地养殖和汤锅传统成名，羊肉汤适合早晚凉爽的高原气候。", "秋冬最佳，清晨和晚餐热食最舒服", ["黄山羊肉", "羊骨汤", "薄荷", "蘸水"], ["龙陵黄山羊汤", "Longling yellow goat soup"])
  ]),
  makeCity("yunnan-zhaotong", "昭通市", [
    food("yunnan-zhaotong-xiaorouchuan", "昭通小肉串", "Zhaotong Small Meat Skewers", "烧烤", "炭香浓郁、肉粒焦香、辣椒鲜香", "以小块牛羊肉或猪肉穿串炭烤，撒昭通辣椒面，肉串小巧入味，是昭通夜市和街头烧烤代表", "昭通小肉串与滇东北夜市、畜牧肉食和辣椒调味传统相关，小串形式适合朋友边烤边聊。", "四季皆宜，夜宵现烤最香", ["牛肉", "羊肉", "昭通辣椒", "孜然"], ["昭通小肉串", "Zhaotong small meat skewers"]),
    food("yunnan-zhaotong-zhaotongjiang", "昭通酱", "Zhaotong Chili Sauce", "酱料", "酱香浓郁、辣味醇厚、下饭开胃", "以辣椒、豆类或香料发酵制成，可拌面、炒菜、蘸食或烧肉，是昭通家庭厨房常见调味品", "昭通酱体现滇东北发酵调味和辣椒利用传统，既是日常佐餐，也常作为地方特产流通。", "四季皆宜，家常佐餐最常见", ["辣椒", "黄豆", "食盐", "香料"], ["昭通酱", "Zhaotong chili sauce"]),
    food("yunnan-zhaotong-tianma-huotuiji", "天麻火腿鸡", "Gastrodia Ham Chicken", "汤菜", "汤鲜药香、火腿咸香、鸡肉温润", "以昭通天麻、火腿和土鸡慢炖，汤味鲜美，天麻清香，火腿增鲜，是昭通山地物产结合的滋补汤菜", "昭通天麻和火腿都是地方特色物产，炖鸡做法把山珍药材与腌腊风味结合，常见于家宴和餐馆。", "秋冬最佳，热汤滋补最适合", ["天麻", "火腿", "土鸡", "姜"], ["天麻火腿鸡", "gastrodia ham chicken"]),
    food("yunnan-zhaotong-ludian-yangyu", "鲁甸洋芋", "Ludian Potatoes", "小吃", "土豆粉糯、外焦内软、蘸料香辣", "以鲁甸马铃薯煮、烤、炸或煎，常配辣椒面和蘸水，土豆香气朴实，是昭通高原常见小吃", "鲁甸洋芋依托高原马铃薯种植，街头摊点把普通土豆做成极具地方感的日常零食。", "秋冬最佳，新洋芋上市时最香", ["土豆", "辣椒面", "蘸水", "葱"], ["鲁甸洋芋", "Ludian potatoes"]),
    food("yunnan-zhaotong-yanjin-doushaguan-douhua", "盐津豆沙关豆花", "Yanjin Doushaguan Tofu Pudding", "豆制品", "豆花细嫩、蘸水鲜辣、豆香清甜", "以嫩豆花配辣椒蘸水、米饭或小菜食用，豆香清爽，是盐津豆沙关一带常见的朴素美食", "豆沙关豆花与关隘古道、乡镇小店和豆腐作坊传统相关，热豆花蘸水体现滇东北家常味。", "四季皆宜，午餐和早餐都常见", ["黄豆", "胆水", "辣椒蘸水", "葱"], ["盐津豆沙关豆花", "Yanjin Doushaguan tofu pudding"])
  ]),
  makeCity("yunnan-lijiang", "丽江市", [
    food("yunnan-lijiang-baba", "丽江粑粑", "Lijiang Baba Flatbread", "面点", "外酥内软、麦香油润、甜咸皆宜", "以面团擀薄后煎烙，可做甜馅或咸馅，饼皮酥香，是丽江古城街头和纳西人家常见传统面点", "丽江粑粑与纳西族面食、茶马古道商旅干粮和古城小吃传统相关，便携耐饱，适合旅途和佐茶。", "四季皆宜，古城热食最香", ["面粉", "猪油", "芝麻", "红糖"], ["丽江粑粑", "Lijiang baba flatbread"]),
    food("yunnan-lijiang-jidou-liangfen", "鸡豆凉粉", "Jidou Cold Bean Jelly", "小吃", "豆香清爽、酸辣开胃、口感细滑", "以丽江鸡豆制成凉粉，切条后拌酸醋、辣椒、蒜水和香菜，清凉爽口，是古城传统小吃", "鸡豆凉粉依托丽江特有豆类和纳西小吃传统，凉拌和煎食都常见，体现高原豆制品风味。", "夏季最佳，凉拌最清爽", ["鸡豆粉", "香醋", "辣椒", "蒜水"], ["丽江鸡豆凉粉", "Jidou cold bean jelly"]),
    food("yunnan-lijiang-lapaigu-huoguo", "纳西腊排骨火锅", "Naxi Preserved Pork Rib Hot Pot", "火锅", "腊香浓郁、汤味醇厚、排骨耐嚼", "以腊排骨、土豆、豆芽、蔬菜和高汤同煮，腊香入汤，是丽江纳西餐馆最具代表性的热锅", "纳西腊排骨火锅与丽江高原腌腊传统和冬季储肉习俗相关，游客餐馆让它成为古城热门菜。", "秋冬最佳，高原夜晚热锅最舒服", ["腊排骨", "土豆", "豆芽", "蔬菜"], ["纳西腊排骨火锅", "Naxi preserved pork rib hot pot"]),
    food("yunnan-lijiang-heishanyang-huoguo", "黑山羊火锅", "Black Goat Hot Pot", "火锅", "羊肉鲜香、汤味浓厚、蘸水鲜辣", "以丽江黑山羊肉和羊骨汤为底，配薄荷、蔬菜和蘸水，肉质紧实，是丽江高原肉食代表", "黑山羊火锅依托滇西北山地牧养和高原寒凉气候，热汤锅适合亲友围坐，也成为游客晚餐常选。", "秋冬最佳，夜晚热食最暖身", ["黑山羊肉", "羊骨汤", "薄荷", "蘸水"], ["丽江黑山羊火锅", "black goat hot pot"]),
    food("yunnan-lijiang-miguanchang", "米灌肠", "Rice Sausage", "纳西小吃", "糯米软香、肠衣油润、香料味足", "以糯米、猪血或香料灌入肠衣蒸煮，可切片煎食或蒸食，是丽江纳西族传统风味小吃", "米灌肠与纳西族节庆和年猪习俗相关，把糯米和肉食加工结合，常在集市和传统餐桌出现。", "冬春最佳，年节前后最常见", ["糯米", "肠衣", "猪血", "香料"], ["丽江米灌肠", "rice sausage"])
  ]),
  makeCity("yunnan-puer", "普洱市", [
    food("yunnan-puer-chayan", "普洱茶宴", "Pu'er Tea Banquet", "茶宴", "茶香醇厚、菜品清润、回甘悠长", "以普洱茶入汤、入菜、入点和入饮，搭配鸡肉、鱼肉、山珍和甜品，突出普洱茶的陈香与回甘", "普洱茶宴依托茶马古道、普洱茶产业和茶文化旅游发展，把传统饮茶延伸为完整餐饮体验。", "春秋最佳，新茶和熟茶品鉴季最适合", ["普洱茶", "鸡肉", "鱼肉", "菌菇"], ["普洱茶宴", "Pu'er tea banquet"]),
    food("yunnan-puer-suasunyu", "酸笋鱼", "Sour Bamboo Shoot Fish", "酸辣菜", "酸香鲜辣、鱼肉细嫩、笋味浓郁", "以鲜鱼配酸笋、辣椒、香茅和香草煮制，汤味酸爽开胃，是普洱热区和民族地区常见鱼菜", "酸笋鱼与滇南发酵酸笋、稻田鱼和民族酸食传统相关，适合湿热气候下开胃佐饭。", "夏秋最佳，酸香最开胃", ["鲜鱼", "酸笋", "辣椒", "香茅"], ["普洱酸笋鱼", "sour bamboo shoot fish"]),
    food("yunnan-puer-jirou-lanfan", "鸡肉烂饭", "Chicken Soft Rice", "民族米食", "米饭软糯、鸡汤鲜香、香草气息足", "以鸡肉、鸡汤和大米同煮至软烂，加入香草、姜蒜和辣椒，口感介于粥饭之间，是普洱少数民族家常风味", "鸡肉烂饭常见于滇南民族村寨，稻米、鸡肉和香草同煮，适合多人分享，也体现山地家庭待客习惯。", "四季皆宜，雨季和秋冬热食最舒服", ["大米", "鸡肉", "香草", "姜"], ["普洱鸡肉烂饭", "chicken soft rice"]),
    food("yunnan-puer-jingdong-huotui", "景东火腿", "Jingdong Ham", "腊味", "咸香醇厚、肉质紧实、熟成味浓", "以猪腿腌制风干熟成，可蒸、炒、炖汤或入米线，肉味浓郁，是普洱景东传统腌腊特产", "景东火腿受滇西南山地气候和腌腊储肉传统影响，过去常用于节庆和待客，如今也是地方手信。", "秋冬最佳，年节和炖汤最常见", ["猪后腿", "食盐", "花椒", "白酒"], ["景东火腿", "Jingdong ham"]),
    food("yunnan-puer-mojiang-zimifan", "墨江紫米饭", "Mojiang Purple Rice", "米食", "米香浓郁、颜色紫亮、口感软糯", "以墨江紫米蒸饭或做甜饭，米粒紫黑油亮，口感香糯，是普洱墨江极具代表性的农产美食", "墨江紫米依托哈尼文化和优质稻米资源成名，紫米饭常在节庆、家庭餐桌和旅游餐饮中出现。", "秋冬最佳，新米上市时最香", ["紫米", "糯米", "清水", "白糖"], ["墨江紫米饭", "Mojiang purple rice"])
  ]),
  makeCity("yunnan-lincang", "临沧市", [
    food("yunnan-lincang-huotui-muguaji", "临沧火腿木瓜鸡", "Lincang Ham Papaya Chicken", "汤菜", "酸香鲜甜、火腿咸香、鸡汤清润", "以火腿、酸木瓜和土鸡同炖，木瓜酸味提鲜，火腿增香，是临沧山地家常和餐馆代表菜", "火腿木瓜鸡结合滇西南腌腊、酸木瓜和鸡汤传统，适合山地气候，也体现临沧酸香饮食特色。", "秋冬最佳，热汤最温润", ["火腿", "酸木瓜", "土鸡", "姜"], ["临沧火腿木瓜鸡", "Lincang ham papaya chicken"]),
    food("yunnan-lincang-fengqing-babajuan", "凤庆粑粑卷", "Fengqing Baba Rolls", "面点", "外皮柔韧、馅料咸香、茶乡味浓", "以面皮或米皮卷入肉末、蔬菜、酱料等馅料，口感柔韧，是凤庆街头和茶乡集市常见小吃", "凤庆粑粑卷与茶乡集市小吃和家庭面点传统相关，便携耐吃，适合赶集和茶歇。", "四季皆宜，早餐和下午茶最常见", ["面皮", "猪肉", "蔬菜", "酱料"], ["凤庆粑粑卷", "Fengqing baba rolls"]),
    food("yunnan-lincang-cangyuan-wawangyan", "沧源佤王宴", "Cangyuan Wa King Banquet", "民族宴席", "菜式丰盛、酸辣烟火、民族风味浓", "以佤族肉食、糯米、野菜、酸辣蘸水和烤制食物组合成宴，强调共享和仪式感，是沧源民族风情餐代表", "佤王宴依托沧源佤族文化、节庆歌舞和村寨待客传统，餐食不只是味道，也承载礼仪和族群记忆。", "节庆和旅游季最佳", ["糯米", "烤肉", "野菜", "酸辣蘸水"], ["沧源佤王宴", "Cangyuan Wa King banquet"]),
    food("yunnan-lincang-yunxian-jirou-mixian", "云县鸡肉米线", "Yunxian Chicken Rice Noodles", "米线", "鸡汤鲜香、米线爽滑、配料朴实", "以鸡汤、鸡肉和米线搭配，常配酸腌菜、葱花和辣椒，汤味清鲜，是云县日常粉食代表", "云县鸡肉米线承接临沧米线和鸡汤早餐传统，粉店小摊让它成为本地人熟悉的清晨味道。", "四季皆宜，早餐热食最地道", ["米线", "鸡肉", "鸡汤", "酸腌菜"], ["云县鸡肉米线", "Yunxian chicken rice noodles"]),
    food("yunnan-lincang-shuangjiang-bingdao-chayan", "双江冰岛茶宴", "Shuangjiang Bingdao Tea Banquet", "茶宴", "茶香清雅、回甘明显、菜品清润", "以双江冰岛茶入菜、入汤、入点和入饮，搭配山珍、鸡肉和甜品，突出古茶山茶香与回甘", "冰岛茶因临沧古茶山和普洱茶市场而知名，茶宴把品茗体验延伸到餐桌，展示临沧茶文化。", "春秋最佳，春茶季最有风味", ["冰岛茶", "鸡肉", "菌菇", "点心"], ["双江冰岛茶宴", "Shuangjiang Bingdao tea banquet"])
  ]),
  makeCity("yunnan-chuxiong", "楚雄彝族自治州", [
    food("yunnan-chuxiong-yeshengjun-huoguo", "楚雄野生菌火锅", "Chuxiong Wild Mushroom Hot Pot", "火锅", "菌香浓郁、汤味鲜甜、山野气息足", "以楚雄雨季野生菌配鸡汤或清汤煮食，常见牛肝菌、鸡枞、松茸和青头菌，鲜味层次丰富", "楚雄野生菌资源丰富，彝州采菌和食菌传统深厚，菌火锅是雨季最具代表性的山珍吃法。", "雨季最佳，六月至九月最丰富", ["野生菌", "鸡汤", "蒜", "青椒"], ["楚雄野生菌火锅", "Chuxiong wild mushroom hot pot"]),
    food("yunnan-chuxiong-yizu-kaoruzhu", "彝族烤乳猪", "Yi Roasted Suckling Pig", "民族菜", "皮脆肉嫩、炭香浓郁、蘸料鲜辣", "以乳猪腌制后炭火烤制，外皮金黄酥脆，肉质鲜嫩，是楚雄彝族节庆和待客宴席的重要菜", "彝族烤乳猪与火塘、节庆祭礼和山地畜牧传统相关，常在重要聚会中表达丰盛和礼遇。", "节庆和秋冬聚餐最佳", ["乳猪", "盐", "香料", "辣椒蘸水"], ["彝族烤乳猪", "Yi roasted suckling pig"]),
    food("yunnan-chuxiong-mouding-furu", "牟定腐乳", "Mouding Fermented Tofu", "豆制品", "咸香醇厚、发酵豆香、细腻下饭", "以豆腐经发酵、腌制和调味制成，质地细腻，味道浓郁，可佐饭、拌菜或入菜，是牟定传统特产", "牟定腐乳历史较久，豆腐发酵技艺和地方辣椒调味结合，让它成为楚雄重要伴手礼。", "四季皆宜，早餐佐粥和家常佐餐最常见", ["豆腐", "辣椒", "食盐", "酒曲"], ["牟定腐乳", "Mouding fermented tofu"]),
    food("yunnan-chuxiong-yaoan-taochang", "姚安套肠", "Yao'an Stuffed Intestines", "腌卤菜", "肉香浓郁、肠衣韧香、调味醇厚", "以猪肠套制、腌卤或风干后烹食，口感紧实，香味浓郁，是姚安民间宴席和下酒菜代表", "姚安套肠与滇中年猪加工、腌卤保存和节庆待客传统相关，制作手工性强，体现乡土技艺。", "秋冬最佳，年节前后最常见", ["猪肠", "猪肉", "香料", "食盐"], ["姚安套肠", "Yao'an stuffed intestines"]),
    food("yunnan-chuxiong-nanhua-songrongyan", "南华松茸宴", "Nanhua Matsutake Banquet", "山珍宴", "松茸清香、汤菜鲜润、菜式精致", "以南华松茸入汤、炖鸡、煎烤和蒸菜，菌香清雅，是楚雄野生菌宴中较高端的代表", "南华是云南知名野生菌产区，松茸宴把雨季山珍和餐饮旅游结合，展示滇中菌类资源。", "夏秋最佳，松茸采摘季最香", ["松茸", "土鸡", "黄油", "高汤"], ["南华松茸宴", "Nanhua matsutake banquet"])
  ], "自治州"),
  makeCity("yunnan-honghe", "红河哈尼族彝族自治州", [
    food("yunnan-honghe-mengzi-guoqiao-mixian", "蒙自过桥米线", "Mengzi Crossing-the-Bridge Rice Noodles", "米线", "汤鲜滚烫、米线爽滑、配料精细", "以高温鸡汤、米线、肉片、鹌鹑蛋和蔬菜分盘上桌，食材入汤即熟，是蒙自最具代表性的地方名吃", "蒙自被视为过桥米线的重要发源地之一，故事传说、火车商埠和米线馆共同塑造其饮食地位。", "四季皆宜，秋冬热汤最舒服", ["米线", "鸡汤", "肉片", "鹌鹑蛋"], ["蒙自过桥米线", "Mengzi crossing the bridge noodles"]),
    food("yunnan-honghe-jianshui-qiguoji", "建水汽锅鸡", "Jianshui Steam Pot Chicken", "名菜", "汤清鸡鲜、陶锅聚香、原汁原味", "以建水紫陶汽锅蒸制土鸡，蒸汽凝成汤汁，鸡肉嫩滑，汤味清澈，是红河建水最具代表性的名菜", "建水汽锅鸡依托建水紫陶和滇南蒸鸡传统成名，陶器与食材结合，体现器物文化和饮食技艺。", "四季皆宜，秋冬热汤最温润", ["土鸡", "建水汽锅", "姜", "葱"], ["建水汽锅鸡", "Jianshui steam pot chicken"]),
    food("yunnan-honghe-jianshui-shaodoufu", "建水烧豆腐", "Jianshui Grilled Tofu", "小吃", "外焦内嫩、豆香发酵、蘸水鲜辣", "以建水小豆腐炭火烤至鼓起，蘸辣椒面或蘸水食用，豆香浓郁，是建水古城街头最有烟火气的小吃", "建水烧豆腐与当地豆腐作坊、古城夜市和围炉小吃传统相关，边烤边吃的形式很有社交感。", "四季皆宜，夜市炭烤最香", ["豆腐", "辣椒面", "蘸水", "葱"], ["建水烧豆腐", "Jianshui grilled tofu"]),
    food("yunnan-honghe-shiping-doufu", "石屏豆腐", "Shiping Tofu", "豆制品", "豆香细腻、口感嫩滑、做法多样", "以石屏豆腐为食材，可煎、烤、炖、凉拌或做豆腐宴，豆香清雅，是红河石屏最有名的物产之一", "石屏豆腐因当地井水和制豆腐技艺而闻名，豆腐产业与古城饮食共同形成地方名片。", "四季皆宜，春秋豆腐宴最常见", ["黄豆", "井水", "辣椒蘸水", "葱"], ["石屏豆腐", "Shiping tofu"]),
    food("yunnan-honghe-hani-zhanshuiji", "哈尼蘸水鸡", "Hani Chicken with Dipping Sauce", "民族菜", "鸡肉清鲜、蘸水酸辣、香草气息足", "以土鸡白煮或清炖后配哈尼风味蘸水，蘸水常有辣椒、香草、木姜子和酸味调料，味道清爽鲜辣", "哈尼蘸水鸡与红河哈尼族稻作梯田和家常待客传统相关，鸡肉本味和蘸水香气共同构成风味。", "四季皆宜，家宴和节庆最常见", ["土鸡", "辣椒", "香草", "木姜子"], ["哈尼蘸水鸡", "Hani chicken dipping sauce"])
  ], "自治州"),
  makeCity("yunnan-wenshan", "文山壮族苗族自治州", [
    food("yunnan-wenshan-sanqi-qiguoji", "文山三七汽锅鸡", "Wenshan Panax Notoginseng Steam Pot Chicken", "药膳", "汤清药香、鸡肉鲜嫩、滋味温润", "以文山三七和土鸡入汽锅蒸制，汤汁清澈，带有三七草本香气，是文山药食同源特色菜", "文山三七是当地最重要的地理标志物产，三七汽锅鸡把药材产业和云南汽锅鸡传统结合。", "秋冬最佳，热汤滋补最适合", ["三七", "土鸡", "汽锅", "姜"], ["文山三七汽锅鸡", "Wenshan panax notoginseng chicken"]),
    food("yunnan-wenshan-zhuangjia-huamifan", "壮家花米饭", "Zhuang Colored Rice", "民族米食", "米香软糯、颜色绚丽、草木清香", "以天然植物染色糯米蒸制成彩色米饭，色彩鲜艳，常用于节庆和待客，是文山壮族饮食代表", "花米饭与壮族三月三、节庆礼俗和植物染色智慧相关，色彩寓意祝福和丰收。", "春季三月三和节庆时最佳", ["糯米", "植物染料", "清水", "香叶"], ["壮家花米饭", "Zhuang colored rice"]),
    food("yunnan-wenshan-qiubei-lajiaoyan", "丘北辣椒宴", "Qiubei Chili Banquet", "特产宴", "辣香鲜明、菜式丰富、下饭开胃", "以丘北辣椒入菜、入酱、入蘸水和入烧烤，搭配肉类、豆制品和蔬菜，突出地方辣椒香气", "丘北辣椒是云南重要辣椒产区，辣椒宴把调味品变成餐桌主题，展示文山农产特色。", "秋季辣椒成熟季最佳", ["丘北辣椒", "猪肉", "豆腐", "蔬菜"], ["丘北辣椒宴", "Qiubei chili banquet"]),
    food("yunnan-wenshan-guangnan-bahangji", "广南岜夯鸡", "Guangnan Bahang Chicken", "壮族菜", "酸辣鲜香、鸡肉嫩滑、草本香浓", "以鸡肉配岜夯酸汤或草本调料煮制，汤味酸香开胃，是广南壮族地区极具代表性的风味菜", "岜夯鸡与壮族酸汤和香草利用传统有关，地方植物香气让鸡汤拥有独特辨识度。", "四季皆宜，夏秋酸香最开胃", ["鸡肉", "岜夯酸汤", "辣椒", "香草"], ["广南岜夯鸡", "Guangnan Bahang chicken"]),
    food("yunnan-wenshan-yanshan-mixian", "砚山米线", "Yanshan Rice Noodles", "米线", "米线爽滑、汤臊鲜香、地方味朴实", "以米线配肉臊、酸腌菜、辣椒和高汤，可汤食也可拌食，是砚山街头粉店常见主食", "砚山米线承接文山稻米和米线传统，乡镇粉店通过汤臊和蘸水形成日常口味记忆。", "四季皆宜，早餐热食最常见", ["米线", "肉臊", "酸腌菜", "辣椒"], ["砚山米线", "Yanshan rice noodles"])
  ], "自治州"),
  makeCity("yunnan-xishuangbanna", "西双版纳傣族自治州", [
    food("yunnan-xishuangbanna-shouzhuafan", "傣味手抓饭", "Dai Hand-Grasped Rice Platter", "民族宴席", "酸辣清香、菜式丰富、香草味足", "以糯米饭、烤鱼、烤肉、舂菜、蘸水、酸笋和热带水果组合成席，围坐手抓分享，是版纳傣味代表", "傣味手抓饭与傣族节庆、竹楼待客和热带香草调味传统相关，餐食形式强调共享和热闹。", "四季皆宜，泼水节和旅游季最有氛围", ["糯米饭", "烤鱼", "蘸水", "香草"], ["傣味手抓饭", "Dai hand grasped rice platter"]),
    food("yunnan-xishuangbanna-xiangmaocao-kaoyu", "香茅草烤鱼", "Lemongrass Grilled Fish", "烤鱼", "鱼肉鲜嫩、香茅清香、炭火焦香", "以鲜鱼腹中塞入香茅草、姜蒜、辣椒和香草后炭烤，鱼肉吸收草本香气，是西双版纳最经典的傣味菜", "香茅草烤鱼源于傣族热带香草和河鱼烤食传统，竹签夹烤或炭火慢烤让香气充分进入鱼肉。", "四季皆宜，夜市炭烤最香", ["鲜鱼", "香茅草", "辣椒", "香草"], ["香茅草烤鱼", "lemongrass grilled fish"]),
    food("yunnan-xishuangbanna-boluo-zimifan", "菠萝紫米饭", "Pineapple Purple Rice", "甜品", "果香清甜、紫米软糯、酸甜平衡", "以紫米蒸熟后装入菠萝壳，加入糖或椰浆，果香与米香融合，是版纳热带风味甜品", "菠萝紫米饭结合西双版纳热带水果和少数民族糯米食俗，旅游餐饮让它成为傣味餐桌上的经典收尾。", "夏季最佳，菠萝成熟时最香", ["菠萝", "紫米", "白糖", "椰浆"], ["菠萝紫米饭", "pineapple purple rice"]),
    food("yunnan-xishuangbanna-suasun-zhuji", "酸笋煮鸡", "Chicken with Sour Bamboo Shoots", "傣味菜", "酸香开胃、鸡肉鲜嫩、笋味浓郁", "以酸笋、鸡肉、辣椒和香草煮制，汤汁酸辣清爽，是西双版纳家常傣味中很受欢迎的热菜", "酸笋煮鸡体现傣族酸食和热带竹笋发酵传统，酸笋既去腥又开胃，适合湿热气候。", "夏秋最佳，酸爽最开胃", ["鸡肉", "酸笋", "辣椒", "香草"], ["酸笋煮鸡", "chicken with sour bamboo shoots"]),
    food("yunnan-xishuangbanna-chong-jijiao", "舂鸡脚", "Pounded Chicken Feet Salad", "凉菜", "酸辣清爽、鸡脚脆韧、香草浓郁", "以鸡脚煮熟后与辣椒、柠檬、香菜、番茄和蒜舂拌，酸辣鲜香，是版纳夜市和傣味餐馆常见凉菜", "舂菜是傣味中重要技法，木臼舂拌让香草和酸辣汁充分融合，舂鸡脚因此成为年轻人喜爱的开胃小吃。", "夏季最佳，夜市冷食最清爽", ["鸡脚", "柠檬", "辣椒", "香菜"], ["舂鸡脚", "pounded chicken feet salad"])
  ], "自治州"),
  makeCity("yunnan-dali", "大理白族自治州", [
    food("yunnan-dali-shaguoyu", "大理砂锅鱼", "Dali Claypot Fish", "湖鲜", "汤鲜鱼嫩、砂锅聚香、配料丰富", "以洱海鱼或当地淡水鱼放入砂锅，配豆腐、火腿、蔬菜和高汤炖煮，汤味鲜美，是大理宴席名菜", "砂锅鱼与洱海水产、白族待客和砂锅保温聚鲜的烹调方式相关，长期是大理餐馆招牌。", "春秋最佳，湖鱼肥嫩时更鲜", ["鲜鱼", "砂锅", "豆腐", "火腿"], ["大理砂锅鱼", "Dali claypot fish"]),
    food("yunnan-dali-rushan", "乳扇", "Rushan Milk Fan", "乳制品", "奶香浓郁、质地韧香、甜咸皆宜", "以牛奶制成薄片乳制品，可烤、炸、卷玫瑰糖或入菜，是大理白族最具代表性的乳制品小吃", "乳扇与大理乳畜和白族饮食传统相关，既可作为街头小吃，也常用于宴席和伴手礼。", "四季皆宜，古城现烤最香", ["牛奶", "酸水", "玫瑰糖", "食用油"], ["大理乳扇", "rushan milk fan"]),
    food("yunnan-dali-xizhou-baba", "喜洲粑粑", "Xizhou Baba Flatbread", "面点", "外皮酥香、馅料咸甜、麦香浓郁", "以面饼包入肉馅、葱花或玫瑰糖，炭炉烤至酥脆，是喜洲古镇最有名的白族面点", "喜洲粑粑与白族商镇、茶马古道和烤饼传统相关，古镇摊铺让它成为游客熟悉的大理味道。", "四季皆宜，春秋古镇游最常见", ["面粉", "猪肉", "葱花", "玫瑰糖"], ["喜洲粑粑", "Xizhou baba flatbread"]),
    food("yunnan-dali-diaomei-kourou", "雕梅扣肉", "Dali Carved Plum Braised Pork", "白族菜", "梅香酸甜、扣肉软糯、酱汁浓厚", "以大理雕梅和五花肉蒸扣，梅子酸甜解腻，肉片软糯，是白族宴席中很有特色的酸甜肉菜", "雕梅扣肉把大理雕梅制作技艺和扣肉宴席传统结合，既展现地方果脯，也体现白族待客礼数。", "秋冬最佳，宴席聚餐更常见", ["雕梅", "五花肉", "酱油", "冰糖"], ["雕梅扣肉", "Dali carved plum braised pork"]),
    food("yunnan-dali-yongping-huangmenji", "永平黄焖鸡", "Yongping Braised Chicken", "名菜", "鸡肉鲜香、酱汁浓郁、香料味足", "以土鸡配草果、姜蒜、辣椒和酱料焖烧，汤汁浓香，鸡肉紧实，是永平和大理极具代表性的地方菜", "永平黄焖鸡与滇西古道驿站餐饮和土鸡烹调传统相关，公路餐馆传播让它声名远扬。", "四季皆宜，秋冬聚餐更适合", ["土鸡", "草果", "辣椒", "姜蒜"], ["永平黄焖鸡", "Yongping braised chicken"])
  ], "自治州"),
  makeCity("yunnan-dehong", "德宏傣族景颇族自治州", [
    food("yunnan-dehong-sapie", "撒撇", "Sapie Dai Bitter Herb Dip", "傣味菜", "苦香酸辣、蘸料浓烈、草本味足", "以牛苦肠水或草本汁、辣椒、香草和肉末调成蘸料，配米线、肉片或蔬菜食用，是德宏傣味中极具个性的风味", "撒撇体现傣族对苦味、酸辣和香草的独特理解，常在节庆待客和地方餐馆中出现。", "夏季最佳，酸辣苦香最开胃", ["牛肉", "香草", "辣椒", "米线"], ["德宏撒撇", "Sapie Dai bitter herb dip"]),
    food("yunnan-dehong-gui-ji", "傣味鬼鸡", "Dai Ghost Chicken Salad", "凉菜", "酸辣清香、鸡肉细嫩、香草浓郁", "以熟鸡肉撕丝后拌柠檬汁、辣椒、香菜、薄荷和蒜，味道酸辣清爽，是德宏傣味餐桌上的经典凉菜", "鬼鸡与傣族凉拌菜和祭祀传说相关，香草和柠檬汁让鸡肉在热带气候中更加开胃。", "夏季最佳，冷拌最清爽", ["鸡肉", "柠檬", "辣椒", "香菜"], ["傣味鬼鸡", "Dai ghost chicken salad"]),
    food("yunnan-dehong-paoluda", "泡鲁达", "Paoluda Coconut Dessert", "甜品", "椰香浓郁、面包酥软、冰爽甜润", "以椰奶、炼乳、面包干、西米、紫米或水果组合而成，甜润冰爽，是德宏和滇西南常见甜品饮品", "泡鲁达受东南亚甜品影响，经德宏边境交流进入本地餐饮，成为热带风味和边地文化的甜蜜代表。", "夏季最佳，冰镇后最清爽", ["椰奶", "炼乳", "面包干", "西米"], ["德宏泡鲁达", "Paoluda coconut dessert"]),
    food("yunnan-dehong-shouzhuafan", "德宏手抓饭", "Dehong Hand-Grasped Rice Platter", "民族宴席", "菜式丰富、酸辣清香、热带风味足", "以糯米饭、烤肉、烤鱼、蘸水、酸笋、舂菜和水果组合，围坐分享，是德宏傣族景颇族待客餐桌代表", "德宏手抓饭与傣族景颇族节庆、竹楼待客和边境饮食交流相关，形式热闹，适合多人共享。", "四季皆宜，节庆和旅游季最有氛围", ["糯米饭", "烤肉", "蘸水", "酸笋"], ["德宏手抓饭", "Dehong hand grasped rice platter"]),
    food("yunnan-dehong-jingpo-lvyeyan", "景颇绿叶宴", "Jingpo Green Leaf Banquet", "民族宴席", "草本清香、菜式自然、山野味浓", "以芭蕉叶或绿叶盛放烤肉、舂菜、糯米饭、野菜和蘸水，强调山野食材和共享仪式，是景颇族特色宴席", "绿叶宴与景颇族山地生活和节庆待客相关，绿叶既是餐具也是文化符号，呈现自然质朴的饮食方式。", "节庆和春秋旅游季最佳", ["芭蕉叶", "烤肉", "野菜", "糯米饭"], ["景颇绿叶宴", "Jingpo green leaf banquet"])
  ], "自治州"),
  makeCity("yunnan-nujiang", "怒江傈僳族自治州", [
    food("yunnan-nujiang-qiyouji", "漆油鸡", "Lisu Lacquer Oil Chicken", "民族菜", "油香浓郁、鸡肉鲜嫩、汤汁温润", "以漆油和土鸡炖煮，汤味醇厚，带有独特植物油香，是怒江傈僳族地区极具代表性的滋补菜", "漆油鸡与怒江峡谷傈僳族传统和漆树资源相关，常在节庆、产后调养和待客餐桌中出现。", "秋冬最佳，热汤最温润", ["土鸡", "漆油", "姜", "盐"], ["怒江漆油鸡", "Lisu lacquer oil chicken"]),
    food("yunnan-nujiang-shiban-baba", "石板粑粑", "Stone-Griddle Flatbread", "面点", "外焦内软、麦香朴实、炭火味足", "以面团放在石板上烙烤，外皮焦香，内里柔软，是怒江峡谷村寨和户外餐桌常见主食", "石板粑粑源于峡谷地区就地取材的烹饪方式，石板保温均匀，也承载山地生活的朴素智慧。", "四季皆宜，山地旅行和热食最香", ["面粉", "清水", "盐", "植物油"], ["怒江石板粑粑", "stone griddle flatbread"]),
    food("yunnan-nujiang-shouzhuafan", "手抓饭", "Nujiang Hand-Grasped Rice", "民族米食", "米饭软糯、配菜丰富、共享感强", "以米饭或糯米饭搭配烤肉、腊味、野菜和蘸水，围坐手抓分享，是怒江多民族聚餐中的常见形式", "手抓饭与怒江峡谷民族待客和节庆聚餐相关，餐食形式强调亲近和分享，也适应山地生活场景。", "四季皆宜，节庆和家宴最常见", ["米饭", "烤肉", "野菜", "蘸水"], ["怒江手抓饭", "Nujiang hand grasped rice"]),
    food("yunnan-nujiang-piparou", "怒江琵琶肉", "Nujiang Pipa Pork", "腌腊肉", "肉香浓郁、熟成醇厚、咸鲜耐嚼", "以整猪或大块猪肉经腌制、风干和特殊整形保存，形似琵琶，切片蒸煮或炒食，是怒江传统肉食", "琵琶肉与峡谷地区冬季储肉和节庆待客传统相关，保存方式独特，承载傈僳族等民族生活经验。", "冬春最佳，年节前后最有风味", ["猪肉", "食盐", "花椒", "香料"], ["怒江琵琶肉", "Nujiang pipa pork"]),
    food("yunnan-nujiang-xiagu-yecaiyan", "峡谷野菜宴", "Nujiang Gorge Wild Greens Banquet", "山野宴", "野菜清香、菜式朴实、山地味浓", "以怒江峡谷野菜、菌类、竹笋和腊味组合成宴，清炒、凉拌、炖汤皆有，突出高山峡谷自然物产", "峡谷野菜宴依托怒江丰富垂直生态和民族采食传统，农家餐馆把季节性山野食材整理成待客宴席。", "春夏最佳，野菜鲜嫩时最丰富", ["野菜", "菌菇", "竹笋", "腊肉"], ["峡谷野菜宴", "Nujiang gorge wild greens banquet"])
  ], "自治州"),
  makeCity("yunnan-diqing", "迪庆藏族自治州", [
    food("yunnan-diqing-suyoucha", "酥油茶", "Butter Tea", "藏式饮品", "咸香醇厚、奶香突出、热量充足", "以砖茶、酥油、盐和水打制，入口温热厚润，常与糌粑、青稞饼和牦牛肉搭配，是迪庆藏区日常饮食核心", "酥油茶适应高海拔寒冷环境和牧区生活，既能补充热量，也承载藏族待客礼仪。", "秋冬最佳，高原清晨热饮最舒服", ["砖茶", "酥油", "盐", "清水"], ["迪庆酥油茶", "butter tea"]),
    food("yunnan-diqing-zanba", "糌粑", "Tsampa", "藏式主食", "青稞麦香、口感扎实、耐饱便携", "以炒熟青稞面与酥油茶、酥油或糖拌食，简单耐饱，是迪庆藏区牧民和家庭日常主食", "糌粑是藏族饮食中最基础的食物之一，适合高原生活和游牧迁徙，也常在节庆礼仪中出现。", "四季皆宜，高原旅行时最实用", ["青稞面", "酥油茶", "酥油", "白糖"], ["迪庆糌粑", "tsampa"]),
    food("yunnan-diqing-yak-huoguo", "牦牛肉火锅", "Yak Meat Hot Pot", "火锅", "肉香浓郁、汤味醇厚、暖身耐吃", "以牦牛肉、牦牛骨汤、土豆、萝卜和菌菇同煮，肉质紧实，汤锅热气充足，是迪庆高原聚餐代表", "牦牛肉火锅与迪庆牧业、寒冷高原气候和藏式待客传统相关，热汤肉食是旅人和本地家庭都喜爱的选择。", "秋冬最佳，高原夜晚热食最舒服", ["牦牛肉", "牦牛骨汤", "土豆", "萝卜"], ["迪庆牦牛肉火锅", "yak meat hot pot"]),
    food("yunnan-diqing-qingkejiu", "青稞酒", "Highland Barley Wine", "酒饮", "酒香清冽、谷物回甜、入口温和", "以青稞发酵酿成，酒体清冽，常在节庆、婚礼和亲友聚会中饮用，是迪庆藏区重要酒饮", "青稞酒与藏区青稞种植、节庆礼俗和待客文化相关，敬酒常承载祝福与尊重。", "节庆和冬季聚会最常见", ["青稞", "酒曲", "清水", "谷物"], ["迪庆青稞酒", "highland barley wine"]),
    food("yunnan-diqing-songrong-dunji", "松茸炖鸡", "Matsutake Chicken Stew", "山珍汤", "菌香清雅、鸡汤鲜甜、滋味温润", "以迪庆松茸和土鸡慢炖，松茸香气融入鸡汤，汤味清鲜，是高原山珍与家常炖汤结合的代表", "迪庆松茸因高原森林生态和品质而闻名，松茸炖鸡把珍贵菌类转化为适合宴席和游客品尝的汤菜。", "夏秋最佳，松茸采摘季最香", ["松茸", "土鸡", "姜", "高汤"], ["迪庆松茸炖鸡", "matsutake chicken stew"])
  ], "自治州")
]
