import type { CityFood, Food } from "../types"

const province = "甘肃"
const provinceId = "gansu"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。甘肃饮食横跨黄河流域、河西走廊、陇东黄土塬、陇南山地、临夏回族饮食区和甘南藏区，长期受丝路商贸、农牧交错、清真餐饮、杂粮主食和高原物产影响，形成了面食筋道、羊肉鲜香、汤味厚实、酸香醒胃、麦香和谷物香突出的风味。许多食物看似朴素，却在拉面、搓面、蒸煮、炖汤、烤制、发酵和杂粮利用中体现手艺。它既能出现在早市、面馆、夜市和家庭饭桌，也常进入节庆宴席、旅途补给和地方特产餐桌。对第一次认识${city}的人来说，这道美食不仅是一种味道，也是一条理解西北风土、地方物产和城市烟火气的线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地理位置、农牧物产、集市贸易、民族往来和家庭烹饪传统密切相关。${seed.history}经过面馆、小吃摊、清真餐馆、乡镇集市、家庭厨房和旅游餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区和不同师傅手中的细微变化。`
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

export const gansu: CityFood[] = [
  makeCity("gansu-lanzhou", "兰州市", [
    food("gansu-lanzhou-niuroumian", "兰州牛肉面", "Lanzhou Beef Noodles", "面食", "汤清肉香、面条筋道、辣油醇香", "以清汤、牛肉、手工拉面、蒜苗、香菜和红亮辣椒油组成，讲究一清二白三红四绿五黄，是兰州最具城市辨识度的面食", "兰州牛肉面与黄河码头、清真餐饮和手工拉面技艺密切相关，经过街巷面馆和早市文化传播，成为兰州饮食名片。", "四季皆宜，清晨现拉热食最有风味", ["牛肉", "面粉", "牛骨汤", "辣椒油"], ["兰州牛肉面", "Lanzhou beef noodles"]),
    food("gansu-lanzhou-huidouzi", "灰豆子", "Lanzhou Grey Peas Dessert", "甜点", "豆香绵密、甜润温和、口感沙糯", "以麻色豌豆或灰豆慢煮成甜品，豆粒软烂，汤汁浓稠，常在兰州小吃店和夜市中作为温润的传统甜食出现", "灰豆子与兰州民间豆类甜食和夜市小吃传统有关，长期和甜胚子、酿皮等共同构成城市小吃记忆。", "四季皆宜，秋冬温热食用更舒服", ["灰豆", "红枣", "白糖", "清水"], ["兰州灰豆子", "Lanzhou grey peas dessert"]),
    food("gansu-lanzhou-tianpeizi", "甜胚子", "Sweet Fermented Wheat", "甜品", "酒香清甜、麦粒柔韧、清凉解暑", "以莜麦或青稞等谷物发酵制成，带有轻微酒香和甜味，入口清爽，是兰州夏季很受欢迎的传统发酵甜品", "甜胚子源于西北谷物发酵食品传统，兰州街头摊点和小吃店让它成为夏日消暑的代表。", "夏季最佳，冰镇后更清爽", ["莜麦", "酒曲", "白糖", "清水"], ["兰州甜胚子", "sweet fermented wheat"]),
    food("gansu-lanzhou-niangpi", "酿皮", "Liangpi Rice Noodles", "小吃", "酸辣爽滑、蒜香明显、面筋筋道", "以面浆或米浆蒸制成皮，切条后拌辣椒油、香醋、蒜汁和面筋，口感爽滑开胃，是兰州街头常见凉食", "酿皮与西北面粉加工和冷拌小吃传统有关，在兰州夜市、早市和小吃摊中长期流行。", "春夏最佳，凉拌最开胃", ["酿皮", "面筋", "辣椒油", "香醋"], ["兰州酿皮", "Lanzhou liangpi"]),
    food("gansu-lanzhou-shouzhuayangrou", "手抓羊肉", "Hand Grabbed Mutton", "肉食", "羊肉鲜嫩、原味突出、咸香醇厚", "多选用羊肉清煮后切块上桌，蘸椒盐、蒜泥或调料食用，突出羊肉本味，是兰州清真餐饮和西北待客中的代表肉食", "手抓羊肉与甘肃农牧交错地区的羊肉食用传统和清真餐饮习惯有关，常见于聚餐和节庆餐桌。", "秋冬最佳，羊肉肥美时风味更足", ["羊肉", "食盐", "花椒", "蒜泥"], ["兰州手抓羊肉", "hand grabbed mutton"]),
    food("gansu-lanzhou-redongguo", "热冬果", "Hot Winter Pear Dessert", "甜品", "梨香甜润、汤汁温热、清甜舒缓", "以冬果梨加冰糖、红枣或花椒等慢煮，梨肉软润，汤汁清甜，是兰州秋冬季节很有地方感的热甜品", "热冬果依托兰州冬果梨物产和民间煮梨润燥习惯，长期出现在小吃摊和家庭餐桌。", "秋冬最佳，天气干冷时最适合", ["冬果梨", "冰糖", "红枣", "清水"], ["兰州热冬果", "hot winter pear dessert"]),
    food("gansu-lanzhou-jiangshui-mian", "浆水面", "Jiangshui Noodles", "面食", "酸香清爽、面条筋道、汤味开胃", "以发酵浆水作汤，配面条、芹菜、辣椒油和葱花，酸香轻盈，是兰州及陇中地区夏季常见的家常面食", "浆水面与甘肃民间发酵酸汤和面食传统有关，适合炎热季节开胃，也能作为家常便饭。", "夏季最佳，冷食或温食都清爽", ["面条", "浆水", "芹菜", "辣椒油"], ["兰州浆水面", "jiangshui noodles"]),
    food("gansu-lanzhou-kaoyangrou", "兰州烤羊肉", "Lanzhou Grilled Mutton Skewers", "烧烤", "炭香浓郁、肉香鲜嫩、孜然辣香", "以羊肉切块穿串炭烤，撒盐、辣椒面和孜然，外焦里嫩，是兰州夜市、烧烤摊和朋友聚餐中很受欢迎的西北风味", "兰州烤羊肉与西北羊肉食材、夜市经济和清真烧烤传统有关，随城市夜生活发展而广泛流行。", "四季皆宜，夏秋夜市最有氛围", ["羊肉", "孜然", "辣椒面", "食盐"], ["兰州烤羊肉", "Lanzhou grilled mutton skewers"])
  ]),
  makeCity("gansu-jiayuguan", "嘉峪关市", [
    food("gansu-jiayuguan-kaorou", "嘉峪关烤肉", "Jiayuguan Barbecue", "烧烤", "炭香浓、肉质鲜嫩、孜然辣香", "以羊肉、牛肉或鸡肉炭烤，撒孜然和辣椒，烟火气浓，是嘉峪关夜市和旅游餐桌上很有代表性的风味", "嘉峪关烤肉与河西走廊肉食、边塞旅游和夜市餐饮发展有关，适合展现西北豪爽的用餐氛围。", "四季皆宜，夏秋夜市最热闹", ["羊肉", "孜然", "辣椒面", "食盐"], ["嘉峪关烤肉", "Jiayuguan barbecue"]),
    food("gansu-jiayuguan-cuoyuzi", "搓鱼子", "Cuoyuzi Noodles", "面食", "面粒筋道、汤味鲜香、口感扎实", "将面团搓成鱼形小面条，配汤臊、肉丁或蔬菜食用，面形小巧耐嚼，是河西地区很有特色的面食", "搓鱼子源于河西民间手工面食传统，因形似小鱼而得名，适合家庭和面馆制作。", "四季皆宜，午餐和晚餐最常见", ["面粉", "肉臊子", "高汤", "青菜"], ["嘉峪关搓鱼子", "cuoyuzi noodles"]),
    food("gansu-jiayuguan-yangrou-fentang", "羊肉粉汤", "Mutton Vermicelli Soup", "汤食", "汤鲜肉香、粉条柔滑、暖身耐饱", "以羊肉汤、羊肉片和粉条煮成热汤，加入葱花、香菜和辣椒油，适合嘉峪关干冷天气下食用", "羊肉粉汤与河西走廊羊肉食材和集市热汤传统有关，常见于早餐和正餐小馆。", "秋冬最佳，清晨和晚餐更暖身", ["羊肉", "粉条", "羊骨汤", "香菜"], ["嘉峪关羊肉粉汤", "mutton vermicelli soup"]),
    food("gansu-jiayuguan-kaoyangtui", "烤羊腿", "Roasted Lamb Leg", "肉食", "外焦里嫩、肉香浓郁、香料味足", "以整只羊腿腌制后烤制，表面焦香，内部鲜嫩，常用于多人聚餐和旅游宴席，是嘉峪关肉食风味中的硬菜", "烤羊腿与西北牧业肉食和宴席共享传统有关，在旅游城市餐馆中尤其常见。", "秋冬最佳，聚餐和节庆时更常见", ["羊腿", "孜然", "辣椒", "洋葱"], ["嘉峪关烤羊腿", "roasted lamb leg"]),
    food("gansu-jiayuguan-tuozhang", "驼掌风味菜", "Camel Hoof Dish", "地方名菜", "胶质丰润、口感软糯、汤汁浓厚", "以驼掌或仿驼掌风味食材经炖煮、红烧或勾芡成菜，口感软糯厚重，带有河西走廊边塞饮食想象", "驼掌风味菜与丝路驼队、边塞饮食记忆和现代旅游餐饮展示有关，常作为地方特色菜出现。", "秋冬最佳，宴席和旅游餐桌更常见", ["驼掌", "高汤", "葱姜", "香料"], ["嘉峪关驼掌风味菜", "camel hoof dish"])
  ]),
  makeCity("gansu-jinchang", "金昌市", [
    food("gansu-jinchang-yangrou-dianjuanzi", "金昌羊肉垫卷子", "Jinchang Mutton with Rolls", "汤食", "羊汤浓香、卷子吸汁、咸香耐饱", "以羊肉汤炖羊肉，再放入面卷同煮，面卷吸收肉汤后柔韧入味，是金昌很有河西风味的主食菜", "羊肉垫卷子与河西羊肉汤食和面食结合传统有关，适合寒冷地区家庭共享。", "秋冬最佳，热锅上桌最有风味", ["羊肉", "面卷", "羊骨汤", "土豆"], ["金昌羊肉垫卷子", "Jinchang mutton with rolls"]),
    food("gansu-jinchang-yongchang-bulazi", "永昌卜喇子", "Yongchang Bulazi", "杂粮小吃", "松散筋香、土豆味浓、家常朴实", "常以土豆丝或蔬菜拌面粉蒸熟，再炒或拌调料食用，口感松散耐饱，是永昌民间家常小吃", "卜喇子与西北土豆、杂粮和蒸食传统有关，体现河西家庭把普通食材做成主食的经验。", "四季皆宜，秋冬土豆风味更足", ["土豆", "面粉", "葱花", "辣椒"], ["永昌卜喇子", "Yongchang bulazi"]),
    food("gansu-jinchang-shouzhuayangrou", "金昌手抓羊肉", "Jinchang Hand Grabbed Mutton", "肉食", "羊肉鲜嫩、原味突出、咸香醇厚", "多选用本地羊肉清煮后切块，蘸椒盐或蒜泥食用，突出羊肉本味，是金昌聚餐和待客中常见的肉食", "手抓羊肉与河西牧业和清真餐饮传统相关，在金昌餐馆和家庭宴席中都有稳定位置。", "秋冬最佳，羊肉肥美时更香", ["羊肉", "食盐", "花椒", "蒜泥"], ["金昌手抓羊肉", "Jinchang hand grabbed mutton"]),
    food("gansu-jinchang-yangrou-fentang", "永昌羊肉粉汤", "Yongchang Mutton Vermicelli Soup", "汤食", "汤味鲜厚、粉条柔滑、羊香明显", "以羊肉汤、粉条、羊肉片和调料煮成，入口热乎鲜香，是永昌早餐和冬季热食中受欢迎的一碗", "永昌羊肉粉汤与当地羊肉资源和河西热汤小吃传统有关，适合清晨和寒冷天气。", "秋冬最佳，清晨热食最舒服", ["羊肉", "粉条", "羊骨汤", "香菜"], ["永昌羊肉粉汤", "Yongchang mutton vermicelli soup"]),
    food("gansu-jinchang-hexi-mianpian", "河西面片", "Hexi Noodle Slices", "面食", "面片筋滑、汤味鲜香、家常耐饱", "将面团揪成片状下入汤中，配羊肉、土豆、蔬菜或番茄，做法朴素却暖胃耐饱，是金昌常见家常面食", "河西面片源于河西走廊民间面食传统，适合家庭快速制作，也常见于小餐馆。", "四季皆宜，秋冬热汤版更受欢迎", ["面粉", "羊肉汤", "土豆", "青菜"], ["河西面片", "Hexi noodle slices"])
  ]),
  makeCity("gansu-baiyin", "白银市", [
    food("gansu-baiyin-jingyuan-yanggaorou", "靖远羊羔肉", "Jingyuan Lamb", "肉食", "肉质细嫩、膻味轻、汤香清鲜", "以靖远羊羔肉清炖、手抓或红烧，肉质鲜嫩，脂香柔和，是白银最具代表性的地方肉食", "靖远羊羔肉依托当地黄河沿岸和农牧交错地区的养殖传统，长期用于待客和餐馆招牌菜。", "秋冬最佳，清炖和手抓最常见", ["羊羔肉", "食盐", "花椒", "葱姜"], ["靖远羊羔肉", "Jingyuan lamb"]),
    food("gansu-baiyin-suanlanrou", "白银酸烂肉", "Baiyin Sour Braised Pork", "名菜", "酸香开胃、肉质软烂、汤味厚重", "以猪肉或羊肉经酸味调料炖煮，肉质软烂，汤味酸香醒胃，是白银地方餐桌上很有特色的家常菜", "酸烂肉与陇中酸味调料、家庭炖菜和节庆待客传统有关，体现当地重汤味和肉香的吃法。", "秋冬最佳，热炖菜更暖身", ["猪肉", "酸菜", "葱姜", "辣椒"], ["白银酸烂肉", "Baiyin sour braised pork"]),
    food("gansu-baiyin-huining-zaliangfan", "会宁杂粮饭", "Huining Mixed Grain Rice", "主食", "谷物香浓、口感朴实、耐饱健康", "以小米、玉米、豆类、荞麦等杂粮组合蒸煮，口感厚实，是会宁一带体现旱作农业特色的传统主食", "会宁杂粮饭与陇中旱作农业和节俭家常饮食相关，保留了多种杂粮共同入饭的习惯。", "四季皆宜，秋收后杂粮香气更足", ["小米", "玉米", "豆类", "荞麦"], ["会宁杂粮饭", "Huining mixed grain rice"]),
    food("gansu-baiyin-jingtai-niangpi", "景泰酿皮", "Jingtai Liangpi", "小吃", "酸辣爽滑、蒜香明显、口感筋道", "以面浆蒸制成皮，配辣椒油、香醋、蒜汁和面筋凉拌，口感开胃，是景泰及白银常见小吃", "景泰酿皮与西北凉食和面粉加工传统有关，常见于夏季摊点和小吃店。", "春夏最佳，凉拌食用最清爽", ["酿皮", "面筋", "香醋", "辣椒油"], ["景泰酿皮", "Jingtai liangpi"]),
    food("gansu-baiyin-jiangshui-mian", "白银浆水面", "Baiyin Jiangshui Noodles", "面食", "酸香清爽、汤味轻盈、面条筋道", "以发酵浆水配面条、芹菜和辣椒油，酸味温和，适合炎热天气和日常家常饭", "浆水面在陇中地区流行已久，与家庭发酵酸汤和面食传统紧密相关。", "夏季最佳，冷食或温食都开胃", ["面条", "浆水", "芹菜", "辣椒油"], ["白银浆水面", "Baiyin jiangshui noodles"])
  ]),
  makeCity("gansu-tianshui", "天水市", [
    food("gansu-tianshui-guagua", "天水呱呱", "Tianshui Guagua", "小吃", "荞香浓、酸辣爽口、口感绵韧", "多以荞麦淀粉制成，切块后拌辣椒油、香醋、蒜汁和调料，口感绵韧开胃，是天水最具辨识度的小吃之一", "天水呱呱与秦州民间荞麦加工和街头小吃传统相关，常作为早餐或小吃食用。", "四季皆宜，春夏凉拌更清爽", ["荞麦淀粉", "辣椒油", "香醋", "蒜汁"], ["天水呱呱", "Tianshui guagua"]),
    food("gansu-tianshui-jiangshui-mian", "天水浆水面", "Tianshui Jiangshui Noodles", "面食", "酸香清爽、面条筋道、汤味开胃", "以浆水作汤，配手工面条、芹菜和辣椒油，酸香清淡，是天水家庭和小馆夏季常见面食", "天水浆水面与陇东南发酵酸汤和面食传统有关，适合湿热季节开胃消暑。", "夏季最佳，冷食温食都适合", ["面条", "浆水", "芹菜", "辣椒油"], ["天水浆水面", "Tianshui jiangshui noodles"]),
    food("gansu-tianshui-qinan-dusitang", "秦安肚丝汤", "Qin'an Pork Tripe Soup", "汤食", "汤鲜微酸、肚丝脆嫩、胡椒香明显", "以猪肚丝配高汤、胡椒、香醋和葱花制成，汤味鲜香开胃，是秦安及天水一带常见传统汤食", "秦安肚丝汤与地方宴席汤菜和家常调味传统有关，常见于早餐、小馆和宴席收口。", "秋冬最佳，热汤更暖胃", ["猪肚", "高汤", "胡椒", "香醋"], ["秦安肚丝汤", "Qin'an pork tripe soup"]),
    food("gansu-tianshui-mianpi", "天水面皮", "Tianshui Mianpi", "小吃", "筋道爽滑、酸辣开胃、蒜香浓", "以面浆蒸制后切条，配辣椒油、醋、蒜汁和面筋，口感筋道，是天水街头常见的凉拌小吃", "天水面皮与西北面粉加工和凉食传统相关，与呱呱共同构成天水小吃代表。", "春夏最佳，凉拌最爽口", ["面皮", "面筋", "辣椒油", "香醋"], ["天水面皮", "Tianshui mianpi"]),
    food("gansu-tianshui-dalumian", "打卤面", "Tianshui Gravy Noodles", "面食", "卤汁浓香、面条筋道、家常味足", "以手工面条浇上肉丁、鸡蛋、木耳或蔬菜制成的卤汁，味道鲜香厚实，是天水家庭和面馆常见主食", "打卤面与北方面食和家庭浇头面传统有关，在天水形成适合日常餐桌的家常版本。", "四季皆宜，午餐和晚餐最常见", ["面条", "鸡蛋", "木耳", "肉丁"], ["天水打卤面", "Tianshui gravy noodles"])
  ]),
  makeCity("gansu-wuwei", "武威市", [
    food("gansu-wuwei-santao-che", "武威三套车", "Wuwei Three Course Set", "套餐", "面香肉香、茶香清润、搭配完整", "通常由凉州行面、卤肉和茯茶组成，面食、肉食和茶饮搭配成套，是武威最具代表性的地方餐饮组合", "三套车与凉州城镇餐馆、茶食搭配和商旅饮食传统有关，体现河西走廊待客和日常用餐方式。", "四季皆宜，早餐和午餐都常见", ["行面", "卤肉", "茯茶", "香料"], ["武威三套车", "Wuwei three course set"]),
    food("gansu-wuwei-liangzhou-larou", "凉州腊肉", "Liangzhou Cured Pork", "腊味", "咸香浓郁、肉质紧实、脂香明显", "以猪肉腌制后风干或熏制，可切片蒸食、炒菜或配面，带有河西地区肉食保存传统的风味", "凉州腊肉与武威冬季腌腊和家庭储备传统有关，常用于年节和待客餐桌。", "冬春最佳，腊味成熟后香气更足", ["猪肉", "食盐", "花椒", "香料"], ["凉州腊肉", "Liangzhou cured pork"]),
    food("gansu-wuwei-mianpizi", "面皮子", "Wuwei Mianpizi", "小吃", "酸辣爽滑、口感筋道、蒜香开胃", "以面浆蒸制成皮，配辣椒油、香醋、蒜汁和面筋凉拌，是武威街头和集市常见小吃", "面皮子与河西面粉加工和夏季凉食传统有关，常与酿皮、凉面类小吃共同流行。", "春夏最佳，凉拌最清爽", ["面皮", "面筋", "辣椒油", "香醋"], ["武威面皮子", "Wuwei mianpizi"]),
    food("gansu-wuwei-liangzhou-yangrou", "凉州羊肉", "Liangzhou Mutton", "肉食", "肉质鲜嫩、汤香清厚、原味突出", "以当地羊肉清炖、手抓或红烧，肉香浓郁，常出现在武威聚餐和清真餐馆中", "凉州羊肉依托河西牧业和清真餐饮传统，是武威待客和正餐中很重要的食材。", "秋冬最佳，清炖和手抓最常见", ["羊肉", "食盐", "花椒", "葱姜"], ["凉州羊肉", "Liangzhou mutton"]),
    food("gansu-wuwei-mitang-yousanzi", "米汤油馓子", "Rice Soup with Fried Sanzi", "早点", "米汤温润、馓子酥香、口感丰富", "以米汤搭配油炸馓子食用，米汤柔和，馓子酥脆，是武威和凉州地区很有生活气息的早点", "米汤油馓子与河西早餐和面点油炸传统有关，体现当地人对热汤和酥点搭配的偏爱。", "四季皆宜，清晨热食最常见", ["大米", "面粉", "食用油", "芝麻"], ["武威米汤油馓子", "rice soup with fried sanzi"])
  ]),
  makeCity("gansu-zhangye", "张掖市", [
    food("gansu-zhangye-cuoyuzi", "张掖搓鱼子", "Zhangye Cuoyuzi Noodles", "面食", "面粒筋道、汤臊鲜香、口感扎实", "将面团搓成小鱼形状，配肉臊、汤汁或炒制食用，面粒挂汁耐嚼，是张掖很有代表性的河西面食", "搓鱼子与张掖民间手工面食传统相关，适合家庭制作和小馆经营。", "四季皆宜，午餐和晚餐最常见", ["面粉", "肉臊子", "高汤", "青菜"], ["张掖搓鱼子", "Zhangye cuoyuzi noodles"]),
    food("gansu-zhangye-niurou-xiaofan", "牛肉小饭", "Beef Xiaofan Soup", "汤食", "汤鲜饭粒滑、牛肉香浓、胡椒味足", "以细小面丁或饭粒状面食配牛肉汤、牛肉丁和胡椒调味，入口热乎鲜香，是张掖早餐和小吃中的代表", "牛肉小饭与张掖清真餐饮和河西早餐传统有关，因面粒细小、汤味鲜香而受欢迎。", "秋冬最佳，清晨热食最舒服", ["牛肉", "面丁", "牛骨汤", "胡椒"], ["张掖牛肉小饭", "beef xiaofan soup"]),
    food("gansu-zhangye-chaopaozhang", "炒炮仗", "Fried Paozhang Noodles", "面食", "面节筋道、酱香浓郁、炒香明显", "将短面节煮熟后与肉丁、蔬菜、酱汁同炒，形似小炮仗，口感劲道，是张掖和河西地区常见面食", "炒炮仗源于河西手工面食和炒面传统，适合表现面食与肉菜同炒的饱腹感。", "四季皆宜，午餐和晚餐最常见", ["面粉", "牛肉丁", "洋葱", "番茄"], ["张掖炒炮仗", "fried paozhang noodles"]),
    food("gansu-zhangye-saomian", "臊面", "Zhangye Sao Noodles", "面食", "汤酸香、臊子鲜美、面条柔韧", "以面条配肉臊子、香醋、蔬菜和汤汁，味道酸香鲜美，是张掖家常面食和宴席面中的常见品类", "臊面与河西和关陇面食传统相通，常用于家庭待客和日常餐桌。", "四季皆宜，节庆和家常饭都常见", ["面条", "肉臊子", "香醋", "豆腐"], ["张掖臊面", "Zhangye sao noodles"]),
    food("gansu-zhangye-ganzhou-niangpi", "甘州酿皮", "Ganzhou Liangpi", "小吃", "酸辣爽滑、蒜香明显、清爽开胃", "以面浆蒸制成皮，配辣椒油、香醋、蒜汁和面筋，是甘州街头小吃中很受欢迎的凉食", "甘州酿皮与张掖面粉加工和河西凉食传统有关，夏季摊点和小吃店最常见。", "春夏最佳，凉拌最爽口", ["酿皮", "面筋", "辣椒油", "香醋"], ["甘州酿皮", "Ganzhou liangpi"])
  ]),
  makeCity("gansu-pingliang", "平凉市", [
    food("gansu-pingliang-hongniu-yan", "平凉红牛宴", "Pingliang Red Cattle Banquet", "宴席菜", "牛肉鲜香、菜式多样、肉质细嫩", "以平凉红牛肉为核心，可做炖牛肉、牛肉汤、酱牛肉和炒菜，突出地方畜牧品牌和宴席表达", "平凉红牛宴依托当地红牛养殖和现代餐饮推广，逐渐成为展示平凉农牧特产的代表餐桌。", "四季皆宜，宴席和商务聚餐常见", ["红牛肉", "牛骨汤", "香料", "蔬菜"], ["平凉红牛宴", "Pingliang red cattle banquet"]),
    food("gansu-pingliang-jingning-shaoji", "静宁烧鸡", "Jingning Roast Chicken", "熟食", "肉香浓郁、皮香肉嫩、卤味厚实", "以整鸡经卤煮或烧制而成，色泽红亮，肉质入味，是静宁传统熟食和伴手礼", "静宁烧鸡与陇东熟食、卤味制作和集市经营传统有关，常用于节庆和待客。", "四季皆宜，节庆和走亲访友时常见", ["鸡肉", "酱油", "花椒", "香料"], ["静宁烧鸡", "Jingning roast chicken"]),
    food("gansu-pingliang-jingchuan-guanguan-zhengmo", "泾川罐罐蒸馍", "Jingchuan Steamed Pot Bread", "面点", "麦香浓、口感暄软、造型朴实", "以面粉发酵后放入罐形器具或模具蒸制，馍香浓郁，适合配汤菜和肉食，是泾川传统面点", "罐罐蒸馍与陇东蒸馍和家庭主食传统有关，体现当地对发面手艺和粮食香气的重视。", "四季皆宜，早餐和正餐配食都适合", ["面粉", "酵面", "清水", "食盐"], ["泾川罐罐蒸馍", "Jingchuan steamed pot bread"]),
    food("gansu-pingliang-zhuanglang-nuanguo", "庄浪暖锅", "Zhuanglang Hot Pot", "锅物", "汤味厚重、食材丰盛、暖身耐吃", "以肉类、丸子、粉条、豆腐和蔬菜同锅炖煮，热气腾腾，是庄浪冬季聚餐和家庭待客中的代表菜", "庄浪暖锅与陇东寒冷季节的围炉聚餐和乡土宴席传统相关，讲究丰盛和共享。", "秋冬最佳，家庭聚餐和节庆最常见", ["猪肉", "丸子", "粉条", "豆腐"], ["庄浪暖锅", "Zhuanglang hot pot"]),
    food("gansu-pingliang-niangpi", "平凉酿皮", "Pingliang Liangpi", "小吃", "酸辣爽滑、口感筋道、蒜香开胃", "以面浆蒸制成皮，配辣椒油、香醋、蒜汁和面筋凉拌，是平凉街头常见小吃", "平凉酿皮与陇东面粉加工和夏季凉食传统有关，小吃摊和市场中很常见。", "春夏最佳，凉拌食用最清爽", ["酿皮", "面筋", "香醋", "辣椒油"], ["平凉酿皮", "Pingliang liangpi"])
  ]),
  makeCity("gansu-jiuquan", "酒泉市", [
    food("gansu-jiuquan-huguo", "酒泉糊锅", "Jiuquan Huguo Soup", "汤食", "汤糊鲜香、食材丰富、暖身耐饱", "以鸡汤或肉汤配粉皮、面筋、肉片、蔬菜等煮成浓稠热汤，是酒泉很有地方特色的早点和夜宵", "酒泉糊锅与肃州城镇小吃和河西早餐传统有关，适合干冷天气下热食。", "秋冬最佳，清晨和夜宵最常见", ["高汤", "粉皮", "面筋", "肉片"], ["酒泉糊锅", "Jiuquan huguo soup"]),
    food("gansu-jiuquan-dunhuang-lvrou-huangmian", "敦煌驴肉黄面", "Dunhuang Donkey Meat Yellow Noodles", "面食", "面条筋道、驴肉鲜香、酱汁浓郁", "以黄色手工面配酱香驴肉，面条细长筋道，驴肉咸香，是敦煌旅游餐桌和酒泉地方面食代表", "驴肉黄面与敦煌商旅往来、驴肉食材和手工面传统相关，因旅游传播而广为人知。", "四季皆宜，午餐和晚餐最常见", ["黄面", "驴肉", "酱汁", "黄瓜"], ["敦煌驴肉黄面", "Dunhuang donkey meat yellow noodles"]),
    food("gansu-jiuquan-suoyang-youbing", "锁阳油饼", "Cynomorium Fried Cake", "面点", "油香麦香、外酥内软、草本气息淡雅", "以面粉、油和锁阳相关风味元素制作成饼，口感香酥，是酒泉沙地特产和面点结合的地方小吃", "锁阳油饼与河西荒漠特产、民间面点和旅游伴手礼开发有关，体现地方物产入食的特点。", "四季皆宜，秋冬热食更香", ["面粉", "食用油", "锁阳", "芝麻"], ["锁阳油饼", "cynomorium fried cake"]),
    food("gansu-jiuquan-guazhou-migua-yan", "瓜州蜜瓜宴", "Guazhou Melon Banquet", "水果特产", "瓜香清甜、汁水充足、做法多样", "以瓜州蜜瓜入菜、入甜品或制作饮品，突出河西瓜果的甜润和清香，是酒泉农特产餐桌表达", "瓜州蜜瓜依托河西光照和昼夜温差形成优良品质，蜜瓜宴是农旅融合后的餐饮呈现。", "夏秋最佳，蜜瓜成熟季最甜", ["蜜瓜", "酸奶", "蜂蜜", "薄荷"], ["瓜州蜜瓜宴", "Guazhou melon banquet"]),
    food("gansu-jiuquan-suzhou-yangrou-fentang", "肃州羊肉粉汤", "Suzhou Mutton Vermicelli Soup", "汤食", "羊汤鲜香、粉条柔滑、暖身耐饱", "以羊肉汤、粉条和羊肉片煮成热汤，加入葱花、香菜和辣椒油，是肃州区常见早餐和热食", "肃州羊肉粉汤与酒泉羊肉食材和河西热汤传统相关，适合清晨补充热量。", "秋冬最佳，清晨热食最舒服", ["羊肉", "粉条", "羊骨汤", "香菜"], ["肃州羊肉粉汤", "Suzhou mutton vermicelli soup"])
  ]),
  makeCity("gansu-qingyang", "庆阳市", [
    food("gansu-qingyang-saozi-mian", "庆阳臊子面", "Qingyang Saozi Noodles", "面食", "酸香鲜辣、汤宽面细、臊子丰富", "以细面配肉臊子、酸汤、豆腐、黄花菜和木耳，汤味明亮，是庆阳及陇东传统面食代表", "庆阳臊子面与陇东乡村宴席和节庆待客传统有关，常在家庭聚会中出现。", "四季皆宜，节庆和家常饭都常见", ["面条", "肉臊子", "香醋", "豆腐"], ["庆阳臊子面", "Qingyang saozi noodles"]),
    food("gansu-qingyang-huanxian-yanggaorou", "环县羊羔肉", "Huanxian Lamb", "肉食", "肉质细嫩、汤味鲜美、羊香自然", "以环县羊羔肉清炖、手抓或红烧，肉香柔和，口感细嫩，是庆阳很有代表性的农牧特产菜", "环县羊羔肉依托当地草场和养殖传统，是陇东待客和餐馆招牌中的重要食材。", "秋冬最佳，清炖和手抓最常见", ["羊羔肉", "食盐", "花椒", "葱姜"], ["环县羊羔肉", "Huanxian lamb"]),
    food("gansu-qingyang-qiaomian-hele", "荞面饸饹", "Buckwheat Hele Noodles", "面食", "荞香浓、面条筋韧、酸辣开胃", "以荞麦面压制成饸饹，配酸汤、辣椒油和臊子，口感筋道，是庆阳杂粮面食中的代表", "荞面饸饹与陇东旱作杂粮和传统压面工具有关，常见于集市和家庭餐桌。", "四季皆宜，秋冬热汤版更受欢迎", ["荞麦面", "酸汤", "辣椒油", "肉臊子"], ["庆阳荞面饸饹", "buckwheat hele noodles"]),
    food("gansu-qingyang-nuanguo", "庆阳暖锅", "Qingyang Hot Pot", "锅物", "汤味厚重、食材丰盛、暖身耐吃", "以肉类、丸子、粉条、豆腐和蔬菜同锅炖煮，热气腾腾，是庆阳冬季家庭和宴席中的共享菜", "庆阳暖锅与陇东寒冷季节的围炉聚餐传统有关，强调丰盛、实在和待客气氛。", "秋冬最佳，家庭聚餐和节庆最常见", ["猪肉", "丸子", "粉条", "豆腐"], ["庆阳暖锅", "Qingyang hot pot"]),
    food("gansu-qingyang-zhenyuan-tangyoubing", "镇原糖油饼", "Zhenyuan Sugar Oil Cake", "甜点", "外酥内软、甜香油润、麦香明显", "以面粉、糖和油烙制或炸制，口感香甜，是镇原民间早点和节庆小吃", "镇原糖油饼与陇东面点和年节甜食传统有关，常见于家庭制作和集市摊点。", "四季皆宜，冬春热食更香", ["面粉", "白糖", "食用油", "芝麻"], ["镇原糖油饼", "Zhenyuan sugar oil cake"])
  ]),
  makeCity("gansu-dingxi", "定西市", [
    food("gansu-dingxi-yangyu-yan", "定西洋芋宴", "Dingxi Potato Banquet", "特产宴", "土豆香浓、做法多样、乡土气息足", "以定西马铃薯制作凉拌、热炒、炖菜、主食和小吃，展示当地洋芋物产和多样吃法", "定西洋芋宴依托当地马铃薯产业和旱作农业传统，是农特产进入餐饮和旅游场景的代表。", "秋冬最佳，新洋芋上市后风味更好", ["马铃薯", "面粉", "辣椒", "牛肉"], ["定西洋芋宴", "Dingxi potato banquet"]),
    food("gansu-dingxi-longxi-larou", "陇西腊肉", "Longxi Cured Pork", "腊味", "咸香浓郁、肉质紧实、脂香明显", "以猪肉腌制、风干或熏制而成，可切片蒸食、炒菜或配面，是陇西传统熟食和年节食材", "陇西腊肉与陇中冬季腌腊、家庭储备和待客传统有关，长期在当地餐桌保存。", "冬春最佳，腊味成熟后香气更足", ["猪肉", "食盐", "花椒", "香料"], ["陇西腊肉", "Longxi cured pork"]),
    food("gansu-dingxi-minxian-dianxin", "岷县点心", "Minxian Pastries", "糕点", "甜香酥软、麦香明显、样式多样", "以面粉、糖、油和馅料制作多种糕点，常用于节庆、待客和伴手礼，是岷县传统点心代表", "岷县点心与陇中糕点制作、节庆礼品和家庭待客传统相关，常在年节集市中出现。", "四季皆宜，节庆和走亲访友时常见", ["面粉", "白糖", "食用油", "芝麻"], ["岷县点心", "Minxian pastries"]),
    food("gansu-dingxi-tongwei-qiaoquanquan", "通渭荞圈圈", "Tongwei Buckwheat Rings", "杂粮小吃", "荞香浓、外香内韧、口感朴实", "以荞麦面制成圈状食品，可蒸、烙或炸，带有杂粮香气，是通渭地方小吃和主食补充", "通渭荞圈圈与陇中荞麦种植和民间杂粮面食传统有关，体现旱作农业的饮食智慧。", "四季皆宜，秋冬热食更香", ["荞麦面", "面粉", "食盐", "清水"], ["通渭荞圈圈", "Tongwei buckwheat rings"]),
    food("gansu-dingxi-jiangshui-mian", "定西浆水面", "Dingxi Jiangshui Noodles", "面食", "酸香清爽、面条筋道、汤味开胃", "以浆水配面条、芹菜和辣椒油，酸味柔和，是定西夏季和家常餐桌常见面食", "浆水面与陇中民间发酵酸汤和面食传统有关，适合炎热季节消暑开胃。", "夏季最佳，冷食温食都适合", ["面条", "浆水", "芹菜", "辣椒油"], ["定西浆水面", "Dingxi jiangshui noodles"])
  ]),
  makeCity("gansu-longnan", "陇南市", [
    food("gansu-longnan-olive-oil-dishes", "陇南橄榄油菜", "Longnan Olive Oil Dishes", "地方菜", "清香柔和、口感轻盈、山地风味明显", "以陇南油橄榄榨油入菜，可拌蔬菜、煎鱼、炒菌菇或做凉菜，呈现陇南山地物产的清新风味", "陇南油橄榄产业发展带动橄榄油入餐，形成区别于甘肃其他地区的山地特色菜。", "四季皆宜，春夏凉拌和清炒更清爽", ["橄榄油", "时蔬", "菌菇", "河鱼"], ["陇南橄榄油菜", "Longnan olive oil dishes"]),
    food("gansu-longnan-chengxian-hetao-yan", "成县核桃宴", "Chengxian Walnut Banquet", "特产宴", "核桃香浓、菜式多样、乡土气息足", "以成县核桃入菜，可做糕点、凉菜、炖品和甜品，突出秦巴山区坚果物产的香气", "成县核桃宴依托当地核桃种植和农产品加工传统，是陇南农旅餐桌的重要表达。", "秋季最佳，核桃成熟季最香", ["核桃", "蜂蜜", "面粉", "鸡肉"], ["成县核桃宴", "Chengxian walnut banquet"]),
    food("gansu-longnan-wudu-yangyu-jiaotuan", "武都洋芋搅团", "Wudu Potato Jiao Tuan", "小吃", "软糯筋滑、酸辣开胃、土豆香浓", "以土豆和淀粉搅打成团，配酸汤、辣椒油或蒜汁食用，口感软糯，是武都山地家常小吃", "武都洋芋搅团与陇南土豆物产和家庭搅团传统有关，体现山地食材的朴素利用。", "秋冬最佳，新土豆上市后风味更好", ["土豆", "淀粉", "酸汤", "辣椒油"], ["武都洋芋搅团", "Wudu potato jiao tuan"]),
    food("gansu-longnan-wenxian-green-tea-banquet", "文县绿茶宴", "Wenxian Green Tea Banquet", "茶宴", "茶香清雅、菜式清新、山地气息明显", "以文县绿茶入菜或配餐，可做茶香点心、茶汤菜和茶饮，体现陇南茶区的清雅风味", "文县绿茶宴依托陇南茶叶种植和山地旅游餐饮发展，展现甘肃少见的茶食特色。", "春夏最佳，新茶季风味最清新", ["绿茶", "鸡肉", "面粉", "时蔬"], ["文县绿茶宴", "Wenxian green tea banquet"]),
    food("gansu-longnan-dangchang-yangrou", "宕昌羊肉", "Dangchang Mutton", "肉食", "肉质鲜嫩、汤香浓郁、山地风味足", "以宕昌羊肉清炖、手抓或红烧，肉香自然，常见于陇南山地餐馆和家庭待客餐桌", "宕昌羊肉与陇南山地牧养和家庭肉食传统有关，适合炖汤和节庆聚餐。", "秋冬最佳，清炖和手抓最常见", ["羊肉", "食盐", "花椒", "葱姜"], ["宕昌羊肉", "Dangchang mutton"])
  ]),
  makeCity("gansu-linxia", "临夏回族自治州", [
    food("gansu-linxia-shouzhuayangrou", "临夏手抓羊肉", "Linxia Hand Grabbed Mutton", "肉食", "肉质鲜嫩、原味突出、咸香清爽", "以临夏羊肉清煮后切块，蘸椒盐、蒜泥或辣椒食用，突出羊肉本味，是临夏清真餐饮的代表", "临夏手抓羊肉与河州回族饮食、牧业资源和待客传统密切相关，是当地宴请和日常餐馆招牌。", "秋冬最佳，羊肉肥美时更香", ["羊肉", "食盐", "花椒", "蒜泥"], ["临夏手抓羊肉", "Linxia hand grabbed mutton"]),
    food("gansu-linxia-hezhou-baozi", "河州包子", "Hezhou Baozi", "面点", "皮软馅香、汤汁丰润、清真风味明显", "以发面包入牛羊肉馅或素馅蒸制，馅料咸香，常作为临夏早餐和小吃，是河州面点代表", "河州包子与临夏回族清真面点和早市传统有关，长期在街巷蒸笼摊和餐馆中流行。", "四季皆宜，早餐最常见", ["面粉", "牛羊肉馅", "葱姜", "花椒水"], ["河州包子", "Hezhou baozi"]),
    food("gansu-linxia-niangpizi", "酿皮子", "Linxia Liangpi", "小吃", "酸辣爽滑、蒜香开胃、口感筋道", "以面浆蒸制成皮，配辣椒油、香醋、蒜汁和面筋凉拌，是临夏街头常见小吃", "酿皮子与西北凉食和面粉加工传统有关，在临夏市场和小吃店中广泛流行。", "春夏最佳，凉拌最清爽", ["酿皮", "面筋", "辣椒油", "香醋"], ["临夏酿皮子", "Linxia liangpi"]),
    food("gansu-linxia-niuzage", "牛杂割", "Beef Offal Soup", "汤食", "汤味浓厚、牛杂香浓、辣香暖身", "以牛肚、牛肺、牛肠等牛杂配汤煮制，加入辣椒油和香菜，是临夏清晨和夜间常见的热汤小吃", "牛杂割与临夏清真餐饮和牛羊肉综合利用传统有关，适合寒冷天气补充热量。", "秋冬最佳，清晨热汤最舒服", ["牛杂", "牛骨汤", "辣椒油", "香菜"], ["临夏牛杂割", "beef offal soup"]),
    food("gansu-linxia-dongxiang-yangrou", "东乡羊肉", "Dongxiang Mutton", "肉食", "肉质细嫩、脂香柔和、鲜味自然", "以东乡羊肉清炖、手抓或烤制，肉味鲜美，常见于临夏餐馆和节庆餐桌", "东乡羊肉依托东乡族地区牧养传统和清真饮食习惯，是临夏代表性地方肉食。", "秋冬最佳，手抓和清炖最常见", ["东乡羊肉", "食盐", "花椒", "葱姜"], ["东乡羊肉", "Dongxiang mutton"])
  ], "自治州"),
  makeCity("gansu-gannan", "甘南藏族自治州", [
    food("gansu-gannan-yak-meat", "藏式牦牛肉", "Tibetan Yak Meat", "肉食", "肉质紧实、鲜香浓郁、高原风味足", "以牦牛肉清炖、手抓、风干或红烧，肉味浓厚，体现甘南草原牧区的高原肉食特色", "藏式牦牛肉与甘南草原牧业和藏族家庭饮食传统有关，是当地待客和餐馆中的核心食材。", "秋冬最佳，清炖和风干都常见", ["牦牛肉", "食盐", "花椒", "姜片"], ["甘南藏式牦牛肉", "Tibetan yak meat"]),
    food("gansu-gannan-suyoucha", "酥油茶", "Butter Tea", "饮品", "咸香醇厚、奶脂浓郁、茶味温润", "以砖茶、酥油和盐调制，入口厚实暖身，常与糌粑、奶渣和牦牛肉搭配，是甘南藏区日常饮品", "酥油茶与甘南藏族牧区生活、茶叶流通和待客礼仪相关，长期承担早餐和旅途补给功能。", "四季皆宜，秋冬和清晨最适合", ["砖茶", "酥油", "盐", "清水"], ["甘南酥油茶", "butter tea"]),
    food("gansu-gannan-zanba", "糌粑", "Tsampa", "主食", "青稞香浓、耐饱方便、口感朴实", "以炒熟青稞磨粉制成，常拌酥油茶、酥油或奶渣食用，便于携带，是甘南藏区基础主食之一", "糌粑依托青稞种植和藏族农牧生活形成，因耐储存、易调食而长期流行。", "四季皆宜，早餐和旅途补给最常见", ["青稞粉", "酥油茶", "奶渣", "白糖"], ["甘南糌粑", "tsampa"]),
    food("gansu-gannan-juema-rice", "蕨麻米饭", "Juema Rice", "主食", "米香甜润、蕨麻清香、口感软糯", "以大米、蕨麻、酥油和糖蒸制，带有淡淡草本清香和甜味，是甘南藏区节庆和待客中常见的主食甜饭", "蕨麻米饭与藏族节庆饮食和高原植物利用传统有关，常在喜庆宴席和家庭待客时出现。", "四季皆宜，节庆和家庭聚会最常见", ["蕨麻", "大米", "酥油", "白糖"], ["甘南蕨麻米饭", "juema rice"]),
    food("gansu-gannan-naicha", "甘南奶茶", "Gannan Milk Tea", "饮品", "奶香柔和、茶味清润、咸甜皆宜", "以茶汤和牛奶或牦牛奶调制，可做咸味或甜味，常与馍、糌粑和奶制品搭配，是甘南日常茶饮", "甘南奶茶与藏区牧业奶食和茶饮传统相关，也吸收了城镇茶馆和家庭待客方式。", "四季皆宜，清晨和下午茶最常见", ["茶叶", "牛奶", "盐", "清水"], ["甘南奶茶", "Gannan milk tea"])
  ], "自治州")
]
