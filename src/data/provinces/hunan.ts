import type { CityFood, Food } from "../types"

const province = "湖南"
const provinceId = "hunan"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。湖南饮食受湘江、资江、沅江、澧水、洞庭湖平原、湘西山地和湘南丘陵共同影响，形成了重鲜香、重辣味、重烟火气的鲜明性格，也擅长把腊味、剁椒、豆豉、米粉、河鲜、山珍、茶饮和家常小炒做出层次。许多菜点看似直接热烈，却讲究火候、刀工、发酵、腌制和油辣香气的平衡；有的适合清晨嗦粉，有的适合夜市聚餐，有的常在年节宴席和亲友待客中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地物产、历史记忆、待客方式和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、商贸往来、民间节令和本地餐饮传统密切相关。${seed.history}经过饭馆摊点、老字号、夜市排档、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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
    foods: foods.map((food) => makeFood(id, city, food))
  }
}

export const hunan: CityFood[] = [
  makeCity("hunan-changsha", "长沙市", [
    {
      id: "hunan-changsha-chou-doufu",
      name: "臭豆腐",
      englishName: "Changsha Stinky Tofu",
      category: "小吃",
      taste: "外酥里嫩、咸辣鲜香、发酵香明显",
      profile: "以发酵豆腐胚炸至外壳焦脆，再灌入辣椒油、蒜汁和香菜等调料，闻着独特、吃着浓香，是长沙街头最有辨识度的小吃之一",
      history: "长沙臭豆腐依托街头摊点和火宫殿等老字号传播，发酵豆制品和油炸小吃传统结合后，逐渐成为外地游客认识长沙味道的第一站。",
      recommendedSeason: "四季皆宜，夜市现炸最有风味",
      ingredients: ["豆腐", "辣椒油", "蒜汁", "香菜"],
      imageKeywords: ["长沙臭豆腐", "Changsha stinky tofu"]
    },
    {
      id: "hunan-changsha-tangyou-baba",
      name: "糖油粑粑",
      englishName: "Tangyou Baba Glutinous Rice Cake",
      category: "甜点",
      taste: "外焦内糯、甜润油香、米香浓郁",
      profile: "以糯米粉制成圆饼，在油锅中煎炸后裹上糖浆，表面焦糖香浓，内里软糯，是长沙人从小吃到大的传统甜食",
      history: "糖油粑粑流行于长沙老街、菜市场和学校周边，价格亲民、制作直观，承载着本地人关于童年和街头早点的共同记忆。",
      recommendedSeason: "秋冬最佳，刚出锅热食最香",
      ingredients: ["糯米粉", "红糖", "植物油", "清水"],
      imageKeywords: ["长沙糖油粑粑", "Tangyou baba rice cake"]
    },
    {
      id: "hunan-changsha-kouwei-xia",
      name: "口味虾",
      englishName: "Changsha Spicy Crayfish",
      category: "河鲜",
      taste: "麻辣浓郁、酱香入味、虾肉紧实",
      profile: "以小龙虾配辣椒、花椒、紫苏、豆瓣和香料大火烧制，汤汁红亮，适合多人围坐分享，是长沙夏季夜宵的代表",
      history: "口味虾伴随长沙夜宵文化兴起，排档和专门店不断丰富调味方式，让小龙虾成为城市夏夜社交和消费场景中的明星。",
      recommendedSeason: "夏季最佳，小龙虾肥美时最受欢迎",
      ingredients: ["小龙虾", "辣椒", "紫苏", "花椒"],
      imageKeywords: ["长沙口味虾", "Changsha spicy crayfish"]
    },
    {
      id: "hunan-changsha-duojiao-yutou",
      name: "剁椒鱼头",
      englishName: "Steamed Fish Head with Chopped Chili",
      category: "名菜",
      taste: "鲜辣开胃、鱼肉细嫩、剁椒酸香",
      profile: "以大鱼头铺满剁椒清蒸，鱼肉吸收发酵辣椒香气，红亮热烈，常配面条拌汁，是湘菜中最具传播度的代表菜之一",
      history: "剁椒鱼头依托湖南剁椒发酵传统和淡水鱼资源发展而来，餐馆宴席与家常蒸菜共同推动它走向全国。",
      recommendedSeason: "四季皆宜，秋冬热蒸菜最舒服",
      ingredients: ["鱼头", "剁椒", "姜", "蒜"],
      imageKeywords: ["长沙剁椒鱼头", "steamed fish head chopped chili"]
    },
    {
      id: "hunan-changsha-mifen",
      name: "长沙米粉",
      englishName: "Changsha Rice Noodles",
      category: "米粉",
      taste: "汤鲜粉滑、码子丰富、咸香微辣",
      profile: "以扁粉或圆粉配高汤和码子，常见肉丝、牛肉、杂酱、酸豆角等搭配，是长沙清晨嗦粉文化的核心主食",
      history: "长沙米粉与湖南稻米饮食和城市早餐店密切相关，街巷粉店各有汤底与码子风格，形成强烈的本地日常归属感。",
      recommendedSeason: "四季皆宜，清晨热汤粉最地道",
      ingredients: ["米粉", "高汤", "肉丝", "酸豆角"],
      imageKeywords: ["长沙米粉", "Changsha rice noodles"]
    },
    {
      id: "hunan-changsha-xiaochao-huangniurou",
      name: "小炒黄牛肉",
      englishName: "Stir-Fried Yellow Beef",
      category: "湘菜",
      taste: "鲜辣爆香、牛肉嫩韧、锅气充足",
      profile: "以黄牛肉薄切后与辣椒、香芹、蒜苗等大火快炒，强调锅气和鲜辣香，是长沙餐馆点单率很高的下饭菜",
      history: "小炒黄牛肉体现湖南家常小炒的火候和辣椒运用，随着湘菜馆扩张成为全国食客熟悉的湖南味型。",
      recommendedSeason: "四季皆宜，秋冬配米饭更满足",
      ingredients: ["黄牛肉", "辣椒", "香芹", "蒜苗"],
      imageKeywords: ["小炒黄牛肉", "stir fried yellow beef"]
    },
    {
      id: "hunan-changsha-zhuyou-banfen",
      name: "猪油拌粉",
      englishName: "Rice Noodles with Lard",
      category: "米粉",
      taste: "猪油浓香、粉条柔滑、酱香朴实",
      profile: "以热米粉拌入猪油、酱油、葱花和辣椒，做法简单却香气直接，是长沙粉店和家庭早餐中很接地气的吃法",
      history: "猪油拌粉源于湖南人对米粉和猪油香的日常偏爱，经济实在、出餐快速，保留着老长沙早餐的朴素底色。",
      recommendedSeason: "四季皆宜，冬季热拌更香",
      ingredients: ["米粉", "猪油", "酱油", "葱花"],
      imageKeywords: ["长沙猪油拌粉", "rice noodles with lard"]
    },
    {
      id: "hunan-changsha-jiangbanya",
      name: "酱板鸭",
      englishName: "Changsha Spiced Pressed Duck",
      category: "卤味",
      taste: "酱香浓厚、香辣耐嚼、回味悠长",
      profile: "以鸭子经腌制、卤制、风干或烘烤后成型，肉质紧实，辣香和酱香深入骨肉，是长沙常见的零食、下酒菜和伴手礼",
      history: "酱板鸭结合湖南腌卤、风干和重口调味传统，随着熟食店和旅游消费传播，成为长沙极具辨识度的休闲风味。",
      recommendedSeason: "秋冬最佳，四季佐酒佐茶皆宜",
      ingredients: ["鸭", "酱油", "辣椒", "香料"],
      imageKeywords: ["长沙酱板鸭", "Changsha spiced pressed duck"]
    }
  ]),
  makeCity("hunan-zhuzhou", "株洲市", [
    {
      id: "hunan-zhuzhou-youxian-xianggan",
      name: "攸县香干",
      englishName: "Youxian Dried Tofu",
      category: "豆制品",
      taste: "豆香浓郁、韧中带嫩、咸香下饭",
      profile: "以黄豆制成香干，可凉拌、炒肉或入锅，质地紧实而有弹性，是株洲攸县极具代表性的地方豆制品",
      history: "攸县香干与当地豆腐作坊、集市贸易和家常炒菜传统密切相关，耐保存、易入味，长期出现在湘东家庭餐桌。",
      recommendedSeason: "四季皆宜，春秋炒食最清爽",
      ingredients: ["黄豆", "卤水", "辣椒", "蒜苗"],
      imageKeywords: ["攸县香干", "Youxian dried tofu"]
    },
    {
      id: "hunan-zhuzhou-liling-chaofen",
      name: "醴陵炒粉",
      englishName: "Liling Fried Rice Noodles",
      category: "米粉",
      taste: "锅气浓郁、粉条爽滑、咸辣鲜香",
      profile: "以米粉配鸡蛋、肉丝、青菜和辣椒大火快炒，讲究粉条不碎不糊，锅气充足，是醴陵街头和夜宵常见主食",
      history: "醴陵炒粉与湖南稻米饮食和小馆快炒传统有关，便宜耐饱、制作迅速，适合车站、夜市和工厂周边的日常餐饮。",
      recommendedSeason: "四季皆宜，夜宵热炒最有风味",
      ingredients: ["米粉", "鸡蛋", "肉丝", "青菜"],
      imageKeywords: ["醴陵炒粉", "Liling fried rice noodles"]
    },
    {
      id: "hunan-zhuzhou-yanling-huangtao-yan",
      name: "炎陵黄桃宴",
      englishName: "Yanling Yellow Peach Banquet",
      category: "特产宴",
      taste: "果香清甜、酸甜开胃、搭配清爽",
      profile: "以炎陵黄桃入菜、入点或入饮，搭配肉类、甜品和凉菜，突出高山黄桃的清香甜润，是株洲农产与餐饮结合的代表",
      history: "炎陵黄桃因山区气候和果园种植而闻名，文旅餐饮把黄桃延伸为主题宴席，使地方水果拥有更丰富的食用场景。",
      recommendedSeason: "夏季最佳，黄桃成熟季最香甜",
      ingredients: ["炎陵黄桃", "蜂蜜", "鸡肉", "糯米"],
      imageKeywords: ["炎陵黄桃宴", "Yanling yellow peach banquet"]
    },
    {
      id: "hunan-zhuzhou-chaling-sanbao",
      name: "茶陵三宝",
      englishName: "Chaling Three Treasures",
      category: "地方特产",
      taste: "咸香清鲜、组合丰富、乡土味浓",
      profile: "通常以茶陵本地豆制品、腊味、茶油或米食等特色物产组合呈现，强调当地山地农产和家常烹调的质朴风味",
      history: "茶陵三宝是地方物产概念在餐桌上的集中表达，源于乡镇集市、农家待客和特产销售，体现茶陵人对本土食材的自豪。",
      recommendedSeason: "四季皆宜，秋冬特产备货更常见",
      ingredients: ["豆制品", "腊肉", "茶油", "辣椒"],
      imageKeywords: ["茶陵三宝", "Chaling three treasures"]
    },
    {
      id: "hunan-zhuzhou-kouwei-she",
      name: "株洲口味蛇",
      englishName: "Zhuzhou Spicy Snake",
      category: "湘菜",
      taste: "香辣浓烈、肉质细嫩、酱香入味",
      profile: "以蛇肉配辣椒、紫苏、姜蒜和香料烧制，口味热烈，是株洲部分湘菜馆和夜宵餐桌中颇具地方性的一道重口菜",
      history: "口味蛇体现湖南口味菜重辣重香的特点，餐馆在传统野味做法基础上规范食材来源和烹调方式，形成地方特色菜。",
      recommendedSeason: "夏秋夜宵和聚餐较常见",
      ingredients: ["蛇肉", "辣椒", "紫苏", "姜蒜"],
      imageKeywords: ["株洲口味蛇", "Zhuzhou spicy snake"]
    }
  ]),
  makeCity("hunan-xiangtan", "湘潭市", [
    {
      id: "hunan-xiangtan-maoshi-hongshaorou",
      name: "毛氏红烧肉",
      englishName: "Mao-Style Braised Pork",
      category: "名菜",
      taste: "色泽红亮、肥而不腻、咸甜微辣",
      profile: "以五花肉煸炒上色后慢烧，肉块红亮软糯，常带湖南辣香，是湘潭韶山相关餐饮中极具代表性的菜品",
      history: "毛氏红烧肉因韶山名人文化和湘潭餐饮传播而广为人知，家常红烧肉做法融入湖南调味后形成鲜明地方版本。",
      recommendedSeason: "秋冬最佳，家宴和旅游餐常见",
      ingredients: ["五花肉", "辣椒", "酱油", "冰糖"],
      imageKeywords: ["毛氏红烧肉", "Mao style braised pork"]
    },
    {
      id: "hunan-xiangtan-binglangya",
      name: "湘潭槟榔鸭",
      englishName: "Xiangtan Betel-Nut Spiced Duck",
      category: "湘菜",
      taste: "香辣醇厚、鸭肉紧实、香料味足",
      profile: "以鸭肉配槟榔香料意象和湘式辣味烧制，肉质入味，汤汁浓厚，是湘潭地方餐馆中具有辨识度的鸭类菜",
      history: "湘潭槟榔鸭与本地槟榔消费文化、鸭肉烹调和湘菜重香料传统相互关联，逐渐成为地方菜谱中的特色名目。",
      recommendedSeason: "秋冬最佳，聚餐下饭更合适",
      ingredients: ["鸭肉", "辣椒", "香料", "姜蒜"],
      imageKeywords: ["湘潭槟榔鸭", "Xiangtan betel nut duck"]
    },
    {
      id: "hunan-xiangtan-xiangxiang-honggao",
      name: "湘乡烘糕",
      englishName: "Xiangxiang Baked Cake",
      category: "糕点",
      taste: "香甜松酥、米香细腻、甜而不腻",
      profile: "以米粉、糖和油等制成，经烘烤后质地松香，适合佐茶和馈赠，是湘乡传统糕点中的代表",
      history: "湘乡烘糕源于地方糕点作坊和节礼往来，便于保存携带，长期在婚庆、年节和走亲访友中扮演甜蜜角色。",
      recommendedSeason: "四季皆宜，春节和中秋赠礼更常见",
      ingredients: ["米粉", "白糖", "植物油", "芝麻"],
      imageKeywords: ["湘乡烘糕", "Xiangxiang baked cake"]
    },
    {
      id: "hunan-xiangtan-mifen",
      name: "湘潭米粉",
      englishName: "Xiangtan Rice Noodles",
      category: "米粉",
      taste: "粉滑汤鲜、码子香辣、口感爽利",
      profile: "以米粉配高汤和肉码、酸菜、辣椒等调味，既可汤食也可拌食，是湘潭早餐和街头小店中常见的日常主食",
      history: "湘潭米粉承接湖南稻米饮食传统，各家粉店在汤底、码子和辣椒油上形成差异，成为本地人熟悉的清晨味道。",
      recommendedSeason: "四季皆宜，早餐热食最地道",
      ingredients: ["米粉", "高汤", "肉码", "辣椒油"],
      imageKeywords: ["湘潭米粉", "Xiangtan rice noodles"]
    },
    {
      id: "hunan-xiangtan-lianzi-zhudutang",
      name: "莲子猪肚汤",
      englishName: "Lotus Seed Pork Tripe Soup",
      category: "汤羹",
      taste: "汤色清润、猪肚脆嫩、莲子粉糯",
      profile: "以莲子和猪肚慢炖，汤味温和，胡椒香气轻柔，是湘潭家常滋补汤和宴席汤品中常见的一类",
      history: "莲子猪肚汤结合湘中莲产、家常煨汤和食补观念，常在家庭待客、产后调养和秋冬聚餐中出现。",
      recommendedSeason: "秋冬最佳，温热饮用更舒服",
      ingredients: ["莲子", "猪肚", "胡椒", "姜"],
      imageKeywords: ["莲子猪肚汤", "lotus seed pork tripe soup"]
    }
  ]),
  makeCity("hunan-hengyang", "衡阳市", [
    {
      id: "hunan-hengyang-yufen",
      name: "衡阳鱼粉",
      englishName: "Hengyang Fish Rice Noodles",
      category: "米粉",
      taste: "鱼汤鲜辣、米粉爽滑、酸香开胃",
      profile: "以鲜鱼熬汤或鱼块作码，配米粉、辣椒和酸菜，汤味鲜辣，是衡阳早餐和夜宵都很常见的地方米粉",
      history: "衡阳鱼粉依托湘江水系鱼鲜和湖南嗦粉传统形成，粉店密集分布，让鱼粉成为城市日常饮食标识。",
      recommendedSeason: "四季皆宜，清晨热汤粉最佳",
      ingredients: ["米粉", "鲜鱼", "酸菜", "辣椒"],
      imageKeywords: ["衡阳鱼粉", "Hengyang fish rice noodles"]
    },
    {
      id: "hunan-hengyang-hengdong-tucai",
      name: "衡东土菜",
      englishName: "Hengdong Country Cuisine",
      category: "湘菜",
      taste: "香辣朴实、油润下饭、乡土味浓",
      profile: "以本地土鸡、腊肉、豆腐、青椒和时蔬等做成小炒或炖菜，讲究家常锅气，是衡东餐馆对乡土菜的集中呈现",
      history: "衡东土菜来自湘中乡村家庭厨房和赶集餐馆，食材实在、调味直接，后来成为衡阳周边农家菜的重要招牌。",
      recommendedSeason: "四季皆宜，秋冬腊味菜更香",
      ingredients: ["土鸡", "腊肉", "豆腐", "辣椒"],
      imageKeywords: ["衡东土菜", "Hengdong country cuisine"]
    },
    {
      id: "hunan-hengyang-yulin-xiangyao",
      name: "玉麟香腰",
      englishName: "Yulin Fragrant Pork Kidney",
      category: "名菜",
      taste: "鲜香脆嫩、刀工精细、酱汁浓郁",
      profile: "以猪腰等食材经精细处理后烹制，讲究去腥、刀花和火候，成菜香气突出，是衡阳传统宴席菜中的代表",
      history: "玉麟香腰是衡阳地方名菜，体现湘菜对动物内脏处理、爆炒火候和复合调味的经验，常见于老派酒楼菜单。",
      recommendedSeason: "秋冬宴席和聚餐较适合",
      ingredients: ["猪腰", "辣椒", "姜蒜", "酱汁"],
      imageKeywords: ["玉麟香腰", "Yulin fragrant pork kidney"]
    },
    {
      id: "hunan-hengyang-changning-liangfen",
      name: "常宁凉粉",
      englishName: "Changning Liangfen Jelly",
      category: "小吃",
      taste: "清凉爽滑、酸辣开胃、口感细嫩",
      profile: "以淀粉制成凉粉，切条后拌入辣椒、醋、蒜水和葱花，入口清爽，是衡阳常宁夏季街头常见小吃",
      history: "常宁凉粉来自民间消暑饮食，制作简单、调味灵活，市场摊点和家庭餐桌让它保持着浓厚地方气息。",
      recommendedSeason: "夏季最佳，冰凉酸辣最解暑",
      ingredients: ["淀粉", "辣椒", "香醋", "蒜水"],
      imageKeywords: ["常宁凉粉", "Changning liangfen jelly"]
    },
    {
      id: "hunan-hengyang-nanyue-suzhai",
      name: "南岳素斋",
      englishName: "Nanyue Vegetarian Cuisine",
      category: "素食",
      taste: "清雅鲜香、豆香菌香、口味平和",
      profile: "以豆制品、菌菇、笋类和时蔬烹成素菜，讲究形色和清香，是南岳衡山宗教文化、香客饮食和旅游餐饮的重要组成",
      history: "南岳素斋与衡山寺院、朝山习俗和素食文化相关，既保留清净饮食理念，也发展出适合游客品尝的地方宴席。",
      recommendedSeason: "四季皆宜，春秋登山时更适合",
      ingredients: ["豆腐", "菌菇", "竹笋", "时蔬"],
      imageKeywords: ["南岳素斋", "Nanyue vegetarian cuisine"]
    }
  ]),
  makeCity("hunan-shaoyang", "邵阳市", [
    {
      id: "hunan-shaoyang-zhuxue-wanzi",
      name: "邵阳猪血丸子",
      englishName: "Shaoyang Pig Blood Tofu Balls",
      category: "腊味",
      taste: "烟熏咸香、豆香肉香交融、口感紧实",
      profile: "以豆腐、猪血和猪肉混合成丸后烟熏晾制，切片可蒸可炒，是邵阳年节腊味和农家待客的代表",
      history: "猪血丸子源于邵阳民间冬季储肉和豆腐加工传统，腊月制作、春节食用，承载着浓厚的乡土年味。",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["豆腐", "猪血", "猪肉", "辣椒"],
      imageKeywords: ["邵阳猪血丸子", "Shaoyang pig blood tofu balls"]
    },
    {
      id: "hunan-shaoyang-wugang-lutonge",
      name: "武冈卤铜鹅",
      englishName: "Wugang Braised Goose",
      category: "卤味",
      taste: "卤香浓郁、鹅肉紧实、咸鲜微辣",
      profile: "以武冈铜鹅经香料老卤卤制，肉质紧实有嚼劲，色泽酱亮，是邵阳著名卤味和地方特产",
      history: "武冈卤菜历史悠久，铜鹅品种和老卤技艺结合，让卤铜鹅成为当地熟食店、宴席和伴手礼中的明星。",
      recommendedSeason: "四季皆宜，秋冬佐酒更适合",
      ingredients: ["铜鹅", "老卤", "香料", "辣椒"],
      imageKeywords: ["武冈卤铜鹅", "Wugang braised goose"]
    },
    {
      id: "hunan-shaoyang-mifen",
      name: "邵阳米粉",
      englishName: "Shaoyang Rice Noodles",
      category: "米粉",
      taste: "汤鲜粉滑、码子香辣、口感扎实",
      profile: "以米粉配牛肉、排骨、杂酱或酸辣码子，汤粉和拌粉都常见，是邵阳人早餐和小馆日常的主角",
      history: "邵阳米粉承接湖南嗦粉传统，街巷粉店根据本地口味发展出偏辣偏香的码子，形成稳定的城市早餐习惯。",
      recommendedSeason: "四季皆宜，清晨热食最地道",
      ingredients: ["米粉", "高汤", "牛肉", "辣椒油"],
      imageKeywords: ["邵阳米粉", "Shaoyang rice noodles"]
    },
    {
      id: "hunan-shaoyang-longhui-sanla",
      name: "隆回三辣",
      englishName: "Longhui Three Spicy Delicacies",
      category: "湘菜",
      taste: "辣香浓烈、咸鲜下饭、层次直接",
      profile: "以辣椒、辣酱或辣味腌菜等多种辣味食材组合入菜，搭配肉类和豆制品，体现隆回饮食对辣香的鲜明偏爱",
      history: "隆回三辣来自湘西南山区家庭餐桌和集市小炒传统，辣椒既是调味也是保存食材的重要方式，逐渐形成地方标签。",
      recommendedSeason: "四季皆宜，秋冬下饭菜更受欢迎",
      ingredients: ["辣椒", "腌辣菜", "猪肉", "豆干"],
      imageKeywords: ["隆回三辣", "Longhui three spicy delicacies"]
    },
    {
      id: "hunan-shaoyang-dongkou-mojingshi-ya",
      name: "洞口墨晶石鸭",
      englishName: "Dongkou Mojingshi Duck",
      category: "湘菜",
      taste: "鸭肉鲜香、酱汁浓厚、微辣醇和",
      profile: "以洞口本地鸭肉经烧制或焖制而成，常配辣椒、姜蒜和香料，肉质入味，是邵阳洞口一带的地方鸭菜",
      history: "洞口墨晶石鸭与本地鸭养殖、山地餐饮和乡镇宴席有关，餐馆把家常烧鸭做法品牌化后形成较强地方辨识度。",
      recommendedSeason: "秋冬最佳，聚餐下饭更合适",
      ingredients: ["鸭肉", "辣椒", "姜蒜", "香料"],
      imageKeywords: ["洞口墨晶石鸭", "Dongkou Mojingshi duck"]
    }
  ]),
  makeCity("hunan-yueyang", "岳阳市", [
    {
      id: "hunan-yueyang-shaokao",
      name: "岳阳烧烤",
      englishName: "Yueyang Barbecue",
      category: "烧烤",
      taste: "炭香浓郁、咸辣鲜香、夜市味足",
      profile: "以肉串、鱼虾、豆制品和蔬菜为主，刷酱撒粉炭火烤制，常配啤酒和湖鲜小菜，是岳阳夜宵文化的重要代表",
      history: "岳阳烧烤依托洞庭湖畔夜市和码头城市的休闲餐饮发展，排档聚会让烧烤成为本地夜生活的固定场景。",
      recommendedSeason: "春夏秋夜宵最佳",
      ingredients: ["羊肉", "鸡翅", "豆干", "辣椒粉"],
      imageKeywords: ["岳阳烧烤", "Yueyang barbecue"]
    },
    {
      id: "hunan-yueyang-dongting-yinyu",
      name: "洞庭银鱼",
      englishName: "Dongting Whitebait",
      category: "湖鲜",
      taste: "细嫩清鲜、口感柔软、汤味淡雅",
      profile: "以洞庭湖银鱼入汤、蒸蛋或小炒，鱼体细小透明，鲜味清雅，是岳阳湖鲜餐桌上的代表性食材",
      history: "洞庭银鱼依托洞庭湖水产资源而闻名，渔家传统和餐馆鱼宴共同使它成为游客品尝岳阳湖味的经典选择。",
      recommendedSeason: "春秋最佳，鲜银鱼上市时最清甜",
      ingredients: ["银鱼", "鸡蛋", "葱", "姜"],
      imageKeywords: ["洞庭银鱼", "Dongting whitebait"]
    },
    {
      id: "hunan-yueyang-pingjiang-jianggan",
      name: "平江酱干",
      englishName: "Pingjiang Seasoned Dried Tofu",
      category: "豆制品",
      taste: "酱香浓郁、韧劲明显、香辣耐嚼",
      profile: "以豆干经酱卤调味制成，口感紧实，既可直接当零食，也可炒菜佐饭，是平江很有名的地方休闲食品",
      history: "平江酱干源于豆制品加工和酱卤保存传统，现代包装传播后成为岳阳乃至湖南常见的伴手礼。",
      recommendedSeason: "四季皆宜，出游携带方便",
      ingredients: ["黄豆", "酱油", "辣椒", "香料"],
      imageKeywords: ["平江酱干", "Pingjiang seasoned dried tofu"]
    },
    {
      id: "hunan-yueyang-junshan-yinzhen-chayan",
      name: "君山银针茶宴",
      englishName: "Junshan Yinzhen Tea Banquet",
      category: "茶宴",
      taste: "茶香清雅、菜品鲜爽、回甘悠长",
      profile: "以君山银针茶入菜、入点或入饮，搭配湖鲜、点心和清爽菜肴，突出岳阳茶文化与洞庭物产的结合",
      history: "君山银针是中国名茶之一，茶宴把传统品茗延伸为餐饮体验，成为岳阳文旅和地方特产展示的重要方式。",
      recommendedSeason: "春季新茶上市时最佳",
      ingredients: ["君山银针", "湖鲜", "茶汤", "点心"],
      imageKeywords: ["君山银针茶宴", "Junshan Yinzhen tea banquet"]
    },
    {
      id: "hunan-yueyang-jiangla-she",
      name: "岳阳姜辣蛇",
      englishName: "Yueyang Ginger Spicy Snake",
      category: "湘菜",
      taste: "姜辣浓烈、肉质细嫩、酱汁厚重",
      profile: "以蛇肉配大量姜片、辣椒和香料焖烧，姜香与辣味交织，口感热烈，是岳阳部分湘菜馆的特色口味菜",
      history: "姜辣蛇体现湖南洞庭湖区重姜辣、重口味的餐饮偏好，餐馆在规范食材基础上把地方做法发展为招牌菜。",
      recommendedSeason: "夏秋聚餐和夜宵较常见",
      ingredients: ["蛇肉", "生姜", "辣椒", "香料"],
      imageKeywords: ["岳阳姜辣蛇", "Yueyang ginger spicy snake"]
    }
  ]),
  makeCity("hunan-changde", "常德市", [
    {
      id: "hunan-changde-niuroufen",
      name: "常德牛肉粉",
      englishName: "Changde Beef Rice Noodles",
      category: "米粉",
      taste: "汤红油亮、牛肉酥香、粉条爽滑",
      profile: "以米粉配红油牛肉汤和牛肉码子，辣香浓郁，常搭配酸豆角和葱花，是常德最具代表性的早餐主食",
      history: "常德牛肉粉与湘西北米粉传统、牛肉码子和城市早餐店密切相关，粉馆遍布街巷，形成鲜明的地方饮食身份。",
      recommendedSeason: "四季皆宜，清晨热汤粉最地道",
      ingredients: ["米粉", "牛肉", "红油", "酸豆角"],
      imageKeywords: ["常德牛肉粉", "Changde beef rice noodles"]
    },
    {
      id: "hunan-changde-jinshi-niuroufen",
      name: "津市牛肉粉",
      englishName: "Jinshi Beef Rice Noodles",
      category: "米粉",
      taste: "香辣鲜浓、牛肉入味、米粉柔滑",
      profile: "以津市风格牛肉码子和米粉搭配，汤底浓香，辣味鲜明，是常德米粉体系中极具名气的一支",
      history: "津市牛肉粉依托当地码头商贸和粉馆传统形成，凭借稳定的汤码风味向外传播，成为湖南米粉版图的重要代表。",
      recommendedSeason: "四季皆宜，早餐和午餐都常见",
      ingredients: ["米粉", "牛肉", "牛骨汤", "辣椒油"],
      imageKeywords: ["津市牛肉粉", "Jinshi beef rice noodles"]
    },
    {
      id: "hunan-changde-jiangbanya",
      name: "酱板鸭",
      englishName: "Changde Spiced Pressed Duck",
      category: "卤味",
      taste: "酱香厚重、香辣耐嚼、肉质紧实",
      profile: "以鸭子腌卤后风干或烘制，酱色深亮，辣香与香料味深入骨肉，是常德广受欢迎的熟食和伴手礼",
      history: "常德酱板鸭融合湘西北腌卤和风干技法，熟食品牌推动它走向全国，也保留了当地偏重香辣的口味。",
      recommendedSeason: "秋冬最佳，四季佐酒佐饭皆宜",
      ingredients: ["鸭", "酱油", "辣椒", "香料"],
      imageKeywords: ["常德酱板鸭", "Changde spiced pressed duck"]
    },
    {
      id: "hunan-changde-bozi-cai",
      name: "钵子菜",
      englishName: "Changde Clay Pot Dishes",
      category: "家常菜",
      taste: "热辣滚烫、汤汁浓厚、下饭耐吃",
      profile: "以小钵盛装肉类、鱼类、豆腐或蔬菜炖煮上桌，边煮边吃，味道浓郁，是常德餐馆聚餐中很有氛围的吃法",
      history: "钵子菜源于湘西北家常炖煮和小锅保温传统，餐馆把它发展为多品类钵子组合，适合多人共享。",
      recommendedSeason: "秋冬最佳，热锅上桌更暖身",
      ingredients: ["猪肉", "鱼块", "豆腐", "辣椒"],
      imageKeywords: ["常德钵子菜", "Changde clay pot dishes"]
    },
    {
      id: "hunan-changde-shimen-feichang",
      name: "石门肥肠",
      englishName: "Shimen Pork Intestines",
      category: "湘菜",
      taste: "香辣浓郁、肥肠软韧、酱香下饭",
      profile: "以猪肥肠清洗处理后与辣椒、姜蒜和香料烧制，口感软韧，味道浓厚，是石门和常德餐桌上很受欢迎的重口菜",
      history: "石门肥肠体现湘西北对下水食材的处理经验，去腥、卤煮和爆炒技法结合，让家常食材成为餐馆招牌。",
      recommendedSeason: "秋冬最佳，聚餐下饭更合适",
      ingredients: ["猪肥肠", "辣椒", "姜蒜", "香料"],
      imageKeywords: ["石门肥肠", "Shimen pork intestines"]
    }
  ]),
  makeCity("hunan-zhangjiajie", "张家界市", [
    {
      id: "hunan-zhangjiajie-sanxiaguo",
      name: "张家界三下锅",
      englishName: "Zhangjiajie Sanxiaguo Hot Pot",
      category: "火锅",
      taste: "香辣浓厚、荤香足、锅气热烈",
      profile: "常以腊肉、肥肠、猪肚、豆腐和蔬菜等多种食材同锅烧制，味道浓烈，是张家界土家风味餐馆中的代表菜",
      history: "三下锅据说源于土家族赶时间把多种食材合烧的吃法，后来在旅游餐饮中被整理成张家界标志性菜品。",
      recommendedSeason: "秋冬最佳，山中游玩后热食更舒服",
      ingredients: ["腊肉", "肥肠", "豆腐", "辣椒"],
      imageKeywords: ["张家界三下锅", "Zhangjiajie sanxiaguo hot pot"]
    },
    {
      id: "hunan-zhangjiajie-tujia-larou",
      name: "土家腊肉",
      englishName: "Tujia Smoked Bacon",
      category: "腊味",
      taste: "烟熏浓香、咸鲜耐嚼、肥瘦油润",
      profile: "以猪肉腌制后悬挂烟熏，切片可炒青椒、蒜苗或炖菜，是张家界土家族年节储肉和待客餐桌上的经典风味",
      history: "土家腊肉与武陵山区冬季储藏、柴火灶和杀年猪习俗相关，烟熏香气承载着山地人家的生活记忆。",
      recommendedSeason: "冬春最佳，春节前后最有年味",
      ingredients: ["猪肉", "食盐", "花椒", "柴火烟熏"],
      imageKeywords: ["张家界土家腊肉", "Tujia smoked bacon"]
    },
    {
      id: "hunan-zhangjiajie-gegenfen",
      name: "葛根粉",
      englishName: "Kudzu Root Starch",
      category: "山珍特产",
      taste: "清润微甜、口感滑嫩、植物清香",
      profile: "以葛根加工成粉，可冲调成糊或制作点心，入口滑润清淡，是张家界山区常见的农特产品和旅行伴手礼",
      history: "葛根粉依托武陵山区野生和种植葛根资源，民间长期用于日常冲饮和食补，后来成为张家界旅游特产。",
      recommendedSeason: "四季皆宜，夏季冷调更清爽",
      ingredients: ["葛根粉", "清水", "蜂蜜", "白糖"],
      imageKeywords: ["张家界葛根粉", "kudzu root starch"]
    },
    {
      id: "hunan-zhangjiajie-xuedoufu",
      name: "血豆腐",
      englishName: "Blood Tofu",
      category: "豆制品",
      taste: "烟熏咸香、豆香肉香交融、口感紧实",
      profile: "以豆腐、猪血和肉末混合成块后熏制，可蒸、炒或炖，是张家界土家人冬季常备的腊味豆制品",
      history: "血豆腐与山区年猪、豆腐制作和烟熏储藏传统相关，把易得食材变成耐存放又有浓郁香味的年节食品。",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["豆腐", "猪血", "猪肉", "辣椒"],
      imageKeywords: ["张家界血豆腐", "blood tofu"]
    },
    {
      id: "hunan-zhangjiajie-tujia-hezha",
      name: "土家合渣",
      englishName: "Tujia Hezha Soybean Soup",
      category: "豆制品",
      taste: "豆香清淡、酸爽开胃、质朴温和",
      profile: "以黄豆磨浆连渣煮制，加入青菜或酸菜，既像汤又像菜，是张家界土家族家常餐桌中的朴素美味",
      history: "合渣体现土家族勤俭利用黄豆的饮食智慧，豆浆和豆渣不分离，既保留营养，也适合山地家庭日常佐餐。",
      recommendedSeason: "四季皆宜，夏季酸爽版本更开胃",
      ingredients: ["黄豆", "青菜", "酸菜", "清水"],
      imageKeywords: ["土家合渣", "Tujia hezha soybean soup"]
    }
  ]),
  makeCity("hunan-yiyang", "益阳市", [
    {
      id: "hunan-yiyang-nanxian-malarou",
      name: "南县麻辣肉",
      englishName: "Nanxian Spicy Pork",
      category: "熟食",
      taste: "麻辣鲜香、肉质紧实、回味微甜",
      profile: "以猪肉经腌制、卤制或风干后调入麻辣香料，适合作零食、下酒菜和伴手礼，是益阳南县有名的地方风味",
      history: "南县麻辣肉依托洞庭湖区熟食加工和湖南重辣口味发展，现代包装传播使它从地方小吃走向更广阔市场。",
      recommendedSeason: "四季皆宜，秋冬佐酒更常见",
      ingredients: ["猪肉", "辣椒", "花椒", "香料"],
      imageKeywords: ["南县麻辣肉", "Nanxian spicy pork"]
    },
    {
      id: "hunan-yiyang-anhua-heichayan",
      name: "安化黑茶宴",
      englishName: "Anhua Dark Tea Banquet",
      category: "茶宴",
      taste: "茶香醇厚、菜品清润、回甘悠长",
      profile: "以安化黑茶入菜、入汤、入点或入饮，搭配腊味、河鲜和山珍，突出黑茶醇厚香气和益阳茶乡气质",
      history: "安化黑茶历史悠久，茶马古道和茶叶贸易塑造了地方产业，茶宴则把传统茶饮转化为现代餐饮体验。",
      recommendedSeason: "秋冬最佳，温茶入菜更醇厚",
      ingredients: ["安化黑茶", "腊肉", "河鲜", "菌菇"],
      imageKeywords: ["安化黑茶宴", "Anhua dark tea banquet"]
    },
    {
      id: "hunan-yiyang-leicha",
      name: "益阳擂茶",
      englishName: "Yiyang Lei Cha",
      category: "茶饮",
      taste: "茶香草本、咸香清爽、口感丰富",
      profile: "以茶叶、芝麻、花生和草本植物擂成茶汤，可配米果、豆类和小菜，是益阳民间待客和日常饮食中的特色茶食",
      history: "益阳擂茶承接湖南中部擂茶传统，既是饮品也是轻食，常在亲友来访、节令聚会和乡村生活中出现。",
      recommendedSeason: "夏秋最佳，清爽解腻",
      ingredients: ["茶叶", "芝麻", "花生", "米果"],
      imageKeywords: ["益阳擂茶", "Yiyang lei cha"]
    },
    {
      id: "hunan-yiyang-yuanjiang-lusunyan",
      name: "沅江芦笋宴",
      englishName: "Yuanjiang Asparagus Banquet",
      category: "特产宴",
      taste: "清鲜脆嫩、湖区风味、口感爽利",
      profile: "以沅江芦笋为核心，搭配湖鲜、肉类和清炒菜式，突出洞庭湖区芦笋的鲜嫩和季节性，是地方农产宴席代表",
      history: "沅江芦笋依托洞庭湖湿地和现代种植产业发展，餐饮业将其延伸为主题宴，展示湖区生态农业特色。",
      recommendedSeason: "春夏最佳，鲜笋上市时最嫩",
      ingredients: ["沅江芦笋", "鱼片", "虾仁", "蒜"],
      imageKeywords: ["沅江芦笋宴", "Yuanjiang asparagus banquet"]
    },
    {
      id: "hunan-yiyang-ziyang-yuwan",
      name: "资阳鱼丸",
      englishName: "Ziyang Fish Balls",
      category: "鱼糜制品",
      taste: "鱼香细腻、弹滑清鲜、汤味柔和",
      profile: "以鲜鱼肉打浆制成鱼丸，可入汤、火锅或宴席拼盘，口感细嫩，体现益阳湖区鱼鲜加工的家常智慧",
      history: "资阳鱼丸依托资水和洞庭湖鱼产，民间年节制作鱼丸寓意团圆，也让普通鱼鲜拥有更精细的宴席形态。",
      recommendedSeason: "冬春最佳，春节前后最常见",
      ingredients: ["鲜鱼肉", "蛋清", "淀粉", "姜汁"],
      imageKeywords: ["资阳鱼丸", "Ziyang fish balls"]
    }
  ]),
  makeCity("hunan-chenzhou", "郴州市", [
    {
      id: "hunan-chenzhou-dongjiangyu",
      name: "东江鱼",
      englishName: "Dongjiang Fish",
      category: "河鲜",
      taste: "鱼肉细嫩、鲜辣清香、湖鲜味足",
      profile: "以东江湖鱼鲜入菜，可清蒸、红烧、炖汤或制作鱼干，水质清冽使鱼肉鲜甜，是郴州最具代表性的湖鲜名片",
      history: "东江鱼依托东江湖生态水域和旅游餐饮发展，渔家做法与餐馆创意结合，使其成为游客到郴州必尝的地方味道。",
      recommendedSeason: "春秋最佳，鱼肉肥嫩时更鲜",
      ingredients: ["东江鱼", "辣椒", "姜", "葱"],
      imageKeywords: ["东江鱼", "Dongjiang fish"]
    },
    {
      id: "hunan-chenzhou-linwuya",
      name: "临武鸭",
      englishName: "Linwu Duck",
      category: "禽肉名菜",
      taste: "肉质细嫩、香辣入味、皮香肉紧",
      profile: "以临武鸭为原料，可卤、炒、焖或做熟食，鸭肉细嫩有香气，是郴州临武最具知名度的地方食材",
      history: "临武鸭饲养历史较久，地方品种与湘南烹调结合后形成多样菜式，也成为郴州重要农产品品牌。",
      recommendedSeason: "四季皆宜，秋冬热菜更香",
      ingredients: ["临武鸭", "辣椒", "姜蒜", "香料"],
      imageKeywords: ["临武鸭", "Linwu duck"]
    },
    {
      id: "hunan-chenzhou-qifengdu-yufen",
      name: "栖凤渡鱼粉",
      englishName: "Qifengdu Fish Rice Noodles",
      category: "米粉",
      taste: "鱼汤鲜辣、粉条爽滑、酸香开胃",
      profile: "以鲜鱼汤配米粉、辣椒和酸菜，汤色鲜亮，鱼香突出，是郴州栖凤渡一带远近闻名的早餐米粉",
      history: "栖凤渡鱼粉源于湘南水乡和米粉饮食传统，凭借独特鱼汤和辣酸口味，在郴州粉类美食中占据重要位置。",
      recommendedSeason: "四季皆宜，早晨热汤粉最佳",
      ingredients: ["米粉", "鲜鱼", "酸菜", "辣椒"],
      imageKeywords: ["栖凤渡鱼粉", "Qifengdu fish rice noodles"]
    },
    {
      id: "hunan-chenzhou-guiyang-tanzirou",
      name: "桂阳坛子肉",
      englishName: "Guiyang Jar-Cured Pork",
      category: "腌腊菜",
      taste: "坛香浓郁、肉香醇厚、咸鲜下饭",
      profile: "以猪肉经调味后入坛保存或焖制，肉味浓郁，带有发酵和腌制香气，是桂阳民间年节与家常菜中的特色",
      history: "桂阳坛子肉体现湘南山区以坛罐保存食材的传统，过去用于延长肉类保存时间，后来发展成地方风味菜。",
      recommendedSeason: "秋冬最佳，年节餐桌更常见",
      ingredients: ["猪肉", "食盐", "辣椒", "米酒"],
      imageKeywords: ["桂阳坛子肉", "Guiyang jar cured pork"]
    },
    {
      id: "hunan-chenzhou-rucheng-mifen",
      name: "汝城米粉",
      englishName: "Rucheng Rice Noodles",
      category: "米粉",
      taste: "粉质细滑、汤码香辣、口感清爽",
      profile: "以本地米粉配肉码、酸菜、辣椒和高汤，既可汤食也可干拌，是汝城日常早餐和小馆主食",
      history: "汝城米粉承袭湘南稻米饮食习惯，粉店在乡镇和县城生活中十分常见，形成朴素而稳定的地方味道。",
      recommendedSeason: "四季皆宜，早餐最有烟火气",
      ingredients: ["米粉", "高汤", "肉码", "辣椒"],
      imageKeywords: ["汝城米粉", "Rucheng rice noodles"]
    }
  ]),
  makeCity("hunan-yongzhou", "永州市", [
    {
      id: "hunan-yongzhou-xueya",
      name: "永州血鸭",
      englishName: "Yongzhou Blood Duck",
      category: "湘菜",
      taste: "香辣浓烈、鸭肉紧实、血浆裹香",
      profile: "以鸭肉炒香后加入鸭血、辣椒和姜蒜收汁，颜色深亮，味道浓厚，是永州最具辨识度的地方名菜",
      history: "永州血鸭与湘南乡村杀鸭、节庆待客和重辣小炒传统有关，鸭血入菜使风味更浓，也体现民间不浪费食材的智慧。",
      recommendedSeason: "秋冬最佳，家宴和聚餐常见",
      ingredients: ["鸭肉", "鸭血", "辣椒", "姜蒜"],
      imageKeywords: ["永州血鸭", "Yongzhou blood duck"]
    },
    {
      id: "hunan-yongzhou-donganji",
      name: "东安鸡",
      englishName: "Dong'an Chicken",
      category: "名菜",
      taste: "酸辣鲜香、鸡肉嫩滑、汤汁开胃",
      profile: "以嫩鸡切块，配醋、辣椒、姜丝和高汤烹制，酸辣平衡，香气清爽，是湘菜经典名菜之一",
      history: "东安鸡源于永州东安，历史传说丰富，因酸辣味型鲜明、成菜雅致，长期出现在湘菜宴席和餐馆菜单中。",
      recommendedSeason: "四季皆宜，夏秋酸辣更开胃",
      ingredients: ["嫩鸡", "米醋", "辣椒", "姜丝"],
      imageKeywords: ["东安鸡", "Dong'an chicken"]
    },
    {
      id: "hunan-yongzhou-lingling-heluo",
      name: "零陵喝螺",
      englishName: "Lingling Spicy River Snails",
      category: "河鲜",
      taste: "香辣鲜美、螺肉弹韧、汤汁入味",
      profile: "以田螺或河螺配辣椒、紫苏、姜蒜炒煮，常用吸食方式品尝，味道鲜辣，是零陵夜宵和小馆常见风味",
      history: "零陵喝螺与湘南水田河沟物产和夜市饮食有关，紫苏去腥增香的做法让螺肉更具地方口感。",
      recommendedSeason: "夏秋夜宵最佳",
      ingredients: ["田螺", "紫苏", "辣椒", "姜蒜"],
      imageKeywords: ["零陵喝螺", "Lingling spicy river snails"]
    },
    {
      id: "hunan-yongzhou-jiangyong-xiangyu-kourou",
      name: "江永香芋扣肉",
      englishName: "Jiangyong Taro Braised Pork",
      category: "宴席菜",
      taste: "芋香粉糯、肉香软烂、酱汁浓厚",
      profile: "以江永香芋和五花肉相间蒸扣，芋头吸收肉汁后粉糯香甜，是湘南宴席中很受欢迎的扣肉类菜品",
      history: "江永香芋是地方特色农产，扣肉做法把香芋和猪肉结合，常在年节、婚宴和家庭待客中出现。",
      recommendedSeason: "秋冬最佳，香芋成熟时最粉糯",
      ingredients: ["江永香芋", "五花肉", "酱油", "豆豉"],
      imageKeywords: ["江永香芋扣肉", "Jiangyong taro braised pork"]
    },
    {
      id: "hunan-yongzhou-qiyang-qumiyu",
      name: "祁阳曲米鱼",
      englishName: "Qiyang Fermented Rice Fish",
      category: "腌制鱼",
      taste: "酸香微辣、鱼肉紧实、米香发酵",
      profile: "以鱼块配曲米、辣椒和盐腌制发酵，再蒸或炒食，酸香中带米香，是祁阳民间保存鱼鲜的传统风味",
      history: "祁阳曲米鱼体现湘南地区用米曲和盐保存鱼肉的经验，既适应季节储藏，也形成独特的酸辣发酵味。",
      recommendedSeason: "秋冬最佳，腌制成熟后最香",
      ingredients: ["鱼块", "曲米", "辣椒", "食盐"],
      imageKeywords: ["祁阳曲米鱼", "Qiyang fermented rice fish"]
    }
  ]),
  makeCity("hunan-huaihua", "怀化市", [
    {
      id: "hunan-huaihua-zhijiangya",
      name: "芷江鸭",
      englishName: "Zhijiang Duck",
      category: "湘菜",
      taste: "香辣鲜醇、鸭肉紧实、姜香突出",
      profile: "以芷江本地鸭配姜、辣椒和香料烧制，肉质入味，汤汁浓厚，是怀化芷江极具代表性的待客菜",
      history: "芷江鸭与侗乡饮食、地方鸭肉养殖和节庆宴席相关，餐馆传播后成为怀化游客常点的地方菜。",
      recommendedSeason: "秋冬最佳，聚餐热菜更合适",
      ingredients: ["鸭肉", "生姜", "辣椒", "米酒"],
      imageKeywords: ["芷江鸭", "Zhijiang duck"]
    },
    {
      id: "hunan-huaihua-hongjiang-xuebaya",
      name: "洪江血粑鸭",
      englishName: "Hongjiang Blood Rice Cake Duck",
      category: "湘菜",
      taste: "鸭香浓厚、血粑糯韧、香辣下饭",
      profile: "以鸭肉与鸭血糯米制成的血粑同炒或同烧，口感糯韧吸汁，是洪江和怀化一带非常有代表性的地方菜",
      history: "血粑鸭融合侗苗土家地区糯米、鸭肉和节庆待客传统，洪江商埠餐饮传播让这道菜更广为人知。",
      recommendedSeason: "秋冬最佳，年节家宴最有氛围",
      ingredients: ["鸭肉", "鸭血", "糯米", "辣椒"],
      imageKeywords: ["洪江血粑鸭", "Hongjiang blood rice cake duck"]
    },
    {
      id: "hunan-huaihua-dongjia-yanyu",
      name: "侗家腌鱼",
      englishName: "Dong Pickled Fish",
      category: "腌制鱼",
      taste: "酸香发酵、鱼肉紧实、米香悠长",
      profile: "以鲜鱼配盐、糯米饭、辣椒和香料腌制发酵，味道酸香浓郁，是怀化侗族地区极具民族特色的传统食品",
      history: "侗家腌鱼源于山地村寨保存鱼肉的智慧，发酵风味与糯米文化结合，常在节庆、待客和家庭餐桌中出现。",
      recommendedSeason: "秋冬腌制后最佳",
      ingredients: ["鲜鱼", "糯米饭", "辣椒", "食盐"],
      imageKeywords: ["侗家腌鱼", "Dong pickled fish"]
    },
    {
      id: "hunan-huaihua-tongdao-helongyan",
      name: "通道合拢宴",
      englishName: "Tongdao Helong Banquet",
      category: "民族宴席",
      taste: "菜式丰盛、酸辣腊香、仪式感强",
      profile: "以侗族聚餐礼俗为核心，组合腊肉、酸鱼、糯米饭、蔬菜和酒饮，强调众人合席共享，是通道侗乡重要宴席形式",
      history: "合拢宴与侗族村寨集体待客、节庆歌舞和邻里互助传统相关，餐食不只是吃饭，也承载社交和礼仪意义。",
      recommendedSeason: "节庆和春秋旅游季最佳",
      ingredients: ["腊肉", "酸鱼", "糯米饭", "米酒"],
      imageKeywords: ["通道合拢宴", "Tongdao Helong banquet"]
    },
    {
      id: "hunan-huaihua-mifen",
      name: "怀化米粉",
      englishName: "Huaihua Rice Noodles",
      category: "米粉",
      taste: "粉滑汤鲜、酸辣开胃、码子丰富",
      profile: "以米粉配肉码、酸菜、辣椒和高汤，可汤食或干拌，是怀化清晨粉店和街头小馆的日常主食",
      history: "怀化米粉受湘西南稻米饮食和多民族调味影响，酸辣、腊香和肉码组合体现山地城市的饮食气质。",
      recommendedSeason: "四季皆宜，早餐热食最常见",
      ingredients: ["米粉", "高汤", "酸菜", "肉码"],
      imageKeywords: ["怀化米粉", "Huaihua rice noodles"]
    }
  ]),
  makeCity("hunan-loudi", "娄底市", [
    {
      id: "hunan-loudi-xinhua-sanhetang",
      name: "新化三合汤",
      englishName: "Xinhua Three Delicacies Soup",
      category: "汤羹",
      taste: "汤鲜料足、香辣温润、层次丰富",
      profile: "常以牛肉、牛血、牛肚或其他肉类配汤而成，加入辣椒和香料，热气腾腾，是新化地方小吃和餐馆常见汤食",
      history: "新化三合汤与梅山地区牛肉饮食和集市餐饮相关，多种食材合煮成一碗热汤，满足当地人对鲜辣和饱足的需求。",
      recommendedSeason: "秋冬最佳，清晨或夜宵热食更暖",
      ingredients: ["牛肉", "牛血", "牛肚", "辣椒"],
      imageKeywords: ["新化三合汤", "Xinhua three delicacies soup"]
    },
    {
      id: "hunan-loudi-lianyuan-heishanyang",
      name: "涟源黑山羊",
      englishName: "Lianyuan Black Goat",
      category: "羊肉菜",
      taste: "羊肉鲜香、汤汁浓厚、香辣温补",
      profile: "以涟源黑山羊炖汤、红烧或火锅，肉质紧实，膻味轻，适合搭配辣椒、姜和香料，是娄底山地肉食代表",
      history: "涟源黑山羊依托丘陵山地养殖和冬季进补饮食形成名气，乡镇餐馆和农家菜推动其成为地方招牌。",
      recommendedSeason: "秋冬最佳，羊肉火锅最受欢迎",
      ingredients: ["黑山羊肉", "生姜", "辣椒", "香料"],
      imageKeywords: ["涟源黑山羊", "Lianyuan black goat"]
    },
    {
      id: "hunan-loudi-shuangfeng-yongfeng-lajiangcai",
      name: "双峰永丰辣酱菜",
      englishName: "Shuangfeng Yongfeng Chili Sauce Vegetables",
      category: "酱腌菜",
      taste: "香辣咸鲜、酱香浓郁、下饭开胃",
      profile: "以辣椒酱搭配萝卜、豆角、刀豆等蔬菜腌制或拌制，口感脆爽，是双峰永丰一带很有代表性的佐餐菜",
      history: "永丰辣酱菜来自湖南家庭腌菜和辣酱制作传统，便于保存、适合配饭，也成为娄底地方特产的一部分。",
      recommendedSeason: "四季皆宜，秋冬腌制后风味更足",
      ingredients: ["辣椒酱", "萝卜", "豆角", "食盐"],
      imageKeywords: ["永丰辣酱菜", "Yongfeng chili sauce vegetables"]
    },
    {
      id: "hunan-loudi-mifen",
      name: "娄底米粉",
      englishName: "Loudi Rice Noodles",
      category: "米粉",
      taste: "粉条爽滑、汤码香辣、家常耐吃",
      profile: "以米粉配肉码、酸菜、辣椒油和高汤，口味朴实偏辣，是娄底早餐店和街头小馆中最常见的主食",
      history: "娄底米粉承接湘中嗦粉传统，粉店在县城和乡镇生活中密集存在，形成一碗粉开启一天的饮食习惯。",
      recommendedSeason: "四季皆宜，清晨热食最地道",
      ingredients: ["米粉", "高汤", "肉码", "辣椒油"],
      imageKeywords: ["娄底米粉", "Loudi rice noodles"]
    },
    {
      id: "hunan-loudi-lengshuijiang-maladoufu",
      name: "冷水江麻辣豆腐",
      englishName: "Lengshuijiang Spicy Tofu",
      category: "豆制品",
      taste: "麻辣鲜香、豆腐嫩滑、汤汁下饭",
      profile: "以豆腐配辣椒、花椒、豆瓣和肉末烧制，味道热烈，适合配米饭，是冷水江小馆和家庭餐桌常见下饭菜",
      history: "冷水江麻辣豆腐体现湘中地区对豆制品和辣味的偏爱，工矿城市的实在餐饮也让这类便宜下饭菜广受欢迎。",
      recommendedSeason: "四季皆宜，秋冬热食更舒服",
      ingredients: ["豆腐", "辣椒", "花椒", "肉末"],
      imageKeywords: ["冷水江麻辣豆腐", "Lengshuijiang spicy tofu"]
    }
  ]),
  makeCity("hunan-xiangxi", "湘西土家族苗族自治州", [
    {
      id: "hunan-xiangxi-larou",
      name: "湘西腊肉",
      englishName: "Xiangxi Smoked Bacon",
      category: "腊味",
      taste: "烟熏浓香、咸鲜油润、肉质紧实",
      profile: "以猪肉腌制后柴火烟熏，切片可炒蒜苗、蕨菜或辣椒，是湘西土家族苗族年节储肉和待客餐桌上的经典风味",
      history: "湘西腊肉与武陵山区冬季储藏、柴火灶和杀年猪习俗密切相关，烟熏香气几乎就是山地人家的年味记忆。",
      recommendedSeason: "冬春最佳，春节前后最有氛围",
      ingredients: ["猪肉", "食盐", "花椒", "柴火烟熏"],
      imageKeywords: ["湘西腊肉", "Xiangxi smoked bacon"]
    },
    {
      id: "hunan-xiangxi-xuebaya",
      name: "血粑鸭",
      englishName: "Xiangxi Blood Rice Cake Duck",
      category: "民族菜",
      taste: "鸭香浓郁、血粑糯韧、酸辣下饭",
      profile: "以鸭肉与鸭血糯米制成的血粑同烧，口感糯韧吸汁，辣香和鸭香交织，是湘西地区非常有代表性的民族风味菜",
      history: "血粑鸭融合湘西糯米、鸭肉和节庆待客传统，过去多在家庭宴席和村寨聚餐中出现，后来成为游客熟悉的湘西名菜。",
      recommendedSeason: "秋冬最佳，节庆家宴更常见",
      ingredients: ["鸭肉", "鸭血", "糯米", "辣椒"],
      imageKeywords: ["湘西血粑鸭", "Xiangxi blood rice cake duck"]
    },
    {
      id: "hunan-xiangxi-miaojia-suanyu",
      name: "苗家酸鱼",
      englishName: "Miao Sour Fish",
      category: "腌制鱼",
      taste: "酸香发酵、鱼肉紧实、辣味清爽",
      profile: "以鲜鱼配盐、米饭、辣椒和香料腌制发酵，酸香浓郁，是湘西苗族村寨保存鱼肉和节庆待客的重要食品",
      history: "苗家酸鱼源于山地村寨缺少冷藏条件时的保存智慧，发酵让鱼肉产生独特酸香，也体现苗族酸食文化。",
      recommendedSeason: "秋冬腌制后最佳，夏季佐饭也开胃",
      ingredients: ["鲜鱼", "糯米饭", "辣椒", "食盐"],
      imageKeywords: ["苗家酸鱼", "Miao sour fish"]
    },
    {
      id: "hunan-xiangxi-fenghuang-jiangtang",
      name: "凤凰姜糖",
      englishName: "Fenghuang Ginger Candy",
      category: "甜点",
      taste: "姜香辛甜、入口温润、甜辣交织",
      profile: "以生姜、红糖或白糖熬制成片状糖，甜中带辛，便于携带，是凤凰古城常见的传统糖点和伴手礼",
      history: "凤凰姜糖与湘西湿润气候、驱寒饮食和古城旅游商业相关，手工糖铺让它成为游客带走湘西味道的代表。",
      recommendedSeason: "秋冬最佳，阴雨天食用更暖",
      ingredients: ["生姜", "红糖", "白糖", "麦芽糖"],
      imageKeywords: ["凤凰姜糖", "Fenghuang ginger candy"]
    },
    {
      id: "hunan-xiangxi-midoufu",
      name: "米豆腐",
      englishName: "Xiangxi Rice Tofu",
      category: "米食",
      taste: "滑嫩清爽、酸辣开胃、米香柔和",
      profile: "以大米磨浆凝固成块，切片后凉拌或煮食，常配辣椒油、酸汤和葱花，是湘西街头和家常餐桌常见小吃",
      history: "米豆腐体现湘西稻米加工和酸辣调味传统，制作成本低、口感清爽，既是日常小吃，也是赶集路上的轻便餐食。",
      recommendedSeason: "夏秋最佳，凉拌酸辣最清爽",
      ingredients: ["大米", "石灰水", "辣椒油", "酸汤"],
      imageKeywords: ["湘西米豆腐", "Xiangxi rice tofu"]
    }
  ], "自治州")
]
