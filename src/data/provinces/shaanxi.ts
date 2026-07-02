import type { CityFood, Food } from "../types"

const province = "陕西"
const provinceId = "shaanxi"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。陕西饮食深受关中平原、秦岭南北、黄土高原、丝路商贸、农耕物产和市井小吃传统影响，形成了面食筋道、汤味厚实、酸香醒胃、肉香浓郁、调味直接而有层次的风格。许多菜点看似朴素，却在面团醒发、汤底熬煮、油泼辣子、香醋调味、肉料卤煮和杂粮利用中体现经验。它既能出现在早餐摊、老字号、夜市和家庭饭桌，也常进入节庆待客和旅行餐桌。对第一次认识${city}的人来说，这道美食不仅是一份饱腹食物，也是一条理解陕西城市性格、地方物产和民间烟火气的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地理位置、农耕物产、集市贸易和家庭烹饪传统密切相关。${seed.history}经过面馆、小吃摊、老字号、乡镇集市和家庭厨房的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同师傅和不同季节中的细微变化。`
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
    foods: foods.map((item) => makeFood(id, city, item))
  }
}

export const shaanxi: CityFood[] = [
  makeCity("shaanxi-xian", "西安市", [
    food("shaanxi-xian-roujiamo", "肉夹馍", "Roujiamo", "小吃", "馍香酥韧、肉香浓郁、咸香多汁", "以白吉馍夹入腊汁肉，馍皮微酥，内里柔韧，肉料经长时间卤煮后肥瘦相间、香气厚重，是西安街头最具辨识度的小吃之一", "肉夹馍与关中面食、腊汁肉卤制和古城集市小吃传统有关，长期在西安街巷和老字号中传播。", "四季皆宜，早餐、午餐和夜市都常见", ["白吉馍", "猪肉", "卤汤", "香料"], ["西安肉夹馍", "Xi'an roujiamo"]),
    food("shaanxi-xian-yangrou-paomo", "羊肉泡馍", "Yangrou Paomo", "汤食", "汤浓肉香、馍筋耐嚼、暖身厚实", "以羊肉汤、熟羊肉和手掰馍同煮，汤味醇厚，馍粒吸收肉汤后饱满耐嚼，是西安传统清真饮食和冬季热食中的代表", "羊肉泡馍与西安回坊饮食、牛羊肉汤食和关中馍食传统密切相关，形成了讲究掰馍、煮馍和调味的完整吃法。", "秋冬最佳，寒冷天气和正餐场景更适合", ["羊肉", "馍", "羊骨汤", "粉丝"], ["西安羊肉泡馍", "Yangrou paomo"]),
    food("shaanxi-xian-liangpi", "凉皮", "Liangpi", "小吃", "酸辣清爽、筋道滑润、蒜香明显", "以米皮或面皮配辣椒油、香醋、蒜水、黄瓜丝和面筋拌食，入口爽滑开胃，是西安小吃中非常大众化的代表", "凉皮在关中地区流行已久，与夏季冷食、面粉加工和街头小吃经营有关，逐渐成为陕西风味外传最广的品类之一。", "春夏最佳，炎热天气冷拌最清爽", ["面皮", "面筋", "辣椒油", "香醋"], ["西安凉皮", "Xi'an liangpi"]),
    food("shaanxi-xian-biangbiangmian", "biangbiang面", "Biangbiang Noodles", "面食", "面宽筋道、油香辣香、酸香开胃", "以宽厚手工面条配油泼辣子、臊子、青菜和香醋，面条宽大有嚼劲，调味浓烈直接，是西安面食文化中很有视觉和口感冲击力的一碗面", "biangbiang面源于关中民间宽面传统，因字形、叫法和油泼吃法而广为传播，逐渐成为西安面食符号。", "四季皆宜，午餐和晚餐最常见", ["面粉", "辣椒油", "臊子", "青菜"], ["西安biangbiang面", "Biangbiang noodles"]),
    food("shaanxi-xian-huluji", "葫芦鸡", "Hulu Chicken", "名菜", "皮酥肉嫩、香味浓郁、形整色亮", "以整鸡经煮、蒸、炸等工序制成，外皮金黄酥香，鸡肉细嫩入味，是西安传统宴席菜和陕菜代表之一", "葫芦鸡相传与唐代长安饮食有关，后经西安餐饮业整理传承，成为陕菜体系中很有代表性的整鸡菜。", "四季皆宜，宴席和家庭聚餐更常见", ["整鸡", "花椒", "葱姜", "食用油"], ["西安葫芦鸡", "Hulu chicken"]),
    food("shaanxi-xian-zenggao", "甑糕", "Zenggao", "甜点", "糯香软甜、枣香浓郁、层次绵密", "以糯米、红枣或蜜枣在甑中长时间蒸制，米粒软糯，枣香渗入米层，是西安早点摊和传统甜食中的经典", "甑糕与关中蒸制米食和节令甜食传统相关，在西安街头早餐和老城小吃中长期保留。", "四季皆宜，清晨热食最有风味", ["糯米", "红枣", "蜜枣", "红豆"], ["西安甑糕", "Xi'an zenggao"]),
    food("shaanxi-xian-saozi-mian", "臊子面", "Saozi Noodles", "面食", "酸香鲜辣、汤宽面细、臊子丰富", "以细面配酸汤、肉臊子、豆腐、黄花菜、木耳和鸡蛋皮，讲究汤味酸香明亮，是西安及关中地区常见的传统面食", "臊子面与关中乡村宴席和节令待客习俗联系紧密，常在婚丧嫁娶和家庭聚会中出现。", "四季皆宜，节庆和家庭聚餐更常见", ["面条", "肉臊子", "香醋", "豆腐"], ["西安臊子面", "Saozi noodles"]),
    food("shaanxi-xian-guantangbao", "灌汤包", "Soup Dumplings", "面点", "皮薄汤足、肉馅鲜香、入口丰润", "以薄皮包入肉馅和皮冻，蒸熟后汤汁充盈，常配香醋食用，是西安清真小吃和老城面点中受欢迎的品类", "西安灌汤包与回坊面点、蒸制小吃和城市早点传统有关，长期在老字号和街巷小店中流行。", "四季皆宜，早餐和午餐最常见", ["面粉", "牛羊肉馅", "皮冻", "香醋"], ["西安灌汤包", "Xi'an soup dumplings"]),
    food("shaanxi-xian-suantang-shuijiao", "酸汤水饺", "Sour Soup Dumplings", "面食", "酸辣鲜香、汤味开胃、饺馅饱满", "以水饺配酸汤、辣椒油、香菜和虾皮，汤味酸辣醒胃，饺子热乎饱满，是西安街头和家庭餐桌上很受欢迎的热食", "酸汤水饺与关中香醋调味和北方面食传统结合，逐渐形成西安小吃中鲜明的酸辣风格。", "秋冬最佳，寒冷天气热汤最舒服", ["饺子皮", "肉馅", "香醋", "辣椒油"], ["西安酸汤水饺", "sour soup dumplings"]),
    food("shaanxi-xian-jinggao", "镜糕", "Mirror Cake", "甜点", "软糯香甜、小巧温润、果香明显", "以糯米粉蒸成小圆糕，蘸糖、芝麻、玫瑰酱或果酱食用，造型小巧，是西安街头很有童年记忆的传统甜点", "镜糕与西安街头流动摊贩和蒸制甜食传统相关，因形似小镜而得名，长期出现在庙会和夜市中。", "四季皆宜，庙会和夜市场景更常见", ["糯米粉", "白糖", "芝麻", "玫瑰酱"], ["西安镜糕", "Xi'an mirror cake"])
  ]),
  makeCity("shaanxi-tongchuan", "铜川市", [
    food("shaanxi-tongchuan-xiantangmian", "咸汤面", "Salted Soup Noodles", "面食", "咸香热乎、面条筋道、汤味浓厚", "以热汤、细面、调料和油香搭配而成，入口咸香暖胃，是铜川早餐和日常面馆中很有地方感的面食", "咸汤面与铜川城镇早点、关中面食和矿区生活节奏有关，适合清晨快速补充热量。", "秋冬最佳，清晨热食更暖身", ["面条", "高汤", "辣椒油", "葱花"], ["铜川咸汤面", "Tongchuan salted soup noodles"]),
    food("shaanxi-tongchuan-wowomian", "窝窝面", "Wowo Noodles", "面食", "面形小巧、汤味鲜香、口感筋滑", "将面团制成小窝形状，配汤汁、臊子和蔬菜食用，面粒能挂住汤味，是铜川具有辨识度的传统面食", "窝窝面与耀州一带民间面食技法有关，小巧面形适合吸收汤汁，逐渐成为地方小吃代表。", "四季皆宜，午餐和晚餐都适合", ["面粉", "臊子", "高汤", "青菜"], ["铜川窝窝面", "Wowo noodles"]),
    food("shaanxi-tongchuan-xuehuatang", "耀州雪花糖", "Yaozhou Snowflake Candy", "甜点", "酥脆香甜、芝麻香浓、入口松散", "以糖浆、芝麻和坚果类食材制成，口感酥松香甜，是耀州传统糕点和伴手礼中很有代表性的一种", "耀州雪花糖与铜川耀州糕点制作和节庆礼品传统有关，常在年节和走亲访友时出现。", "秋冬最佳，年节礼品场景常见", ["麦芽糖", "芝麻", "花生", "白糖"], ["耀州雪花糖", "Yaozhou snowflake candy"]),
    food("shaanxi-tongchuan-dadaomian", "铜川大刀面", "Tongchuan Wide Knife Noodles", "面食", "面宽筋道、麦香明显、汤臊浓郁", "以宽面条配臊子或汤汁食用，面条厚实有嚼劲，适合表现关中北部面食的豪爽和耐饱感", "大刀面源于民间手工切面传统，宽厚面形体现当地面食重筋道和分量的特点。", "四季皆宜，午餐正餐最常见", ["面粉", "肉臊子", "香醋", "辣椒油"], ["铜川大刀面", "Tongchuan wide knife noodles"]),
    food("shaanxi-tongchuan-yijun-hetao-yan", "宜君核桃宴", "Yijun Walnut Banquet", "特产宴", "坚果香浓、做法多样、乡土气息足", "以宜君核桃入菜，可做点心、凉菜、甜品和炖品，突出当地山地农产品香气，是铜川农特产餐桌表达", "宜君核桃依托山区种植和农产品加工传统，核桃宴是地方物产进入餐饮和旅游场景后的延伸。", "秋季最佳，核桃成熟季风味更突出", ["核桃", "蜂蜜", "面粉", "鸡肉"], ["宜君核桃宴", "Yijun walnut banquet"])
  ]),
  makeCity("shaanxi-baoji", "宝鸡市", [
    food("shaanxi-baoji-qishan-saozi-mian", "岐山臊子面", "Qishan Saozi Noodles", "面食", "酸辣鲜香、薄筋光亮、汤宽味足", "以细长面条、酸汤和红亮肉臊子为核心，配豆腐、鸡蛋皮、黄花菜等，汤味酸香，是宝鸡最具代表性的面食", "岐山臊子面与西府宴席和乡村礼俗关系密切，常被视作关中面食中最有仪式感的一类。", "四季皆宜，节庆和宴席最常见", ["面条", "肉臊子", "香醋", "豆腐"], ["岐山臊子面", "Qishan saozi noodles"]),
    food("shaanxi-baoji-ganmianpi", "擀面皮", "Rolled Cold Noodles", "小吃", "筋道酸辣、油香浓、爽口开胃", "以面浆蒸制后切条，拌辣椒油、香醋、蒜水和面筋，口感比普通凉皮更厚实筋道，是宝鸡街头名小吃", "擀面皮在宝鸡和西府地区流行已久，源于面粉加工和冷拌小吃传统，后来成为陕西名小吃。", "春夏最佳，冷拌食用最清爽", ["面皮", "面筋", "辣椒油", "香醋"], ["宝鸡擀面皮", "Baoji rolled cold noodles"]),
    food("shaanxi-baoji-douhua-paomo", "豆花泡馍", "Tofu Pudding Paomo", "汤食", "豆香柔和、馍香耐嚼、汤味温润", "以豆花、馍块、汤汁和调料组合，豆花细嫩，馍吸汤入味，常作为宝鸡早餐和街头热食", "豆花泡馍融合西府豆制品、馍食和早点文化，是宝鸡日常饮食中亲切的一碗。", "四季皆宜，早餐最常见", ["豆花", "馍", "高汤", "辣椒油"], ["宝鸡豆花泡馍", "Tofu pudding paomo"]),
    food("shaanxi-baoji-che-mian", "宝鸡扯面", "Baoji Pulled Noodles", "面食", "面条筋韧、油香酸辣、分量扎实", "以手工扯出的宽面条配臊子、油泼辣子和香醋，面条有嚼劲，调味直接，是宝鸡面馆常见主食", "扯面源于关中手工面传统，宝鸡版本强调面条筋道和西府酸香调味。", "四季皆宜，午餐和晚餐最适合", ["面粉", "辣椒油", "香醋", "臊子"], ["宝鸡扯面", "Baoji pulled noodles"]),
    food("shaanxi-baoji-xifu-cufen", "西府醋粉", "Xifu Vinegar Jelly", "小吃", "酸香清爽、滑嫩开胃、醋香突出", "以制醋后的淀粉或谷物浆制成粉状食品，拌香醋、辣椒油和蒜汁，酸香醒胃，是西府地区独特的小吃", "西府醋粉与宝鸡制醋传统和民间节俭利用经验有关，是地方风味很强的小吃。", "春夏最佳，凉拌最开胃", ["醋粉", "香醋", "辣椒油", "蒜汁"], ["西府醋粉", "Xifu vinegar jelly"])
  ]),
  makeCity("shaanxi-xianyang", "咸阳市", [
    food("shaanxi-xianyang-qianxian-guokui", "乾县锅盔", "Qianxian Guokui", "面点", "麦香浓、外脆内韧、耐存放", "以厚实面饼烙烤而成，个头较大，口感干香耐嚼，可夹菜夹肉，也可直接食用，是咸阳乾县传统面点", "乾县锅盔与关中粮食生产和旅途干粮传统有关，因耐储存、耐携带而长期流行。", "四季皆宜，旅途和早餐都适合", ["面粉", "芝麻", "酵面", "食盐"], ["乾县锅盔", "Qianxian guokui"]),
    food("shaanxi-xianyang-qianxian-doufunao", "乾县豆腐脑", "Qianxian Tofu Pudding", "早点", "豆香细嫩、汤味鲜香、口感温润", "以嫩豆腐脑配卤汁、辣椒油、香菜和调料，入口柔滑，常与锅盔搭配，是乾县早点中很有代表性的一组", "乾县豆腐脑与当地早点摊和豆制品制作传统有关，常和锅盔共同构成地方早餐记忆。", "四季皆宜，清晨热食最常见", ["黄豆", "卤汁", "辣椒油", "香菜"], ["乾县豆腐脑", "Qianxian tofu pudding"]),
    food("shaanxi-xianyang-binzhou-yumian", "彬州御面", "Binzhou Imperial Noodles", "面食", "柔韧细滑、清爽筋道、酸香适口", "以面粉或淀粉制作成透明或半透明面条，凉拌或热食皆可，口感细滑，是彬州很有地方名气的传统面食", "彬州御面有地方传说和民间手工制作传统，后在咸阳地区餐饮中延续。", "春夏最佳，凉拌最清爽", ["面粉", "淀粉", "香醋", "辣椒油"], ["彬州御面", "Binzhou imperial noodles"]),
    food("shaanxi-xianyang-sanyuan-liaohuatang", "三原蓼花糖", "Sanyuan Liaohua Candy", "甜点", "香甜酥脆、入口松化、芝麻香浓", "以麦芽糖、芝麻和膨化谷物制成，外形轻巧，甜香酥松，是三原传统糕点和年节伴手礼", "三原蓼花糖与关中糕点制作和节令礼品传统相关，常在春节和走亲访友时出现。", "秋冬最佳，年节礼盒场景常见", ["麦芽糖", "芝麻", "糯米", "白糖"], ["三原蓼花糖", "Sanyuan liaohua candy"]),
    food("shaanxi-xianyang-huitongmian", "咸阳汇通面", "Xianyang Huitong Noodles", "面食", "面条筋道、汤臊浓香、酸辣开胃", "以手工面配臊子、辣椒油、香醋和汤汁，味道浓而不腻，是咸阳本地面馆中很有城市特色的一碗面", "汇通面与咸阳街巷面馆和关中面食传统有关，体现当地人对酸香、油香和筋道面的偏爱。", "四季皆宜，午餐和晚餐最常见", ["面条", "肉臊子", "香醋", "辣椒油"], ["咸阳汇通面", "Xianyang Huitong noodles"])
  ]),
  makeCity("shaanxi-weinan", "渭南市", [
    food("shaanxi-weinan-tongguan-roujiamo", "潼关肉夹馍", "Tongguan Roujiamo", "小吃", "馍酥层多、肉香浓郁、入口酥润", "以千层酥馍夹入卤肉，馍皮层次分明、酥香掉渣，肉料咸香多汁，是渭南潼关最有名的地方小吃", "潼关肉夹馍依托古关隘交通和地方小吃经营发展，区别于白吉馍版本，形成酥馍夹肉特色。", "四季皆宜，街头小吃和正餐都常见", ["酥馍", "猪肉", "卤汤", "香料"], ["潼关肉夹馍", "Tongguan roujiamo"]),
    food("shaanxi-weinan-shuipen-yangrou", "蒲城水盆羊肉", "Pucheng Shuipen Mutton", "汤食", "汤清肉香、暖身鲜美、馍香搭配", "以羊肉、羊骨汤和调料制成，常配月牙饼或锅盔食用，汤鲜肉嫩，是蒲城及渭南一带传统热汤肉食", "水盆羊肉与关中东府羊肉汤食和集市饮食传统相关，长期是当地人喜爱的正餐。", "秋冬最佳，清晨和午餐更常见", ["羊肉", "羊骨汤", "月牙饼", "葱花"], ["蒲城水盆羊肉", "Pucheng shuipen mutton"]),
    food("shaanxi-weinan-fuping-shibingyan", "富平柿饼宴", "Fuping Persimmon Banquet", "特产宴", "果香甜润、做法多样、地方感强", "以富平柿饼入菜或制成甜品、点心和配菜，突出柿霜甜香和果肉绵润，是渭南农特产餐饮表达", "富平柿饼依托当地柿子种植和加工传统，近年来常与农旅和伴手礼结合。", "秋冬最佳，柿饼上市季风味最佳", ["柿饼", "蜂蜜", "糯米", "核桃"], ["富平柿饼宴", "Fuping persimmon banquet"]),
    food("shaanxi-weinan-shichen-baozi", "渭南时辰包子", "Weinan Shichen Baozi", "面点", "皮软馅香、汤汁丰润、咸鲜适口", "以发面包入肉馅或素馅蒸制，讲究出笼时间和趁热食用，是渭南传统早点和大众面点", "时辰包子与渭南街头早点和关中蒸制面食传统有关，体现当地人对热包子和日常实惠餐食的偏爱。", "四季皆宜，早餐最常见", ["面粉", "猪肉馅", "葱姜", "酱油"], ["渭南时辰包子", "Weinan shichen baozi"]),
    food("shaanxi-weinan-heyang-xuemian", "合阳踅面", "Heyang Xuemian", "面食", "面片柔韧、酸辣鲜香、谷物味足", "多以荞麦或杂粮面制作，配汤汁、辣椒油和香醋食用，口感独特，是合阳很有地方特色的传统面食", "合阳踅面与当地杂粮种植和民间小吃传统相关，制作方式带有鲜明地域辨识度。", "四季皆宜，午餐和集市小吃场景常见", ["荞麦面", "香醋", "辣椒油", "葱花"], ["合阳踅面", "Heyang xuemian"])
  ]),
  makeCity("shaanxi-yanan", "延安市", [
    food("shaanxi-yanan-yangyu-caca", "延安洋芋擦擦", "Yan'an Potato Caca", "小吃", "土豆香浓、口感松散、家常味足", "将土豆擦丝拌面粉蒸熟，再炒或拌食，口感朴素耐饱，是陕北家庭和小吃店中常见的土豆主食", "洋芋擦擦与陕北土豆种植和家常蒸食传统有关，是物产与节俭烹饪结合的代表。", "四季皆宜，秋冬土豆风味更足", ["土豆", "面粉", "葱花", "辣椒"], ["延安洋芋擦擦", "Yan'an potato caca"]),
    food("shaanxi-yanan-zichang-jianbing", "子长煎饼", "Zichang Jianbing", "小吃", "薄韧柔软、酸辣爽口、蘸汁鲜香", "以荞麦或杂粮面摊成薄饼，卷菜或蘸汤汁食用，口感柔韧，是子长和延安地区很有名的小吃", "子长煎饼与陕北杂粮饮食和集市小吃传统相关，适合冷食、热食和蘸汁多种吃法。", "四季皆宜，春夏凉食更清爽", ["荞麦面", "面粉", "蒜汁", "辣椒油"], ["子长煎饼", "Zichang jianbing"]),
    food("shaanxi-yanan-huangmi-momo", "黄米馍馍", "Yellow Millet Momo", "面点", "米香酸甜、口感软糯、饱腹感强", "以黄米面发酵后包馅或直接蒸制，带有谷物酸香和软糯口感，是延安及陕北地区传统杂粮面点", "黄米馍馍依托陕北糜子、黍子等杂粮种植和发酵面食经验，常见于节庆和家庭餐桌。", "秋冬最佳，热蒸食用更香", ["黄米面", "红枣", "红豆", "酵面"], ["延安黄米馍馍", "yellow millet momo"]),
    food("shaanxi-yanan-yangzasui", "延安羊杂碎", "Yan'an Lamb Offal Soup", "汤食", "汤味浓厚、羊香明显、辣香暖身", "以羊杂、粉条、辣椒油和香菜煮成热汤，味道厚重，适合陕北寒冷天气，是延安街头常见的热食", "羊杂碎与陕北牧养、集市饮食和冬季御寒需求有关，长期在小馆和早市中流行。", "秋冬最佳，清晨热汤最暖身", ["羊杂", "粉条", "辣椒油", "香菜"], ["延安羊杂碎", "Yan'an lamb offal soup"]),
    food("shaanxi-yanan-minjie", "陕北抿节", "Northern Shaanxi Minjie", "面食", "面粒筋滑、汤臊鲜香、杂粮味浓", "将杂粮面团通过抿床压成短小面节，配汤臊、酸菜或调料食用，是陕北传统家常面食", "抿节与陕北杂粮种植和家庭面食器具相关，体现当地人把粗粮做细、做耐吃的经验。", "四季皆宜，家庭午餐最常见", ["杂粮面", "高汤", "酸菜", "肉臊子"], ["陕北抿节", "Northern Shaanxi minjie"])
  ]),
  makeCity("shaanxi-hanzhong", "汉中市", [
    food("shaanxi-hanzhong-re-mipi", "汉中热米皮", "Hanzhong Hot Rice Noodles", "小吃", "米香柔韧、热拌酸辣、口感顺滑", "以大米浆蒸制成皮，切条后热拌辣椒油、香醋和豆芽，口感柔韧，米香明显，是汉中最具代表性的小吃", "汉中热米皮与汉中稻米物产和早餐小吃传统相关，区别于关中面皮，更突出米香和热拌口感。", "四季皆宜，早餐最常见", ["米皮", "豆芽", "辣椒油", "香醋"], ["汉中热米皮", "Hanzhong hot rice noodles"]),
    food("shaanxi-hanzhong-caidoufu", "菜豆腐", "Vegetable Tofu Soup", "汤食", "豆香清鲜、汤味温润、酸香开胃", "以豆腐、浆水或酸汤、青菜同煮，口感清爽柔和，常与米饭或面食搭配，是汉中日常家常风味", "菜豆腐与汉中豆制品、浆水酸味和秦巴山区家常饮食相关，长期出现在家庭餐桌。", "春夏最佳，清爽酸香更开胃", ["豆腐", "青菜", "浆水", "葱花"], ["汉中菜豆腐", "vegetable tofu soup"]),
    food("shaanxi-hanzhong-jiangshui-mian", "浆水面", "Jiangshui Noodles", "面食", "酸香清爽、面条筋道、汤味开胃", "以发酵浆水做汤，配面条、芹菜或青菜，酸香轻盈，是汉中夏季和家常餐桌上很受欢迎的面食", "浆水面与秦巴地区发酵酸汤和家常面食传统有关，适合湿热季节开胃消暑。", "夏季最佳，冷食或温食都清爽", ["面条", "浆水", "芹菜", "辣椒油"], ["汉中浆水面", "Jiangshui noodles"]),
    food("shaanxi-hanzhong-ningqiang-hetaomo", "宁强核桃馍", "Ningqiang Walnut Bread", "面点", "核桃香浓、外酥内软、麦香明显", "以面粉和核桃仁制作烤馍，香气浓郁，便于携带，是宁强传统面点和汉中特色伴手礼", "宁强核桃馍依托秦巴山区核桃物产和烤制面点传统，长期作为地方点心保存。", "四季皆宜，秋季核桃新鲜时更香", ["面粉", "核桃仁", "芝麻", "菜籽油"], ["宁强核桃馍", "Ningqiang walnut bread"]),
    food("shaanxi-hanzhong-baohe-fish-banquet", "褒河鱼宴", "Baohe Fish Banquet", "鱼鲜", "鱼肉细嫩、汤鲜味美、做法多样", "以褒河鱼类入菜，可清炖、红烧、酸汤或干烧，突出汉中水域物产和秦巴山水风味，是当地宴席菜代表", "褒河鱼宴与汉中河流资源和山水旅游餐饮相关，体现当地不同于关中面食的水产特色。", "春夏秋较佳，鱼鲜供应充足时最适合", ["河鱼", "姜片", "辣椒", "香葱"], ["褒河鱼宴", "Baohe fish banquet"])
  ]),
  makeCity("shaanxi-yulin", "榆林市", [
    food("shaanxi-yulin-yangzasui", "榆林羊杂碎", "Yulin Lamb Offal Soup", "汤食", "汤浓味厚、羊香突出、辣香暖身", "以羊杂、粉条、辣椒油和香菜煮成热汤，味道厚重，适合榆林寒冷干燥气候，是当地早点和夜宵常见热食", "榆林羊杂碎与陕北牧业、集市小吃和冬季御寒饮食相关，长期在街头小馆中流行。", "秋冬最佳，清晨和夜宵最常见", ["羊杂", "粉条", "辣椒油", "香菜"], ["榆林羊杂碎", "Yulin lamb offal soup"]),
    food("shaanxi-yulin-pinsanxian", "拼三鲜", "Yulin Three Delicacies Platter", "宴席菜", "鲜香丰富、汤菜兼备、口感多层", "常以丸子、酥肉、海带、粉条、蔬菜等组合成汤菜，内容丰盛，是榆林传统宴席中很有代表性的菜品", "拼三鲜与陕北宴席菜和待客传统有关，强调丰盛、热闹和多种食材组合。", "四季皆宜，节庆宴席最常见", ["丸子", "酥肉", "粉条", "海带"], ["榆林拼三鲜", "Yulin three delicacies platter"]),
    food("shaanxi-yulin-suide-yangroumian", "绥德羊肉面", "Suide Lamb Noodles", "面食", "羊汤鲜厚、面条筋道、香辣暖身", "以羊肉汤配手工面条，加入羊肉片、辣椒油和香菜，汤热面香，是绥德及榆林地区很有地方性的面食", "绥德羊肉面融合陕北羊肉汤食和手工面传统，适合寒冷地区正餐和早餐。", "秋冬最佳，热汤面更暖身", ["面条", "羊肉", "羊骨汤", "辣椒油"], ["绥德羊肉面", "Suide lamb noodles"]),
    food("shaanxi-yulin-dingbian-lumo", "定边炉馍", "Dingbian Stove Bread", "面点", "麦香浓、外酥内韧、耐存放", "以面粉烤制成厚实馍饼，口感干香耐嚼，可配羊肉汤、杂碎或咸菜，是定边传统主食", "定边炉馍与陕北炉烤面食和旅途干粮传统相关，适合当地干燥气候和耐储存需求。", "四季皆宜，配汤食用最常见", ["面粉", "酵面", "食盐", "芝麻"], ["定边炉馍", "Dingbian stove bread"]),
    food("shaanxi-yulin-zizhou-guoxian", "子洲果馅", "Zizhou Fruit Pastry", "甜点", "枣香甜润、外皮酥软、果馅浓郁", "以面皮包入红枣、果泥或豆沙类馅料烤制，甜香厚实，是子洲传统糕点和榆林伴手礼", "子洲果馅与陕北红枣物产和年节糕点传统有关，常在节庆和走亲访友时出现。", "秋冬最佳，年节礼品场景更常见", ["面粉", "红枣", "红糖", "芝麻"], ["子洲果馅", "Zizhou fruit pastry"])
  ]),
  makeCity("shaanxi-ankang", "安康市", [
    food("shaanxi-ankang-zhengmian", "安康蒸面", "Ankang Steamed Noodles", "面食", "筋道柔韧、酸辣清爽、菜香明显", "以面皮蒸熟切条，拌辣椒油、香醋、蒜汁和豆芽，口感柔韧，是安康街头和早餐摊中非常常见的小吃", "安康蒸面与陕南米面并重的饮食结构和街头小吃传统相关，风味更偏清爽酸辣。", "春夏最佳，凉拌食用最开胃", ["面皮", "豆芽", "辣椒油", "香醋"], ["安康蒸面", "Ankang steamed noodles"]),
    food("shaanxi-ankang-ziyang-zhengpenzi", "紫阳蒸盆子", "Ziyang Steamed Basin", "宴席菜", "汤菜丰盛、肉香浓、食材多样", "以鸡肉、猪蹄、丸子、蛋饺、蔬菜等层层装盆蒸制或炖制，汤味浓厚，是紫阳传统宴席中的重要菜", "紫阳蒸盆子与陕南山地宴席和家庭待客习俗相关，强调丰盛、热闹和共享。", "秋冬最佳，节庆宴席更常见", ["鸡肉", "猪蹄", "丸子", "蛋饺"], ["紫阳蒸盆子", "Ziyang steamed basin"]),
    food("shaanxi-ankang-hanyin-kangkangmo", "汉阴炕炕馍", "Hanyin Kangkang Bread", "面点", "外香内韧、麦香朴实、耐嚼耐放", "以面粉烙烤成馍，口感干香，可配菜、配肉或单独食用，是汉阴传统主食和小吃", "汉阴炕炕馍与陕南家庭炉灶和烙制面食传统有关，适合山地生活中的便携主食。", "四季皆宜，早餐和旅途携带都适合", ["面粉", "酵面", "食盐", "芝麻"], ["汉阴炕炕馍", "Hanyin kangkang bread"]),
    food("shaanxi-ankang-xunyang-badajian", "旬阳八大件", "Xunyang Eight Banquet Dishes", "宴席菜", "咸香丰盛、菜式多样、乡土气息浓", "通常由多道蒸碗、肉菜和地方小吃组成，讲究分量和排场，是旬阳传统宴席文化的代表", "旬阳八大件与陕南乡村宴席和待客礼俗相关，体现当地重热闹、重实惠的餐桌传统。", "四季皆宜，婚宴和节庆最常见", ["猪肉", "丸子", "豆腐", "粉条"], ["旬阳八大件", "Xunyang eight banquet dishes"]),
    food("shaanxi-ankang-langao-larou", "岚皋腊肉", "Langao Cured Pork", "腊味", "烟香浓郁、咸香耐嚼、脂香明显", "以猪肉腌制后熏制或风干，切片可炒菜、蒸食或炖汤，是安康山地饮食中很有代表性的腊味", "岚皋腊肉与秦巴山区冬季腌腊和肉类保存传统有关，长期服务于家庭储备和待客餐桌。", "冬春最佳，腊味成熟后香气更足", ["猪肉", "食盐", "花椒", "柴火烟熏"], ["岚皋腊肉", "Langao cured pork"])
  ]),
  makeCity("shaanxi-shangluo", "商洛市", [
    food("shaanxi-shangluo-hutangmian", "商洛糊汤面", "Shangluo Thick Soup Noodles", "面食", "汤糊温润、面条柔韧、家常味浓", "以面条配较浓稠的汤底、蔬菜和调料，入口热乎柔和，是商洛山区家常面食中的代表", "糊汤面与商洛山地家庭饮食、杂粮面食和冬季热汤传统相关，强调暖胃和耐饱。", "秋冬最佳，热汤面更暖身", ["面条", "高汤", "青菜", "面糊"], ["商洛糊汤面", "Shangluo thick soup noodles"]),
    food("shaanxi-shangluo-shangzhi-rou", "商芝肉", "Shangzhi Pork", "名菜", "肉香浓郁、咸鲜厚重、口感软烂", "以猪肉经腌制、蒸制或炖制而成，味道厚重，常见于商洛传统宴席和地方餐馆", "商芝肉与商洛乡土宴席和肉菜制作传统有关，体现山区待客餐桌重分量和重滋味的特点。", "秋冬最佳，宴席和家庭聚餐更常见", ["猪肉", "酱油", "葱姜", "香料"], ["商洛商芝肉", "Shangzhi pork"]),
    food("shaanxi-shangluo-zhenan-larou", "镇安腊肉", "Zhenan Cured Pork", "腊味", "烟香浓、咸香足、肉质紧实", "以猪肉腌制熏干，常与蒜苗、辣椒或豆干同炒，也可蒸食，是镇安及商洛山区重要的传统腊味", "镇安腊肉源于秦岭山区冬季腌腊和食材保存经验，长期是家庭年货和待客菜。", "冬春最佳，腊味成熟期最香", ["猪肉", "食盐", "花椒", "烟熏木柴"], ["镇安腊肉", "Zhenan cured pork"]),
    food("shaanxi-shangluo-luonan-doufugan", "洛南豆腐干", "Luonan Dried Tofu", "豆制品", "豆香浓、口感紧实、咸香适口", "以黄豆制成豆腐后压制、卤制或晾制，口感紧实，可凉拌、炒食或作为零食，是洛南地方特产", "洛南豆腐干与当地豆制品加工和集市小吃传统有关，适合保存和携带。", "四季皆宜，凉拌和炒食都常见", ["黄豆", "卤水", "食盐", "香料"], ["洛南豆腐干", "Luonan dried tofu"]),
    food("shaanxi-shangluo-zhashui-yangyu-ciba", "柞水洋芋糍粑", "Zhashui Potato Ciba", "小吃", "软糯筋道、土豆香浓、蘸汁开胃", "以土豆蒸熟捣制成糍粑状，蘸辣椒、蒜汁或酸汤食用，口感软糯，是柞水山区很有地方感的土豆小吃", "洋芋糍粑与秦岭山区土豆种植和家庭捣制食品传统相关，体现山地物产的朴素利用。", "秋冬最佳，新土豆上市后风味更好", ["土豆", "辣椒", "蒜汁", "香醋"], ["柞水洋芋糍粑", "Zhashui potato ciba"])
  ])
]
