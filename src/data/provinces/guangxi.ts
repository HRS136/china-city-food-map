import type { CityFood, Food } from "../types"

const province = "广西"
const provinceId = "guangxi"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。广西饮食受珠江上游水系、北部湾海岸、喀斯特山地、壮侗瑶苗等民族饮食、岭南商贸和边境往来共同影响，形成了酸、鲜、香、辣、糯、清爽并存的味觉性格，也擅长把米粉、酸笋、油茶、河鲜海鲜、腊味、芋头、糯米、热带水果和山地茶饮做出鲜明层次。许多菜点看似朴实，却在发酵、浸泡、熬汤、蒸制、烧卤和蘸料中体现地方经验；有的适合清晨嗦粉，有的适合夜市聚餐，有的常在节令宴席和亲友待客中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地山水物产、民族风俗、生活节奏和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、民族往来、边贸交通、民间节令和本地餐饮传统密切相关。${seed.history}经过粉店摊点、老字号、夜市排档、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const guangxi: CityFood[] = [
  makeCity("guangxi-nanning", "南宁市", [
    food("guangxi-nanning-laoyoufen", "老友粉", "Laoyou Rice Noodles", "米粉", "酸辣鲜香、蒜香浓郁、汤味开胃", "以米粉配酸笋、豆豉、蒜末、辣椒、肉片和骨汤煮成，汤底热烈醒胃，是南宁最具辨识度的早餐和夜宵粉品", "老友粉常被视为南宁城市味道的代表，酸笋、豆豉和蒜香组合体现本地人对酸辣开胃的偏爱，粉店文化让它深入日常生活。", "四季皆宜，清晨和雨天热食最舒服", ["米粉", "酸笋", "豆豉", "猪肉"], ["南宁老友粉", "Laoyou rice noodles"]),
    food("guangxi-nanning-ningmengya", "柠檬鸭", "Lemon Duck", "名菜", "酸辣鲜香、鸭肉紧实、果香清爽", "以鸭肉配腌柠檬、酸姜、酸荞头、辣椒和紫苏焖炒，酸香层次丰富，是南宁宴席和家常餐馆的经典菜", "柠檬鸭源于南宁周边对酸料和禽肉的巧妙搭配，腌柠檬去腥提香，后来在餐馆传播中成为广西酸味菜代表。", "夏秋最佳，酸香开胃", ["鸭肉", "腌柠檬", "酸姜", "辣椒"], ["南宁柠檬鸭", "lemon duck"]),
    food("guangxi-nanning-juantongfen", "卷筒粉", "Rolled Rice Noodle Sheets", "早点", "粉皮柔滑、馅料咸鲜、酱汁清香", "以米浆蒸成薄皮，卷入肉末、木耳、豆角或葱花，淋上酱汁食用，口感细滑，是南宁街头常见早餐", "卷筒粉承接广西米制品传统，制作工具简单却讲究米浆和火候，市场摊点让它成为南宁人熟悉的清晨味道。", "四季皆宜，早餐现蒸最佳", ["米浆", "猪肉", "木耳", "豆角"], ["南宁卷筒粉", "rolled rice noodle sheets"]),
    food("guangxi-nanning-fenjiao", "粉饺", "Rice Flour Dumplings", "小吃", "皮软微韧、馅料鲜香、蘸汁酸辣", "以米粉皮包入猪肉、马蹄、木耳等馅料蒸制，外皮晶润，常配酸辣酱汁，是南宁传统小吃之一", "粉饺体现南宁人把稻米磨粉制皮的饮食智慧，茶市、粉店和街头摊点共同延续这种轻巧耐吃的点心。", "四季皆宜，午后小吃最适合", ["米粉皮", "猪肉", "马蹄", "木耳"], ["南宁粉饺", "rice flour dumplings"]),
    food("guangxi-nanning-suanye", "酸嘢", "Guangxi Pickled Fruits and Vegetables", "小吃", "酸甜爽脆、微辣开胃、果香清新", "以芒果、萝卜、木瓜、李子、黄瓜等果蔬腌拌，加入酸醋、辣椒和糖，清爽刺激，是南宁街头极具人气的小吃", "酸嘢与广西湿热气候和酸味饮食传统有关，街头小摊把时令果蔬变成随手可买的开胃零食。", "夏季最佳，炎热天气最清爽", ["芒果", "萝卜", "酸醋", "辣椒"], ["南宁酸嘢", "Guangxi pickled fruits and vegetables"]),
    food("guangxi-nanning-hengxian-yusheng", "横县鱼生", "Hengxian Fish Sashimi", "鱼生", "鱼片爽脆、配料清香、蘸料鲜辣", "以新鲜鱼肉薄切，配姜丝、蒜片、紫苏、花生、酸料和蘸汁拌食，强调鱼肉鲜度和配料香气", "横县鱼生与当地水网鱼产和宴席待客传统有关，切鱼、配料和蘸汁都有讲究，是宾客聚餐中的重要菜式。", "秋冬最佳，鱼肉紧实时更爽", ["鲜鱼", "紫苏", "花生", "姜丝"], ["横县鱼生", "Hengxian fish sashimi"]),
    food("guangxi-nanning-shaoya", "南宁烧鸭", "Nanning Roast Duck", "烧卤", "皮香肉嫩、酱汁咸鲜、油润适口", "以鸭子腌制后烧烤或挂炉烤制，皮色红亮，肉质鲜香，常配米饭、米粉或作为宴席熟食", "南宁烧鸭融合广府烧腊和本地口味，烧鸭铺、饭店和市场熟食档让它成为城市日常餐饮的一部分。", "四季皆宜，午晚餐最常见", ["鸭", "酱油", "麦芽糖", "香料"], ["南宁烧鸭", "Nanning roast duck"]),
    food("guangxi-nanning-binyang-suanfen", "宾阳酸粉", "Binyang Sour Rice Noodles", "米粉", "酸甜爽口、粉条柔滑、配料丰富", "以凉拌米粉配酸甜汁、叉烧、花生、黄瓜、酸料和辣椒，口感清爽，是宾阳和南宁夏季常见粉品", "宾阳酸粉源于宾阳民间凉拌粉传统，酸甜汁和丰富配料使其在炎热气候中格外受欢迎。", "夏季最佳，冷拌最开胃", ["米粉", "叉烧", "花生", "酸甜汁"], ["宾阳酸粉", "Binyang sour rice noodles"])
  ]),
  makeCity("guangxi-liuzhou", "柳州市", [
    food("guangxi-liuzhou-luosifen", "螺蛳粉", "Liuzhou Luosifen", "米粉", "酸辣鲜香、螺汤浓郁、酸笋味鲜明", "以米粉配螺蛳汤、酸笋、腐竹、花生、木耳、辣油和青菜，味道强烈，是柳州最具全国影响力的城市美食", "螺蛳粉从柳州街头粉店发展而来，螺汤和酸笋形成独特标识，预包装产业又让它成为全国闻名的广西味道。", "四季皆宜，夜宵和阴雨天热食最佳", ["米粉", "螺蛳汤", "酸笋", "腐竹"], ["柳州螺蛳粉", "Liuzhou luosifen"]),
    food("guangxi-liuzhou-yajiaobao", "柳州鸭脚煲", "Liuzhou Duck Feet Claypot", "煲仔菜", "酸辣浓香、鸭脚软糯、汤汁厚重", "以鸭脚、酸笋、螺蛳汤、豆腐泡和辣椒同煲，鸭脚软糯入味，是柳州夜宵和聚餐中的重口风味", "鸭脚煲与柳州螺蛳粉味型相近，酸笋和螺汤被延伸到煲菜中，形成更适合围坐分享的餐饮形式。", "秋冬最佳，夜宵热煲最舒服", ["鸭脚", "酸笋", "豆腐泡", "螺蛳汤"], ["柳州鸭脚煲", "Liuzhou duck feet claypot"]),
    food("guangxi-liuzhou-suansun-chaoniurou", "酸笋炒牛肉", "Stir-Fried Beef with Sour Bamboo Shoots", "家常菜", "酸辣开胃、牛肉嫩滑、笋香浓郁", "以酸笋和牛肉片大火快炒，酸笋去腥提香，牛肉鲜嫩下饭，是柳州和桂中地区常见家常菜", "酸笋是柳州饮食中的核心风味，炒牛肉做法把发酵酸味和肉香结合，体现当地人对酸辣下饭菜的偏爱。", "四季皆宜，夏秋最开胃", ["牛肉", "酸笋", "辣椒", "蒜"], ["柳州酸笋炒牛肉", "stir fried beef sour bamboo shoots"]),
    food("guangxi-liuzhou-liucheng-yunpiangao", "柳城云片糕", "Liucheng Yunpian Cake", "糕点", "细腻香甜、片薄松软、米香清雅", "以糯米粉、白糖、油脂和坚果制成薄片糕点，口感柔软细致，是柳城传统糕点和节庆手信", "柳城云片糕与地方糕点作坊和节礼往来有关，因片薄如云而得名，常用于走亲访友和节日馈赠。", "四季皆宜，春节和中秋赠礼更常见", ["糯米粉", "白糖", "芝麻", "花生"], ["柳城云片糕", "Liucheng Yunpian cake"]),
    food("guangxi-liuzhou-sanjiang-yaucha", "三江油茶", "Sanjiang Oil Tea", "茶食", "茶香咸鲜、姜香温热、配料丰富", "以茶叶、姜、油炒香后煮汤，配炒米、花生、糯米粑和小吃，是三江侗族地区重要待客茶食", "三江油茶源于侗族山地生活，既能驱寒提神，也承担待客社交功能，是柳州北部民族饮食的重要代表。", "秋冬最佳，山地清晨热饮最舒服", ["茶叶", "姜", "花生", "炒米"], ["三江油茶", "Sanjiang oil tea"])
  ]),
  makeCity("guangxi-guilin", "桂林市", [
    food("guangxi-guilin-mifen", "桂林米粉", "Guilin Rice Noodles", "米粉", "卤水浓香、米粉爽滑、配料脆香", "以切粉或圆粉配卤水、锅烧、牛肉、酸豆角、花生和辣椒，干拌后再喝汤，是桂林最具代表性的日常美食", "桂林米粉历史悠久，卤水配方是各家粉店核心，旅游城市的传播让它成为广西米粉文化的重要名片。", "四季皆宜，早餐最地道", ["米粉", "卤水", "锅烧", "酸豆角"], ["桂林米粉", "Guilin rice noodles"]),
    food("guangxi-guilin-pijiu-yu", "啤酒鱼", "Beer Fish", "河鲜", "鱼肉鲜嫩、酱香微辣、啤酒麦香", "以漓江鱼或当地淡水鱼配啤酒、番茄、辣椒和酱料焖煮，鱼肉吸收汤汁，是阳朔和桂林旅游餐桌的招牌菜", "啤酒鱼伴随阳朔旅游餐饮兴起，把本地河鱼和外来啤酒结合，形成辨识度很高的桂林风味。", "春秋最佳，漓江游后最有氛围", ["鲜鱼", "啤酒", "番茄", "辣椒"], ["桂林啤酒鱼", "beer fish"]),
    food("guangxi-guilin-lipu-yu-kourou", "荔浦芋扣肉", "Lipu Taro Braised Pork", "宴席菜", "芋香粉糯、扣肉软烂、酱汁浓厚", "以荔浦芋头和五花肉相间扣蒸，芋头吸收肉汁后粉糯香甜，是桂林宴席和年节餐桌上的经典菜", "荔浦芋因品质优良而闻名，扣肉做法把地方农产与传统宴席肉菜结合，成为桂林极具代表性的名菜。", "秋冬最佳，芋头成熟时最香", ["荔浦芋", "五花肉", "酱油", "腐乳"], ["荔浦芋扣肉", "Lipu taro braised pork"]),
    food("guangxi-guilin-gongcheng-yaucha", "恭城油茶", "Gongcheng Oil Tea", "茶食", "茶香浓郁、姜辣温热、咸香解腻", "以茶叶、姜、蒜和油炒香后煮成茶汤，配油茶果、花生和小食，是恭城瑶族地区极具代表性的待客饮食", "恭城油茶与瑶族山地生活和驱寒待客习俗相关，喝油茶不仅是饮食，也是亲友相聚的重要仪式。", "秋冬最佳，清晨热饮最舒服", ["茶叶", "姜", "花生", "油茶果"], ["恭城油茶", "Gongcheng oil tea"]),
    food("guangxi-guilin-matigao", "马蹄糕", "Water Chestnut Cake", "甜点", "清甜爽滑、马蹄脆香、口感柔韧", "以马蹄粉、糖水和马蹄粒蒸制成糕，质地晶润，甜味清雅，是桂林和岭南地区常见茶点甜品", "马蹄糕依托南方水生食材和蒸糕传统，茶楼、甜品铺和家庭制作让它成为清爽不腻的经典点心。", "四季皆宜，夏季冷食更清爽", ["马蹄粉", "马蹄", "白糖", "清水"], ["桂林马蹄糕", "water chestnut cake"]),
    food("guangxi-guilin-yangshuo-tianluoniang", "阳朔田螺酿", "Yangshuo Stuffed River Snails", "河鲜", "螺肉弹韧、馅料鲜香、汤汁浓郁", "以田螺取肉剁碎后与猪肉、薄荷、紫苏和香料拌馅，再酿回螺壳焖煮，是阳朔地方餐馆特色菜", "田螺酿体现桂北水田河沟物产和精细家常做法，旅游餐饮把这道乡土菜发展成阳朔招牌。", "夏秋最佳，田螺肥美时最香", ["田螺", "猪肉", "薄荷", "紫苏"], ["阳朔田螺酿", "Yangshuo stuffed river snails"]),
    food("guangxi-guilin-songgao", "桂林松糕", "Guilin Songgao Rice Cake", "糕点", "松软香甜、米香清雅、口感细腻", "以米粉、糖和馅料蒸制成糕，质地松软，常见豆沙、芝麻或花生口味，是桂林传统节令糕点", "桂林松糕与地方蒸糕和节庆礼俗相关，常在婚庆、寿宴和年节中出现，寓意步步高升。", "春节和节庆时最佳", ["米粉", "白糖", "豆沙", "芝麻"], ["桂林松糕", "Guilin songgao rice cake"]),
    food("guangxi-guilin-quanzhou-cuxueya", "全州醋血鸭", "Quanzhou Vinegar Blood Duck", "名菜", "酸辣浓香、鸭肉紧实、血浆裹汁", "以鸭肉、鸭血、米醋、辣椒和姜蒜同炒，酸辣浓郁，鸭血让汤汁更厚，是全州地方名菜", "全州醋血鸭源于桂北民间杀鸭待客和酸辣调味传统，鸭血入菜体现不浪费食材的乡土智慧。", "秋冬最佳，家宴聚餐最常见", ["鸭肉", "鸭血", "米醋", "辣椒"], ["全州醋血鸭", "Quanzhou vinegar blood duck"])
  ]),
  makeCity("guangxi-wuzhou", "梧州市", [
    food("guangxi-wuzhou-zibaoji", "纸包鸡", "Paper-Wrapped Chicken", "名菜", "鸡肉嫩滑、纸包锁香、酱香浓郁", "以鸡块腌制后用玉扣纸包裹炸制或烹熟，纸包锁住肉汁和香气，是梧州传统名菜代表", "纸包鸡体现梧州粤桂交汇的烹调技法，老字号酒家推动其成名，成为梧州宴席和旅游餐饮的标志。", "四季皆宜，宴席聚餐最常见", ["鸡肉", "姜", "酱油", "玉扣纸"], ["梧州纸包鸡", "paper wrapped chicken"]),
    food("guangxi-wuzhou-guilinggao", "龟苓膏", "Guilinggao Herbal Jelly", "甜品", "草本微苦、清凉回甘、质地滑嫩", "以龟苓膏粉或草本原料熬制成黑色凉膏，配蜂蜜或糖浆食用，是梧州最具知名度的草本甜品", "梧州龟苓膏与岭南湿热气候和凉茶草本传统相关，老字号和现代包装让它成为全国熟悉的广西甜品。", "夏季最佳，冰镇后更清凉", ["龟苓膏粉", "蜂蜜", "糖浆", "草本原料"], ["梧州龟苓膏", "Guilinggao herbal jelly"]),
    food("guangxi-wuzhou-bingquan-doujiang", "冰泉豆浆", "Bingquan Soy Milk", "饮品", "豆香浓郁、口感细滑、微甜醇厚", "以黄豆磨浆熬煮，豆香纯正，常配油条、点心或龟苓膏，是梧州老字号早餐和茶点代表", "冰泉豆浆因梧州本地老字号和水质传说而闻名，早餐店和游客打卡共同维系其城市记忆。", "四季皆宜，早餐热饮最佳", ["黄豆", "清水", "白糖", "油条"], ["梧州冰泉豆浆", "Bingquan soy milk"]),
    food("guangxi-wuzhou-hefen", "梧州河粉", "Wuzhou Rice Noodles", "米粉", "粉皮柔滑、汤味清鲜、酱香温和", "以宽河粉配汤底、肉片、牛腩或烧卤，也可炒制，粉身柔滑，是梧州日常小吃和早餐主食", "梧州位处西江流域，河粉承接广府米制品传统，也融入本地粉店和码头城市饮食节奏。", "四季皆宜，早餐和午餐常见", ["河粉", "高汤", "牛腩", "葱"], ["梧州河粉", "Wuzhou rice noodles"]),
    food("guangxi-wuzhou-tengxian-tongxin-mifen", "藤县同心米粉", "Tengxian Tongxin Rice Noodles", "米粉", "粉条爽滑、汤汁鲜香、乡土味浓", "以藤县米粉配肉汤、卤味、青菜和地方调料，粉质细滑，常见于乡镇粉店和家庭餐桌", "同心米粉体现藤县稻米加工和粉食传统，集市粉店让它成为当地人熟悉的清晨味道。", "四季皆宜，早餐热食最地道", ["米粉", "猪骨汤", "肉片", "青菜"], ["藤县同心米粉", "Tengxian Tongxin rice noodles"])
  ]),
  makeCity("guangxi-beihai", "北海市", [
    food("guangxi-beihai-haixian", "北海海鲜", "Beihai Seafood", "海鲜", "海味鲜甜、品类丰富、做法清爽", "以北部湾鱼、虾、蟹、贝和螺类为主，常用清蒸、白灼、椒盐或煮粥呈现，是北海最直接的城市味道", "北海因港口和海洋资源而兴，侨港、海鲜市场和排档共同塑造了城市海鲜餐饮记忆。", "四季皆宜，休渔期后种类更丰富", ["海鱼", "鲜虾", "螃蟹", "贝类"], ["北海海鲜", "Beihai seafood"]),
    food("guangxi-beihai-shachongzhou", "沙虫粥", "Sandworm Congee", "粥品", "粥底绵滑、沙虫鲜甜、海味清雅", "以沙虫干或鲜沙虫配大米熬粥，鲜味清甜，入口温润，是北海沿海地区很有特色的海味粥", "沙虫是北部湾滩涂特色食材，晒干后鲜味浓缩，民间常用来煲汤煮粥，体现海边人家的鲜味智慧。", "秋冬最佳，夜宵热粥最暖胃", ["沙虫", "大米", "姜丝", "葱花"], ["北海沙虫粥", "sandworm congee"]),
    food("guangxi-beihai-xiazai-he", "虾仔籺", "Shrimp Rice Cake", "米食", "外皮软糯、虾香鲜美、咸香耐吃", "以米浆或糯米粉制成外皮，配小虾、葱花和调料蒸制或煎制，是北海及合浦一带传统小吃", "虾仔籺与北海海产、米食和节令小吃传统相关，家常做法保留着滨海乡土的朴素风味。", "四季皆宜，春夏小虾鲜时更香", ["米浆", "小虾", "葱花", "糯米粉"], ["北海虾仔籺", "shrimp rice cake"]),
    food("guangxi-beihai-hepu-dayuebing", "合浦大月饼", "Hepu Giant Mooncake", "糕点", "饼身厚实、馅料丰盛、甜咸兼备", "以大规格月饼著称，常见伍仁、叉烧、蛋黄等馅料，分量足，是合浦中秋节令食品代表", "合浦大月饼与北海合浦中秋礼俗和糕点作坊传统相关，亲友分食大月饼象征团圆和丰足。", "中秋前后最佳", ["面粉", "伍仁", "咸蛋黄", "叉烧"], ["合浦大月饼", "Hepu giant mooncake"]),
    food("guangxi-beihai-weizhoudao-huoshanjiaoyan", "涠洲岛火山蕉宴", "Weizhou Island Banana Banquet", "特产宴", "蕉香清甜、搭配清爽、海岛风味足", "以涠洲岛火山土壤孕育的香蕉入菜、入点和入饮，搭配海鲜、甜品和凉菜，突出海岛农产特色", "涠洲岛火山蕉依托海岛气候和火山地貌成名，主题宴把水果、旅游和海岛餐饮结合，形成北海文旅风味。", "夏秋最佳，香蕉成熟季最香", ["香蕉", "海鲜", "蜂蜜", "糯米"], ["涠洲岛火山蕉宴", "Weizhou Island banana banquet"])
  ]),
  makeCity("guangxi-fangchenggang", "防城港市", [
    food("guangxi-fangchenggang-haixian", "防城港海鲜", "Fangchenggang Seafood", "海鲜", "海味鲜甜、做法多样、原味突出", "以北部湾鱼虾蟹贝为主，常见白灼、清蒸、椒盐和烧烤，体现防城港滨海城市的鲜活风味", "防城港靠海又近边，渔港、海鲜排档和旅游餐饮共同塑造了当地海鲜文化。", "四季皆宜，休渔期后最丰富", ["海鱼", "鲜虾", "螃蟹", "贝类"], ["防城港海鲜", "Fangchenggang seafood"]),
    food("guangxi-fangchenggang-jingzu-yulucai", "京族鱼露菜", "Jing Ethnic Fish Sauce Dishes", "民族菜", "鱼露咸鲜、海味浓郁、清爽下饭", "以京族鱼露调味海鲜、蔬菜或肉类，咸鲜突出，带有北部湾海洋气息，是防城港京族饮食特色", "京族鱼露源于沿海渔民保存和发酵海产的经验，鱼露入菜体现京族海洋文化和边海生活记忆。", "四季皆宜，夏秋海鲜搭配最佳", ["鱼露", "海鱼", "蔬菜", "辣椒"], ["京族鱼露菜", "Jing ethnic fish sauce dishes"]),
    food("guangxi-fangchenggang-dongxing-juanfen", "东兴卷粉", "Dongxing Rice Noodle Rolls", "早点", "粉皮柔滑、馅料清香、酱汁酸甜", "以米浆蒸成粉皮，卷入肉末、木耳、豆角或蔬菜，淋上调味汁，是东兴街头早餐常见小吃", "东兴卷粉受广西米粉和边境饮食交流影响，口味清爽，适合湿热气候中的清晨餐食。", "四季皆宜，早餐现蒸最佳", ["米浆", "猪肉", "木耳", "豆角"], ["东兴卷粉", "Dongxing rice noodle rolls"]),
    food("guangxi-fangchenggang-bojichui", "簸箕炊", "Boji Steamed Rice Cake", "米食", "米香软嫩、层次细密、蘸汁咸香", "以米浆分层蒸熟，切块后蘸蒜汁、酱油和辣椒，质地软韧，是防城港及桂南常见传统小吃", "簸箕炊源于桂南米浆蒸制传统，因器具和做法得名，市场摊点让它保留浓厚乡土气息。", "四季皆宜，夏季凉食更清爽", ["米浆", "蒜汁", "酱油", "辣椒"], ["防城港簸箕炊", "boji steamed rice cake"]),
    food("guangxi-fangchenggang-guangpoji", "白切光坡鸡", "Guangpo Poached Chicken", "名菜", "皮爽肉嫩、鸡味清甜、蘸料提香", "以光坡鸡白切呈现，鸡肉鲜甜紧实，配沙姜、葱油或酱油蘸料，是防城港本地鸡菜代表", "光坡鸡依托当地养殖和粤桂白切鸡传统成名，强调食材本味和火候，是家宴与餐馆常见菜。", "四季皆宜，秋冬鸡味更浓", ["光坡鸡", "沙姜", "葱", "酱油"], ["白切光坡鸡", "Guangpo poached chicken"])
  ]),
  makeCity("guangxi-qinzhou", "钦州市", [
    food("guangxi-qinzhou-zhujiaofen", "钦州猪脚粉", "Qinzhou Pork Trotter Rice Noodles", "米粉", "猪脚软糯、汤汁浓香、米粉爽滑", "以卤猪脚配米粉和汤汁，猪皮胶质丰富，肉香浓厚，是钦州最具代表性的早餐和午餐粉品", "钦州猪脚粉融合桂南米粉和卤猪脚做法，粉店遍布街巷，成为本地人日常饮食中的高频选择。", "四季皆宜，秋冬热食更满足", ["米粉", "猪脚", "卤水", "青菜"], ["钦州猪脚粉", "Qinzhou pork trotter rice noodles"]),
    food("guangxi-qinzhou-lingshan-dazong", "灵山大粽", "Lingshan Giant Zongzi", "粽子", "糯米软香、馅料丰厚、粽叶清香", "以糯米、绿豆、五花肉和咸蛋黄等包成大粽，蒸煮时间长，分量扎实，是灵山节令食品代表", "灵山大粽与端午、春节和走亲访友习俗相关，制作大粽体现团圆、丰盛和家族分享。", "端午和春节前后最佳", ["糯米", "绿豆", "五花肉", "咸蛋黄"], ["灵山大粽", "Lingshan giant zongzi"]),
    food("guangxi-qinzhou-haiyadan", "钦州海鸭蛋", "Qinzhou Sea Duck Eggs", "特产", "蛋黄油润、咸香浓郁、海味微鲜", "以海边放养海鸭所产鸭蛋腌制或烹调，蛋黄橙红油润，是钦州北部湾特色农渔产品", "钦州海鸭蛋依托滩涂养殖和海边饲养环境成名，现代品牌化让它成为广西重要伴手礼。", "四季皆宜，中秋和节庆送礼常见", ["海鸭蛋", "食盐", "黄泥", "清水"], ["钦州海鸭蛋", "Qinzhou sea duck eggs"]),
    food("guangxi-qinzhou-shabu-fenli", "沙埠粉利", "Shabu Fenli Rice Cakes", "米食", "口感韧滑、米香朴实、煎炒皆宜", "以大米磨浆蒸制成条块，可切片炒、煮或煎，春节前后尤常见，是钦州沙埠一带传统米食", "粉利寓意来年顺利，桂南家庭常在春节制作和食用，沙埠粉利保留了浓厚年节礼俗。", "春节前后最佳，冬季热炒最香", ["大米", "清水", "腊肉", "青菜"], ["沙埠粉利", "Shabu fenli rice cakes"]),
    food("guangxi-qinzhou-haoyou-haixian", "钦州蚝油海鲜", "Qinzhou Oyster Sauce Seafood", "海鲜", "蚝香浓郁、海鲜鲜甜、酱汁柔和", "以钦州蚝油调味鱼虾蟹贝，咸鲜中带甜润，既突出海鲜本味，也体现北部湾蚝制品风味", "钦州沿海盛产海鲜和蚝类，蚝油入菜把海产加工和日常烹调结合，形成具有地方感的海鲜做法。", "四季皆宜，秋冬蚝味更浓", ["蚝油", "鲜虾", "海鱼", "贝类"], ["钦州蚝油海鲜", "Qinzhou oyster sauce seafood"])
  ]),
  makeCity("guangxi-guigang", "贵港市", [
    food("guangxi-guigang-oufen", "贵港藕粉", "Guigang Lotus Root Starch", "甜品", "清香细滑、入口温润、藕香淡雅", "以莲藕加工成粉，冲调后晶莹顺滑，可加糖或桂花，是贵港荷藕物产转化出的清润食品", "贵港水网适合莲藕生长，藕粉既是地方农产加工品，也是日常甜品和伴手礼。", "四季皆宜，秋冬温热冲调最佳", ["藕粉", "白糖", "桂花", "清水"], ["贵港藕粉", "Guigang lotus root starch"]),
    food("guangxi-guigang-guiping-luoxiu-mifen", "桂平罗秀米粉", "Luoxiu Rice Noodles", "米粉", "粉条细滑、米香清雅、汤拌皆宜", "以罗秀米粉为主，可煮汤、干拌或炒制，粉质柔韧细滑，是桂平重要的传统米粉特产", "罗秀米粉历史较久，依托优质稻米和手工制粉技艺成名，是贵港米粉文化的重要代表。", "四季皆宜，早餐最常见", ["罗秀米粉", "高汤", "肉片", "葱"], ["桂平罗秀米粉", "Luoxiu rice noodles"]),
    food("guangxi-guigang-pingnan-kourou", "平南扣肉", "Pingnan Braised Pork", "宴席菜", "肉片软糯、酱汁浓厚、咸香下饭", "以五花肉炸皮后切片扣蒸，常配芋头、梅菜或豆豉，色泽红亮，是平南宴席传统菜", "平南扣肉承接岭南乡村宴席和节庆肉菜传统，蒸扣做法象征丰盛，常在喜宴和春节餐桌中出现。", "秋冬和节庆宴席最佳", ["五花肉", "芋头", "酱油", "豆豉"], ["平南扣肉", "Pingnan braised pork"]),
    food("guangxi-guigang-guiping-lvdougao", "桂平绿豆糕", "Guiping Mung Bean Cake", "糕点", "豆香清甜、口感细腻、甜而不腻", "以绿豆粉、糖和油制成，质地细腻，入口清甜，是桂平传统糕点和节庆茶点", "桂平绿豆糕与地方糕点作坊和节礼往来相关，清甜解腻，常作为夏季茶点和伴手礼。", "夏季最佳，冷藏后更清爽", ["绿豆粉", "白糖", "植物油", "芝麻"], ["桂平绿豆糕", "Guiping mung bean cake"]),
    food("guangxi-guigang-qiaoxu-yaroufen", "贵港桥圩鸭肉粉", "Qiaoxu Duck Rice Noodles", "米粉", "鸭汤鲜香、粉条柔滑、肉香清爽", "以鸭肉和鸭汤配米粉，汤味鲜甜，鸭肉紧实，是桥圩一带很有名的地方粉品", "桥圩鸭肉粉依托本地鸭肉和米粉早餐传统，粉店口碑传播让它成为贵港人熟悉的味道。", "四季皆宜，早餐热汤粉最佳", ["米粉", "鸭肉", "鸭汤", "葱"], ["桥圩鸭肉粉", "Qiaoxu duck rice noodles"])
  ]),
  makeCity("guangxi-yulin", "玉林市", [
    food("guangxi-yulin-niuba", "玉林牛巴", "Yulin Dried Beef", "特产", "咸甜香韧、肉香浓郁、回味悠长", "以牛肉腌制、烘干或炒制而成，色泽深亮，口感韧香，是玉林最具知名度的传统肉制品", "玉林牛巴与岭南牛肉加工和商贸手信传统相关，便于保存携带，长期作为地方特产传播。", "四季皆宜，节庆伴手礼常见", ["牛肉", "酱油", "白糖", "香料"], ["玉林牛巴", "Yulin dried beef"]),
    food("guangxi-yulin-roudan", "玉林肉蛋", "Yulin Meat Egg", "小吃", "肉香蛋香、口感弹嫩、咸鲜适口", "以肉馅和蛋类组合制成，可煎、蒸或入汤，形态朴实却味道鲜香，是玉林地方小吃之一", "玉林肉蛋来自民间小吃和家常待客传统，肉与蛋的组合寓意实在丰盛，常见于小店和家庭餐桌。", "四季皆宜，早餐和夜宵都适合", ["猪肉", "鸡蛋", "葱", "胡椒"], ["玉林肉蛋", "Yulin meat egg"]),
    food("guangxi-yulin-luchuan-zhu-kourou", "陆川猪扣肉", "Luchuan Pork Braise", "宴席菜", "肉香软糯、肥而不腻、酱汁浓厚", "以陆川猪五花肉炸皮后扣蒸，肉质香糯，常配芋头或梅菜，是玉林宴席中的经典肉菜", "陆川猪是广西知名地方猪种，扣肉做法把优质猪肉与节庆宴席结合，体现桂东南待客风格。", "秋冬和节庆宴席最佳", ["陆川猪肉", "芋头", "酱油", "腐乳"], ["陆川猪扣肉", "Luchuan pork braise"]),
    food("guangxi-yulin-beiliu-yatangyu", "北流鸭塘鱼", "Beiliu Yatang Fish", "河鲜", "鱼肉鲜嫩、汤汁清鲜、乡土味浓", "以北流鸭塘一带淡水鱼入菜，可清蒸、煮汤或红烧，鱼味清甜，是玉林水乡风味代表", "鸭塘鱼依托北流本地水塘养殖和乡村宴席传统，农家餐馆常用它展示本地鱼鲜。", "春秋最佳，鱼肉肥嫩时更鲜", ["淡水鱼", "姜", "葱", "酱油"], ["北流鸭塘鱼", "Beiliu Yatang fish"]),
    food("guangxi-yulin-rongxian-shatianyouyan", "容县沙田柚宴", "Rongxian Shatian Pomelo Banquet", "特产宴", "柚香清甜、酸甜开胃、果味清爽", "以容县沙田柚入菜、入点或入饮，搭配肉类、凉菜和甜品，突出柚子的清香和微苦回甘", "容县沙田柚久负盛名，主题宴把地方水果和餐饮文旅结合，展示玉林特色农产。", "秋冬最佳，柚子成熟季最香", ["沙田柚", "鸡肉", "蜂蜜", "糯米"], ["容县沙田柚宴", "Rongxian Shatian pomelo banquet"])
  ]),
  makeCity("guangxi-baise", "百色市", [
    food("guangxi-baise-mangguoyan", "百色芒果宴", "Baise Mango Banquet", "特产宴", "果香浓郁、酸甜清爽、热带气息足", "以百色芒果入菜、入点、入饮，搭配鸡肉、鱼虾、甜品和凉菜，突出右江河谷芒果香甜", "百色芒果依托右江河谷气候和规模化种植成名，主题宴把水果产业与地方餐饮、旅游结合起来。", "夏季最佳，芒果成熟季最香甜", ["百色芒果", "鸡肉", "虾仁", "蜂蜜"], ["百色芒果宴", "Baise mango banquet"]),
    food("guangxi-baise-tianyang-shaoyafen", "田阳烧鸭粉", "Tianyang Roast Duck Rice Noodles", "米粉", "鸭肉香浓、米粉爽滑、汤汁鲜甜", "以烧鸭、米粉和汤汁搭配，鸭皮香、粉条滑，常配酸料和辣椒，是田阳一带常见粉品", "田阳烧鸭粉把桂西米粉和烧鸭熟食结合，粉店与市场档口使其成为本地早餐和午餐选择。", "四季皆宜，午餐热食最常见", ["米粉", "烧鸭", "高汤", "酸料"], ["田阳烧鸭粉", "Tianyang roast duck rice noodles"]),
    food("guangxi-baise-jingxi-suanye", "靖西酸嘢", "Jingxi Pickled Fruits and Vegetables", "小吃", "酸甜爽脆、微辣开胃、果蔬清香", "以芒果、木瓜、萝卜、李子等果蔬用酸醋、辣椒和糖腌拌，清爽刺激，是靖西街头常见小吃", "靖西酸嘢与桂西湿热气候、边境果蔬和酸味饮食传统有关，街头摊点让它成为日常零食。", "夏季最佳，炎热天气最开胃", ["芒果", "木瓜", "酸醋", "辣椒"], ["靖西酸嘢", "Jingxi pickled fruits and vegetables"]),
    food("guangxi-baise-lingyun-baihao-chayan", "凌云白毫茶宴", "Lingyun Baihao Tea Banquet", "茶宴", "茶香清雅、菜品清润、回甘悠长", "以凌云白毫茶入菜、入汤、入点和入饮，搭配山珍、鱼肉和甜品，突出桂西高山茶香", "凌云白毫是广西名茶，茶宴把传统品茗和地方餐饮结合，展示百色山地茶乡风貌。", "春季新茶上市时最佳", ["凌云白毫茶", "鸡肉", "山野菜", "点心"], ["凌云白毫茶宴", "Lingyun Baihao tea banquet"]),
    food("guangxi-baise-youjiang-yusheng", "右江鱼生", "Youjiang Fish Sashimi", "鱼生", "鱼片爽脆、蘸料鲜辣、配料清香", "以右江水域鲜鱼薄切，配紫苏、花生、姜丝、酸料和蘸汁，口感清爽，是百色河鲜宴席代表", "右江鱼生依托本地河鱼和壮乡待客传统，讲究鱼鲜、刀工和配料，是重要聚餐菜式。", "秋冬最佳，鱼肉紧实时更爽", ["鲜鱼", "紫苏", "花生", "姜丝"], ["右江鱼生", "Youjiang fish sashimi"])
  ]),
  makeCity("guangxi-hezhou", "贺州市", [
    food("guangxi-hezhou-sanbaoyan", "贺州三宝宴", "Hezhou Three Treasures Banquet", "特产宴", "组合丰富、山乡清鲜、滋味朴实", "以贺州地方特产组合成宴，常融入豆豉、茶叶、三黄鸡、山珍和客家菜，展示桂东山水物产", "贺州三宝宴是地方物产概念在餐桌上的集中表达，农家菜馆和文旅餐饮让它成为认识贺州的窗口。", "四季皆宜，秋冬山珍更丰富", ["黄姚豆豉", "三黄鸡", "茶叶", "山珍"], ["贺州三宝宴", "Hezhou three treasures banquet"]),
    food("guangxi-hezhou-huangyao-douchi", "黄姚豆豉", "Huangyao Fermented Black Beans", "酱腌菜", "豉香浓郁、咸鲜回甘、下饭耐吃", "以黑豆发酵制成，可蒸鱼、炒肉、拌菜或做调味，是黄姚古镇最具代表性的传统调味品", "黄姚豆豉依托古镇水质、作坊和发酵技艺成名，长期用于家庭烹调和手信贸易。", "四季皆宜，秋冬入菜更香", ["黑豆", "食盐", "姜", "辣椒"], ["黄姚豆豉", "Huangyao fermented black beans"]),
    food("guangxi-hezhou-xindu-sanhuangji", "信都三黄鸡", "Xindu Three-Yellow Chicken", "禽肉名菜", "皮黄肉嫩、鸡味清甜、汤汁鲜美", "以信都三黄鸡白切、清蒸或炖汤，鸡肉细嫩，味道清甜，是贺州地方禽肉代表", "信都三黄鸡依托本地养殖和岭南食鸡传统成名，家宴和餐馆都重视其食材本味。", "四季皆宜，秋冬炖汤更好", ["三黄鸡", "姜", "葱", "盐"], ["信都三黄鸡", "Xindu three yellow chicken"]),
    food("guangxi-hezhou-zhaoping-chayan", "昭平茶宴", "Zhaoping Tea Banquet", "茶宴", "茶香清雅、菜品清润、回甘明显", "以昭平茶叶入菜、入汤、入点和入饮，搭配山珍、鸡肉和甜品，突出贺州茶乡风味", "昭平茶产业历史悠久，茶宴把茶叶从饮品延伸到餐桌，成为贺州文旅和农产展示的重要形式。", "春季新茶上市时最佳", ["昭平茶", "鸡肉", "菌菇", "点心"], ["昭平茶宴", "Zhaoping tea banquet"]),
    food("guangxi-hezhou-kejia-niangdoufu", "客家酿豆腐", "Hakka Stuffed Tofu", "客家菜", "豆香肉香、汤汁清鲜、口感温润", "以豆腐酿入猪肉馅后煎焖，味道朴实鲜美，是贺州客家家庭和农家菜馆常见传统菜", "贺州处于客家文化影响区，酿豆腐随家庭宴席和节庆待客传承，体现客家人善用豆制品的饮食智慧。", "四季皆宜，家宴聚餐最佳", ["豆腐", "猪肉", "香菇", "葱"], ["贺州客家酿豆腐", "Hakka stuffed tofu"])
  ]),
  makeCity("guangxi-hechi", "河池市", [
    food("guangxi-hechi-yizhou-liangcai", "宜州凉菜", "Yizhou Cold Dishes", "凉菜", "酸辣清爽、配料丰富、开胃解腻", "以米粉、蔬菜、豆制品或肉类凉拌，加入酸醋、辣椒、花生和香料，是宜州街头常见开胃小吃", "宜州凉菜与桂西北酸辣调味和集市小吃传统相关，适合湿热天气，也体现本地对凉拌风味的偏爱。", "夏季最佳，冷拌最清爽", ["米粉", "酸醋", "辣椒", "花生"], ["宜州凉菜", "Yizhou cold dishes"]),
    food("guangxi-hechi-huanjiang-xiangzhu", "环江香猪", "Huanjiang Mini Pig", "肉食特产", "肉质细嫩、脂香清甜、口感紧实", "以环江香猪烤、炖或白切，猪肉细嫩而香，是河池毛南族地区重要的特色肉食", "环江香猪是地方优良畜禽品种，传统饲养和民族宴席共同塑造其名气，是河池农特产品代表。", "秋冬最佳，宴席和烧烤更常见", ["香猪肉", "姜", "香料", "辣椒"], ["环江香猪", "Huanjiang mini pig"]),
    food("guangxi-hechi-bama-xiangzhu", "巴马香猪", "Bama Mini Pig", "肉食特产", "皮薄肉嫩、脂香柔和、肉味清甜", "以巴马香猪为食材，可烤、炖、蒸或白切，肉质细嫩，是巴马长寿乡重要美食名片", "巴马香猪依托本地生态环境和传统养殖成名，常与长寿养生旅游结合，成为河池对外传播的代表食材。", "四季皆宜，秋冬热菜更香", ["巴马香猪肉", "姜", "葱", "香料"], ["巴马香猪", "Bama mini pig"]),
    food("guangxi-hechi-duan-hanoufen", "都安旱藕粉", "Duan Canna Starch Noodles", "粉品", "口感爽滑、清香细腻、汤拌皆宜", "以旱藕加工成粉或粉丝，可煮汤、凉拌或炒制，质地滑爽，是都安瑶乡特色农产品", "都安旱藕粉来自山区旱藕种植和加工传统，既是日常食材，也是地方特产和伴手礼。", "四季皆宜，夏季凉拌更清爽", ["旱藕粉", "清水", "酸醋", "辣椒"], ["都安旱藕粉", "Duan canna starch noodles"]),
    food("guangxi-hechi-yaucha", "河池油茶", "Hechi Oil Tea", "茶食", "茶香咸鲜、姜味温热、山地风味浓", "以茶叶、姜、油炒煮成茶汤，配花生、炒米、糯米粑或小吃，是河池多民族地区常见待客茶食", "河池油茶与瑶、壮、毛南等山地民族生活相关，热茶能驱寒提神，也承担亲友相聚的礼仪功能。", "秋冬最佳，山地清晨热饮最舒服", ["茶叶", "姜", "花生", "炒米"], ["河池油茶", "Hechi oil tea"])
  ]),
  makeCity("guangxi-laibin", "来宾市", [
    food("guangxi-laibin-xincheng-nuoyumiyan", "忻城糯玉米宴", "Xincheng Glutinous Corn Banquet", "特产宴", "玉米清甜、口感软糯、搭配朴实", "以忻城糯玉米入菜、入点和入汤，搭配肉类、蔬菜和甜品，突出本地玉米的软糯香甜", "忻城糯玉米依托地方农业和山地种植成名，主题宴把日常粮食转化为展示农产的餐饮形式。", "夏秋最佳，新鲜糯玉米上市时最香", ["糯玉米", "猪肉", "蔬菜", "蜂蜜"], ["忻城糯玉米宴", "Xincheng glutinous corn banquet"]),
    food("guangxi-laibin-wuxuan-hongzaosuan", "武宣红糟酸", "Wuxuan Red Yeast Pickles", "酱腌菜", "酸香发酵、颜色红亮、开胃下饭", "以红糟发酵调味蔬菜、肉类或鱼类，酸香浓郁，色泽红润，是武宣一带很有特色的发酵风味", "红糟酸体现桂中地区利用米酒副产物和发酵保存食材的经验，常在家庭餐桌和乡镇小馆中出现。", "四季皆宜，夏季酸爽更开胃", ["红糟", "蔬菜", "辣椒", "食盐"], ["武宣红糟酸", "Wuxuan red yeast pickles"]),
    food("guangxi-laibin-xiangzhou-mibing", "象州米饼", "Xiangzhou Rice Cakes", "糕点", "米香酥甜、口感松脆、乡土味浓", "以大米粉、糖、芝麻或花生制成饼，烘烤后香脆，常作为象州传统节令糕点和手信", "象州米饼与当地稻米加工和节庆礼俗相关，过去多在春节前制作，寓意丰收和团圆。", "春节前后最佳，四季佐茶皆宜", ["米粉", "白糖", "芝麻", "花生"], ["象州米饼", "Xiangzhou rice cakes"]),
    food("guangxi-laibin-suanyu", "来宾酸鱼", "Laibin Sour Fish", "腌制鱼", "酸香发酵、鱼肉紧实、辣味清爽", "以鲜鱼配盐、米饭、辣椒和香料腌制发酵，可蒸可炒，酸味开胃，是来宾壮乡餐桌上的传统风味", "酸鱼源于多民族地区保存鱼肉的智慧，发酵酸香与稻米文化结合，常在节庆和待客中出现。", "秋冬腌制后最佳", ["鲜鱼", "糯米饭", "辣椒", "食盐"], ["来宾酸鱼", "Laibin sour fish"]),
    food("guangxi-laibin-jinxiu-yaojia-larou", "金秀瑶家腊肉", "Jinxiu Yao Smoked Bacon", "腊味", "烟熏浓香、咸鲜耐嚼、肉味醇厚", "以猪肉腌制后柴火烟熏，切片可炒笋、蒸食或炖菜，是金秀瑶族山地年节储肉和待客风味", "瑶家腊肉与大瑶山冬季储藏、火塘烟熏和杀年猪习俗相关，承载山地民族生活记忆。", "冬春最佳，春节前后最有年味", ["猪肉", "食盐", "花椒", "柴火烟熏"], ["金秀瑶家腊肉", "Jinxiu Yao smoked bacon"])
  ]),
  makeCity("guangxi-chongzuo", "崇左市", [
    food("guangxi-chongzuo-suanzhou", "崇左酸粥", "Chongzuo Sour Congee", "粥品", "酸香清爽、米香柔和、开胃解腻", "以发酵米粥或酸汤粥为基础，搭配蔬菜、肉类或小菜，酸味柔和，是崇左边境地区很有地方性的家常食品", "酸粥体现桂西南湿热气候下的酸食传统，发酵米香和清爽口感适合日常佐餐，也常见于乡镇小店。", "夏季最佳，酸爽开胃", ["大米", "酸汤", "蔬菜", "肉末"], ["崇左酸粥", "Chongzuo sour congee"]),
    food("guangxi-chongzuo-pingxiang-juantongfen", "凭祥卷筒粉", "Pingxiang Rice Noodle Rolls", "早点", "粉皮柔滑、馅料清香、酱汁酸辣", "以米浆蒸成薄皮，卷入肉末、木耳、豆角或蔬菜，淋酱汁食用，是凭祥街头常见早餐", "凭祥卷筒粉受广西米粉传统和边境饮食交流影响，做法轻巧，适合湿热边城的清晨节奏。", "四季皆宜，早餐现蒸最佳", ["米浆", "猪肉", "木耳", "豆角"], ["凭祥卷筒粉", "Pingxiang rice noodle rolls"]),
    food("guangxi-chongzuo-longzhou-jiroufen", "龙州鸡肉粉", "Longzhou Chicken Rice Noodles", "米粉", "鸡汤清鲜、粉条爽滑、鸡肉细嫩", "以鸡汤、鸡肉和米粉搭配，汤味清甜，常配酸料、辣椒和香菜，是龙州一带日常粉品", "龙州鸡肉粉与边境商贸、壮乡米粉和家常鸡汤传统相关，粉店让它成为当地人熟悉的早餐选择。", "四季皆宜，清晨热汤粉最佳", ["米粉", "鸡肉", "鸡汤", "香菜"], ["龙州鸡肉粉", "Longzhou chicken rice noodles"]),
    food("guangxi-chongzuo-daxin-kudingchayan", "大新苦丁茶宴", "Daxin Kuding Tea Banquet", "茶宴", "茶香清苦、回甘明显、菜品清润", "以大新苦丁茶入菜、入汤、入点或入饮，搭配山珍、肉类和甜品，突出苦后回甘的茶味特色", "大新苦丁茶依托桂西南山地茶树资源和民间饮茶习惯，茶宴把传统茶饮延伸为文旅餐饮体验。", "春秋最佳，茶香最清雅", ["苦丁茶", "鸡肉", "菌菇", "点心"], ["大新苦丁茶宴", "Daxin kuding tea banquet"]),
    food("guangxi-chongzuo-fusui-quli-yusheng", "扶绥渠黎鱼生", "Fusui Quli Fish Sashimi", "鱼生", "鱼片爽脆、配料清香、蘸料酸辣", "以渠黎一带鲜鱼薄切，配紫苏、花生、姜丝、酸料和蘸汁拌食，是扶绥宴席和聚餐中的河鲜风味", "渠黎鱼生依托左江水系鱼产和壮乡待客传统，讲究鱼鲜、刀工和配料，常用于亲友聚会。", "秋冬最佳，鱼肉紧实时更爽", ["鲜鱼", "紫苏", "花生", "姜丝"], ["扶绥渠黎鱼生", "Fusui Quli fish sashimi"])
  ])
]
