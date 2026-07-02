import type { CityFood, Food } from "../types"

const province = "山东"
const provinceId = "shandong"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。山东饮食受鲁菜传统、黄河与运河水系、胶东海洋物产、鲁中山地和鲁西平原农牧资源共同影响，讲究咸鲜、火候、汤底、葱香、酱香和食材本味，也重视面食、烧烤、熟食、海鲜、宴席菜和早点小吃的日常表达。许多菜点看似朴素，却把锅气、汤香、麦香、海味、肉香和地方调味处理得层次分明；有的适合宴席慢慢品尝，有的则出现在早市、夜宵、集市、老店和家庭餐桌上。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地物产、历史记忆、待客方式和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、商贸往来、民间节令和本地餐饮传统密切相关。${seed.history}经过饭庄、街头摊点、老字号、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const shandong: CityFood[] = [
  makeCity("shandong-jinan", "济南市", [
    {
      id: "shandong-jinan-jiuzhuan-dachang",
      name: "九转大肠",
      englishName: "Braised Intestines in Brown Sauce",
      category: "名菜",
      taste: "酸甜咸鲜、酱香浓郁、肥糯不腻",
      profile: "以猪大肠经套洗、焯煮、油炸和红烧等多道工序制成，成菜色泽红亮，口味酸甜咸辣香兼具，是鲁菜中极考验火候和调味的经典名菜",
      history: "九转大肠成名于济南传统鲁菜馆，名称带有九转成丹的吉祥意象，体现鲁菜细致工序和复合调味传统。",
      recommendedSeason: "秋冬最佳，宴席四季常见",
      ingredients: ["猪大肠", "酱油", "白糖", "香醋"],
      imageKeywords: ["九转大肠", "braised intestines in brown sauce"]
    },
    {
      id: "shandong-jinan-tangcu-liyu",
      name: "糖醋鲤鱼",
      englishName: "Sweet and Sour Yellow River Carp",
      category: "名菜",
      taste: "外酥里嫩、酸甜开胃、鱼香清鲜",
      profile: "以黄河鲤鱼改刀炸制定型，再浇糖醋汁，鱼身挺立，色泽红亮，酸甜味突出，是济南和鲁菜宴席中具有仪式感的大菜",
      history: "糖醋鲤鱼依托黄河鲤鱼资源和鲁菜炸烹技法发展，长期作为山东宴席和饭庄招牌菜流传。",
      recommendedSeason: "春秋鱼鲜时最佳，宴席四季可见",
      ingredients: ["鲤鱼", "香醋", "白糖", "淀粉"],
      imageKeywords: ["糖醋鲤鱼", "sweet and sour carp"]
    },
    {
      id: "shandong-jinan-bazirou",
      name: "把子肉",
      englishName: "Jinan Braised Pork Slices",
      category: "名菜",
      taste: "酱香厚重、肉质酥烂、肥而不腻",
      profile: "以大片五花肉经酱卤慢炖而成，常与米饭、青菜、豆腐和卤蛋同食，肉片软烂入味，是济南快餐和家常肉菜中的高人气选择",
      history: "把子肉流行于山东多地，济南版本与米饭快餐、街头小店和市民午餐文化关系密切。",
      recommendedSeason: "四季皆宜，秋冬热饭搭配最满足",
      ingredients: ["五花肉", "酱油", "香料", "米饭"],
      imageKeywords: ["济南把子肉", "Jinan braised pork slices"]
    },
    {
      id: "shandong-jinan-youxuan",
      name: "油旋",
      englishName: "Jinan Youxuan Spiral Pancake",
      category: "面点",
      taste: "外皮酥香、葱香浓郁、层次分明",
      profile: "以面团抹油和葱花后盘旋成形烘烤，外层焦香酥脆，内里柔韧带葱香，是济南传统早点和街头面点代表",
      history: "油旋在济南老城小吃中历史较久，常见于早点铺和街头炉烤摊，体现泉城面食的朴素精巧。",
      recommendedSeason: "四季皆宜，清晨刚出炉最佳",
      ingredients: ["面粉", "葱花", "食用油", "盐"],
      imageKeywords: ["济南油旋", "Jinan Youxuan spiral pancake"]
    },
    {
      id: "shandong-jinan-tianmo",
      name: "甜沫",
      englishName: "Jinan Tianmo Savory Millet Porridge",
      category: "早点",
      taste: "咸香浓稠、谷香温润、配料朴实",
      profile: "以小米面或谷物糊为底，加入粉条、豆腐皮、花生、菠菜等煮成咸味粥羹，名字虽甜却多为咸口，是济南早餐桌上的经典",
      history: "甜沫源于济南民间早点和粥食传统，因便宜暖胃、配料丰富而长期服务于市民清晨生活。",
      recommendedSeason: "秋冬最佳，清晨热饮最舒服",
      ingredients: ["小米面", "粉条", "花生", "豆腐皮"],
      imageKeywords: ["济南甜沫", "Jinan Tianmo savory porridge"]
    },
    {
      id: "shandong-jinan-caobao-baozi",
      name: "草包包子",
      englishName: "Caobao Steamed Buns",
      category: "面点",
      taste: "皮暄馅足、汤汁鲜香、口味醇和",
      profile: "以发面包入肉馅或素馅蒸制，包子松软，馅心鲜香多汁，是济南老字号小吃中非常有亲和力的代表",
      history: "草包包子是济南知名老字号风味，随城市商业街区和早点文化发展，成为许多游客熟悉的泉城味道。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["面粉", "猪肉", "葱姜", "酱油"],
      imageKeywords: ["草包包子", "Caobao steamed buns"]
    },
    {
      id: "shandong-jinan-huangmenji",
      name: "黄焖鸡",
      englishName: "Jinan Braised Chicken",
      category: "名菜",
      taste: "酱香浓郁、鸡肉滑嫩、汤汁下饭",
      profile: "以鸡块、香菇、辣椒和酱汁焖烧，汤汁浓厚，鸡肉入味，适合配米饭，是济南风味快餐和鲁菜家常做法结合的代表",
      history: "黄焖鸡在济南餐饮中影响很大，经过快餐化传播成为全国常见的盖饭式菜品，但核心仍是酱香焖鸡的地方做法。",
      recommendedSeason: "四季皆宜，午晚餐最常见",
      ingredients: ["鸡肉", "香菇", "青椒", "酱油"],
      imageKeywords: ["济南黄焖鸡", "Jinan braised chicken"]
    },
    {
      id: "shandong-jinan-naitang-pucai",
      name: "奶汤蒲菜",
      englishName: "Pucai in Milky Broth",
      category: "名菜",
      taste: "汤白鲜醇、蒲菜脆嫩、口味清雅",
      profile: "以济南大明湖蒲菜配奶汤烹制，汤色乳白，蒲菜清香脆嫩，是济南传统鲁菜中体现泉水湖鲜和汤菜功夫的一道",
      history: "奶汤蒲菜依托大明湖蒲菜资源和鲁菜奶汤技法，曾是济南饭庄中的地方名菜，带有鲜明泉城记忆。",
      recommendedSeason: "春夏蒲菜鲜嫩时最佳",
      ingredients: ["蒲菜", "奶汤", "鸡汤", "火腿"],
      imageKeywords: ["奶汤蒲菜", "Pucai in milky broth"]
    }
  ]),
  makeCity("shandong-qingdao", "青岛市", [
    {
      id: "shandong-qingdao-haixian",
      name: "青岛海鲜",
      englishName: "Qingdao Seafood",
      category: "海鲜",
      taste: "鲜甜清爽、海味浓郁、做法多样",
      profile: "依托胶州湾和黄海物产，常见蛤蜊、海螺、鲅鱼、虾蟹和贝类，清蒸、白灼、辣炒和烧烤都很常见，是青岛餐桌最直接的海洋表达",
      history: "青岛海鲜与港口城市、渔业市场、啤酒文化和海鲜排档相连，形成鲜明的海滨城市饮食标签。",
      recommendedSeason: "春秋海鲜肥美时最佳，夏季排档最热闹",
      ingredients: ["蛤蜊", "海鱼", "虾", "螃蟹"],
      imageKeywords: ["青岛海鲜", "Qingdao seafood"]
    },
    {
      id: "shandong-qingdao-lachao-gala",
      name: "辣炒蛤蜊",
      englishName: "Spicy Stir-Fried Clams",
      category: "海鲜",
      taste: "蛤肉鲜嫩、辣香开胃、酱汁咸鲜",
      profile: "以鲜活蛤蜊配辣椒、蒜、葱和酱汁快炒，蛤蜊开口后鲜汁融入调料，是青岛啤酒屋和海鲜排档的经典下酒菜",
      history: "辣炒蛤蜊依托青岛近海贝类资源和夏季啤酒文化，成为本地人与游客都熟悉的夜宵风味。",
      recommendedSeason: "夏秋最佳，配啤酒最常见",
      ingredients: ["蛤蜊", "辣椒", "蒜", "葱"],
      imageKeywords: ["青岛辣炒蛤蜊", "spicy stir fried clams"]
    },
    {
      id: "shandong-qingdao-bayu-jiaozi",
      name: "鲅鱼饺子",
      englishName: "Spanish Mackerel Dumplings",
      category: "面点",
      taste: "鱼馅鲜嫩、汁水充盈、海味清香",
      profile: "以新鲜鲅鱼肉调馅，加入韭菜或葱姜提香，包成大饺子煮食，馅心细嫩多汁，是胶东沿海非常有代表性的海鲜饺子",
      history: "鲅鱼饺子与胶东渔民饮食和春节、家宴包饺子传统相连，青岛餐馆常将其作为海鲜主食推荐。",
      recommendedSeason: "春季鲅鱼上市时最佳",
      ingredients: ["鲅鱼", "面粉", "韭菜", "葱姜"],
      imageKeywords: ["鲅鱼饺子", "Spanish mackerel dumplings"]
    },
    {
      id: "shandong-qingdao-paigu-mifan",
      name: "排骨米饭",
      englishName: "Pork Ribs with Rice",
      category: "主食",
      taste: "排骨酥香、米饭入味、汤汁浓厚",
      profile: "以炖排骨搭配米饭，排骨软烂，汤汁咸鲜浓郁，米饭吸收肉香，是青岛平民餐馆和快餐店中很受欢迎的实惠饭食",
      history: "排骨米饭在青岛城市餐饮中流行多年，适合工薪午餐和家庭便餐，体现港城朴实耐吃的一面。",
      recommendedSeason: "四季皆宜，午餐晚餐都适合",
      ingredients: ["猪排骨", "米饭", "酱油", "香料"],
      imageKeywords: ["青岛排骨米饭", "Qingdao pork ribs rice"]
    },
    {
      id: "shandong-qingdao-guotie",
      name: "青岛锅贴",
      englishName: "Qingdao Pot Stickers",
      category: "小吃",
      taste: "底部焦脆、馅心多汁、咸鲜适口",
      profile: "以面皮包入猪肉、海鲜或蔬菜馅，平锅煎至底部金黄焦脆，外脆内嫩，是青岛早点和小吃店中常见的热食",
      history: "青岛锅贴承接山东面食和煎饺传统，结合本地海鲜馅料选择，形成港城小吃的日常风味。",
      recommendedSeason: "四季皆宜，清晨现煎最佳",
      ingredients: ["面粉", "猪肉", "海鲜", "葱姜"],
      imageKeywords: ["青岛锅贴", "Qingdao pot stickers"]
    }
  ]),
  makeCity("shandong-zibo", "淄博市", [
    {
      id: "shandong-zibo-shaokao",
      name: "淄博烧烤",
      englishName: "Zibo Barbecue",
      category: "烧烤",
      taste: "炭火焦香、蘸料浓郁、小饼葱香",
      profile: "以小炉烤串搭配小饼、蘸料和小葱食用，肉串炭香明显，吃法强调卷饼和分享，是淄博夜市和社交餐饮中最具代表性的风味",
      history: "淄博烧烤源于本地夜市和炉烤传统，近年来因独特的小饼小葱吃法和城市服务体验被更多人认识。",
      recommendedSeason: "春夏秋最佳，夜市聚餐最热闹",
      ingredients: ["羊肉串", "小饼", "小葱", "烧烤蘸料"],
      imageKeywords: ["淄博烧烤", "Zibo barbecue"]
    },
    {
      id: "shandong-zibo-zhoucun-shaobing",
      name: "周村烧饼",
      englishName: "Zhoucun Sesame Cracker",
      category: "面点",
      taste: "薄脆香酥、芝麻浓郁、入口易碎",
      profile: "以薄如纸的面饼撒芝麻烘烤而成，口感极脆，麦香和芝麻香突出，是淄博周村最有名的传统点心和伴手礼",
      history: "周村烧饼与周村古商城商贸和炉烤面点传统有关，因便于保存和携带而随商业往来传播。",
      recommendedSeason: "四季皆宜，配茶配汤都适合",
      ingredients: ["面粉", "芝麻", "盐", "食用油"],
      imageKeywords: ["周村烧饼", "Zhoucun sesame cracker"]
    },
    {
      id: "shandong-zibo-boshan-suguo",
      name: "博山酥锅",
      englishName: "Boshan Suguo Stew",
      category: "名菜",
      taste: "酸甜咸鲜、酥烂入味、层次丰富",
      profile: "以海带、藕、白菜、豆腐、肉类和鱼等层层码入锅中慢炖，食材酥烂，酸甜咸鲜兼具，是博山年节和家宴中的经典菜",
      history: "博山酥锅与鲁中山区年节备菜和博山菜传统有关，讲究一锅多味、冷食热食皆宜。",
      recommendedSeason: "冬季和春节最佳",
      ingredients: ["海带", "莲藕", "白菜", "猪肉"],
      imageKeywords: ["博山酥锅", "Boshan Suguo stew"]
    },
    {
      id: "shandong-zibo-boshan-doufuxiang",
      name: "博山豆腐箱",
      englishName: "Boshan Stuffed Tofu Box",
      category: "名菜",
      taste: "豆腐外韧内嫩、馅料鲜香、汤汁浓郁",
      profile: "以豆腐炸成盒状后填入肉馅、海米、木耳等，再蒸或烧制，外形精巧，豆香与馅香结合，是博山传统宴席菜",
      history: "博山豆腐箱体现博山菜善用豆制品和精细造型的特点，常出现在婚宴、年节和饭庄菜单中。",
      recommendedSeason: "四季皆宜，宴席聚餐常见",
      ingredients: ["豆腐", "猪肉", "海米", "木耳"],
      imageKeywords: ["博山豆腐箱", "Boshan stuffed tofu box"]
    },
    {
      id: "shandong-zibo-zichuan-roushaobing",
      name: "淄川肉烧饼",
      englishName: "Zichuan Meat Shaobing",
      category: "面点",
      taste: "外皮酥香、肉馅咸香、炭炉味足",
      profile: "以面皮包入肉馅和葱花，贴炉或烤炉烘烤，外层焦香，内馅油润，是淄川街头和早点摊中很受欢迎的面点",
      history: "淄川肉烧饼承接鲁中炉烤面食传统，因现烤香气和饱腹感强而长期流行。",
      recommendedSeason: "四季皆宜，清晨刚出炉最佳",
      ingredients: ["面粉", "猪肉", "葱花", "芝麻"],
      imageKeywords: ["淄川肉烧饼", "Zichuan meat shaobing"]
    }
  ]),
  makeCity("shandong-zaozhuang", "枣庄市", [
    {
      id: "shandong-zaozhuang-laziji",
      name: "枣庄辣子鸡",
      englishName: "Zaozhuang Spicy Chicken",
      category: "名菜",
      taste: "鲜辣浓香、鸡肉紧实、酱汁下饭",
      profile: "以鸡块配大量辣椒、蒜、姜和酱料爆炒，鸡肉入味，辣香直接，是枣庄餐馆和家宴中最具代表性的重口味菜",
      history: "枣庄辣子鸡受鲁南和运河沿线饮食影响，结合本地小炒火候和辣椒调味，形成鲜明城市名片。",
      recommendedSeason: "四季皆宜，秋冬热炒更香",
      ingredients: ["鸡肉", "辣椒", "蒜", "酱油"],
      imageKeywords: ["枣庄辣子鸡", "Zaozhuang spicy chicken"]
    },
    {
      id: "shandong-zaozhuang-cai-jianbing",
      name: "菜煎饼",
      englishName: "Vegetable Jianbing",
      category: "小吃",
      taste: "外皮焦脆、馅料清香、酱辣开胃",
      profile: "以煎饼包入韭菜、粉条、豆腐、鸡蛋和蔬菜馅，在鏊子上煎至焦香，外脆内软，是枣庄街头很有代表性的主食小吃",
      history: "菜煎饼承接鲁南煎饼主食传统，适合赶集、早餐和便餐，体现枣庄朴素实在的市井风味。",
      recommendedSeason: "四季皆宜，春季韭菜鲜嫩时最佳",
      ingredients: ["煎饼", "韭菜", "粉条", "鸡蛋"],
      imageKeywords: ["枣庄菜煎饼", "vegetable Jianbing"]
    },
    {
      id: "shandong-zaozhuang-huanghua-niuroumian",
      name: "黄花牛肉面",
      englishName: "Beef Noodles with Daylily",
      category: "面食",
      taste: "汤鲜肉香、黄花清香、面条筋道",
      profile: "以牛肉汤、面条和黄花菜组合，汤味醇厚，牛肉软烂，黄花菜带清香，是枣庄及周边常见的特色汤面",
      history: "黄花牛肉面与鲁南面食、牛肉汤和黄花菜食材利用有关，常见于小面馆和家庭餐桌。",
      recommendedSeason: "秋冬热汤面最佳，四季可食",
      ingredients: ["面条", "牛肉", "黄花菜", "牛骨汤"],
      imageKeywords: ["黄花牛肉面", "beef noodles with daylily"]
    },
    {
      id: "shandong-zaozhuang-tengzhou-yangroutang",
      name: "滕州羊肉汤",
      englishName: "Tengzhou Mutton Soup",
      category: "汤羹",
      taste: "汤白鲜浓、羊肉酥嫩、胡椒暖胃",
      profile: "以羊骨和羊肉慢熬成白汤，配烧饼、香菜和辣油，汤味浓而不膻，是滕州冬季早市和餐馆中的暖身代表",
      history: "滕州羊肉汤承接鲁南羊肉汤传统，与集市、早市和冬季进补习惯密切相关。",
      recommendedSeason: "冬季最佳，寒冷清晨最适合",
      ingredients: ["羊肉", "羊骨", "香菜", "胡椒"],
      imageKeywords: ["滕州羊肉汤", "Tengzhou mutton soup"]
    },
    {
      id: "shandong-zaozhuang-zhangwang-banya",
      name: "张汪板鸭",
      englishName: "Zhangwang Pressed Duck",
      category: "特产",
      taste: "咸香紧实、鸭香浓郁、腌腊味足",
      profile: "以鸭子经腌制、压制和风干制成，肉质紧实，香味深入，可蒸、炖或切片佐酒，是枣庄张汪地区传统禽肉特产",
      history: "张汪板鸭来自鲁南腌腊和熟食传统，因便于保存和馈赠，常在年节和走亲访友时出现。",
      recommendedSeason: "秋冬最佳，年节馈赠常见",
      ingredients: ["鸭肉", "盐", "花椒", "香料"],
      imageKeywords: ["张汪板鸭", "Zhangwang pressed duck"]
    }
  ]),
  makeCity("shandong-dongying", "东营市", [
    {
      id: "shandong-dongying-huanghekou-dazhaxie",
      name: "黄河口大闸蟹",
      englishName: "Yellow River Estuary Hairy Crab",
      category: "河鲜",
      taste: "蟹肉鲜甜、蟹黄丰腴、河海味交融",
      profile: "以黄河入海口湿地水域出产的大闸蟹为主，清蒸最能体现蟹肉细甜和蟹黄丰厚，是东营秋季餐桌上的重要水产",
      history: "黄河口大闸蟹依托黄河三角洲湿地养殖和生态物产发展，随着品牌化推广成为东营代表特产。",
      recommendedSeason: "秋季最佳，蟹肥时最受欢迎",
      ingredients: ["大闸蟹", "姜", "香醋", "黄酒"],
      imageKeywords: ["黄河口大闸蟹", "Yellow River Estuary hairy crab"]
    },
    {
      id: "shandong-dongying-lijin-shuijianbao",
      name: "利津水煎包",
      englishName: "Lijin Pan-Fried Buns",
      category: "面点",
      taste: "底壳焦脆、馅心鲜香、面皮暄软",
      profile: "以发面包入肉馅或素馅，平锅加水煎焖至底部金黄，外脆内软，汤香充足，是利津和东营早餐中的经典小吃",
      history: "利津水煎包承接鲁北面食和煎包传统，因火候讲究、出餐热闹而在东营地区广受欢迎。",
      recommendedSeason: "四季皆宜，清晨现煎最佳",
      ingredients: ["面粉", "猪肉", "韭菜", "葱姜"],
      imageKeywords: ["利津水煎包", "Lijin pan fried buns"]
    },
    {
      id: "shandong-dongying-huanghe-daoyu",
      name: "黄河刀鱼",
      englishName: "Yellow River Knife Fish",
      category: "河鲜",
      taste: "鱼肉细嫩、鲜味清雅、河鲜味足",
      profile: "传统上指黄河口水域的刀鱼类鲜鱼，适合清蒸、香煎或炖汤，味道清鲜细腻，现代餐饮中更强调合规来源和时令供应",
      history: "黄河刀鱼与黄河入海口渔业和时令河鲜记忆有关，因资源珍贵，现代食用需遵守渔业保护和市场规范。",
      recommendedSeason: "春季传统最受期待，建议选择合规来源",
      ingredients: ["刀鱼", "姜", "葱", "黄酒"],
      imageKeywords: ["黄河刀鱼", "Yellow River knife fish"]
    },
    {
      id: "shandong-dongying-guangrao-yaolürou",
      name: "广饶肴驴肉",
      englishName: "Guangrao Braised Donkey Meat",
      category: "传统肉食",
      taste: "肉质紧实、卤香浓郁、咸鲜耐嚼",
      profile: "以驴肉经卤制或酱制后冷切，肉香浓郁，口感紧实，常作佐酒冷盘或夹饼食用，是广饶地方熟食代表",
      history: "广饶肴驴肉与鲁北驴肉熟食和集镇饮食传统有关，因便于保存和待客而长期流传。",
      recommendedSeason: "四季皆宜，秋冬佐酒最佳",
      ingredients: ["驴肉", "酱油", "香料", "葱姜"],
      imageKeywords: ["广饶肴驴肉", "Guangrao braised donkey meat"]
    },
    {
      id: "shandong-dongying-shikou-shaoji",
      name: "史口烧鸡",
      englishName: "Shikou Roast Chicken",
      category: "特产",
      taste: "卤香浓郁、鸡肉酥烂、骨酥入味",
      profile: "以整鸡经卤煮和香料焖制而成，色泽油亮，肉质酥烂入味，是东营史口一带传统熟食和伴手礼",
      history: "史口烧鸡承接鲁北烧鸡和卤味传统，常见于熟食铺、年节餐桌和走亲访友场景。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["鸡肉", "老卤", "八角", "桂皮"],
      imageKeywords: ["史口烧鸡", "Shikou roast chicken"]
    }
  ]),
  makeCity("shandong-yantai", "烟台市", [
    {
      id: "shandong-yantai-menzi",
      name: "烟台焖子",
      englishName: "Yantai Menzi Starch Cake",
      category: "小吃",
      taste: "外焦里软、蒜香浓郁、酱味鲜咸",
      profile: "以地瓜淀粉制成冻块，切块煎至外焦内软，再浇蒜泥、麻酱或虾油汁，口感弹韧，是烟台街头很有辨识度的小吃",
      history: "烟台焖子来自胶东民间淀粉制品和街头小吃传统，过去用料朴素，却因煎香和调料成为城市记忆。",
      recommendedSeason: "四季皆宜，冬季热煎最香",
      ingredients: ["地瓜淀粉", "蒜泥", "麻酱", "虾油"],
      imageKeywords: ["烟台焖子", "Yantai Menzi starch cake"]
    },
    {
      id: "shandong-yantai-penglai-xiaomian",
      name: "蓬莱小面",
      englishName: "Penglai Small Noodles",
      category: "面食",
      taste: "面条细滑、卤汁鲜美、海味清香",
      profile: "以细面配海鲜卤汁，常用加吉鱼、虾仁、木耳等调卤，面条细韧，汤卤鲜美，是蓬莱传统早餐和地方名吃",
      history: "蓬莱小面依托胶东海产和面食传统，长期在蓬莱老店和早市中流传，体现海滨城市清鲜口味。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["面条", "海鱼", "虾仁", "木耳"],
      imageKeywords: ["蓬莱小面", "Penglai small noodles"]
    },
    {
      id: "shandong-yantai-fushan-damian",
      name: "福山大面",
      englishName: "Fushan Large Noodles",
      category: "面食",
      taste: "面条筋道、卤汤鲜醇、浇头丰盛",
      profile: "以手工面条配多样卤汁和浇头，面条爽滑有劲，卤味咸鲜，是烟台福山地区传统面食和鲁菜面点技艺的代表",
      history: "福山是鲁菜重要发源地之一，福山大面承接面案技艺和宴席面食传统，在地方餐馆中影响很深。",
      recommendedSeason: "四季皆宜，午餐早餐都适合",
      ingredients: ["面粉", "鸡蛋", "高汤", "海鲜卤"],
      imageKeywords: ["福山大面", "Fushan large noodles"]
    },
    {
      id: "shandong-yantai-bayu-shuijiao",
      name: "鲅鱼水饺",
      englishName: "Yantai Spanish Mackerel Dumplings",
      category: "面点",
      taste: "鱼馅鲜嫩、汤汁充盈、韭香清新",
      profile: "以新鲜鲅鱼肉打馅，配韭菜、葱姜和少量油脂包成水饺，口感细嫩多汁，是烟台家宴和海鲜餐馆中的代表主食",
      history: "鲅鱼水饺是胶东沿海家庭包饺子传统的重要品类，春季鲅鱼上市时尤其受欢迎。",
      recommendedSeason: "春季鲅鱼上市时最佳",
      ingredients: ["鲅鱼", "面粉", "韭菜", "葱姜"],
      imageKeywords: ["烟台鲅鱼水饺", "Yantai Spanish mackerel dumplings"]
    },
    {
      id: "shandong-yantai-pingguo-yan",
      name: "烟台苹果宴",
      englishName: "Yantai Apple Banquet",
      category: "宴席菜",
      taste: "果香清甜、酸甜开胃、菜式清爽",
      profile: "以烟台苹果入凉菜、甜品、肉菜和饮品，果香明亮，酸甜解腻，是当地水果特产与现代餐饮结合的代表",
      history: "烟台苹果是中国知名果品品牌，苹果宴随农产品推广、乡村旅游和餐饮创新逐渐形成。",
      recommendedSeason: "秋季苹果成熟时最佳",
      ingredients: ["烟台苹果", "蜂蜜", "鸡肉", "糯米"],
      imageKeywords: ["烟台苹果宴", "Yantai apple banquet"]
    }
  ]),
  makeCity("shandong-weifang", "潍坊市", [
    {
      id: "shandong-weifang-rouhuoshao",
      name: "潍坊肉火烧",
      englishName: "Weifang Meat Huoshao",
      category: "面点",
      taste: "外皮酥香、肉馅多汁、葱香浓郁",
      profile: "以面皮包入猪肉馅，炉烤或煎烤至外皮焦香，内馅鲜香多汁，是潍坊早餐和小吃店中最受欢迎的传统面点之一",
      history: "潍坊肉火烧承接山东火烧面食传统，因现烤香气和实惠饱腹而在城市街巷长期流行。",
      recommendedSeason: "四季皆宜，清晨刚出炉最佳",
      ingredients: ["面粉", "猪肉", "葱花", "酱油"],
      imageKeywords: ["潍坊肉火烧", "Weifang meat Huoshao"]
    },
    {
      id: "shandong-weifang-chaotianguo",
      name: "朝天锅",
      englishName: "Chaotian Pot",
      category: "传统小吃",
      taste: "汤香肉酥、卷饼筋道、咸鲜浓郁",
      profile: "以大锅煮猪杂、肉类和汤料，食客用薄饼卷肉蘸汤食用，热气腾腾，风味朴实，是潍坊很有地方性的传统吃法",
      history: "朝天锅源于潍坊民间集市和赶集饮食，开放大锅面向天，名字形象地保留了旧式摊饮记忆。",
      recommendedSeason: "秋冬最佳，集市热食最有氛围",
      ingredients: ["薄饼", "猪肉", "猪杂", "高汤"],
      imageKeywords: ["潍坊朝天锅", "Chaotian pot"]
    },
    {
      id: "shandong-weifang-jiya-hele",
      name: "鸡鸭和乐",
      englishName: "Jiya Hele Noodles",
      category: "面食",
      taste: "面条爽滑、汤卤鲜香、鸡鸭味浓",
      profile: "以压制面条配鸡鸭肉、汤卤和调料，面条筋道，汤味鲜美，是潍坊地方传统面食中名称和风味都很有特色的一种",
      history: "鸡鸭和乐源于潍坊民间面食和宴席面点传统，和乐二字带有吉祥寓意，常被视为地方老味道。",
      recommendedSeason: "四季皆宜，午餐和宴席面点常见",
      ingredients: ["面条", "鸡肉", "鸭肉", "高汤"],
      imageKeywords: ["鸡鸭和乐", "Jiya Hele noodles"]
    },
    {
      id: "shandong-weifang-zhucheng-shaorou",
      name: "诸城烧肉",
      englishName: "Zhucheng Roast Pork",
      category: "特产",
      taste: "肉香浓郁、外皮焦香、咸鲜适口",
      profile: "以猪肉经腌制、烤制或熏制而成，肉香突出，外层带焦香，可冷切佐酒或热食夹饼，是诸城地方熟食代表",
      history: "诸城烧肉与鲁东熟食加工和年节待客传统有关，常见于熟食铺、家庭宴席和伴手礼场景。",
      recommendedSeason: "四季皆宜，秋冬佐酒最佳",
      ingredients: ["猪肉", "盐", "香料", "酱油"],
      imageKeywords: ["诸城烧肉", "Zhucheng roast pork"]
    },
    {
      id: "shandong-weifang-gaomi-lubao",
      name: "高密炉包",
      englishName: "Gaomi Pan-Fried Buns",
      category: "面点",
      taste: "底部焦脆、面皮暄软、馅心鲜香",
      profile: "以发面包入肉菜馅，平锅煎焖形成金黄脆底，香气浓郁，是高密传统早点和潍坊地区常见面点",
      history: "高密炉包承接鲁东煎包和炉烤面食传统，因火候和脆底口感而深受本地人喜爱。",
      recommendedSeason: "四季皆宜，清晨现煎最佳",
      ingredients: ["面粉", "猪肉", "韭菜", "葱姜"],
      imageKeywords: ["高密炉包", "Gaomi pan fried buns"]
    }
  ]),
  makeCity("shandong-jining", "济宁市", [
    {
      id: "shandong-jining-bengrou-ganfan",
      name: "甏肉干饭",
      englishName: "Jining Bengrou Rice",
      category: "主食",
      taste: "肉香浓郁、米饭筋道、卤汁下饭",
      profile: "以陶甏炖煮五花肉、豆腐皮、鸡蛋等，再配米饭食用，肉块酥烂，卤汁浓香，是济宁最具代表性的平民饭食",
      history: "甏肉干饭与济宁运河码头、米饭快餐和陶甏炖肉传统有关，体现鲁西南实惠厚重的饮食风格。",
      recommendedSeason: "四季皆宜，午餐晚餐都适合",
      ingredients: ["五花肉", "米饭", "豆腐皮", "鸡蛋"],
      imageKeywords: ["济宁甏肉干饭", "Jining Bengrou rice"]
    },
    {
      id: "shandong-jining-kongfucai",
      name: "孔府菜",
      englishName: "Confucius Mansion Cuisine",
      category: "宴席菜",
      taste: "咸鲜雅致、菜式精细、礼仪感强",
      profile: "以曲阜孔府宴席传统为基础，讲究选料、刀工、火候和菜名寓意，常见诗礼银杏、带子上朝等传统菜式，是鲁菜高端宴席的重要分支",
      history: "孔府菜源于孔府长期礼仪宴饮和家厨体系，融合鲁菜技法与儒家礼制文化，历史积淀深厚。",
      recommendedSeason: "四季皆宜，文化宴席和旅游餐饮常见",
      ingredients: ["鸡肉", "鱼肉", "银杏", "高汤"],
      imageKeywords: ["孔府菜", "Confucius Mansion cuisine"]
    },
    {
      id: "shandong-jining-weishanhu-yuyan",
      name: "微山湖鱼宴",
      englishName: "Weishan Lake Fish Banquet",
      category: "宴席菜",
      taste: "湖鲜清甜、菜式丰富、汤味鲜醇",
      profile: "以微山湖鱼虾蟹和莲藕菱角等组成宴席，可清蒸、红烧、炖汤和做鱼丸，突出湖区水产的鲜味和鲁西南家常火候",
      history: "微山湖鱼宴依托微山湖渔业、水乡生活和旅游餐饮发展，成为济宁湖区代表风味。",
      recommendedSeason: "春秋最佳，秋季鱼蟹更肥美",
      ingredients: ["湖鱼", "河虾", "莲藕", "豆腐"],
      imageKeywords: ["微山湖鱼宴", "Weishan Lake fish banquet"]
    },
    {
      id: "shandong-jining-qufu-xundoufu",
      name: "曲阜熏豆腐",
      englishName: "Qufu Smoked Tofu",
      category: "特产",
      taste: "豆香紧实、烟熏浓郁、咸鲜耐嚼",
      profile: "以豆腐经压制、熏制和调味制成，口感紧实，烟香明显，可凉拌、炒菜或佐酒，是曲阜地方豆制品代表",
      history: "曲阜熏豆腐与孔府周边豆制品作坊和集市熟食传统有关，便于保存，也适合旅途携带。",
      recommendedSeason: "四季皆宜，秋冬佐酒最佳",
      ingredients: ["豆腐", "盐", "茶叶或木屑", "香料"],
      imageKeywords: ["曲阜熏豆腐", "Qufu smoked tofu"]
    },
    {
      id: "shandong-jining-yanzhou-hulatang",
      name: "兖州胡辣汤",
      englishName: "Yanzhou Spicy Pepper Soup",
      category: "早点",
      taste: "胡椒辛香、汤体浓稠、配料丰富",
      profile: "以骨汤或牛肉汤为底，加入面筋、粉条、肉丁和胡椒香料熬成，汤体浓稠暖胃，是兖州早市中很受欢迎的热汤",
      history: "兖州胡辣汤受中原和鲁西南早餐文化影响，适合搭配油饼、包子和烧饼，形成街头早点组合。",
      recommendedSeason: "秋冬最佳，清晨热饮最舒服",
      ingredients: ["高汤", "面筋", "粉条", "胡椒"],
      imageKeywords: ["兖州胡辣汤", "Yanzhou spicy pepper soup"]
    }
  ]),
  makeCity("shandong-taian", "泰安市", [
    {
      id: "shandong-taian-taishan-sanmei",
      name: "泰山三美",
      englishName: "Three Delicacies of Mount Tai",
      category: "名菜",
      taste: "白菜清甜、豆腐细嫩、泉水清鲜",
      profile: "通常指泰山白菜、泰山豆腐和泰山泉水组合，做法多为清炖或汤菜，味道清雅，体现泰山周边山泉和农产的自然本味",
      history: "泰山三美与泰山旅游、山泉水和地方素雅饮食传统有关，是登山游览后常被提及的地方风味。",
      recommendedSeason: "秋冬白菜甜美时最佳",
      ingredients: ["泰山白菜", "豆腐", "泉水", "高汤"],
      imageKeywords: ["泰山三美", "Three delicacies of Mount Tai"]
    },
    {
      id: "shandong-taian-doufu-yan",
      name: "泰山豆腐宴",
      englishName: "Mount Tai Tofu Banquet",
      category: "宴席菜",
      taste: "豆香清雅、菜式多样、口味温和",
      profile: "以泰山豆腐为核心，制作煎、炖、烧、炸、羹等多种菜式，豆香细腻，适合素食和清淡宴席，是泰安旅游餐饮代表",
      history: "泰山豆腐宴依托泰山豆腐和山岳旅游餐饮发展，结合鲁菜技法形成多样化宴席。",
      recommendedSeason: "四季皆宜，春秋游山时最佳",
      ingredients: ["豆腐", "香菇", "青菜", "高汤"],
      imageKeywords: ["泰山豆腐宴", "Mount Tai tofu banquet"]
    },
    {
      id: "shandong-taian-jianbing",
      name: "泰安煎饼",
      englishName: "Tai'an Jianbing",
      category: "面点",
      taste: "薄韧谷香、可卷可配、口感朴实",
      profile: "以小麦、玉米或杂粮面糊摊成薄饼，可卷大葱、酱菜、鸡蛋或肉菜，是泰安及鲁中地区传统主食",
      history: "泰安煎饼承接山东杂粮煎饼传统，适合农家劳动、旅途携带和日常主食需求。",
      recommendedSeason: "四季皆宜，春夏卷菜最清爽",
      ingredients: ["杂粮粉", "面粉", "大葱", "酱料"],
      imageKeywords: ["泰安煎饼", "Tai'an Jianbing"]
    },
    {
      id: "shandong-taian-dongping-zhou",
      name: "东平粥",
      englishName: "Dongping Porridge",
      category: "早点",
      taste: "谷香浓稠、口感温润、咸甜皆宜",
      profile: "以杂粮、豆类或米类熬成粥品，常配咸菜、面点和小菜，温和耐饱，是东平民间早餐和集市饮食中的朴素风味",
      history: "东平粥与鲁西南农家谷物饮食、早市和节令养生习惯有关，体现平原地区重主食的饮食特点。",
      recommendedSeason: "秋冬热粥最佳，四季可食",
      ingredients: ["小米", "玉米", "豆类", "清水"],
      imageKeywords: ["东平粥", "Dongping porridge"]
    },
    {
      id: "shandong-taian-chilinyu",
      name: "泰山赤鳞鱼",
      englishName: "Mount Tai Red-Scale Fish",
      category: "山珍",
      taste: "鱼肉细嫩、汤味清鲜、山泉气息足",
      profile: "传统上指泰山溪流中的赤鳞鱼，现代餐饮更强调合规养殖和保护要求，常以清蒸、炖汤等方式呈现细嫩鲜味",
      history: "泰山赤鳞鱼与泰山山泉溪流和地方珍味记忆有关，因资源珍贵，现代食用需关注保护和合规来源。",
      recommendedSeason: "春夏传统最受期待，建议选择合规养殖来源",
      ingredients: ["合规赤鳞鱼", "姜", "葱", "泉水"],
      imageKeywords: ["泰山赤鳞鱼", "Mount Tai red scale fish"]
    }
  ]),
  makeCity("shandong-weihai", "威海市", [
    {
      id: "shandong-weihai-haixian",
      name: "威海海鲜",
      englishName: "Weihai Seafood",
      category: "海鲜",
      taste: "鲜甜清爽、海味纯正、做法简洁",
      profile: "依托黄海北部海域，常见海参、鲍鱼、扇贝、海鱼、虾蟹和贝类，清蒸、白灼、葱烧和炖汤都很常见，是威海餐桌核心风味",
      history: "威海海鲜与胶东渔业、海港贸易和海滨旅游餐饮紧密相连，强调鲜活和原味。",
      recommendedSeason: "春秋海鲜肥美时最佳",
      ingredients: ["海鱼", "扇贝", "虾", "海参"],
      imageKeywords: ["威海海鲜", "Weihai seafood"]
    },
    {
      id: "shandong-weihai-bayu-jiaozi",
      name: "鲅鱼饺子",
      englishName: "Weihai Spanish Mackerel Dumplings",
      category: "面点",
      taste: "鱼馅鲜嫩、汁水丰盈、韭香清新",
      profile: "以新鲜鲅鱼肉调馅，加入韭菜、葱姜和少量油脂，包成大水饺，入口细嫩多汁，是威海家庭和海鲜馆常见主食",
      history: "鲅鱼饺子是胶东沿海共同的家常记忆，威海版本突出鱼鲜和手工饺子传统。",
      recommendedSeason: "春季鲅鱼上市时最佳",
      ingredients: ["鲅鱼", "面粉", "韭菜", "葱姜"],
      imageKeywords: ["威海鲅鱼饺子", "Weihai Spanish mackerel dumplings"]
    },
    {
      id: "shandong-weihai-yujiafan",
      name: "海草房渔家饭",
      englishName: "Seaweed-Roof Village Fisherman's Meal",
      category: "宴席菜",
      taste: "海味质朴、菜式家常、鲜咸自然",
      profile: "以胶东海草房村落和渔家餐桌为场景，常有炖鱼、海菜包子、贝类、小海鲜和玉米饼，风味朴素却海味充足",
      history: "海草房渔家饭与威海荣成沿海民居、渔业生活和乡村旅游相连，展示胶东渔家日常饮食。",
      recommendedSeason: "夏秋旅游季和海鲜肥美时最佳",
      ingredients: ["海鱼", "海菜", "贝类", "玉米饼"],
      imageKeywords: ["海草房渔家饭", "Weihai fisherman's meal"]
    },
    {
      id: "shandong-weihai-rongcheng-haidai-yan",
      name: "荣成海带宴",
      englishName: "Rongcheng Kelp Banquet",
      category: "宴席菜",
      taste: "海带鲜脆、菜式清爽、海味悠长",
      profile: "以荣成海带入凉菜、炖汤、卷菜、面点和热菜，口感脆嫩，海味清鲜，是威海海洋牧场和海藻产业的餐桌表达",
      history: "荣成海带依托海藻养殖产业成名，海带宴随海洋食品推广和旅游餐饮逐渐形成。",
      recommendedSeason: "春夏新鲜海带上市时最佳",
      ingredients: ["海带", "海鱼", "豆腐", "蒜泥"],
      imageKeywords: ["荣成海带宴", "Rongcheng kelp banquet"]
    },
    {
      id: "shandong-weihai-rushan-muli",
      name: "乳山牡蛎",
      englishName: "Rushan Oysters",
      category: "海鲜",
      taste: "牡蛎肥美、鲜甜多汁、海味浓郁",
      profile: "以乳山海域养殖牡蛎为主，可生食、清蒸、蒜蓉烤或煮汤，肉质肥厚，鲜味突出，是威海最具品牌知名度的海产之一",
      history: "乳山牡蛎依托优质海湾养殖和品牌化推广，逐渐成为山东海鲜特产代表。",
      recommendedSeason: "冬春牡蛎肥美时最佳",
      ingredients: ["牡蛎", "蒜蓉", "柠檬", "粉丝"],
      imageKeywords: ["乳山牡蛎", "Rushan oysters"]
    }
  ]),
  makeCity("shandong-rizhao", "日照市", [
    {
      id: "shandong-rizhao-haixian",
      name: "日照海鲜",
      englishName: "Rizhao Seafood",
      category: "海鲜",
      taste: "鲜甜清爽、海味饱满、做法朴素",
      profile: "依托黄海水产，常见海鱼、虾蟹、蛤蜊、海螺和贝类，清蒸、白灼、辣炒和渔家炖都很常见，是日照海滨餐饮的核心",
      history: "日照海鲜与渔港、海滨旅游和渔家乐餐饮密切相关，强调鲜活和家常做法。",
      recommendedSeason: "春秋海鲜肥美时最佳，夏季旅游季最热闹",
      ingredients: ["海鱼", "虾", "贝类", "螃蟹"],
      imageKeywords: ["日照海鲜", "Rizhao seafood"]
    },
    {
      id: "shandong-rizhao-taoluo-yangroumian",
      name: "涛雒羊肉面",
      englishName: "Taoluo Mutton Noodles",
      category: "面食",
      taste: "羊汤鲜浓、面条筋道、胡椒暖胃",
      profile: "以羊肉汤配手工面条，汤味醇厚，羊肉酥嫩，常加香菜和辣椒，是日照涛雒一带很有名气的地方汤面",
      history: "涛雒羊肉面与当地集镇早市和羊肉汤面传统有关，适合海滨城市秋冬暖身饮食。",
      recommendedSeason: "秋冬最佳，清晨热汤面最舒服",
      ingredients: ["面条", "羊肉", "羊骨汤", "香菜"],
      imageKeywords: ["涛雒羊肉面", "Taoluo mutton noodles"]
    },
    {
      id: "shandong-rizhao-juxian-yangtang",
      name: "莒县羊汤",
      englishName: "Juxian Mutton Soup",
      category: "汤羹",
      taste: "汤白鲜浓、羊肉酥嫩、香气暖胃",
      profile: "以羊骨和羊肉长时间熬汤，汤色乳白，肉香浓郁，常配烧饼、香菜和辣油，是莒县冬季早市代表风味",
      history: "莒县羊汤承接鲁东南羊肉汤传统，与集市和乡镇餐饮密切相关，体现本地朴素厚实的饮食风格。",
      recommendedSeason: "冬季最佳，寒冷清晨最受欢迎",
      ingredients: ["羊肉", "羊骨", "胡椒", "香菜"],
      imageKeywords: ["莒县羊汤", "Juxian mutton soup"]
    },
    {
      id: "shandong-rizhao-lvcha-yan",
      name: "日照绿茶宴",
      englishName: "Rizhao Green Tea Banquet",
      category: "宴席菜",
      taste: "茶香清雅、菜味鲜爽、回甘明显",
      profile: "以日照绿茶入菜或佐餐，常与虾仁、鸡肉、糕点和甜品搭配，茶香清新，是北方茶乡将茶文化延伸到餐桌的代表",
      history: "日照绿茶是山东重要茶叶品牌，绿茶宴随茶旅融合和地方餐饮创新逐渐形成。",
      recommendedSeason: "春季新茶上市时最佳",
      ingredients: ["日照绿茶", "虾仁", "鸡肉", "糕点"],
      imageKeywords: ["日照绿茶宴", "Rizhao green tea banquet"]
    },
    {
      id: "shandong-rizhao-haishazi-mian",
      name: "海沙子面",
      englishName: "Rizhao Tiny Clam Noodles",
      category: "面食",
      taste: "汤鲜面滑、贝肉清甜、海味细腻",
      profile: "以海沙子等小贝类煮汤下面，汤头鲜甜，面条爽滑，贝肉细小却鲜味集中，是日照沿海家常面食代表",
      history: "海沙子面来自渔家利用小海鲜煮汤下面的传统，体现日照海滨家庭朴素而鲜美的日常吃法。",
      recommendedSeason: "春夏贝类肥美时最佳",
      ingredients: ["面条", "海沙子", "葱姜", "高汤"],
      imageKeywords: ["海沙子面", "Rizhao tiny clam noodles"]
    }
  ]),
  makeCity("shandong-linyi", "临沂市", [
    {
      id: "shandong-linyi-sa",
      name: "临沂糁",
      englishName: "Linyi Sa Soup",
      category: "早点",
      taste: "汤浓辛香、肉香醇厚、胡椒暖胃",
      profile: "以牛羊肉或鸡肉汤为底，加入麦仁、胡椒和肉丝熬成，汤体浓稠，辛香暖胃，是临沂最具代表性的早餐汤",
      history: "临沂糁流行于鲁南早市，名称古朴，体现沂蒙地区清晨热汤和主食搭配的饮食习惯。",
      recommendedSeason: "秋冬最佳，清晨热饮最舒服",
      ingredients: ["牛肉汤", "麦仁", "胡椒", "肉丝"],
      imageKeywords: ["临沂糁", "Linyi Sa soup"]
    },
    {
      id: "shandong-linyi-yimeng-guanggunji",
      name: "沂蒙光棍鸡",
      englishName: "Yimeng Spicy Chicken",
      category: "名菜",
      taste: "鲜辣浓香、鸡肉紧实、酱汁下饭",
      profile: "以散养鸡配辣椒、姜蒜和酱料炒炖，味道浓烈，鸡肉紧实，是沂蒙山区餐馆和农家菜中很有代表性的鸡肉菜",
      history: "沂蒙光棍鸡源于临沂民间炒鸡和乡村餐饮传统，名字带有地方市井趣味，后来成为沂蒙菜招牌。",
      recommendedSeason: "四季皆宜，秋冬热锅最香",
      ingredients: ["土鸡", "辣椒", "姜蒜", "酱油"],
      imageKeywords: ["沂蒙光棍鸡", "Yimeng spicy chicken"]
    },
    {
      id: "shandong-linyi-jianbing-juandacong",
      name: "煎饼卷大葱",
      englishName: "Jianbing with Scallions",
      category: "小吃",
      taste: "煎饼薄韧、葱香辛甜、酱香朴实",
      profile: "以山东杂粮煎饼卷入大葱和甜面酱食用，简单直接，谷香和葱香突出，是沂蒙地区传统主食和山东饮食符号",
      history: "煎饼卷大葱与鲁南农家杂粮主食、田间劳动和便携饮食有关，后来成为山东形象鲜明的代表吃法。",
      recommendedSeason: "四季皆宜，春季新葱最香",
      ingredients: ["煎饼", "大葱", "甜面酱", "杂粮粉"],
      imageKeywords: ["煎饼卷大葱", "Jianbing with scallions"]
    },
    {
      id: "shandong-linyi-mengyin-chaoji",
      name: "蒙阴炒鸡",
      englishName: "Mengyin Stir-Fried Chicken",
      category: "名菜",
      taste: "香辣浓郁、鸡肉筋道、锅气明显",
      profile: "以蒙阴本地鸡配辣椒、姜蒜和酱料大火炒炖，鸡肉紧实入味，汤汁浓厚，是临沂山区农家菜代表",
      history: "蒙阴炒鸡依托沂蒙山区土鸡和小炒传统，随着农家乐和地方餐馆传播，成为临沂炒鸡体系中的重要风味。",
      recommendedSeason: "四季皆宜，秋冬最适合热食",
      ingredients: ["土鸡", "辣椒", "姜蒜", "酱料"],
      imageKeywords: ["蒙阴炒鸡", "Mengyin stir fried chicken"]
    },
    {
      id: "shandong-linyi-yishui-fenggao",
      name: "沂水丰糕",
      englishName: "Yishui Fenggao Rice Cake",
      category: "甜点",
      taste: "米香软糯、甜润温和、寓意吉祥",
      profile: "以糯米、糖、枣或豆馅蒸制成糕，质地软糯，甜香朴素，是沂水传统年节糕点和喜庆食品",
      history: "沂水丰糕与鲁南年节礼俗和米食糕点传统有关，丰字寓意丰收、丰足，常用于馈赠和待客。",
      recommendedSeason: "春节前后最佳，喜庆场合常见",
      ingredients: ["糯米", "白糖", "红枣", "豆沙"],
      imageKeywords: ["沂水丰糕", "Yishui Fenggao rice cake"]
    }
  ]),
  makeCity("shandong-dezhou", "德州市", [
    {
      id: "shandong-dezhou-paji",
      name: "德州扒鸡",
      englishName: "Dezhou Braised Chicken",
      category: "名菜",
      taste: "骨酥肉烂、卤香浓郁、咸鲜醇厚",
      profile: "以整鸡经炸制、卤煮和焖制而成，色泽红亮，肉质酥烂，骨头也易脱，是德州最具全国知名度的传统熟食",
      history: "德州扒鸡依托运河、铁路和老字号熟食传统传播，因便于携带和风味稳定成为山东名吃。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["鸡肉", "老卤", "八角", "桂皮"],
      imageKeywords: ["德州扒鸡", "Dezhou braised chicken"]
    },
    {
      id: "shandong-dezhou-baodian-lvrou",
      name: "保店驴肉",
      englishName: "Baodian Donkey Meat",
      category: "传统肉食",
      taste: "肉质紧实、卤香浓郁、咸鲜耐嚼",
      profile: "以驴肉经卤制或酱制后冷切，肉香明显，口感紧实，可夹火烧、佐酒或入菜，是德州宁津保店一带传统熟食",
      history: "保店驴肉与鲁西北驴肉饮食、集镇熟食和民间待客传统有关，长期在当地餐馆和熟食铺流行。",
      recommendedSeason: "四季皆宜，秋冬佐酒最佳",
      ingredients: ["驴肉", "酱油", "香料", "葱姜"],
      imageKeywords: ["保店驴肉", "Baodian donkey meat"]
    },
    {
      id: "shandong-dezhou-pingyuan-laodoufu",
      name: "平原老豆腐",
      englishName: "Pingyuan Tofu Pudding",
      category: "早点",
      taste: "豆香细嫩、卤汁咸鲜、口感温润",
      profile: "以嫩豆腐脑搭配咸卤、辣椒油、香菜和小料食用，豆香清晰，口感滑嫩，是平原和德州早市中常见的早餐",
      history: "平原老豆腐承接鲁西北豆制品和早点文化，常与烧饼、油条搭配，体现朴素热乎的晨间饮食。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["黄豆", "卤汁", "辣椒油", "香菜"],
      imageKeywords: ["平原老豆腐", "Pingyuan tofu pudding"]
    },
    {
      id: "shandong-dezhou-ningjin-daliumian",
      name: "宁津大柳面",
      englishName: "Ningjin Daliu Noodles",
      category: "面食",
      taste: "面条筋道、汤卤鲜香、麦香明显",
      profile: "以手工面条配肉卤或清汤，面条爽滑有劲，常搭配本地卤味和小菜，是宁津传统面食代表",
      history: "宁津大柳面来自鲁西北小麦面食和集镇面馆传统，强调手工和面条口感。",
      recommendedSeason: "四季皆宜，午餐和早餐常见",
      ingredients: ["面粉", "肉卤", "青菜", "高汤"],
      imageKeywords: ["宁津大柳面", "Ningjin Daliu noodles"]
    },
    {
      id: "shandong-dezhou-leling-jinsi-xiaozao",
      name: "乐陵金丝小枣",
      englishName: "Leling Golden Thread Jujube",
      category: "特产",
      taste: "枣香浓郁、甜润细腻、果肉紧实",
      profile: "以乐陵小枣鲜食、干制或入糕点甜汤，果肉甜润，枣香明显，是德州重要农产特产和伴手礼",
      history: "乐陵金丝小枣种植历史悠久，因品质稳定和品牌化推广成为山东知名果品。",
      recommendedSeason: "秋季鲜枣成熟时最佳，干枣四季可食",
      ingredients: ["金丝小枣", "糯米", "蜂蜜", "冰糖"],
      imageKeywords: ["乐陵金丝小枣", "Leling golden thread jujube"]
    }
  ]),
  makeCity("shandong-liaocheng", "聊城市", [
    {
      id: "shandong-liaocheng-gaotang-laodoufu",
      name: "高唐老豆腐",
      englishName: "Gaotang Tofu Pudding",
      category: "早点",
      taste: "豆香浓郁、卤汁咸鲜、口感细滑",
      profile: "以热豆腐脑配咸卤、辣椒油、香菜和小料，入口细滑，豆香清晰，是高唐及聊城早市中很有代表性的早餐",
      history: "高唐老豆腐承接鲁西豆制品和早点摊传统，常与烧饼、油条同食，形成稳定早餐组合。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["黄豆", "卤汁", "辣椒油", "香菜"],
      imageKeywords: ["高唐老豆腐", "Gaotang tofu pudding"]
    },
    {
      id: "shandong-liaocheng-weishi-xunji",
      name: "魏氏熏鸡",
      englishName: "Wei's Smoked Chicken",
      category: "特产",
      taste: "烟香浓郁、鸡肉紧实、卤味入骨",
      profile: "以整鸡经卤制和熏制而成，色泽深亮，肉质紧实，烟熏香气突出，是聊城传统熟食和伴手礼之一",
      history: "魏氏熏鸡源于聊城地方熟食铺和熏卤技艺，借运河商埠和城市餐饮传播形成品牌记忆。",
      recommendedSeason: "四季皆宜，年节馈赠常见",
      ingredients: ["鸡肉", "老卤", "香料", "熏料"],
      imageKeywords: ["魏氏熏鸡", "Wei's smoked chicken"]
    },
    {
      id: "shandong-liaocheng-linqing-shaomai",
      name: "临清烧麦",
      englishName: "Linqing Shaomai",
      category: "面点",
      taste: "皮薄馅香、油润鲜美、麦香明显",
      profile: "以薄皮包入羊肉、牛肉或糯米馅蒸制，顶部开口如花，馅心鲜香，是临清运河城市传统早点和宴席点心",
      history: "临清烧麦与运河商贸、清真饮食和地方面点技艺有关，长期在老城小吃店中流传。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["面皮", "羊肉", "葱姜", "香料"],
      imageKeywords: ["临清烧麦", "Linqing Shaomai"]
    },
    {
      id: "shandong-liaocheng-guanxian-yali-yan",
      name: "冠县鸭梨宴",
      englishName: "Guanxian Pear Banquet",
      category: "宴席菜",
      taste: "梨香清甜、酸甜开胃、菜式清润",
      profile: "以冠县鸭梨入凉菜、甜品、炖品和肉菜，梨香清爽，适合与银耳、蜂蜜、鸡肉等搭配，是当地果品特产的宴席化呈现",
      history: "冠县鸭梨种植传统悠久，鸭梨宴随特色农产品推广和乡村旅游发展而形成。",
      recommendedSeason: "秋季鸭梨成熟时最佳",
      ingredients: ["冠县鸭梨", "银耳", "蜂蜜", "鸡肉"],
      imageKeywords: ["冠县鸭梨宴", "Guanxian pear banquet"]
    },
    {
      id: "shandong-liaocheng-yanggu-zhengwan",
      name: "阳谷蒸碗",
      englishName: "Yanggu Steamed Bowls",
      category: "宴席菜",
      taste: "肉香浓郁、汤汁醇厚、乡土味足",
      profile: "以扣肉、酥肉、丸子、豆腐和粉条等装碗蒸制，热气腾腾，分量丰盛，是阳谷乡村宴席和年节餐桌代表",
      history: "阳谷蒸碗与鲁西乡土宴席、年节待客和蒸菜传统有关，强调实惠、热闹和团圆。",
      recommendedSeason: "冬季和春节最佳",
      ingredients: ["猪肉", "丸子", "豆腐", "粉条"],
      imageKeywords: ["阳谷蒸碗", "Yanggu steamed bowls"]
    }
  ]),
  makeCity("shandong-binzhou", "滨州市", [
    {
      id: "shandong-binzhou-zhanhua-dongzao",
      name: "沾化冬枣",
      englishName: "Zhanhua Winter Jujube",
      category: "特产",
      taste: "清脆甘甜、汁水充足、果香清新",
      profile: "以沾化冬枣鲜食最具代表性，果皮薄脆，甜度高，也可入甜品、沙拉和伴手礼，是滨州重要农产名片",
      history: "沾化冬枣依托黄河三角洲土壤和现代果业发展成名，品牌化推广让其成为山东知名水果。",
      recommendedSeason: "秋季鲜枣成熟时最佳",
      ingredients: ["冬枣", "蜂蜜", "酸奶", "糯米"],
      imageKeywords: ["沾化冬枣", "Zhanhua winter jujube"]
    },
    {
      id: "shandong-binzhou-weiji-lvrou",
      name: "惠民魏集驴肉",
      englishName: "Huimin Weiji Donkey Meat",
      category: "传统肉食",
      taste: "肉质紧实、卤香浓郁、咸鲜耐嚼",
      profile: "以驴肉经卤制或酱制后冷切，香气浓郁，常夹饼、佐酒或作冷盘，是惠民魏集一带传统熟食代表",
      history: "魏集驴肉与鲁北集镇熟食、驴肉饮食和待客传统有关，随着古村旅游和餐饮发展更为知名。",
      recommendedSeason: "四季皆宜，秋冬佐酒最佳",
      ingredients: ["驴肉", "酱油", "香料", "葱姜"],
      imageKeywords: ["惠民魏集驴肉", "Huimin Weiji donkey meat"]
    },
    {
      id: "shandong-binzhou-yangxin-yali-yan",
      name: "阳信鸭梨宴",
      englishName: "Yangxin Pear Banquet",
      category: "宴席菜",
      taste: "梨香清甜、酸甜解腻、菜式清爽",
      profile: "以阳信鸭梨入凉菜、甜品、炖品和热菜，果香清新，适合与银耳、蜂蜜、肉菜和糕点搭配，是果品特产的餐桌表达",
      history: "阳信鸭梨种植历史较久，鸭梨宴伴随农产品品牌推广和乡村旅游逐渐形成。",
      recommendedSeason: "秋季鸭梨成熟时最佳",
      ingredients: ["阳信鸭梨", "银耳", "蜂蜜", "鸡肉"],
      imageKeywords: ["阳信鸭梨宴", "Yangxin pear banquet"]
    },
    {
      id: "shandong-binzhou-boxing-jinsi-yadan",
      name: "博兴金丝鸭蛋",
      englishName: "Boxing Golden-Thread Duck Egg",
      category: "特产",
      taste: "蛋黄油润、咸香浓郁、口感细沙",
      profile: "以博兴鸭蛋腌制而成，蛋黄红亮油润，咸香适口，可佐粥、入菜或作礼品，是滨州水乡禽蛋特产",
      history: "博兴金丝鸭蛋与当地水网养鸭和腌蛋传统有关，因蛋黄油润、风味稳定而成为地方名品。",
      recommendedSeason: "四季皆宜，端午和年节常见",
      ingredients: ["鸭蛋", "盐", "黄泥或盐水", "白酒"],
      imageKeywords: ["博兴金丝鸭蛋", "Boxing salted duck egg"]
    },
    {
      id: "shandong-binzhou-guozibing",
      name: "锅子饼",
      englishName: "Binzhou Guozi Pancake",
      category: "面点",
      taste: "外皮焦香、馅料咸鲜、麦香浓郁",
      profile: "以薄饼包入肉馅、鸡蛋、蔬菜或酱料，在锅中煎烙成形，外焦内香，是滨州街头和早餐摊常见面食",
      history: "锅子饼承接鲁北烙饼和街头便餐传统，做法灵活，适合赶集和日常早餐。",
      recommendedSeason: "四季皆宜，清晨现烙最佳",
      ingredients: ["面粉", "鸡蛋", "猪肉", "葱花"],
      imageKeywords: ["滨州锅子饼", "Binzhou Guozi pancake"]
    }
  ]),
  makeCity("shandong-heze", "菏泽市", [
    {
      id: "shandong-heze-shanxian-yangroutang",
      name: "单县羊肉汤",
      englishName: "Shanxian Mutton Soup",
      category: "汤羹",
      taste: "汤白如奶、羊肉鲜嫩、香气浓郁",
      profile: "以羊骨和羊肉长时间熬汤，汤色乳白，肉香浓郁，配香菜、辣油和烧饼，是菏泽单县最具知名度的传统名吃",
      history: "单县羊肉汤历史悠久，承接鲁西南羊肉汤和集市餐饮传统，已成为山东羊汤代表之一。",
      recommendedSeason: "冬季最佳，寒冷清晨最受欢迎",
      ingredients: ["羊肉", "羊骨", "香菜", "胡椒"],
      imageKeywords: ["单县羊肉汤", "Shanxian mutton soup"]
    },
    {
      id: "shandong-heze-caoxian-shao-niurou",
      name: "曹县烧牛肉",
      englishName: "Caoxian Braised Beef",
      category: "传统肉食",
      taste: "牛肉紧实、卤香浓郁、咸鲜耐嚼",
      profile: "以牛肉经腌制、卤煮和收汁制成，切片后肉香浓郁，可佐酒、夹饼或作冷盘，是曹县传统熟食代表",
      history: "曹县烧牛肉与鲁西南牛肉熟食、集镇餐饮和年节馈赠习惯有关，长期在当地熟食铺中流传。",
      recommendedSeason: "四季皆宜，秋冬佐酒最佳",
      ingredients: ["牛肉", "酱油", "八角", "桂皮"],
      imageKeywords: ["曹县烧牛肉", "Caoxian braised beef"]
    },
    {
      id: "shandong-heze-yuncheng-zhuangmo",
      name: "郓城壮馍",
      englishName: "Yuncheng Zhuangmo Pancake",
      category: "面点",
      taste: "外皮焦香、馅料厚实、肉香浓郁",
      profile: "以大张面皮包入肉馅、葱花和调料，烙至外皮金黄，个头大、分量足，是郓城街头和集市中很有代表性的面食",
      history: "郓城壮馍承接鲁西南大饼和肉馅面食传统，名字体现分量和豪爽，适合赶集和便餐。",
      recommendedSeason: "四季皆宜，刚出锅最佳",
      ingredients: ["面粉", "猪肉", "葱花", "酱油"],
      imageKeywords: ["郓城壮馍", "Yuncheng Zhuangmo pancake"]
    },
    {
      id: "shandong-heze-dongming-xiangdu",
      name: "东明香肚",
      englishName: "Dongming Stuffed Pork Tripe",
      category: "特产",
      taste: "香料浓郁、肉馅紧实、咸鲜耐嚼",
      profile: "以猪肚或肠衣包入调味肉馅，经卤煮或熏制成型，切片后香气浓郁，是东明传统熟食和待客冷盘",
      history: "东明香肚与鲁西南熟食加工、年节备菜和集镇饮食有关，因风味集中、便于保存而流传。",
      recommendedSeason: "秋冬最佳，年节餐桌常见",
      ingredients: ["猪肚", "猪肉", "香料", "酱油"],
      imageKeywords: ["东明香肚", "Dongming stuffed pork tripe"]
    },
    {
      id: "shandong-heze-shuijianbao",
      name: "菏泽水煎包",
      englishName: "Heze Pan-Fried Buns",
      category: "面点",
      taste: "底壳焦脆、面皮暄软、馅心鲜香",
      profile: "以发面包入肉馅或素馅，平锅加水煎焖至底部金黄，外脆内软，是菏泽早餐和街头小吃中的常见选择",
      history: "菏泽水煎包承接鲁西南煎包传统，适合清晨热食和集市售卖，体现山东面食的实在风格。",
      recommendedSeason: "四季皆宜，清晨现煎最佳",
      ingredients: ["面粉", "猪肉", "韭菜", "葱姜"],
      imageKeywords: ["菏泽水煎包", "Heze pan fried buns"]
    }
  ])
]
