import type { CityFood, Food } from "../types"

const province = "广东"
const provinceId = "guangdong"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。广东饮食受珠江水网、南海海产、岭南物产、广府茶楼、潮汕工夫、客家山居、侨乡往来和商贸港口共同影响，讲究清鲜、本味、火候、刀工、汤水和时令，也擅长把海鲜、禽肉、米制品、烧腊、甜品、粥粉面饭与早茶点心做出细腻层次。许多菜点看似温和，却在选料、腌制、熬汤、蒸制、卤水和酱汁中体现功夫；有的适合清晨饮茶，有的适合夜宵排档，有的常在节令宴席和家庭团聚中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地物产、生活节奏、待客方式和岭南烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、商贸往来、民间节令和本地餐饮传统密切相关。${seed.history}经过茶楼酒家、街头摊点、老字号、海鲜排档、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const guangdong: CityFood[] = [
  makeCity("guangdong-guangzhou", "广州市", [
    food("guangdong-guangzhou-baiqieji", "白切鸡", "Cantonese Poached Chicken", "名菜", "皮爽肉嫩、清鲜原味、蘸料提香", "以整鸡浸熟后斩件上桌，讲究鸡肉刚熟、骨边微红、皮肉爽滑，常配姜葱蓉或沙姜酱食用，是广府宴席中检验食材和火候的经典菜", "白切鸡扎根广府宴饮和家庭待客传统，强调不以重味遮盖鸡肉本味，茶楼酒家和家宴共同推动它成为粤菜基础名菜。", "四季皆宜，春秋鸡肉细嫩时最佳", ["清远鸡或三黄鸡", "姜", "葱", "花生油"], ["广州白切鸡", "Cantonese poached chicken"]),
    food("guangdong-guangzhou-shaoe", "烧鹅", "Cantonese Roast Goose", "烧腊", "皮脆肉香、油润甘鲜、酱香浓郁", "以整鹅腌制、风干后挂炉烧制，外皮枣红酥脆，鹅肉多汁，常配酸梅酱，是广州烧腊铺和酒楼饭市中的招牌风味", "广州烧鹅承接岭南烧腊技艺，炉温、风干和腌料决定成败，随着烧腊档和茶楼饭市传播，成为广府餐桌的标志。", "秋冬最佳，节庆聚餐更常见", ["鹅", "酸梅酱", "五香粉", "麦芽糖"], ["广州烧鹅", "Cantonese roast goose"]),
    food("guangdong-guangzhou-chashao", "叉烧", "Cantonese Char Siu", "烧腊", "蜜香焦甜、肉质软嫩、酱香入味", "以猪梅肉或五花肉腌入叉烧酱、蜂蜜和香料后烤制，色泽红亮，肥瘦相间，是烧腊饭、叉烧包和广式家常菜的重要基础", "叉烧来自广府烧烤肉食传统，早年以叉穿肉块入炉而得名，后来成为茶楼点心、烧腊档和家庭烹饪都离不开的经典。", "四季皆宜，午餐烧腊饭最常见", ["猪梅肉", "叉烧酱", "蜂蜜", "料酒"], ["广州叉烧", "Cantonese char siu"]),
    food("guangdong-guangzhou-xiajiao", "虾饺", "Har Gow Shrimp Dumplings", "早茶点心", "皮薄晶莹、虾肉弹牙、清鲜微甜", "以澄面皮包入鲜虾馅蒸制，外皮半透明，褶纹细致，入口能感到虾肉弹性，是广州早茶中最具代表性的点心之一", "虾饺由广州茶楼点心师傅改良而成，体现广式点心对皮、馅和蒸制火候的精细追求，长期稳居早茶桌核心位置。", "四季皆宜，早茶时段最地道", ["鲜虾", "澄面", "猪肥膘", "竹笋"], ["广州虾饺", "har gow shrimp dumplings"]),
    food("guangdong-guangzhou-ganzheng-shaomai", "干蒸烧卖", "Cantonese Pork Siu Mai", "早茶点心", "肉香鲜甜、口感弹润、蒸香明显", "以薄皮包入猪肉、虾仁、香菇等馅料，顶部常点缀鱼子或蟹子，蒸熟后肉汁丰润，是广式早茶最常见的蒸点之一", "干蒸烧卖在广州茶楼随点心文化成熟而普及，师傅通过剁馅、调味和蒸制保持弹性，使它成为老少皆宜的经典。", "四季皆宜，早茶和午市最常见", ["猪肉", "虾仁", "香菇", "烧卖皮"], ["广州干蒸烧卖", "Cantonese siu mai"]),
    food("guangdong-guangzhou-tingzai-zhou", "艇仔粥", "Tingzai Congee", "粥品", "粥底绵滑、配料丰富、鲜香清润", "以白粥为底，加入鱼片、花生、油条丝、海蜇、葱花等配料，口感层次丰富，体现广州粥品细腻而灵活的特点", "艇仔粥相传与珠江水上人家和荔湾艇仔售粥有关，后来进入粥店和茶楼，成为广州城市记忆中的一碗粥。", "四季皆宜，夜宵和早餐都适合", ["大米", "鱼片", "花生", "油条"], ["广州艇仔粥", "Tingzai congee"]),
    food("guangdong-guangzhou-changfen", "肠粉", "Cantonese Rice Noodle Rolls", "早点", "粉皮嫩滑、酱汁咸甜、馅料清鲜", "以米浆蒸成薄皮，包入牛肉、鲜虾、鸡蛋或叉烧，再淋豉油，入口柔滑，是广州街头早餐和茶楼点心都常见的米制品", "肠粉源于岭南米浆蒸制传统，广州把它发展出布拉、抽屉蒸和茶楼点心等多种形态，成为日常饮食高频选择。", "四季皆宜，清晨现蒸最佳", ["米浆", "鸡蛋", "鲜虾", "豉油"], ["广州肠粉", "Cantonese rice noodle rolls"]),
    food("guangdong-guangzhou-yuntunmian", "云吞面", "Wonton Noodles", "面食", "汤清鲜甜、面条爽脆、云吞弹口", "以竹升面配鲜虾云吞和大地鱼汤底，面条细韧爽口，云吞馅鲜甜，是广州老牌面家最具代表性的粥粉面之一", "云吞面受广府面食、港澳茶餐和南洋交流影响，老面店通过汤底、面身和云吞馅保持传统，形成稳定城市味道。", "四季皆宜，午餐和夜宵常见", ["竹升面", "鲜虾", "猪肉", "大地鱼"], ["广州云吞面", "wonton noodles"]),
    food("guangdong-guangzhou-luobo-niuza", "萝卜牛杂", "Radish Beef Offal Stew", "小吃", "卤香浓郁、萝卜清甜、牛杂软韧", "以牛肚、牛肺、牛肠等牛杂与白萝卜同煮，配柱侯酱或辣酱，热气腾腾，是广州街头小吃和夜市档口的经典", "萝卜牛杂来自广府市井饮食对下脚料的巧妙利用，街边档和骑楼小店让它成为城市烟火气很足的味道。", "秋冬最佳，街头热食最舒服", ["牛杂", "白萝卜", "柱侯酱", "香料"], ["广州萝卜牛杂", "radish beef offal stew"]),
    food("guangdong-guangzhou-shuangpinai", "双皮奶", "Double-Skin Milk Pudding", "甜品", "奶香浓郁、质地嫩滑、甜润清雅", "以水牛奶、蛋清和糖蒸制而成，表面形成细腻奶皮，入口柔滑香甜，是广州甜品铺和顺德甜品体系中很受欢迎的经典", "双皮奶源于珠三角奶业和广府甜品传统，广州甜品店长期供应，使它从地方乳制甜点发展为岭南甜品代表。", "四季皆宜，夏季冷食更清爽", ["水牛奶", "蛋清", "白糖", "牛奶皮"], ["广州双皮奶", "double skin milk pudding"])
  ]),
  makeCity("guangdong-shenzhen", "深圳市", [
    food("guangdong-shenzhen-guangming-ruge", "光明乳鸽", "Guangming Roast Squab", "名菜", "皮脆肉嫩、汁水丰盈、肉香清甜", "以乳鸽腌制后炸制或烤制，讲究外皮酥香、鸽肉鲜嫩多汁，是深圳光明地区最具代表性的地方名菜", "光明乳鸽依托光明农场和城市餐饮传播成名，见证深圳从农场风味到现代都市美食名片的转变。", "四季皆宜，秋冬聚餐更受欢迎", ["乳鸽", "酱油", "蜂蜜", "香料"], ["光明乳鸽", "Guangming roast squab"]),
    food("guangdong-shenzhen-shajing-hao", "沙井蚝", "Shajing Oysters", "海鲜", "蚝肉肥美、鲜甜浓郁、海味明显", "以沙井一带蚝为核心，可清蒸、煎蛋、煮粥或做蚝豉，肉质饱满，体现深圳西部沿海传统海产风味", "沙井蚝养殖历史悠久，曾是珠江口重要海产，现代深圳仍以它连接城市记忆和海洋物产。", "冬春最佳，蚝肉肥厚时最鲜", ["生蚝", "姜", "葱", "蒜蓉"], ["深圳沙井蚝", "Shajing oysters"]),
    food("guangdong-shenzhen-zaocha", "深圳早茶", "Shenzhen Dim Sum Brunch", "早茶", "点心多样、清鲜精致、咸甜兼备", "融合广府点心、潮汕小食和都市餐饮风格，常见虾饺、烧卖、凤爪、肠粉和粥品，是深圳家庭聚会和商务餐饮常见形式", "深圳作为移民城市汇聚广东各地饮食，早茶既延续广府茶楼传统，也呈现更开放的都市餐饮选择。", "四季皆宜，周末上午最有氛围", ["虾饺", "烧卖", "茶叶", "肠粉"], ["深圳早茶", "Shenzhen dim sum brunch"]),
    food("guangdong-shenzhen-kejia-niangdoufu", "客家酿豆腐", "Hakka Stuffed Tofu", "客家菜", "豆香肉香、汤汁清鲜、口感嫩滑", "以豆腐块酿入猪肉馅或鱼肉馅，煎香后焖煮，外层豆香细腻，内馅咸鲜，是深圳龙岗等客家地区的传统菜", "深圳东部保留客家聚落和围屋文化，酿豆腐随客家家庭宴席传承，成为本地历史层次的重要味道。", "四季皆宜，家宴聚餐最常见", ["豆腐", "猪肉", "香菇", "葱"], ["深圳客家酿豆腐", "Hakka stuffed tofu"]),
    food("guangdong-shenzhen-yueshi-shaola", "粤式烧腊", "Cantonese Roasted Meats", "烧腊", "酱香油润、肉香浓郁、甜咸平衡", "包括烧鹅、叉烧、烧肉、油鸡等多种熟肉，常配米饭和例汤，是深圳快餐、茶餐厅和社区饭市的高频选择", "深圳人口流动大，粤式烧腊以出餐快、口味稳和适合外卖的优势，成为都市日常餐饮的重要组成。", "四季皆宜，午晚餐最常见", ["叉烧", "烧鹅", "烧肉", "豉油鸡"], ["深圳粤式烧腊", "Cantonese roasted meats"]),
    food("guangdong-shenzhen-chaoshan-niurou-huoguo", "潮汕牛肉火锅", "Chaoshan Beef Hot Pot", "火锅", "牛肉鲜嫩、汤底清鲜、蘸料沙茶香", "以新鲜牛肉按部位现切下锅，配清汤、牛肉丸、沙茶酱和芹菜粒，强调食材新鲜和涮煮秒数，是深圳很受欢迎的潮汕风味", "大量潮汕人来到深圳创业生活，牛肉火锅随社群和餐饮品牌扩张，成为深圳夜宵聚餐的重要类型。", "四季皆宜，秋冬围炉更舒服", ["鲜牛肉", "牛骨汤", "沙茶酱", "芹菜"], ["深圳潮汕牛肉火锅", "Chaoshan beef hot pot"]),
    food("guangdong-shenzhen-changfen", "肠粉", "Rice Noodle Rolls", "早点", "粉皮嫩滑、酱汁鲜甜、馅料灵活", "以米浆蒸成薄皮，包入鸡蛋、牛肉、鲜虾或叉烧，淋入豉油，是深圳社区早餐店和茶楼都常见的日常小吃", "深圳肠粉融合广府、潮汕和客家做法，移民城市的多元餐饮让同一份肠粉拥有不同口感版本。", "四季皆宜，早餐现蒸最地道", ["米浆", "鸡蛋", "牛肉", "豉油"], ["深圳肠粉", "rice noodle rolls"]),
    food("guangdong-shenzhen-haixianzhou", "海鲜粥", "Seafood Congee", "粥品", "粥底绵滑、海味清鲜、口感温润", "以白粥为底加入虾、蟹、鱼片、贝类或蚝，慢煮至鲜味融入米粒，是深圳沿海餐饮和夜宵排档常见的暖胃粥品", "海鲜粥连接深圳滨海城市属性和广东粥品传统，排档、小店和家庭餐桌都把它视作清鲜耐吃的选择。", "四季皆宜，秋冬夜宵更暖胃", ["大米", "鲜虾", "鱼片", "贝类"], ["深圳海鲜粥", "seafood congee"])
  ]),
  makeCity("guangdong-zhuhai", "珠海市", [
    food("guangdong-zhuhai-hengqin-hao", "横琴蚝", "Hengqin Oysters", "海鲜", "蚝肉肥厚、鲜甜带海味、汁水丰盈", "以横琴海域出产的蚝为核心，可清蒸、蒜蓉烤、煮粥或煎蛋，肉质饱满，是珠海最具代表性的海鲜名片", "横琴蚝依托咸淡水交汇海域和养殖传统成名，随着横琴发展和海鲜餐饮传播，成为珠海旅游餐桌的必点。", "冬春最佳，蚝肉最肥美", ["横琴蚝", "蒜蓉", "姜", "粉丝"], ["横琴蚝", "Hengqin oysters"]),
    food("guangdong-zhuhai-haixian", "珠海海鲜", "Zhuhai Seafood", "海鲜", "清鲜原味、种类丰富、海味自然", "集合鱼、虾、蟹、贝等南海海产，常以清蒸、白灼、椒盐或煮粥呈现，突出鲜活食材本味", "珠海滨海而生，渔港、海岛和海鲜街共同塑造城市餐饮记忆，海鲜也成为游客认识珠海最直接的味道。", "四季皆宜，休渔期后海鲜更丰富", ["海鱼", "鲜虾", "螃蟹", "贝类"], ["珠海海鲜", "Zhuhai seafood"]),
    food("guangdong-zhuhai-doumen-zhongke-xie", "斗门重壳蟹", "Doumen Double-Shell Crab", "海鲜", "蟹肉鲜甜、膏脂丰润、壳薄肉嫩", "以斗门水域出产的重壳蟹为食材，常清蒸或姜葱炒，蟹肉紧实，蟹膏香浓，是珠海斗门的特色水产", "斗门重壳蟹因水网养殖和地方食蟹传统受到重视，季节性强，常出现在本地宴席和海鲜餐馆。", "夏秋最佳，重壳期最有特色", ["重壳蟹", "姜", "葱", "黄酒"], ["斗门重壳蟹", "Doumen double shell crab"]),
    food("guangdong-zhuhai-baijiao-hailu", "白蕉海鲈", "Baijiao Sea Bass", "海鲜", "鱼肉细嫩、鲜甜清爽、汤汁清鲜", "以白蕉海鲈清蒸、煮汤或红烧，鱼肉厚实少腥，适合突出淡雅鲜味，是珠海重要的水产特产", "白蕉海鲈依托斗门养殖水域和品牌化农渔产品发展，逐渐从地方鱼鲜成为珠海对外展示的特色食材。", "四季皆宜，春秋鱼肉更鲜嫩", ["海鲈鱼", "姜", "葱", "蒸鱼豉油"], ["白蕉海鲈", "Baijiao sea bass"]),
    food("guangdong-zhuhai-chaguo", "茶果", "Zhuhai Tea Cakes", "米食", "软糯清香、馅料咸甜、乡土味浓", "以糯米粉或粘米粉制作外皮，包入萝卜丝、花生、芝麻或豆沙等馅料，是珠海乡村节令和客家广府交汇地区常见小吃", "茶果常用于节庆、祭祖和走亲访友，体现珠海乡土社会以米食表达礼俗和团圆的传统。", "春秋和节庆时最常见", ["糯米粉", "萝卜丝", "花生", "芝麻"], ["珠海茶果", "Zhuhai tea cakes"])
  ]),
  makeCity("guangdong-shantou", "汕头市", [
    food("guangdong-shantou-chaoshan-niurou-huoguo", "潮汕牛肉火锅", "Chaoshan Beef Hot Pot", "火锅", "牛肉鲜甜、汤底清澈、沙茶浓香", "以当天分割的新鲜牛肉按部位现切现涮，配牛骨清汤、牛肉丸和沙茶酱，讲究涮煮秒数，是汕头潮汕饮食代表", "潮汕牛肉火锅依托本地屠宰流通、精细分部位吃法和夜宵文化发展，汕头是其最重要的核心城市之一。", "四季皆宜，秋冬围炉最佳", ["鲜牛肉", "牛肉丸", "牛骨汤", "沙茶酱"], ["汕头潮汕牛肉火锅", "Chaoshan beef hot pot"]),
    food("guangdong-shantou-changfen", "汕头肠粉", "Shantou Rice Noodle Rolls", "早点", "粉皮柔滑、馅料丰盛、酱汁浓香", "以米浆蒸皮，常包入鸡蛋、猪肉、虾仁、生蚝、豆芽和蔬菜，淋上潮汕风格酱汁，分量扎实", "汕头肠粉与广府肠粉同源但风格更豪爽，潮汕早餐店把丰富馅料和本地酱汁发展成鲜明特色。", "四季皆宜，早餐现蒸最佳", ["米浆", "鸡蛋", "猪肉", "虾仁"], ["汕头肠粉", "Shantou rice noodle rolls"]),
    food("guangdong-shantou-haolao", "蚝烙", "Chaoshan Oyster Omelette", "小吃", "外缘焦香、蚝肉鲜甜、薯粉软韧", "以鲜蚝、薯粉浆和鸡蛋煎成，外脆内嫩，常蘸鱼露或辣椒酱，是潮汕夜宵和小吃摊的经典", "蚝烙来自潮汕沿海蚝产和薯粉烹调传统，汕头小吃店和夜市长期供应，使它成为潮味代表。", "冬春最佳，蚝肉肥美时最香", ["鲜蚝", "薯粉", "鸡蛋", "鱼露"], ["汕头蚝烙", "Chaoshan oyster omelette"]),
    food("guangdong-shantou-lue", "卤鹅", "Chaoshan Braised Goose", "卤味", "卤香醇厚、鹅肉紧实、咸鲜回甘", "以狮头鹅或本地鹅经潮汕卤水慢卤，卤汁中有南姜、八角、桂皮等香料，肉香厚重，是汕头宴席和熟食档招牌", "潮汕卤鹅体现卤水文化和狮头鹅养殖传统，节庆祭祖、家宴和卤味档共同维系它的重要地位。", "四季皆宜，春节和祭祖时更常见", ["鹅", "南姜", "卤水", "香料"], ["汕头卤鹅", "Chaoshan braised goose"]),
    food("guangdong-shantou-guotiaotang", "粿条汤", "Kway Teow Soup", "粿条", "汤清鲜甜、粿条柔滑、配料朴实", "以粿条配猪骨汤、肉片、肉丸、鱼丸和青菜，汤味清爽，是汕头街头早餐和夜宵都常见的日常主食", "粿条汤承载潮汕米制品传统和小店经济，简单一碗却体现汤底、粿条和丸类配料的本地功夫。", "四季皆宜，早餐和夜宵都适合", ["粿条", "猪骨汤", "肉丸", "青菜"], ["汕头粿条汤", "kway teow soup"])
  ]),
  makeCity("guangdong-foshan", "佛山市", [
    food("guangdong-foshan-shunde-shuangpinai", "顺德双皮奶", "Shunde Double-Skin Milk Pudding", "甜品", "奶香浓郁、质地嫩滑、甜润清雅", "以水牛奶、蛋清和糖蒸制，表层凝成细腻奶皮，入口滑嫩，是顺德甜品体系中最有名的代表之一", "顺德双皮奶依托珠三角水牛奶和甜品铺传统成名，甜品师傅对火候和奶皮的控制决定口感。", "四季皆宜，夏季冷食更清爽", ["水牛奶", "蛋清", "白糖", "牛奶"], ["顺德双皮奶", "Shunde double skin milk pudding"]),
    food("guangdong-foshan-shunde-yusheng", "顺德鱼生", "Shunde Fish Sashimi", "鱼生", "鱼片爽脆、配料清香、口感层次丰富", "以新鲜淡水鱼或海鱼薄切，配姜丝、葱丝、花生、芝麻和调味汁拌食，讲究刀工和食材新鲜", "顺德鱼生体现顺德厨师对鱼鲜和刀工的极致追求，也与岭南水乡食鱼传统和宴席文化密不可分。", "秋冬最佳，鱼肉紧实时更爽", ["鲜鱼", "姜丝", "花生", "芝麻"], ["顺德鱼生", "Shunde fish sashimi"]),
    food("guangdong-foshan-junan-zhengzhu", "均安蒸猪", "Junan Steamed Pig", "宴席菜", "皮爽肉嫩、蒸香浓郁、肥而不腻", "以整猪腌制后蒸熟，切件上桌，猪皮爽脆、肉质鲜嫩，是顺德均安宴席和乡村大盆菜中极具气势的菜", "均安蒸猪源于乡村宴席和节庆祭祀传统，整猪蒸制体现热闹、丰盛和共享的岭南宴饮文化。", "节庆和秋冬宴席最佳", ["猪", "五香粉", "盐", "蒜"], ["均安蒸猪", "Junan steamed pig"]),
    food("guangdong-foshan-manggongbing", "佛山盲公饼", "Foshan Mang Gong Biscuit", "糕点", "酥香微甜、坚果味足、耐嚼不腻", "以面粉、糖、花生、芝麻等制成，饼身紧实香甜，是佛山传统糕点和伴手礼中的老字号代表", "盲公饼与佛山老字号糕点铺和民间故事相关，便于保存携带，长期作为走亲访友的岭南手信。", "四季皆宜，节庆馈赠更常见", ["面粉", "花生", "芝麻", "白糖"], ["佛山盲公饼", "Foshan Mang Gong biscuit"]),
    food("guangdong-foshan-daliang-chaoniunai", "大良炒牛奶", "Daliang Fried Milk", "甜品", "奶香嫩滑、口感细腻、清甜柔和", "以牛奶、蛋清和淀粉调成浆后轻炒成嫩滑凝乳，入口柔软细腻，是顺德厨艺中极显火候的甜品菜", "大良炒牛奶体现顺德厨师对乳品和火候的掌控，传统酒楼把水牛奶变化成精细菜式，成为顺德名菜。", "四季皆宜，春秋餐后最适合", ["牛奶", "蛋清", "淀粉", "白糖"], ["大良炒牛奶", "Daliang fried milk"])
  ]),
  makeCity("guangdong-shaoguan", "韶关市", [
    food("guangdong-shaoguan-nanxiong-banya", "南雄板鸭", "Nanxiong Cured Duck", "腊味", "咸香紧实、风干味浓、肉香悠长", "以鸭子腌制风干而成，可蒸、焖或炒食，肉质紧实，香气浓郁，是韶关南雄秋冬季很有代表性的腊味", "南雄板鸭与粤北山区秋冬风干气候和年节储肉传统相关，过去常为节礼，如今也是地方特产。", "秋冬最佳，春节前后最常见", ["鸭", "食盐", "五香粉", "米酒"], ["南雄板鸭", "Nanxiong cured duck"]),
    food("guangdong-shaoguan-tongshaobing", "韶关铜勺饼", "Shaoguan Copper-Spoon Cake", "小吃", "外酥内香、咸鲜可口、米香明显", "以米浆和花生、虾米、葱花等配料放入铜勺油炸成饼，形态小巧酥脆，是韶关街头传统小吃", "铜勺饼来自粤北民间油炸米食传统，工具形态和热油香气让它成为集市、庙会和老街摊点的记忆。", "四季皆宜，刚出锅最香", ["米浆", "花生", "虾米", "葱花"], ["韶关铜勺饼", "Shaoguan copper spoon cake"]),
    food("guangdong-shaoguan-kejia-niangdoufu", "客家酿豆腐", "Hakka Stuffed Tofu", "客家菜", "豆香肉香、汤汁鲜美、口感嫩滑", "以豆腐酿入猪肉馅煎香后焖煮，豆腐吸收肉汁，味道朴实鲜美，是韶关客家聚落常见家宴菜", "韶关地处粤北，客家饮食影响深厚，酿豆腐随围屋、宗族宴席和家庭节庆传承至今。", "四季皆宜，家宴待客最常见", ["豆腐", "猪肉", "香菇", "葱"], ["韶关客家酿豆腐", "Hakka stuffed tofu"]),
    food("guangdong-shaoguan-suasunya", "酸笋鸭", "Sour Bamboo Shoot Duck", "家常菜", "酸香开胃、鸭肉浓郁、微辣下饭", "以鸭肉和发酵酸笋同焖，酸笋去腥增香，汤汁鲜辣开胃，是粤北山区常见的家常风味", "酸笋鸭体现粤北保存竹笋和烹鸭的民间经验，酸香味型也反映山地饮食对开胃下饭的追求。", "夏秋最佳，酸爽开胃", ["鸭肉", "酸笋", "辣椒", "姜"], ["韶关酸笋鸭", "sour bamboo shoot duck"]),
    food("guangdong-shaoguan-danxiashan-doufu", "丹霞山豆腐", "Danxia Mountain Tofu", "豆制品", "豆香清鲜、口感嫩滑、乡土味浓", "以丹霞山周边黄豆和山泉水制作豆腐，可煎、炖或配汤，突出豆香和水质带来的细嫩口感", "丹霞山豆腐与景区周边农家菜和手工豆腐作坊相关，游客登山后常以豆腐菜认识粤北乡土风味。", "四季皆宜，春秋出游时最常见", ["黄豆", "山泉水", "葱", "酱油"], ["丹霞山豆腐", "Danxia Mountain tofu"])
  ]),
  makeCity("guangdong-heyuan", "河源市", [
    food("guangdong-heyuan-kejia-niangdoufu", "河源客家酿豆腐", "Heyuan Hakka Stuffed Tofu", "客家菜", "豆香细腻、馅料咸鲜、汤汁温润", "以豆腐酿入肉馅，煎至微黄后焖煮，豆腐嫩而不散，肉馅鲜香，是河源客家宴席和家庭餐桌的代表", "河源是客家文化重要区域，酿豆腐承载迁徙、团聚和节庆待客记忆，长期在围屋和乡村宴席中传承。", "四季皆宜，家宴聚餐最佳", ["豆腐", "猪肉", "香菇", "葱"], ["河源客家酿豆腐", "Heyuan Hakka stuffed tofu"]),
    food("guangdong-heyuan-dongjiang-yanjuji", "东江盐焗鸡", "Dongjiang Salt-Baked Chicken", "客家菜", "咸香入骨、鸡肉嫩滑、香气醇厚", "以整鸡用盐焗或盐焗风味烹制，鸡皮爽滑，肉质鲜嫩，香气深入骨肉，是东江流域客家菜代表", "盐焗鸡与客家人保存和烹制禽肉的传统有关，东江流域餐馆把它做成极具辨识度的地方名菜。", "四季皆宜，秋冬宴席更常见", ["鸡", "粗盐", "沙姜", "盐焗粉"], ["东江盐焗鸡", "Dongjiang salt baked chicken"]),
    food("guangdong-heyuan-zijin-badaotang", "紫金八刀汤", "Zijin Eight-Cut Pork Soup", "汤羹", "汤鲜肉嫩、胡椒暖香、清爽扎实", "以猪肉不同部位快速切片入汤，搭配猪杂和胡椒调味，汤清味鲜，是河源紫金极具地方性的早餐汤食", "紫金八刀汤源于客家地区对猪肉鲜度和刀工的讲究，清晨一碗热汤体现乡镇集市的生活节奏。", "秋冬最佳，早餐热食最舒服", ["猪肉", "猪杂", "胡椒", "葱"], ["紫金八刀汤", "Zijin eight cut pork soup"]),
    food("guangdong-heyuan-mifen", "河源米粉", "Heyuan Rice Noodles", "米粉", "粉条爽滑、汤味清鲜、口感朴实", "以米粉配肉片、青菜、客家汤底或炒制调味，做法家常，适合作为早餐和午餐，是河源日常小吃之一", "河源米粉承接客家米制品传统，乡镇粉店和家庭厨房都有各自汤底与配料，形成朴素稳定的地方味道。", "四季皆宜，早餐最常见", ["米粉", "猪肉", "青菜", "高汤"], ["河源米粉", "Heyuan rice noodles"]),
    food("guangdong-heyuan-lianping-mitao-yan", "连平鹰嘴蜜桃宴", "Lianping Honey Peach Banquet", "特产宴", "果香清甜、酸甜清爽、搭配轻盈", "以连平鹰嘴蜜桃入菜、入点或入饮，搭配肉类、甜品和凉菜，突出本地水果的香气和季节感", "连平鹰嘴蜜桃因山地果园和优良风味成名，餐饮业将鲜桃延伸为主题宴，展示河源农产特色。", "夏季最佳，蜜桃成熟季最香", ["鹰嘴蜜桃", "蜂蜜", "鸡肉", "糯米"], ["连平鹰嘴蜜桃宴", "Lianping honey peach banquet"])
  ]),
  makeCity("guangdong-meizhou", "梅州市", [
    food("guangdong-meizhou-yanjuji", "梅州盐焗鸡", "Meizhou Salt-Baked Chicken", "客家菜", "咸香入味、鸡肉嫩滑、沙姜香浓", "以鸡经盐焗或盐焗风味烹制，肉质紧实鲜嫩，香气内敛，是梅州客家菜中传播最广的代表之一", "盐焗鸡与客家迁徙、山居保存和宴席待客传统有关，梅州作为客都让这道菜具有更鲜明的文化象征。", "四季皆宜，秋冬家宴更常见", ["鸡", "粗盐", "沙姜", "盐焗粉"], ["梅州盐焗鸡", "Meizhou salt baked chicken"]),
    food("guangdong-meizhou-kejia-niangdoufu", "客家酿豆腐", "Hakka Stuffed Tofu", "客家菜", "豆香肉香、煎焖入味、口感温润", "以豆腐酿肉后煎香焖煮，汤汁渗入豆腐，味道鲜美，是梅州客家人年节和家宴中最重要的传统菜之一", "客家酿豆腐在梅州围龙屋和宗族宴席中代代传承，象征团圆，也体现客家人善用豆制品和肉馅的烹调智慧。", "四季皆宜，春节和家宴最佳", ["豆腐", "猪肉", "香菇", "葱"], ["梅州客家酿豆腐", "Hakka stuffed tofu"]),
    food("guangdong-meizhou-meicai-kourou", "梅菜扣肉", "Braised Pork with Preserved Mustard Greens", "客家菜", "梅菜咸香、扣肉软糯、肥而不腻", "以五花肉和梅菜同蒸，肉片吸收梅菜香气，酱汁浓厚，是梅州客家宴席中非常经典的下饭菜", "梅菜扣肉依托梅州腌菜传统和客家宴席文化，梅菜保存蔬菜的智慧与猪肉蒸扣技法结合，形成深厚家乡味。", "秋冬最佳，年节宴席更常见", ["五花肉", "梅菜", "酱油", "蒜"], ["梅州梅菜扣肉", "braised pork preserved mustard greens"]),
    food("guangdong-meizhou-yanmian", "腌面", "Meizhou Tossed Noodles", "面食", "蒜香油润、面条爽滑、咸香朴实", "以熟面拌入蒜蓉油、酱汁和葱花，常配三及第汤食用，是梅州早餐中最有代表性的组合之一", "腌面与梅州街头早餐和客家小店密不可分，出餐快、味道香，陪伴本地人从清晨开始一天生活。", "四季皆宜，早餐最地道", ["面条", "蒜蓉油", "酱油", "葱花"], ["梅州腌面", "Meizhou tossed noodles"]),
    food("guangdong-meizhou-sanjidi-tang", "三及第汤", "Sanjidi Pork Offal Soup", "汤羹", "汤清鲜甜、猪杂嫩爽、胡椒暖香", "以猪肝、粉肠、瘦肉等猪杂快速汆汤，常与腌面搭配，汤味清鲜，是梅州客家早餐的灵魂之一", "三及第汤名字带有科举吉祥寓意，客家小店把猪杂鲜汤和腌面组合成梅州最典型的早餐搭档。", "四季皆宜，清晨热汤最佳", ["猪肝", "粉肠", "瘦肉", "胡椒"], ["梅州三及第汤", "Sanjidi pork offal soup"])
  ]),
  makeCity("guangdong-huizhou", "惠州市", [
    food("guangdong-huizhou-dongjiang-yanjuji", "东江盐焗鸡", "Dongjiang Salt-Baked Chicken", "客家菜", "咸香细嫩、沙姜香浓、鸡味突出", "以东江流域客家做法烹制整鸡，盐香和沙姜香渗入鸡肉，皮爽肉滑，是惠州最具代表性的传统名菜", "东江盐焗鸡与惠州客家饮食和东江流域商旅往来相关，酒楼和家宴共同保持其经典地位。", "四季皆宜，秋冬宴席更常见", ["鸡", "粗盐", "沙姜", "葱"], ["惠州东江盐焗鸡", "Dongjiang salt baked chicken"]),
    food("guangdong-huizhou-meicai-kourou", "梅菜扣肉", "Braised Pork with Preserved Mustard Greens", "客家菜", "梅菜咸香、肉片软糯、酱汁浓厚", "以惠州梅菜和五花肉扣蒸，肉香与腌菜香互相渗透，肥而不腻，是惠州客家宴席和家常餐桌经典菜", "惠州梅菜久负盛名，扣肉做法把腌菜保存传统和宴席肉菜结合，成为当地最有传播度的风味之一。", "秋冬最佳，年节家宴更常见", ["五花肉", "惠州梅菜", "酱油", "蒜"], ["惠州梅菜扣肉", "braised pork preserved mustard greens"]),
    food("guangdong-huizhou-niangdoufu", "惠州酿豆腐", "Huizhou Stuffed Tofu", "客家菜", "豆香鲜美、馅料多汁、汤汁温润", "以豆腐酿入肉馅后煎焖，味道清鲜不重，体现惠州客家菜朴素耐吃的风格，是家庭待客常见菜", "惠州酿豆腐随客家聚落和宗族宴席流传，豆腐象征清白团圆，酿入肉馅则体现节庆待客的丰盛。", "四季皆宜，家宴聚餐最佳", ["豆腐", "猪肉", "香菇", "葱"], ["惠州酿豆腐", "Huizhou stuffed tofu"]),
    food("guangdong-huizhou-hengli-tangfen", "横沥汤粉", "Hengli Rice Noodle Soup", "米粉", "汤清粉滑、肉香温和、口感清爽", "以米粉配猪骨汤、肉片、猪杂或青菜，汤味清而鲜，是惠州横沥一带常见早餐和日常小吃", "横沥汤粉体现东江流域米粉和鲜汤早餐传统，乡镇粉店将清汤、米粉和肉料做成稳定的地方味道。", "四季皆宜，早餐热食最地道", ["米粉", "猪骨汤", "肉片", "青菜"], ["横沥汤粉", "Hengli rice noodle soup"]),
    food("guangdong-huizhou-boluo-sutang", "博罗酥糖", "Boluo Crisp Candy", "甜点", "香甜酥脆、芝麻花生香、入口松化", "以花生、芝麻、糖和麦芽糖制成，质地酥松，甜香明显，是惠州博罗传统糕点和节庆手信", "博罗酥糖来自地方糕点作坊和节礼往来，过去常在春节、婚庆和走亲访友中出现，象征甜蜜吉祥。", "秋冬和春节前后最佳", ["花生", "芝麻", "麦芽糖", "白糖"], ["博罗酥糖", "Boluo crisp candy"])
  ]),
  makeCity("guangdong-shanwei", "汕尾市", [
    food("guangdong-shanwei-caicha", "汕尾菜茶", "Shanwei Vegetable Tea", "茶食", "茶香清爽、配料丰富、咸鲜素雅", "以茶汤或汤底配多种蔬菜、米果、花生和豆类，既像茶也像轻食，是汕尾海陆丰地区富有礼俗意味的传统食品", "菜茶与海陆丰民间节庆、待客和素食习俗相关，常在特定节日和亲友聚会中制作，体现共享与清净意味。", "春季和节庆时最佳", ["茶叶", "蔬菜", "花生", "米果"], ["汕尾菜茶", "Shanwei vegetable tea"]),
    food("guangdong-shanwei-haifeng-xiaomi", "海丰小米", "Haifeng Xiaomi Dumplings", "小吃", "外皮弹韧、馅料鲜香、口感扎实", "以薯粉或米粉制皮，包入肉馅、虾米、蔬菜等蒸制，外形小巧，是海丰传统节令和街头小吃", "海丰小米体现海陆丰地区米薯粉制品传统，常在节庆、祭祖和家庭聚会中出现，是本地人熟悉的家乡点心。", "四季皆宜，节庆时更常见", ["薯粉", "猪肉", "虾米", "香菇"], ["海丰小米", "Haifeng xiaomi dumplings"]),
    food("guangdong-shanwei-jiazi-yuwan", "陆丰甲子鱼丸", "Jiazi Fish Balls", "鱼糜制品", "鱼香弹牙、汤味清鲜、口感细腻", "以鲜鱼肉打浆制丸，可煮汤、火锅或配粉面，弹性明显，是陆丰甲子沿海鱼糜制品代表", "甲子鱼丸依托渔港鱼产和潮汕鱼丸技艺发展，鲜鱼加工让海味更易保存和传播。", "四季皆宜，春秋鱼鲜更清甜", ["鲜鱼肉", "淀粉", "蛋清", "姜汁"], ["陆丰甲子鱼丸", "Jiazi fish balls"]),
    food("guangdong-shanwei-niuroubing", "汕尾牛肉饼", "Shanwei Beef Patty", "小吃", "肉香浓郁、外皮焦香、咸鲜耐吃", "以牛肉馅或牛肉片配面皮、调味料煎烙或烘烤而成，口感扎实，是汕尾街头较有地方特色的肉食小吃", "牛肉饼受潮汕和海陆丰小吃传统影响，摊点和小店把牛肉香气与便携主食结合，适合赶集和日常餐食。", "四季皆宜，热食最佳", ["牛肉", "面粉", "葱", "胡椒"], ["汕尾牛肉饼", "Shanwei beef patty"]),
    food("guangdong-shanwei-haixianzhou", "海鲜粥", "Seafood Congee", "粥品", "粥底绵滑、海味鲜甜、入口温润", "以大米熬粥后加入鱼片、虾、蟹、蚝或贝类，粥底吸收海鲜清甜，是汕尾夜宵和渔港餐饮常见选择", "汕尾沿海渔业资源丰富，海鲜粥将新鲜海产与广东粥品传统结合，形成清鲜耐吃的海边日常味道。", "四季皆宜，夜宵和秋冬最适合", ["大米", "鱼片", "鲜虾", "贝类"], ["汕尾海鲜粥", "seafood congee"])
  ]),
  makeCity("guangdong-dongguan", "东莞市", [
    food("guangdong-dongguan-houjie-shaoe-laifen", "厚街烧鹅濑粉", "Houjie Roast Goose Lai Fun", "粉面", "鹅香浓郁、濑粉爽滑、汤汁鲜甜", "以烧鹅配濑粉和高汤，鹅皮香脆，粉条柔滑，是东莞厚街最有代表性的传统美食之一", "厚街烧鹅濑粉源于珠三角水乡米粉和烧鹅结合，地方老店长期经营，使其成为东莞饮食名片。", "四季皆宜，午餐热食最佳", ["烧鹅", "濑粉", "高汤", "葱"], ["厚街烧鹅濑粉", "Houjie roast goose lai fun"]),
    food("guangdong-dongguan-lachang", "东莞腊肠", "Dongguan Chinese Sausage", "腊味", "酒香微甜、肉香油润、咸甜平衡", "以猪肉、糖、酒和调味料灌肠风干，色泽红亮，可蒸饭、炒菜或做煲仔饭，是东莞传统腊味代表", "东莞腊肠依托珠三角冬季腊味制作和手信贸易发展，过去常在春节前制作，象征年味和丰足。", "秋冬最佳，春节前后最常见", ["猪肉", "肠衣", "米酒", "白糖"], ["东莞腊肠", "Dongguan Chinese sausage"]),
    food("guangdong-dongguan-daojiao-guozhengzong", "道滘裹蒸粽", "Daojiao Wrapped Rice Dumpling", "粽子", "糯米软香、馅料丰厚、咸香耐吃", "以糯米包入五花肉、绿豆、咸蛋黄等馅料，经长时间蒸煮，粽香浓郁，是道滘传统节令食品", "道滘裹蒸粽与端午节俗和水乡家庭制作传统相关，分量厚实，常作为节礼与亲友分享。", "端午前后最佳，冬季热食也常见", ["糯米", "五花肉", "绿豆", "咸蛋黄"], ["道滘裹蒸粽", "Daojiao wrapped rice dumpling"]),
    food("guangdong-dongguan-humen-gaoxie", "虎门膏蟹", "Humen Mud Crab", "海鲜", "蟹膏丰腴、肉质鲜甜、海味浓郁", "以虎门水域膏蟹清蒸、姜葱炒或煮粥，蟹膏饱满，肉质鲜甜，是东莞滨海水产代表", "虎门膏蟹依托珠江口咸淡水交汇和渔业传统，季节性强，常见于海鲜酒楼和家庭聚餐。", "秋季最佳，膏满时最香", ["膏蟹", "姜", "葱", "黄酒"], ["虎门膏蟹", "Humen mud crab"]),
    food("guangdong-dongguan-tangbushuai", "糖不甩", "Tang Bu Shuai Glutinous Rice Balls", "甜点", "软糯香甜、花生芝麻香、甜而不腻", "以糯米团煮熟后裹上糖浆、花生碎和芝麻，口感软糯，是东莞及珠三角传统甜品小吃", "糖不甩常与婚嫁、节庆和甜蜜寓意相关，岭南甜品铺和家庭制作让它保留了朴素的民间气息。", "四季皆宜，冬春热食更香", ["糯米粉", "花生", "芝麻", "红糖"], ["东莞糖不甩", "Tang bu shuai rice balls"])
  ]),
  makeCity("guangdong-zhongshan", "中山市", [
    food("guangdong-zhongshan-shiqi-ruge", "石岐乳鸽", "Shiqi Roast Squab", "名菜", "皮脆肉嫩、汁水充盈、鸽香浓郁", "以石岐乳鸽腌制后炸或烤至皮脆肉嫩，肉汁丰富，是中山最具知名度的地方名菜之一", "石岐乳鸽依托本地饲养和酒楼技艺成名，长期作为中山宴席、旅游餐饮和城市名片传播。", "四季皆宜，秋冬聚餐更常见", ["乳鸽", "酱油", "蜂蜜", "香料"], ["石岐乳鸽", "Shiqi roast squab"]),
    food("guangdong-zhongshan-shaxi-kourou", "沙溪扣肉", "Shaxi Braised Pork", "宴席菜", "肉香软糯、酱汁浓郁、肥而不腻", "以五花肉切片扣蒸，常配芋头或梅菜，肉质软烂，味道醇厚，是中山沙溪传统宴席菜", "沙溪扣肉与珠三角乡村宴席和节庆待客相关，蒸扣技法让肉菜庄重丰盛，常在喜宴和年节中出现。", "秋冬和节庆宴席最佳", ["五花肉", "芋头", "酱油", "蒜"], ["沙溪扣肉", "Shaxi braised pork"]),
    food("guangdong-zhongshan-sanxiang-laifen", "三乡濑粉", "Sanxiang Lai Fun", "米粉", "粉条爽滑、汤汁鲜香、口感柔韧", "以濑粉配高汤、叉烧、烧鹅或肉片，粉身柔韧顺滑，是中山三乡一带很有代表性的传统主食", "三乡濑粉承接珠三角米制品传统，老店与乡镇早市让它成为中山人日常饮食记忆。", "四季皆宜，早餐和午餐最常见", ["濑粉", "高汤", "叉烧", "葱"], ["三乡濑粉", "Sanxiang lai fun"]),
    food("guangdong-zhongshan-huangpu-lawei", "黄圃腊味", "Huangpu Cured Meats", "腊味", "咸甜酒香、油润耐嚼、腊香浓厚", "包括腊肠、腊肉、腊鸭等多种风干肉制品，可蒸饭、炒菜或煲仔，是中山黄圃传统特产", "黄圃腊味因珠三角冬季腊味制作和商贸流通而成名，春节前后制作和购买腊味是当地重要年俗。", "秋冬最佳，春节前后最有年味", ["猪肉", "鸭肉", "米酒", "白糖"], ["黄圃腊味", "Huangpu cured meats"]),
    food("guangdong-zhongshan-shenwan-boluoyan", "神湾菠萝宴", "Shenwan Pineapple Banquet", "特产宴", "果香清甜、酸甜开胃、搭配清爽", "以神湾菠萝入菜、入点和入饮，搭配肉类、海鲜和甜品，突出本地菠萝的香气和酸甜平衡", "神湾菠萝是中山知名农产，主题宴把水果从鲜食延伸到餐饮表达，也成为乡村文旅的重要内容。", "春夏最佳，菠萝成熟季最香", ["神湾菠萝", "猪肉", "虾仁", "蜂蜜"], ["神湾菠萝宴", "Shenwan pineapple banquet"])
  ]),
  makeCity("guangdong-jiangmen", "江门市", [
    food("guangdong-jiangmen-gujing-shaoe", "古井烧鹅", "Gujing Roast Goose", "烧腊", "皮脆肉嫩、鹅香浓郁、酱汁甘香", "以古井烧鹅技法挂炉烧制，外皮酥香，鹅肉油润多汁，是江门新会古井最具代表性的名菜", "古井烧鹅相传历史悠久，侨乡宴饮和烧腊技艺共同塑造其名气，许多游客专程到古井寻味。", "秋冬最佳，节庆聚餐更常见", ["鹅", "麦芽糖", "五香粉", "酸梅酱"], ["古井烧鹅", "Gujing roast goose"]),
    food("guangdong-jiangmen-taishan-huangshanfan", "台山黄鳝饭", "Taishan Eel Rice", "主食", "米饭油香、黄鳝鲜嫩、锅气浓郁", "以黄鳝段与米饭同焖或同炒，米粒吸收鳝鱼油香和酱汁，是台山侨乡很有代表性的乡土主食", "台山黄鳝饭与水乡稻作、田间黄鳝和侨乡餐饮传统有关，家常做法经餐馆整理后成为地方名菜。", "夏秋最佳，黄鳝肥美时最香", ["黄鳝", "大米", "姜", "葱"], ["台山黄鳝饭", "Taishan eel rice"]),
    food("guangdong-jiangmen-enping-laifen", "恩平濑粉", "Enping Lai Fun", "米粉", "粉条爽滑、汤味鲜甜、配料朴实", "以濑粉配肉汤、烧腊或肉片，粉身粗滑有弹性，是恩平早餐和乡镇小店中常见的米制主食", "恩平濑粉承接五邑地区米粉加工传统，侨乡家庭和小店让它成为稳定的日常味道。", "四季皆宜，早餐热食最地道", ["濑粉", "猪骨汤", "肉片", "葱"], ["恩平濑粉", "Enping lai fun"]),
    food("guangdong-jiangmen-kaiping-chikan-baozaifan", "开平赤坎煲仔饭", "Chikan Claypot Rice", "主食", "饭焦酥香、腊味油润、酱香浓郁", "以砂煲焖饭，铺上腊肠、排骨、鸡肉或黄鳝，形成金黄锅巴，是开平赤坎侨乡街区常见风味", "煲仔饭在五邑侨乡和广府饮食中流传很广，赤坎骑楼与旅游餐饮让这份砂煲香气更具地方画面感。", "秋冬最佳，砂煲热饭最舒服", ["大米", "腊肠", "排骨", "酱油"], ["赤坎煲仔饭", "Chikan claypot rice"]),
    food("guangdong-jiangmen-xinhui-chenpiyan", "新会陈皮宴", "Xinhui Chenpi Banquet", "特产宴", "陈皮芳香、回甘清润、搭配层次丰富", "以新会陈皮入汤、入菜、入点和入茶，搭配鸭、肉、鱼和甜品，突出陈皮独特香气和药食同源特色", "新会陈皮是江门最重要的地理标志物产之一，陈皮宴把传统储皮、煲汤和广府烹调整合成地方餐饮名片。", "秋冬最佳，陈皮入汤最温润", ["新会陈皮", "鸭肉", "猪骨", "红豆"], ["新会陈皮宴", "Xinhui chenpi banquet"])
  ]),
  makeCity("guangdong-yangjiang", "阳江市", [
    food("guangdong-yangjiang-douchi-ji", "阳江豆豉鸡", "Yangjiang Black Bean Chicken", "名菜", "豆豉咸香、鸡肉嫩滑、酱汁下饭", "以阳江豆豉和鸡肉同蒸或同炒，豆豉香气深入鸡肉，咸鲜开胃，是阳江家常和餐馆都常见的代表菜", "阳江豆豉历史悠久，豆豉鸡把地方调味品与家常禽肉结合，形成极具阳江辨识度的味型。", "四季皆宜，秋冬热菜更香", ["鸡", "阳江豆豉", "姜", "蒜"], ["阳江豆豉鸡", "Yangjiang black bean chicken"]),
    food("guangdong-yangjiang-chaomibing", "阳江炒米饼", "Yangjiang Fried Rice Cake", "糕点", "米香酥松、甜润清香、入口化渣", "以炒香米粉、糖、花生或芝麻压制烘成，质地酥松，是阳江传统年节糕点和手信", "炒米饼与阳江春节习俗和家庭制饼传统相关，过去家家户户年前备饼，象征团圆和丰足。", "春节前后最佳，四季佐茶皆宜", ["炒米粉", "白糖", "花生", "芝麻"], ["阳江炒米饼", "Yangjiang fried rice cake"]),
    food("guangdong-yangjiang-zhapo-haixian", "闸坡海鲜", "Zhapo Seafood", "海鲜", "海味鲜甜、做法多样、原味突出", "以闸坡渔港海鱼、虾蟹、贝类和海螺为主，常清蒸、白灼、椒盐或煮粥，展现阳江滨海风味", "闸坡依托海陵岛渔港和旅游餐饮发展，海鲜排档成为游客品尝阳江海味的重要场景。", "四季皆宜，休渔期后种类更丰富", ["海鱼", "鲜虾", "螃蟹", "贝类"], ["闸坡海鲜", "Zhapo seafood"]),
    food("guangdong-yangjiang-zhuchanglu", "猪肠碌", "Pig Intestine Rice Rolls", "小吃", "粉皮软韧、馅料咸香、酱汁浓郁", "以米粉皮卷入豆芽、炒粉、虾米或花生等馅料，外形似猪肠，常淋酱汁食用，是阳江街头传统小吃", "猪肠碌源于阳江民间米制品小吃，名字形象有趣，学校、市场和老街摊点让它保留了强烈市井记忆。", "四季皆宜，早餐和下午小吃最常见", ["米粉皮", "豆芽", "虾米", "花生"], ["阳江猪肠碌", "pig intestine rice rolls"]),
    food("guangdong-yangjiang-yangchun-sharenyan", "阳春砂仁宴", "Yangchun Amomum Banquet", "特产宴", "药香清雅、暖香回甘、菜品温润", "以阳春砂仁入汤、入菜、入点或入酒，搭配鸡、猪肚、排骨和甜品，突出砂仁芳香和药食同源特色", "阳春砂仁是阳江重要药材和农产，地方餐饮把传统药膳经验转化成主题宴席，展示山地物产。", "秋冬最佳，砂仁汤品最温润", ["阳春砂仁", "鸡肉", "猪肚", "排骨"], ["阳春砂仁宴", "Yangchun amomum banquet"])
  ]),
  makeCity("guangdong-zhanjiang", "湛江市", [
    food("guangdong-zhanjiang-baiqieji", "湛江白切鸡", "Zhanjiang Poached Chicken", "名菜", "皮爽肉嫩、鸡味浓郁、蘸料鲜香", "以湛江本地鸡浸熟后斩件，鸡肉紧实鲜甜，常配沙姜、蒜蓉和酱油，是湛江最具代表性的菜之一", "湛江白切鸡依托本地走地鸡和粤西宴席传统，强调鸡味本身，长期稳居酒楼和家庭餐桌核心位置。", "四季皆宜，秋冬鸡味更足", ["湛江鸡", "沙姜", "葱", "酱油"], ["湛江白切鸡", "Zhanjiang poached chicken"]),
    food("guangdong-zhanjiang-shenghao", "湛江生蚝", "Zhanjiang Oysters", "海鲜", "蚝肉肥美、汁水鲜甜、海味浓郁", "以湛江沿海生蚝清蒸、蒜蓉烤、煮粥或煎蛋，肉质饱满，是湛江海鲜餐桌上人气极高的食材", "湛江拥有广阔海湾和养殖水域，生蚝产业成熟，海鲜排档和烧烤店推动它成为城市味觉名片。", "冬春最佳，蚝肉肥厚时最鲜", ["生蚝", "蒜蓉", "粉丝", "姜"], ["湛江生蚝", "Zhanjiang oysters"]),
    food("guangdong-zhanjiang-shachongzhou", "沙虫粥", "Sandworm Congee", "粥品", "粥底绵滑、沙虫鲜甜、海味清润", "以沙虫干或鲜沙虫配大米熬粥，味道鲜甜清雅，是湛江和粤西沿海极具地方特色的海味粥", "沙虫是粤西海滩特色食材，晒干后鲜味浓缩，民间常用来煲汤煮粥，体现海边人家的惜物和鲜味智慧。", "四季皆宜，秋冬热粥最佳", ["沙虫", "大米", "姜丝", "葱花"], ["湛江沙虫粥", "sandworm congee"]),
    food("guangdong-zhanjiang-wuchuan-yuebing", "吴川月饼", "Wuchuan Mooncakes", "糕点", "饼皮酥香、馅料丰厚、甜咸兼备", "以大月饼和丰富馅料著称，常见伍仁、叉烧、蛋黄等口味，分量厚实，是吴川中秋节令食品代表", "吴川月饼与粤西中秋礼俗和糕点作坊传统相关，送月饼、分月饼承载亲友往来和节日团圆。", "中秋前后最佳", ["面粉", "伍仁", "咸蛋黄", "叉烧"], ["吴川月饼", "Wuchuan mooncakes"]),
    food("guangdong-zhanjiang-leizhou-gouyangyan", "雷州狗羊宴", "Leizhou Dog and Goat Banquet", "宴席菜", "香料浓郁、肉味厚重、乡土气息强", "以雷州地区传统肉食宴席为基础，常见羊肉、特色肉类、香料和热汤菜组合，口味厚重，体现粤西民间宴饮风格", "雷州狗羊宴与当地乡镇集市、冬季进补和民间待客习俗有关，不同村镇和酒家会根据食材来源与时令调整菜式。", "秋冬最佳，节庆宴席较常见", ["羊肉", "本地肉类", "香料", "姜"], ["雷州狗羊宴", "Leizhou dog and goat banquet"])
  ]),
  makeCity("guangdong-maoming", "茂名市", [
    food("guangdong-maoming-huazhou-xiangyouji", "化州香油鸡", "Huazhou Sesame Oil Chicken", "名菜", "鸡肉嫩滑、香油浓郁、咸鲜回甘", "以鸡肉配香油、姜葱和调味汁制作，肉质嫩滑，香气温润，是茂名化州非常有代表性的地方鸡菜", "化州香油鸡依托粤西食鸡传统和地方餐馆传播，香油调味让白切和熟鸡风味更加浓郁。", "四季皆宜，秋冬热食更香", ["鸡", "香油", "姜", "葱"], ["化州香油鸡", "Huazhou sesame oil chicken"]),
    food("guangdong-maoming-xinyi-huaixiangji", "信宜怀乡鸡", "Xinyi Huaixiang Chicken", "禽肉名菜", "肉质紧实、鸡味清甜、皮爽肉滑", "以信宜怀乡鸡为食材，可白切、清蒸或炖汤，鸡肉鲜甜有弹性，是茂名山地农产与宴席菜代表", "怀乡鸡依托信宜山地饲养和地方品种优势成名，常在家宴和酒楼中作为展示食材本味的主菜。", "四季皆宜，秋冬鸡汤更受欢迎", ["怀乡鸡", "姜", "葱", "盐"], ["信宜怀乡鸡", "Xinyi Huaixiang chicken"]),
    food("guangdong-maoming-dianbai-haixian", "电白海鲜", "Dianbai Seafood", "海鲜", "海味清鲜、品类丰富、做法朴实", "以电白沿海鱼、虾、蟹、贝和海螺为主，常用清蒸、白灼、椒盐或煮粥呈现，是茂名滨海餐饮代表", "电白临海，渔港和海鲜排档塑造了当地饮食记忆，新鲜海产也成为游客认识茂名的重要入口。", "四季皆宜，休渔期后最丰富", ["海鱼", "鲜虾", "螃蟹", "贝类"], ["电白海鲜", "Dianbai seafood"]),
    food("guangdong-maoming-he", "茂名籺", "Maoming He Rice Cakes", "米食", "软糯清香、馅料多样、节令感强", "以糯米粉或粘米粉制皮，包入花生、芝麻、椰丝、萝卜或肉馅，蒸制成形，是茂名传统节令米食", "籺在粤西节庆、祭祖和婚嫁礼俗中十分重要，家家制作、亲友互赠，承载茂名人的乡土情感。", "春节、清明和节庆时最佳", ["糯米粉", "花生", "芝麻", "椰丝"], ["茂名籺", "Maoming he rice cakes"]),
    food("guangdong-maoming-lizhiyan", "荔枝宴", "Lychee Banquet", "特产宴", "果香清甜、酸甜开胃、岭南气息足", "以茂名荔枝入菜、入点、入饮，搭配鸡肉、虾仁、甜品和凉菜，突出荔枝的清甜香气和时令感", "茂名是重要荔枝产区，荔枝宴把鲜果物产、节庆旅游和岭南烹调结合，展示当地农业名片。", "夏季最佳，荔枝成熟季最香甜", ["荔枝", "鸡肉", "虾仁", "蜂蜜"], ["茂名荔枝宴", "lychee banquet"])
  ]),
  makeCity("guangdong-zhaoqing", "肇庆市", [
    food("guangdong-zhaoqing-guozhengzong", "裹蒸粽", "Zhaoqing Wrapped Steamed Zongzi", "粽子", "糯米软香、馅料丰厚、粽叶清香", "以冬叶包裹糯米、绿豆、五花肉和咸蛋黄，长时间蒸煮，体量厚实，是肇庆最具代表性的节令食品", "肇庆裹蒸粽历史悠久，端午和春节都常见，作为节礼和手信承载着岭南家庭团聚与祝福。", "端午和春节前后最佳", ["糯米", "绿豆", "五花肉", "冬叶"], ["肇庆裹蒸粽", "Zhaoqing wrapped steamed zongzi"]),
    food("guangdong-zhaoqing-dinghu-shangsu", "鼎湖上素", "Dinghu Vegetarian Delight", "素食", "清鲜雅致、菌香豆香、口感丰富", "以菌菇、豆制品、笋类和时蔬烹成素菜，讲究清雅和层次，是鼎湖山佛教文化与岭南素食结合的名菜", "鼎湖上素与鼎湖山寺院素斋和旅游餐饮相关，清净饮食理念和粤菜精细烹调共同塑造其风格。", "四季皆宜，春秋游山时最适合", ["菌菇", "豆腐", "竹笋", "时蔬"], ["鼎湖上素", "Dinghu vegetarian delight"]),
    food("guangdong-zhaoqing-sihui-chayouji", "四会茶油鸡", "Sihui Tea Oil Chicken", "禽肉名菜", "茶油清香、鸡肉嫩滑、滋味温润", "以鸡肉配茶油、姜葱和调味料烹制，茶油香气轻柔，鸡肉鲜嫩，是四会地方餐馆常见特色菜", "四会茶油鸡依托当地茶油和家常食鸡传统发展，突出食材清香，适合岭南偏清鲜的饮食审美。", "四季皆宜，秋冬热菜更香", ["鸡", "茶油", "姜", "葱"], ["四会茶油鸡", "Sihui tea oil chicken"]),
    food("guangdong-zhaoqing-guangning-zhusunyan", "广宁竹笋宴", "Guangning Bamboo Shoot Banquet", "特产宴", "竹香清鲜、脆嫩爽口、搭配丰富", "以广宁竹笋入菜，搭配肉类、鸡汤、腊味和素菜，突出竹笋鲜脆清甜，是肇庆山区物产代表", "广宁竹乡资源丰富，竹笋宴把山地农产和餐饮旅游结合，呈现从鲜笋到笋干的多样吃法。", "春季鲜笋上市时最佳", ["竹笋", "鸡肉", "腊肉", "姜"], ["广宁竹笋宴", "Guangning bamboo shoot banquet"]),
    food("guangdong-zhaoqing-deqing-su", "德庆酥", "Deqing Crisp Pastry", "糕点", "酥松香甜、入口化渣、层次细密", "以面粉、油、糖和芝麻等制成，口感酥香，是德庆传统糕点和肇庆地方手信之一", "德庆酥与地方糕点铺和节庆礼俗相关，便于携带保存，常作为走亲访友和旅游伴手礼。", "四季皆宜，节庆赠礼更常见", ["面粉", "芝麻", "白糖", "植物油"], ["德庆酥", "Deqing crisp pastry"])
  ]),
  makeCity("guangdong-qingyuan", "清远市", [
    food("guangdong-qingyuan-ji", "清远鸡", "Qingyuan Chicken", "禽肉名菜", "鸡味清甜、皮爽肉滑、肉质紧实", "以清远麻鸡等本地鸡种为食材，可白切、清蒸、盐焗或炖汤，突出鸡肉本味，是清远最重要的美食名片", "清远鸡因品种、山地饲养和广府食鸡传统而成名，长期供应珠三角酒楼和家庭餐桌。", "四季皆宜，秋冬鸡味更浓", ["清远鸡", "姜", "葱", "酱油"], ["清远鸡", "Qingyuan chicken"]),
    food("guangdong-qingyuan-zhouxin-shaorou", "洲心烧肉", "Zhouxin Roast Pork", "烧腊", "皮脆肉香、油润咸鲜、焦香明显", "以猪肉经腌制、风干和烧制，皮层酥脆，肥瘦相间，是清远洲心一带传统烧腊风味", "洲心烧肉与乡镇烧腊档和节庆宴席相关，火候和风干决定皮脆效果，是地方熟食代表。", "秋冬最佳，节庆聚餐更常见", ["猪肉", "五香粉", "盐", "麦芽糖"], ["洲心烧肉", "Zhouxin roast pork"]),
    food("guangdong-qingyuan-lianzhou-lawei", "连州腊味", "Lianzhou Cured Meats", "腊味", "腊香浓郁、咸甜适口、肉质紧实", "包括腊肠、腊肉、腊鸭等风干制品，可蒸饭或炒菜，体现清远北部山区秋冬腊味传统", "连州腊味依托粤北冬季干爽气候和年节储肉习俗，春节前制作腊味是许多家庭的重要仪式。", "秋冬最佳，春节前后最有年味", ["猪肉", "鸭肉", "米酒", "白糖"], ["连州腊味", "Lianzhou cured meats"]),
    food("guangdong-qingyuan-yingde-hongchayan", "英德红茶宴", "Yingde Black Tea Banquet", "茶宴", "茶香醇厚、菜品清润、回甘明显", "以英德红茶入菜、入汤、入点和入饮，搭配鸡、鱼、点心和甜品，突出红茶香气和清远茶乡气质", "英德红茶是广东重要名茶，茶宴把传统茶饮与现代餐饮结合，展示清远农业和文旅特色。", "春秋最佳，新茶和秋茶季最适合", ["英德红茶", "鸡肉", "鱼肉", "点心"], ["英德红茶宴", "Yingde black tea banquet"]),
    food("guangdong-qingyuan-jiulong-doufu", "九龙豆腐", "Jiulong Tofu", "豆制品", "豆香清鲜、口感嫩滑、乡土味浓", "以九龙一带手工豆腐为食材，可煎、焖、煮汤或配肉末，突出山水豆腐的细嫩和豆香", "九龙豆腐与清远山区水质、黄豆种植和手工作坊有关，农家菜馆常以豆腐展示朴素乡土味。", "四季皆宜，春秋农家菜最常见", ["黄豆", "山泉水", "肉末", "葱"], ["九龙豆腐", "Jiulong tofu"])
  ]),
  makeCity("guangdong-chaozhou", "潮州市", [
    food("guangdong-chaozhou-niurouwan", "潮州牛肉丸", "Chaozhou Beef Balls", "小吃", "弹牙鲜香、牛肉味浓、汤清爽口", "以牛肉反复捶打成浆后挤丸，煮熟后弹性十足，可配粿条汤或火锅，是潮州最具代表性的丸类食品", "潮州牛肉丸体现潮汕手打肉丸技艺和牛肉饮食传统，摊档与火锅店共同推动其广泛传播。", "四季皆宜，火锅和粿条汤都适合", ["牛肉", "淀粉", "胡椒", "牛骨汤"], ["潮州牛肉丸", "Chaozhou beef balls"]),
    food("guangdong-chaozhou-lushui", "潮州卤水", "Chaozhou Master Stock Braise", "卤味", "卤香醇厚、咸鲜回甘、香料层次复杂", "以鹅、鸭、豆腐、猪肉和内脏等入老卤，卤水含南姜、八角、桂皮等香料，是潮州宴席和熟食档核心风味", "潮州卤水是潮菜重要技法，老卤反复养护，家族店铺和酒楼传承让卤味成为潮州饮食象征。", "四季皆宜，节庆家宴更常见", ["鹅肉", "豆腐", "南姜", "卤水"], ["潮州卤水", "Chaozhou master stock braise"]),
    food("guangdong-chaozhou-guopin", "潮州粿品", "Chaozhou Kueh Pastries", "粿品", "米香软糯、馅料多样、节令感强", "包括红桃粿、鼠壳粿、菜粿等多种米制点心，造型精致，咸甜兼备，是潮州节庆和祭祀中重要食品", "潮州粿品与潮汕礼俗、祭祖和节令生活密切相关，不同粿品对应不同节日和寓意，体现细腻民俗。", "节庆时最佳，四季茶点也常见", ["粘米粉", "糯米粉", "花生", "韭菜"], ["潮州粿品", "Chaozhou kueh pastries"]),
    food("guangdong-chaozhou-yamunian", "鸭母捻", "Yamunian Glutinous Rice Dumplings", "甜品", "软糯香甜、糖水清润、馅料细腻", "以糯米粉包入豆沙、芝麻或芋泥馅，煮入甜汤，外形圆润，是潮州传统甜汤中的代表", "鸭母捻名字形象，源于潮州民间甜品铺和节令小吃传统，常在冬至、元宵和家庭聚会中出现。", "冬春最佳，热糖水更温润", ["糯米粉", "豆沙", "芝麻", "糖水"], ["潮州鸭母捻", "Yamunian rice dumplings"]),
    food("guangdong-chaozhou-shaguozhou", "潮州砂锅粥", "Chaozhou Claypot Congee", "粥品", "粥底绵滑、海鲜鲜甜、砂锅香浓", "以砂锅熬粥，加入虾、蟹、鱼片、干贝或肉类，米粒开花而不糊，是潮州夜宵和宴饮中的经典粥品", "潮州砂锅粥结合潮汕海产、粥品和夜宵文化，砂锅保温聚香，让一锅粥成为多人分享的餐桌主角。", "四季皆宜，夜宵和秋冬最适合", ["大米", "鲜虾", "螃蟹", "干贝"], ["潮州砂锅粥", "Chaozhou claypot congee"])
  ]),
  makeCity("guangdong-jieyang", "揭阳市", [
    food("guangdong-jieyang-puning-dougan", "普宁豆干", "Puning Fried Tofu", "豆制品", "外酥内嫩、豆香浓郁、蘸料咸香", "以普宁豆干炸至外皮金黄，内里嫩滑，常蘸韭菜盐水或辣椒酱，是揭阳普宁最具代表性的小吃之一", "普宁豆干与潮汕豆制品作坊和街头小吃传统相关，炸豆干配蘸料的吃法让普通豆腐拥有强烈地方记忆。", "四季皆宜，刚炸出锅最佳", ["豆腐", "韭菜盐水", "辣椒酱", "食用油"], ["普宁豆干", "Puning fried tofu"]),
    food("guangdong-jieyang-pingpangguo", "揭阳乒乓粿", "Jieyang Ping Pong Kueh", "粿品", "外皮软糯、馅料甜香、芝麻花生味浓", "以糯米粉或粘米粉制皮，包入芝麻、花生、糖等馅料，外形小巧，是揭阳传统节令粿品", "乒乓粿与揭阳民间节庆、祭祖和茶点传统相关，名字活泼，常作为地方手信和家庭点心。", "节庆和春秋茶点最佳", ["糯米粉", "芝麻", "花生", "白糖"], ["揭阳乒乓粿", "Jieyang ping pong kueh"]),
    food("guangdong-jieyang-longjiang-zhujiaofan", "隆江猪脚饭", "Longjiang Pork Trotter Rice", "主食", "猪脚软糯、卤香浓厚、米饭入味", "以卤猪脚配米饭、卤汁和青菜，猪皮胶质丰富，肉香浓郁，是揭阳惠来隆江风味传播最广的快餐代表", "隆江猪脚饭起源于潮汕地区乡镇卤味饭食，凭借分量足、味道稳和连锁化扩张，成为全国常见的广东快餐。", "四季皆宜，午晚餐最常见", ["猪脚", "米饭", "卤水", "青菜"], ["隆江猪脚饭", "Longjiang pork trotter rice"]),
    food("guangdong-jieyang-jiexi-leicha", "揭西擂茶", "Jiexi Lei Cha", "茶食", "茶香草本、咸香清爽、配料丰富", "以茶叶、芝麻、花生和草本植物擂成茶汤，搭配米饭、青菜、豆类和小吃，是揭西客家地区特色茶食", "揭西擂茶与客家迁徙、山地生活和待客习俗相关，一碗擂茶既是饮品也是主食，体现节俭与共享。", "夏秋最佳，清爽解腻", ["茶叶", "芝麻", "花生", "青菜"], ["揭西擂茶", "Jiexi lei cha"]),
    food("guangdong-jieyang-chaoshan-shaguozhou", "潮汕砂锅粥", "Chaoshan Claypot Congee", "粥品", "粥底绵滑、海鲜鲜甜、香气温润", "以砂锅熬米粥，加入虾蟹、鱼片、干贝或肉类，米香与海味融合，是揭阳夜宵和潮汕餐馆常见粥品", "潮汕砂锅粥在揭阳夜市和餐馆中十分普遍，体现潮汕人对粥品火候、鲜味和多人分享场景的重视。", "四季皆宜，夜宵和秋冬最适合", ["大米", "鲜虾", "螃蟹", "干贝"], ["揭阳潮汕砂锅粥", "Chaoshan claypot congee"])
  ]),
  makeCity("guangdong-yunfu", "云浮市", [
    food("guangdong-yunfu-xinxing-guozhengzong", "新兴裹蒸粽", "Xinxing Wrapped Steamed Zongzi", "粽子", "糯米软香、馅料丰厚、叶香浓郁", "以糯米、绿豆、五花肉和咸蛋黄等包入大叶中蒸煮，口感厚实，是云浮新兴重要节令食品", "新兴裹蒸粽与西江流域节庆礼俗和家庭制粽传统相关，端午和春节常用于馈赠亲友。", "端午和春节前后最佳", ["糯米", "绿豆", "五花肉", "咸蛋黄"], ["新兴裹蒸粽", "Xinxing wrapped steamed zongzi"]),
    food("guangdong-yunfu-luoding-yufu", "罗定鱼腐", "Luoding Fish Tofu", "鱼糜制品", "外韧内嫩、鱼香清鲜、口感弹滑", "以鱼肉打浆后油炸成块，可煮汤、焖菜或入火锅，吸汁能力强，是罗定最具代表性的传统食品", "罗定鱼腐依托西江支流水产和鱼糜加工传统，节庆宴席与日常汤菜都常见，体现云浮地方手工技艺。", "四季皆宜，冬春煮汤更温润", ["鲜鱼肉", "鸡蛋", "淀粉", "食用油"], ["罗定鱼腐", "Luoding fish tofu"]),
    food("guangdong-yunfu-yunan-huangpiyan", "郁南无核黄皮宴", "Yunan Seedless Wampee Banquet", "特产宴", "果香酸甜、清爽开胃、回甘明显", "以郁南无核黄皮入菜、入点和入饮，搭配肉类、甜品和凉菜，突出黄皮独特的酸甜香气", "郁南无核黄皮是云浮重要农产，主题宴把鲜果、果酱和药食同源观念结合，展示地方水果品牌。", "夏季最佳，黄皮成熟季最香", ["无核黄皮", "蜂蜜", "鸡肉", "糯米"], ["郁南无核黄皮宴", "Yunan seedless wampee banquet"]),
    food("guangdong-yunfu-shimo-changfen", "云浮石磨肠粉", "Yunfu Stone-Ground Rice Rolls", "早点", "米香浓郁、粉皮嫩滑、酱汁鲜甜", "以石磨米浆蒸成薄皮，包入鸡蛋、肉末或青菜，米香比普通粉皮更明显，是云浮早餐店常见小吃", "石磨肠粉保留传统磨浆方式，体现云浮乡镇早餐对米香和手工感的重视，街头小店让它保持日常生命力。", "四季皆宜，早餐现蒸最佳", ["石磨米浆", "鸡蛋", "猪肉", "豉油"], ["云浮石磨肠粉", "Yunfu stone ground rice rolls"]),
    food("guangdong-yunfu-shiyouji", "豉油鸡", "Soy Sauce Chicken", "禽肉名菜", "豉油甘香、鸡肉嫩滑、咸甜平衡", "以整鸡在豉油汁中浸煮上色，鸡皮油亮，肉质嫩滑，味道咸甜，是云浮和广府家常餐桌常见熟鸡菜", "豉油鸡承接广东熟鸡和豉油调味传统，做法看似简单，却讲究浸煮火候和酱汁比例。", "四季皆宜，家宴和熟食档常见", ["鸡", "酱油", "冰糖", "姜葱"], ["云浮豉油鸡", "soy sauce chicken"])
  ])
]
