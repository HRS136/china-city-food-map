import type { CityFood, Food } from "../types"

const province = "湖北"
const provinceId = "hubei"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。湖北饮食处在长江、汉江、江汉平原、鄂西山地和众多湖泊水网交汇之处，既重视鱼米物产、莲藕湖鲜和稻米制品，也吸收码头商埠、早市过早、土家苗乡、荆楚宴席与家常炖汤的多重传统。许多菜点看似日常，却讲究汤底、火候、米面发酵、腌腊风味和鲜辣咸香的平衡；有的适合清晨热气腾腾地入口，有的常在节令宴席和亲友聚会中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地水土、历史记忆、待客方式和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、码头交通、民间节令和本地餐饮传统密切相关。${seed.history}经过饭馆摊点、老字号、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const hubei: CityFood[] = [
  makeCity("hubei-wuhan", "武汉市", [
    {
      id: "hubei-wuhan-reganmian",
      name: "热干面",
      englishName: "Wuhan Hot Dry Noodles",
      category: "面食",
      taste: "芝麻酱香、咸鲜浓郁、面条筋道",
      profile: "以碱水面拌入芝麻酱、酱油、萝卜丁、葱花和辣油，讲究面条掸得干爽、酱料裹得均匀，是武汉过早文化中最醒目的标志",
      history: "热干面与武汉码头城市的快节奏早餐有关，碱水面便于提前处理，芝麻酱香浓耐饱，逐渐从街头摊点走向全国餐桌。",
      recommendedSeason: "四季皆宜，清晨过早最有风味",
      ingredients: ["碱水面", "芝麻酱", "萝卜丁", "葱花"],
      imageKeywords: ["武汉热干面", "Wuhan hot dry noodles"]
    },
    {
      id: "hubei-wuhan-sanxian-doupi",
      name: "三鲜豆皮",
      englishName: "Wuhan Sanxian Doupi",
      category: "早点",
      taste: "外皮焦香、糯米软糯、馅料咸鲜",
      profile: "以绿豆米浆摊皮，包入糯米、肉丁、笋丁、香菇等三鲜馅料，再煎至两面金黄，入口有皮香、米香和肉香交叠",
      history: "三鲜豆皮在武汉老字号和街头早点中流传很广，既有汉口商业街区的精细做法，也有社区早餐摊的朴实版本。",
      recommendedSeason: "四季皆宜，春秋早餐尤佳",
      ingredients: ["绿豆米浆", "糯米", "猪肉", "香菇"],
      imageKeywords: ["武汉三鲜豆皮", "Wuhan sanxian doupi"]
    },
    {
      id: "hubei-wuhan-wuchangyu",
      name: "武昌鱼",
      englishName: "Wuchang Bream",
      category: "名菜",
      taste: "鱼肉细嫩、清鲜甘美、酱香柔和",
      profile: "多以清蒸、红烧或葱姜调味呈现，鱼体肥美细刺少，适合突出淡水鱼本味，是武汉宴席和湖鲜餐桌上的经典名菜",
      history: "武昌鱼因产地、文人题咏和湖北湖泊资源而声名远扬，长期出现在宴饮、旅游餐饮和本地家庭待客场景中。",
      recommendedSeason: "春秋最佳，鱼肉肥嫩时更鲜",
      ingredients: ["武昌鱼", "葱", "姜", "酱油"],
      imageKeywords: ["武汉武昌鱼", "Wuchang bream"]
    },
    {
      id: "hubei-wuhan-yabo",
      name: "鸭脖",
      englishName: "Wuhan Spicy Duck Neck",
      category: "小吃",
      taste: "麻辣咸香、筋道入味、回味悠长",
      profile: "以鸭脖卤制后再以辣椒、花椒和复合香料调味，肉少骨多但越啃越香，是武汉夜宵、零食和伴手礼中的高人气风味",
      history: "武汉鸭脖兴起于街头卤味和夜宵市场，借助连锁品牌传播成为城市味觉名片，也保留了不同店家麻辣浓淡的差异。",
      recommendedSeason: "四季皆宜，夏季夜宵和秋冬下酒更常见",
      ingredients: ["鸭脖", "辣椒", "花椒", "卤料"],
      imageKeywords: ["武汉鸭脖", "Wuhan spicy duck neck"]
    },
    {
      id: "hubei-wuhan-mianwo",
      name: "面窝",
      englishName: "Wuhan Mianwo Rice Doughnut",
      category: "早点",
      taste: "边缘酥脆、中间软嫩、米香明显",
      profile: "以大米和黄豆磨浆，加入葱花、姜末和盐调味后入特制圆勺油炸，中间薄而脆、边缘厚而香，是武汉过早摊上常见的小食",
      history: "面窝源于武汉民间早点，制作工具和油炸形态辨识度很高，常与豆浆、糊汤粉或热干面一起组成清晨餐桌。",
      recommendedSeason: "四季皆宜，冬春热食最香",
      ingredients: ["大米", "黄豆", "葱花", "姜末"],
      imageKeywords: ["武汉面窝", "Wuhan mianwo rice doughnut"]
    },
    {
      id: "hubei-wuhan-hutangfen",
      name: "糊汤粉",
      englishName: "Wuhan Fish Broth Rice Noodles",
      category: "早点",
      taste: "汤糊鲜香、米粉柔滑、胡椒暖胃",
      profile: "以小鱼熬成浓稠汤底，加入细米粉、胡椒和葱花，常配油条食用，汤体有淡水鱼鲜味和胡椒辛香",
      history: "糊汤粉与武汉水网和渔市传统相关，过去常见于码头和早市，便宜热乎又耐饱，逐渐成为过早文化的重要一支。",
      recommendedSeason: "秋冬最佳，清晨热汤更暖胃",
      ingredients: ["米粉", "小鱼", "胡椒", "葱花"],
      imageKeywords: ["武汉糊汤粉", "Wuhan fish broth rice noodles"]
    },
    {
      id: "hubei-wuhan-paigu-outang",
      name: "排骨藕汤",
      englishName: "Pork Rib and Lotus Root Soup",
      category: "汤羹",
      taste: "汤色清润、藕粉肉香、鲜甜醇厚",
      profile: "以猪排骨和湖北莲藕长时间煨炖，藕块粉糯拉丝，汤汁带肉香和藕香，是武汉家庭餐桌和宴席中极具湖北特色的炖汤",
      history: "排骨藕汤依托江汉平原盛产莲藕的物产基础，家家户户都有自己的煨汤经验，瓦罐慢炖也成为湖北汤文化象征。",
      recommendedSeason: "秋冬最佳，新藕上市时最受欢迎",
      ingredients: ["排骨", "莲藕", "姜", "胡椒"],
      imageKeywords: ["武汉排骨藕汤", "pork rib lotus root soup"]
    },
    {
      id: "hubei-wuhan-tangbao",
      name: "汤包",
      englishName: "Wuhan Soup Dumplings",
      category: "面点",
      taste: "皮薄汤足、肉馅鲜香、入口烫鲜",
      profile: "以薄面皮包入肉馅和皮冻，蒸熟后汤汁充盈，常配姜丝和香醋食用，是武汉茶楼、早点铺和老字号中常见的精细面点",
      history: "武汉汤包受江汉商埠饮食和长江沿线面点传统影响，老店长期经营使其成为早茶、早餐和游客寻味的代表小吃。",
      recommendedSeason: "四季皆宜，秋冬热食体验最佳",
      ingredients: ["面粉", "猪肉", "皮冻", "香醋"],
      imageKeywords: ["武汉汤包", "Wuhan soup dumplings"]
    }
  ]),
  makeCity("hubei-huangshi", "黄石市", [
    {
      id: "hubei-huangshi-gangbing",
      name: "黄石港饼",
      englishName: "Huangshi Gangbing Pastry",
      category: "糕点",
      taste: "酥松香甜、芝麻浓香、层次分明",
      profile: "以面粉、芝麻、糖、油等制成，外形规整，饼皮酥香，内馅甜润，是黄石传统糕点和伴手礼中辨识度很高的一种",
      history: "黄石港饼与港口商贸和节礼往来有关，经过糕点铺长期改良，形成便于保存、适合馈赠也适合日常佐茶的地方名点。",
      recommendedSeason: "四季皆宜，中秋和节庆赠礼更常见",
      ingredients: ["面粉", "芝麻", "白糖", "植物油"],
      imageKeywords: ["黄石港饼", "Huangshi gangbing pastry"]
    },
    {
      id: "hubei-huangshi-daye-humian",
      name: "大冶糊面",
      englishName: "Daye Thick Noodles",
      category: "面食",
      taste: "汤糊浓稠、面条柔韧、咸鲜暖胃",
      profile: "以面条配浓稠汤底和本地调味，常加入肉末、青菜或豆制品，口感温和扎实，是大冶一带很有家常气息的面食",
      history: "大冶糊面来自矿冶城镇和乡村早餐传统，热汤面便于快速补充体力，也在家庭厨房和小面馆中不断延续。",
      recommendedSeason: "秋冬最佳，清晨热食最舒服",
      ingredients: ["面条", "肉末", "青菜", "豆制品"],
      imageKeywords: ["大冶糊面", "Daye thick noodles"]
    },
    {
      id: "hubei-huangshi-yangxin-tuntang",
      name: "阳新豚汤",
      englishName: "Yangxin Pork Soup",
      category: "汤羹",
      taste: "汤白肉香、滋味醇厚、家常温润",
      profile: "以本地猪肉或猪骨熬汤，配以时蔬、豆腐或粉条，汤味厚实而不浮夸，是阳新民间宴席和家常待客常见的汤菜",
      history: "阳新豚汤依托鄂东南乡土养殖和宴席传统，常在节庆、婚宴和亲友聚餐中出现，强调食材实在和火候耐心。",
      recommendedSeason: "秋冬最佳，寒凉天气更适合",
      ingredients: ["猪肉", "猪骨", "豆腐", "粉条"],
      imageKeywords: ["阳新豚汤", "Yangxin pork soup"]
    },
    {
      id: "hubei-huangshi-shaokao",
      name: "黄石烧烤",
      englishName: "Huangshi Barbecue",
      category: "烧烤",
      taste: "炭香明显、咸辣开胃、烟火气足",
      profile: "以肉串、鱼类、豆制品和蔬菜为主，刷酱撒粉后炭火烤制，风味偏重咸香和微辣，是黄石夜市与朋友聚会常见选择",
      history: "黄石烧烤伴随夜市经济和工矿城市的宵夜需求发展，摊点、排档和社区小店共同塑造了本地偏好的调味方式。",
      recommendedSeason: "春夏秋夜宵最佳",
      ingredients: ["羊肉", "鸡翅", "豆干", "辣椒粉"],
      imageKeywords: ["黄石烧烤", "Huangshi barbecue"]
    },
    {
      id: "hubei-huangshi-taizi-doufu",
      name: "太子豆腐",
      englishName: "Taizi Tofu",
      category: "豆制品",
      taste: "豆香细腻、口感嫩滑、咸鲜清爽",
      profile: "以优质黄豆制成豆腐，可煎、烧、炖或配汤，强调豆腐本身的柔嫩和豆香，是黄石太子一带具有乡土代表性的食材菜",
      history: "太子豆腐与当地水质、手工豆腐作坊和乡镇集市关系密切，传统做法在家庭餐桌和农家菜馆中保留较多。",
      recommendedSeason: "四季皆宜，春秋搭配时蔬更清爽",
      ingredients: ["黄豆", "卤水", "葱", "酱油"],
      imageKeywords: ["太子豆腐", "Taizi tofu"]
    }
  ]),
  makeCity("hubei-shiyan", "十堰市", [
    {
      id: "hubei-shiyan-yunyang-sanhetang",
      name: "郧阳三合汤",
      englishName: "Yunyang Three Delicacies Soup",
      category: "汤羹",
      taste: "汤鲜料足、酸辣开胃、层次丰富",
      profile: "常以肉片、粉条、丸子或豆制品等搭配成汤，讲究多种食材合味，汤底热辣鲜香，是郧阳地方宴席和小馆常见菜",
      history: "郧阳三合汤流行于汉江上游民间饮食，体现山区集市和家庭宴席把多样食材合煮成一锅热汤的传统。",
      recommendedSeason: "秋冬最佳，雨雪天热食更暖身",
      ingredients: ["肉片", "粉条", "豆腐", "胡椒"],
      imageKeywords: ["郧阳三合汤", "Yunyang three delicacies soup"]
    },
    {
      id: "hubei-shiyan-zhuxi-zhengpen",
      name: "竹溪蒸盆",
      englishName: "Zhuxi Steamed Basin Feast",
      category: "宴席菜",
      taste: "蒸香浓郁、荤素交融、滋味厚实",
      profile: "将腊肉、土鸡、豆制品、山珍和蔬菜层层装盆蒸制，靠蒸汽让食材互相入味，是竹溪山区极具仪式感的传统大菜",
      history: "竹溪蒸盆源于鄂西北山地婚宴、年节和祭祖场景，集一家之力备料蒸制，象征团圆丰盛和乡土待客礼数。",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["腊肉", "土鸡", "豆腐", "山野菜"],
      imageKeywords: ["竹溪蒸盆", "Zhuxi steamed basin feast"]
    },
    {
      id: "hubei-shiyan-fangxian-xiaohuagu-dunji",
      name: "房县小花菇炖鸡",
      englishName: "Fangxian Shiitake Chicken Stew",
      category: "炖菜",
      taste: "菌香浓厚、鸡肉鲜嫩、汤汁醇香",
      profile: "以房县小花菇配土鸡慢炖，菌香渗入汤中，鸡肉吸收山珍气息，是十堰山区物产和家常煨炖结合的代表菜",
      history: "房县盛产香菇等山珍，农家常以干菇炖鸡待客，随着地方农产品品牌传播，这道菜也成为游客认识秦巴山区味道的入口。",
      recommendedSeason: "秋冬最佳，干菇香气更足",
      ingredients: ["房县小花菇", "土鸡", "姜", "葱"],
      imageKeywords: ["房县小花菇炖鸡", "Fangxian shiitake chicken stew"]
    },
    {
      id: "hubei-shiyan-danjiangkou-qiaozuibai",
      name: "丹江口翘嘴鲌",
      englishName: "Danjiangkou Culter Fish",
      category: "河鲜",
      taste: "鱼肉细白、鲜甜清爽、汤汁鲜美",
      profile: "取丹江口水域翘嘴鲌，以清蒸、红烧或煮汤突出淡水鱼鲜味，鱼肉细嫩，是库区鱼宴中很受重视的食材",
      history: "丹江口水库和汉江水系孕育丰富鱼产，翘嘴鲌逐渐从渔家餐桌走入餐馆鱼宴，体现库区生态鱼鲜特色。",
      recommendedSeason: "春秋最佳，鱼肉肥美时更鲜",
      ingredients: ["翘嘴鲌", "姜", "葱", "料酒"],
      imageKeywords: ["丹江口翘嘴鲌", "Danjiangkou culter fish"]
    },
    {
      id: "hubei-shiyan-suanjiangmian",
      name: "十堰酸浆面",
      englishName: "Shiyan Sour Soybean Noodles",
      category: "面食",
      taste: "酸香开胃、面条爽滑、豆香清淡",
      profile: "以酸浆汤配面条，常加青菜、豆制品和调味油，酸味柔和不冲，是十堰民间夏季和家常小吃中的清爽面食",
      history: "酸浆面与山区豆制品、发酵饮食和节俭家常传统有关，利用酸浆的清香调和面食，形成独特的地方口味。",
      recommendedSeason: "夏秋最佳，天气闷热时最开胃",
      ingredients: ["面条", "酸浆", "青菜", "豆腐"],
      imageKeywords: ["十堰酸浆面", "Shiyan sour soybean noodles"]
    }
  ]),
  makeCity("hubei-yichang", "宜昌市", [
    {
      id: "hubei-yichang-liangxia",
      name: "凉虾",
      englishName: "Yichang Liangxia Rice Jelly",
      category: "甜点",
      taste: "冰凉清甜、米香柔软、红糖香浓",
      profile: "以米浆漏成小虾形状的软滑米粒，加入红糖水或桂花糖水冷食，口感清凉，是宜昌夏季街头极受欢迎的甜品",
      history: "凉虾流行于宜昌及三峡地区，依托稻米加工和夏季消暑需求，逐渐成为夜市、景区和本地家庭都熟悉的小吃。",
      recommendedSeason: "夏季最佳，冰镇后更清爽",
      ingredients: ["大米", "红糖", "清水", "桂花糖"],
      imageKeywords: ["宜昌凉虾", "Yichang liangxia rice jelly"]
    },
    {
      id: "hubei-yichang-luobo-jiaozi",
      name: "萝卜饺子",
      englishName: "Yichang Radish Dumplings",
      category: "小吃",
      taste: "外壳酥脆、萝卜清甜、辣香开胃",
      profile: "以米浆或面糊包裹萝卜丝、辣椒和调料后油炸，外形像小饺子，内馅香辣爽口，是宜昌街头常见的热食小吃",
      history: "萝卜饺子来自宜昌民间油炸小吃传统，价格亲民、制作快捷，常在学校门口、市场和夜市摊点延续地方记忆。",
      recommendedSeason: "秋冬最佳，萝卜清甜时更香",
      ingredients: ["萝卜", "米浆", "辣椒", "葱花"],
      imageKeywords: ["宜昌萝卜饺子", "Yichang radish dumplings"]
    },
    {
      id: "hubei-yichang-sanxia-feiyu",
      name: "三峡肥鱼",
      englishName: "Three Gorges Fat Fish",
      category: "河鲜",
      taste: "鱼肉肥嫩、汤汁鲜美、口感丰腴",
      profile: "以三峡水域鱼类入菜，常见清炖、红烧或鱼火锅做法，鱼肉厚实鲜嫩，是宜昌江鲜餐桌中极有代表性的招牌",
      history: "三峡肥鱼依托长江三峡水域渔业和旅游餐饮发展，既保留渔家烧鱼的粗犷，也融入餐馆宴席的精细呈现。",
      recommendedSeason: "春秋最佳，江鲜肥美时更适合",
      ingredients: ["三峡肥鱼", "姜", "葱", "豆瓣酱"],
      imageKeywords: ["三峡肥鱼", "Three Gorges fat fish"]
    },
    {
      id: "hubei-yichang-yiling-chunjuan",
      name: "夷陵春卷",
      englishName: "Yiling Spring Rolls",
      category: "面点",
      taste: "皮薄酥香、馅料清鲜、咸甜适口",
      profile: "以薄皮卷入时蔬、肉丝或豆沙等馅料后煎炸，外皮金黄酥脆，是夷陵一带年节、宴席和家庭小吃中常见食品",
      history: "夷陵春卷承袭春日食春、年节备点心的习俗，随着家庭制作和餐馆供应延续，成为宜昌地方节令味道之一。",
      recommendedSeason: "春季和春节前后最佳",
      ingredients: ["春卷皮", "蔬菜", "猪肉", "豆沙"],
      imageKeywords: ["夷陵春卷", "Yiling spring rolls"]
    },
    {
      id: "hubei-yichang-zigui-qichengyan",
      name: "秭归脐橙宴",
      englishName: "Zigui Navel Orange Banquet",
      category: "特产宴",
      taste: "果香清甜、酸甜平衡、清爽开胃",
      profile: "以秭归脐橙入菜、入点或入饮，搭配鱼虾、肉类和甜品，突出三峡柑橘香气，是宜昌特色农产与宴席创意结合的代表",
      history: "秭归脐橙因三峡库区气候和坡地果园而闻名，果农、餐饮和文旅结合后，形成以脐橙为主题的地方风味宴。",
      recommendedSeason: "冬春最佳，脐橙成熟季最香甜",
      ingredients: ["秭归脐橙", "鱼肉", "虾仁", "蜂蜜"],
      imageKeywords: ["秭归脐橙宴", "Zigui navel orange banquet"]
    }
  ]),
  makeCity("hubei-xiangyang", "襄阳市", [
    {
      id: "hubei-xiangyang-niuroumian",
      name: "襄阳牛肉面",
      englishName: "Xiangyang Beef Noodles",
      category: "面食",
      taste: "牛油辛香、汤红味厚、面条劲道",
      profile: "以碱面配红油牛肉汤和大块牛肉，常搭配黄酒食用，香辣浓烈，是襄阳早晨最具标识性的过早美食",
      history: "襄阳牛肉面与古城商贸、码头交通和牛羊肉饮食传统相关，面馆密集分布，让它成为城市日常节奏的一部分。",
      recommendedSeason: "四季皆宜，秋冬清晨最暖身",
      ingredients: ["碱面", "牛肉", "牛油辣椒", "香料"],
      imageKeywords: ["襄阳牛肉面", "Xiangyang beef noodles"]
    },
    {
      id: "hubei-xiangyang-huangjiu",
      name: "襄阳黄酒",
      englishName: "Xiangyang Rice Wine",
      category: "酒饮",
      taste: "米香柔和、微甜醇润、酒香温和",
      profile: "以糯米等谷物发酵而成，酒体温润，常与牛肉面、卤菜或家常小菜搭配，是襄阳餐桌和早市文化中独特的饮品",
      history: "襄阳黄酒历史悠久，民间自酿和作坊生产并存，既用于节庆待客，也融入城市早餐和地方餐饮习惯。",
      recommendedSeason: "秋冬温饮最佳，四季佐餐皆可",
      ingredients: ["糯米", "酒曲", "清水", "谷物"],
      imageKeywords: ["襄阳黄酒", "Xiangyang rice wine"]
    },
    {
      id: "hubei-xiangyang-yicheng-daxia",
      name: "宜城大虾",
      englishName: "Yicheng Spicy Crayfish",
      category: "河鲜",
      taste: "麻辣鲜香、虾肉紧实、汤汁浓郁",
      profile: "以小龙虾配辣椒、花椒、香料和酱料烧制，口味浓烈，适合多人围坐分享，是襄阳夏季夜宵和聚餐中的明星菜",
      history: "宜城大虾伴随湖北小龙虾养殖和夜宵经济兴起，逐渐从地方排档走向城市餐馆，形成鲜辣热闹的消费场景。",
      recommendedSeason: "夏季最佳，小龙虾肥美时最受欢迎",
      ingredients: ["小龙虾", "辣椒", "花椒", "香料"],
      imageKeywords: ["宜城大虾", "Yicheng spicy crayfish"]
    },
    {
      id: "hubei-xiangyang-chanti",
      name: "襄阳缠蹄",
      englishName: "Xiangyang Chanti Pork Trotter Roll",
      category: "卤味",
      taste: "肉香紧实、咸鲜微辣、胶质丰富",
      profile: "以猪蹄或猪腿肉经腌制、捆扎、卤煮后切片，肉皮筋糯，香料味深入，是襄阳传统冷盘和下酒菜之一",
      history: "襄阳缠蹄体现地方腌卤与年节备菜传统，过去常在节庆宴席和待客餐桌上出现，讲究手工整理和卤香层次。",
      recommendedSeason: "秋冬和春节前后最佳",
      ingredients: ["猪蹄", "香料", "酱油", "辣椒"],
      imageKeywords: ["襄阳缠蹄", "Xiangyang chanti pork trotter roll"]
    },
    {
      id: "hubei-xiangyang-kongmingcai",
      name: "孔明菜",
      englishName: "Kongming Pickled Vegetables",
      category: "酱腌菜",
      taste: "咸香脆爽、微酸开胃、下饭耐嚼",
      profile: "以芥菜、萝卜或本地蔬菜腌制而成，口感脆韧，可凉拌、炒肉或配面，是襄阳家常餐桌上常见的佐餐小菜",
      history: "孔明菜借诸葛亮文化意象而得名，实质上承载了襄阳民间腌菜保存蔬菜、调剂主食的饮食智慧。",
      recommendedSeason: "秋冬腌制后最佳，四季佐餐皆宜",
      ingredients: ["芥菜", "萝卜", "盐", "辣椒"],
      imageKeywords: ["襄阳孔明菜", "Kongming pickled vegetables"]
    }
  ]),
  makeCity("hubei-ezhou", "鄂州市", [
    {
      id: "hubei-ezhou-wuchangyu",
      name: "鄂州武昌鱼",
      englishName: "Ezhou Wuchang Bream",
      category: "河鲜",
      taste: "鱼肉细嫩、鲜甜清淡、油润适口",
      profile: "以梁子湖及周边水域鱼鲜为基础，常用清蒸或红烧做法，突出武昌鱼肉质细嫩和湖鲜本味，是鄂州餐桌的重要名片",
      history: "鄂州与武昌鱼渊源深厚，湖泊水产和地方餐馆共同推动这道鱼鲜名菜传播，成为游客了解鄂州的经典入口。",
      recommendedSeason: "春秋最佳，湖鱼肥嫩时更鲜",
      ingredients: ["武昌鱼", "姜", "葱", "蒸鱼豉油"],
      imageKeywords: ["鄂州武昌鱼", "Ezhou Wuchang bream"]
    },
    {
      id: "hubei-ezhou-liangzihu-dazhaxie",
      name: "梁子湖大闸蟹",
      englishName: "Liangzi Lake Hairy Crab",
      category: "湖鲜",
      taste: "蟹肉鲜甜、蟹黄丰腴、清蒸香浓",
      profile: "以梁子湖水域大闸蟹为主角，清蒸后蘸姜醋食用，蟹黄和蟹膏饱满，是鄂州秋季湖鲜宴中的重要食材",
      history: "梁子湖水质和水草资源适合蟹类生长，大闸蟹逐渐成为当地农渔特产和秋季旅游餐饮的代表。",
      recommendedSeason: "秋季最佳，农历九十月最常见",
      ingredients: ["大闸蟹", "姜", "香醋", "黄酒"],
      imageKeywords: ["梁子湖大闸蟹", "Liangzi Lake hairy crab"]
    },
    {
      id: "hubei-ezhou-dongpo-bing",
      name: "东坡饼",
      englishName: "Dongpo Pastry",
      category: "面点",
      taste: "外酥内软、葱香油润、咸香适口",
      profile: "以面粉制皮，层层抹油烙制或烘烤，饼香酥松，常与东坡文化和地方茶食联系在一起，是鄂州传统点心之一",
      history: "东坡饼借苏东坡文化影响而流传，地方点心铺和家庭做法不断延续，让它兼具文化故事和日常小吃属性。",
      recommendedSeason: "四季皆宜，春秋佐茶更适合",
      ingredients: ["面粉", "葱花", "猪油", "芝麻"],
      imageKeywords: ["鄂州东坡饼", "Dongpo pastry"]
    },
    {
      id: "hubei-ezhou-echeng-yuyuan",
      name: "鄂城鱼圆",
      englishName: "Echeng Fish Balls",
      category: "鱼糜制品",
      taste: "细嫩弹滑、鱼香清鲜、汤味柔和",
      profile: "以鲜鱼剔骨取肉打成鱼糜，制成圆子后入汤或入火锅，口感细腻弹滑，是鄂州湖鲜加工和宴席菜的重要代表",
      history: "鄂城鱼圆与湖区鱼产丰富和民间宴席有关，鱼圆便于分享，也象征圆满团聚，在年节和婚宴中很常见。",
      recommendedSeason: "冬春最佳，年节宴席最常见",
      ingredients: ["鲜鱼肉", "淀粉", "蛋清", "姜汁"],
      imageKeywords: ["鄂城鱼圆", "Echeng fish balls"]
    },
    {
      id: "hubei-ezhou-lianou-paigutang",
      name: "莲藕排骨汤",
      englishName: "Lotus Root Pork Rib Soup",
      category: "汤羹",
      taste: "藕香粉糯、汤鲜肉酥、滋味清润",
      profile: "以湖北莲藕和排骨慢炖成汤，藕块吸足肉香，汤汁清甜，是鄂州家庭餐桌和湖区农家菜中常见的暖胃汤品",
      history: "鄂州湖泊湿地盛产莲藕，莲藕煨汤是湖北家庭饮食传统的重要部分，家常做法在一代代厨房中延续。",
      recommendedSeason: "秋冬最佳，新藕上市时最香",
      ingredients: ["莲藕", "排骨", "姜", "胡椒"],
      imageKeywords: ["鄂州莲藕排骨汤", "lotus root pork rib soup"]
    }
  ]),
  makeCity("hubei-jingmen", "荆门市", [
    {
      id: "hubei-jingmen-zhongxiang-panlongcai",
      name: "钟祥蟠龙菜",
      englishName: "Zhongxiang Panlong Dish",
      category: "名菜",
      taste: "肉香细腻、软嫩鲜香、形态雅致",
      profile: "以鱼肉、猪肉、鸡蛋等制成卷状蒸菜，切片后形似盘龙，口感细软，是钟祥宴席和年节餐桌上极具代表性的传统菜",
      history: "钟祥蟠龙菜与明代王府饮食传说和民间宴席传统相关，经过长期传播成为荆门最有文化辨识度的地方名菜。",
      recommendedSeason: "春节和宴席季最佳，四季待客皆可",
      ingredients: ["鱼肉", "猪肉", "鸡蛋", "淀粉"],
      imageKeywords: ["钟祥蟠龙菜", "Zhongxiang Panlong dish"]
    },
    {
      id: "hubei-jingmen-aizi-xianbing",
      name: "荆门矮子馅饼",
      englishName: "Jingmen Aizi Stuffed Pastry",
      category: "糕点",
      taste: "酥皮松香、馅料甜润、层次细密",
      profile: "以酥皮包入豆沙、芝麻、桂花或肉松等馅料，个头小巧，外皮酥松，是荆门知名点心和伴手礼",
      history: "矮子馅饼因地方糕点品牌和手工酥饼技艺而传播，适合带走分享，也承载了城市街头排队买点心的记忆。",
      recommendedSeason: "四季皆宜，节庆伴手礼更常见",
      ingredients: ["面粉", "豆沙", "芝麻", "白糖"],
      imageKeywords: ["荆门矮子馅饼", "Jingmen Aizi stuffed pastry"]
    },
    {
      id: "hubei-jingmen-jingshan-qiaomi-yan",
      name: "京山桥米宴",
      englishName: "Jingshan Qiaomi Rice Banquet",
      category: "特产宴",
      taste: "米香清雅、口感软糯、搭配丰富",
      profile: "以京山桥米为核心，搭配米饭、米糕、米酒和本地菜肴，突出优质稻米香气，是荆门农产特色与宴席结合的代表",
      history: "京山桥米是湖北知名稻米特产，长期服务家庭主食和节庆宴席，现代餐饮将其延伸为主题米宴。",
      recommendedSeason: "秋季新米上市时最佳",
      ingredients: ["京山桥米", "米酒", "蔬菜", "禽肉"],
      imageKeywords: ["京山桥米宴", "Jingshan qiaomi rice banquet"]
    },
    {
      id: "hubei-jingmen-zhanghe-yuyan",
      name: "漳河鱼宴",
      englishName: "Zhanghe Fish Banquet",
      category: "鱼宴",
      taste: "鱼鲜多样、汤菜兼备、清鲜丰盛",
      profile: "以漳河水库鱼鲜为主，组合清蒸鱼、红烧鱼、鱼汤、鱼丸等多种做法，展现荆门湖库鱼产的鲜美",
      history: "漳河水库带动周边渔家餐饮和休闲旅游，鱼宴从渔民家常发展为游客品尝本地水鲜的固定形式。",
      recommendedSeason: "春秋最佳，周末出游时常见",
      ingredients: ["草鱼", "鲢鱼", "姜", "葱"],
      imageKeywords: ["漳河鱼宴", "Zhanghe fish banquet"]
    },
    {
      id: "hubei-jingmen-shayang-changhu-yugao",
      name: "沙洋长湖鱼糕",
      englishName: "Shayang Changhu Fish Cake",
      category: "鱼糜制品",
      taste: "细嫩绵软、鱼香清雅、入口鲜滑",
      profile: "以长湖鲜鱼制成鱼糜，配蛋清和淀粉蒸制成糕，切片后可入汤、蒸食或炒菜，是湖区宴席常见菜",
      history: "沙洋长湖鱼糕承接江汉平原鱼米之乡的鱼糜加工传统，年节备鱼糕象征富足和团圆。",
      recommendedSeason: "冬春最佳，春节前后最常见",
      ingredients: ["鲜鱼肉", "鸡蛋", "淀粉", "姜汁"],
      imageKeywords: ["沙洋长湖鱼糕", "Shayang Changhu fish cake"]
    }
  ]),
  makeCity("hubei-xiaogan", "孝感市", [
    {
      id: "hubei-xiaogan-mijiu",
      name: "孝感米酒",
      englishName: "Xiaogan Rice Wine",
      category: "酒酿",
      taste: "米香清甜、酒味柔和、入口绵润",
      profile: "以糯米发酵制成，酒液乳白清甜，可直接饮用，也常加入汤圆、鸡蛋或桂花，是孝感最具知名度的传统食品",
      history: "孝感米酒与当地糯米种植、民间酿造和节庆待客传统密不可分，老字号和家庭作坊共同保持了这种甜酒酿风味。",
      recommendedSeason: "四季皆宜，冬季温热食用更舒服",
      ingredients: ["糯米", "酒曲", "清水", "桂花"],
      imageKeywords: ["孝感米酒", "Xiaogan rice wine"]
    },
    {
      id: "hubei-xiaogan-matang",
      name: "孝感麻糖",
      englishName: "Xiaogan Sesame Candy",
      category: "甜点",
      taste: "香甜酥脆、芝麻浓香、甜而不腻",
      profile: "以芝麻、麦芽糖和糯米等制成，薄片酥脆，入口有芝麻香和糖香，是孝感传统糕点和节庆伴手礼",
      history: "孝感麻糖历史悠久，常与米酒并称地方名产，过去多在年节馈赠和婚庆场景中出现，后来成为游客喜爱的特产。",
      recommendedSeason: "秋冬和春节前后最佳",
      ingredients: ["芝麻", "麦芽糖", "糯米", "白糖"],
      imageKeywords: ["孝感麻糖", "Xiaogan sesame candy"]
    },
    {
      id: "hubei-xiaogan-yunmeng-yumian",
      name: "云梦鱼面",
      englishName: "Yunmeng Fish Noodles",
      category: "鱼糜制品",
      taste: "鱼香清鲜、面体柔韧、汤味淡雅",
      profile: "以鲜鱼肉和淀粉制成面状食材，可煮汤、炒食或凉拌，兼具鱼肉鲜味和面条形态，是云梦传统加工食品",
      history: "云梦鱼面依托湖区鱼产和民间保存鱼肉的智慧形成，便于储存和烹调，也常出现在节庆和待客餐桌上。",
      recommendedSeason: "四季皆宜，冬春煮汤最常见",
      ingredients: ["鲜鱼肉", "淀粉", "蛋清", "姜汁"],
      imageKeywords: ["云梦鱼面", "Yunmeng fish noodles"]
    },
    {
      id: "hubei-xiaogan-yingcheng-ciba",
      name: "应城糍粑",
      englishName: "Yingcheng Ciba Rice Cake",
      category: "米食",
      taste: "软糯香甜、米香突出、口感扎实",
      profile: "以糯米蒸熟后捶打成团，可煎、烤、蘸糖或入汤，体现孝感民间年节米食传统，是家常又有仪式感的小吃",
      history: "应城糍粑常在腊月和春节前后制作，亲友共同捶打糯米象征团圆，也满足冬季储备和节庆待客需要。",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["糯米", "芝麻", "白糖", "黄豆粉"],
      imageKeywords: ["应城糍粑", "Yingcheng ciba rice cake"]
    },
    {
      id: "hubei-xiaogan-hanchuan-heyue",
      name: "汉川荷月",
      englishName: "Hanchuan Lotus Moon Pastry",
      category: "糕点",
      taste: "莲香清甜、糕体细腻、甜润柔和",
      profile: "常以莲子、莲蓉或湖区莲藕元素制作糕点，造型雅致，适合作为茶点和节礼，体现汉川水乡莲文化",
      history: "汉川湖泊湿地和莲藕种植丰富，荷月类糕点把水乡物产与节令礼俗结合，逐渐形成地方化的甜点表达。",
      recommendedSeason: "夏秋最佳，荷莲主题最应景",
      ingredients: ["莲子", "莲蓉", "面粉", "白糖"],
      imageKeywords: ["汉川荷月", "Hanchuan lotus moon pastry"]
    }
  ]),
  makeCity("hubei-jingzhou", "荆州市", [
    {
      id: "hubei-jingzhou-yugao",
      name: "荆州鱼糕",
      englishName: "Jingzhou Fish Cake",
      category: "鱼糜制品",
      taste: "洁白细嫩、鱼香柔和、入口弹滑",
      profile: "以鲜鱼肉打浆，加蛋清和淀粉蒸制成糕，色白质嫩，可切片入汤或蒸食，是荆州宴席和年节餐桌上重要的传统菜",
      history: "荆州鱼糕与楚地鱼米之乡和宴席文化紧密相关，年节备鱼糕象征年年有余，也是本地人待客的经典菜品。",
      recommendedSeason: "冬春最佳，春节前后最有仪式感",
      ingredients: ["鲜鱼肉", "鸡蛋", "淀粉", "姜汁"],
      imageKeywords: ["荆州鱼糕", "Jingzhou fish cake"]
    },
    {
      id: "hubei-jingzhou-gongan-guokui",
      name: "公安锅盔",
      englishName: "Gongan Guokui Flatbread",
      category: "面点",
      taste: "饼皮焦香、内馅咸鲜、酥脆耐嚼",
      profile: "以面团包入肉馅或葱油馅，贴炉烘烤至外皮酥脆，饼香浓烈，是公安和荆州一带街头常见的面点小吃",
      history: "公安锅盔承袭湖北锅盔烤饼传统，便携耐饱，适合赶集、上学和路途食用，逐渐成为地方小吃名片。",
      recommendedSeason: "四季皆宜，刚出炉时最佳",
      ingredients: ["面粉", "猪肉", "葱花", "芝麻"],
      imageKeywords: ["公安锅盔", "Gongan guokui flatbread"]
    },
    {
      id: "hubei-jingzhou-honghu-lianoutang",
      name: "洪湖莲藕汤",
      englishName: "Honghu Lotus Root Soup",
      category: "汤羹",
      taste: "藕香粉糯、汤汁清甜、滋味温润",
      profile: "以洪湖莲藕配排骨、筒骨或鸡肉煨炖，莲藕粉糯带丝，汤味清甜厚实，是荆州水乡餐桌上的代表汤品",
      history: "洪湖盛产莲藕，藕汤是水乡家庭和农家菜馆最常见的待客菜，体现江汉平原以湖养人的饮食传统。",
      recommendedSeason: "秋冬最佳，新藕上市时最香",
      ingredients: ["洪湖莲藕", "排骨", "姜", "胡椒"],
      imageKeywords: ["洪湖莲藕汤", "Honghu lotus root soup"]
    },
    {
      id: "hubei-jingzhou-zaotangmian",
      name: "荆州早堂面",
      englishName: "Jingzhou Zaotang Noodles",
      category: "面食",
      taste: "汤鲜油润、面条爽滑、码子丰盛",
      profile: "以高汤、碱面和多样浇头组成，常见鳝鱼、牛肉或杂酱风味，是荆州传统早餐中很有分量的一碗面",
      history: "早堂面与荆州早市和码头商贸生活有关，清晨一碗热面既补充体力，也成为老城居民习惯性的味觉仪式。",
      recommendedSeason: "四季皆宜，清晨食用最地道",
      ingredients: ["碱面", "高汤", "牛肉", "葱花"],
      imageKeywords: ["荆州早堂面", "Jingzhou zaotang noodles"]
    },
    {
      id: "hubei-jingzhou-songzi-ji",
      name: "松滋鸡",
      englishName: "Songzi Chicken Hot Pot",
      category: "火锅",
      taste: "香辣浓郁、鸡肉紧实、汤汁下饭",
      profile: "以鸡块配辣椒、香料和酱料烧制成锅，常加入土豆、千张或蔬菜，口味热烈，是松滋和荆州夜宵聚餐的代表菜",
      history: "松滋鸡由地方家常烧鸡和餐馆火锅化做法发展而来，适合多人围坐分享，带有鲜明的江汉平原餐饮烟火气。",
      recommendedSeason: "秋冬最佳，夜宵聚餐四季皆宜",
      ingredients: ["土鸡", "辣椒", "香料", "土豆"],
      imageKeywords: ["松滋鸡", "Songzi chicken hot pot"]
    }
  ]),
  makeCity("hubei-huanggang", "黄冈市", [
    {
      id: "hubei-huanggang-dongpo-rou",
      name: "东坡肉",
      englishName: "Dongpo Pork",
      category: "名菜",
      taste: "肥而不腻、酱香甜润、入口软糯",
      profile: "以五花肉慢火焖烧，酱色红亮，肉皮软糯，甜咸平衡，是黄州东坡文化影响下极具代表性的传统菜",
      history: "苏东坡谪居黄州期间留下深厚文化印记，东坡肉借文人故事、地方宴饮和餐馆传播成为黄冈经典名菜。",
      recommendedSeason: "秋冬最佳，宴席和家宴更常见",
      ingredients: ["五花肉", "酱油", "黄酒", "冰糖"],
      imageKeywords: ["黄冈东坡肉", "Dongpo pork"]
    },
    {
      id: "hubei-huanggang-huangzhou-shaomei",
      name: "黄州烧梅",
      englishName: "Huangzhou Shaomei",
      category: "面点",
      taste: "皮薄馅香、糯米软润、咸鲜适口",
      profile: "以薄皮包入糯米、肉丁、香菇等馅料，上部开口如花，蒸熟后香气浓郁，是黄州传统早点和茶点",
      history: "黄州烧梅受湖北烧麦类面点和地方早点文化影响，老城小吃铺长期供应，使其成为当地人熟悉的早茶味道。",
      recommendedSeason: "四季皆宜，春秋早餐最舒服",
      ingredients: ["面皮", "糯米", "猪肉", "香菇"],
      imageKeywords: ["黄州烧梅", "Huangzhou shaomei"]
    },
    {
      id: "hubei-huanggang-luotian-banli-dunji",
      name: "罗田板栗炖鸡",
      englishName: "Luotian Chestnut Chicken Stew",
      category: "炖菜",
      taste: "栗香甜糯、鸡肉鲜香、汤汁醇厚",
      profile: "以罗田板栗和土鸡同炖，板栗吸收鸡汤后粉甜绵软，鸡肉带坚果香，是大别山物产与家常炖菜结合的代表",
      history: "罗田板栗久负盛名，山区家庭常把秋季新栗与土鸡合炖待客，形成兼具季节感和地方特产属性的菜品。",
      recommendedSeason: "秋冬最佳，新栗上市时最香",
      ingredients: ["罗田板栗", "土鸡", "姜", "葱"],
      imageKeywords: ["罗田板栗炖鸡", "Luotian chestnut chicken stew"]
    },
    {
      id: "hubei-huanggang-wuxue-sutang",
      name: "武穴酥糖",
      englishName: "Wuxue Crisp Candy",
      category: "甜点",
      taste: "酥脆香甜、入口化渣、芝麻坚果香",
      profile: "以芝麻、花生、麦芽糖等制成，质地酥松，甜香明显，是武穴传统糕点和节庆伴手礼中的经典食品",
      history: "武穴酥糖依托地方糕点作坊和节礼市场流传，过去常在春节和婚庆中出现，象征甜蜜和富足。",
      recommendedSeason: "秋冬和春节前后最佳",
      ingredients: ["芝麻", "花生", "麦芽糖", "白糖"],
      imageKeywords: ["武穴酥糖", "Wuxue crisp candy"]
    },
    {
      id: "hubei-huanggang-qichun-aicao-ba",
      name: "蕲春艾草粑",
      englishName: "Qichun Mugwort Rice Cake",
      category: "米食",
      taste: "艾香清新、软糯微甜、草木气息明显",
      profile: "以艾草汁和糯米粉制成粑粑，可包豆沙、芝麻或咸馅，绿色清香，是蕲春节令饮食和药食文化的体现",
      history: "蕲春有李时珍故里和本草文化背景，艾草入食既与清明节令相关，也承载民间祈福和养生观念。",
      recommendedSeason: "春季清明前后最佳",
      ingredients: ["艾草", "糯米粉", "豆沙", "芝麻"],
      imageKeywords: ["蕲春艾草粑", "Qichun mugwort rice cake"]
    }
  ]),
  makeCity("hubei-xianning", "咸宁市", [
    {
      id: "hubei-xianning-jiayu-yuyuan",
      name: "嘉鱼鱼圆",
      englishName: "Jiayu Fish Balls",
      category: "鱼糜制品",
      taste: "鱼香细腻、弹滑爽口、汤味清鲜",
      profile: "以嘉鱼一带淡水鱼取肉打浆制成圆子，可入清汤、火锅或宴席拼盘，口感细嫩，是咸宁湖区鱼鲜加工代表",
      history: "嘉鱼鱼圆依托长江和湖泊鱼产，民间年节常制作鱼圆寓意团圆，逐渐成为地方宴席不可缺少的菜品。",
      recommendedSeason: "冬春最佳，年节宴席最常见",
      ingredients: ["鲜鱼肉", "蛋清", "淀粉", "姜汁"],
      imageKeywords: ["嘉鱼鱼圆", "Jiayu fish balls"]
    },
    {
      id: "hubei-xianning-tongshan-baotuo",
      name: "通山包坨",
      englishName: "Tongshan Baotuo Dumplings",
      category: "米食",
      taste: "外皮软糯、馅料咸香、乡土味浓",
      profile: "以薯粉、米粉或面皮包入肉丁、豆干、笋干等馅料制成，蒸煮后口感厚实，是通山民间节庆和家常小吃",
      history: "通山包坨源于山区家庭利用本地粮薯和腌菜制馅的传统，逢年过节一家人包制，带有浓厚团聚意味。",
      recommendedSeason: "冬季和春节前后最佳",
      ingredients: ["薯粉", "猪肉", "豆干", "笋干"],
      imageKeywords: ["通山包坨", "Tongshan baotuo dumplings"]
    },
    {
      id: "hubei-xianning-chibi-yugao",
      name: "赤壁鱼糕",
      englishName: "Chibi Fish Cake",
      category: "鱼糜制品",
      taste: "白嫩鲜滑、鱼香温和、口感绵软",
      profile: "以鲜鱼肉打成鱼糜蒸制成糕，切片后可炖汤或摆盘，色泽洁白，体现赤壁水乡宴席的精细鱼鲜做法",
      history: "赤壁鱼糕延续湖北鱼糕传统，利用湖江鱼产和年节备菜习惯，常在婚宴、家宴和春节餐桌出现。",
      recommendedSeason: "冬春最佳，节庆宴席最应景",
      ingredients: ["鲜鱼肉", "鸡蛋", "淀粉", "姜汁"],
      imageKeywords: ["赤壁鱼糕", "Chibi fish cake"]
    },
    {
      id: "hubei-xianning-guihua-gao",
      name: "桂花糕",
      englishName: "Xianning Osmanthus Cake",
      category: "甜点",
      taste: "桂香清雅、糕体柔软、甜润不腻",
      profile: "以糯米粉、米粉、糖和桂花制成，清香细腻，常作为茶点和伴手礼，契合咸宁桂花之乡的城市气质",
      history: "咸宁桂花资源丰富，桂花入糕、入酒和入茶都很常见，桂花糕把城市花香转化为日常可品尝的甜点。",
      recommendedSeason: "秋季桂花开放时最佳",
      ingredients: ["桂花", "糯米粉", "米粉", "白糖"],
      imageKeywords: ["咸宁桂花糕", "Xianning osmanthus cake"]
    },
    {
      id: "hubei-xianning-hesheng-jitang",
      name: "咸宁贺胜鸡汤",
      englishName: "Hesheng Chicken Soup",
      category: "汤羹",
      taste: "汤清味鲜、鸡肉细嫩、滋味温补",
      profile: "以土鸡慢炖成清汤，可加入菌菇、药材或本地蔬菜，汤味鲜而不腻，是咸宁贺胜一带有名的滋补汤品",
      history: "贺胜鸡汤依托乡镇餐馆和家常煨汤传统流传，强调土鸡食材和耐心火候，也常与温泉休闲和乡村餐饮相联系。",
      recommendedSeason: "秋冬最佳，温泉出游后尤受欢迎",
      ingredients: ["土鸡", "姜", "菌菇", "枸杞"],
      imageKeywords: ["咸宁贺胜鸡汤", "Hesheng chicken soup"]
    }
  ]),
  makeCity("hubei-suizhou", "随州市", [
    {
      id: "hubei-suizhou-paopaoqing",
      name: "随州泡泡青",
      englishName: "Suizhou Paopaoqing Greens",
      category: "蔬菜特产",
      taste: "清甜脆嫩、菜香明显、微带回甘",
      profile: "以随州特色青菜入菜，可清炒、做汤或搭配肉类，叶片肥厚脆嫩，是当地冬春季很有代表性的时蔬",
      history: "随州泡泡青因地方品种和冬季蔬菜种植而出名，家常清炒最能体现本味，也成为城市农产品品牌之一。",
      recommendedSeason: "冬春最佳，霜后风味更甜",
      ingredients: ["泡泡青", "蒜", "猪油", "盐"],
      imageKeywords: ["随州泡泡青", "Suizhou paopaoqing greens"]
    },
    {
      id: "hubei-suizhou-guangshui-huarou",
      name: "广水滑肉",
      englishName: "Guangshui Slippery Pork",
      category: "家常菜",
      taste: "肉片滑嫩、汤汁鲜香、口感柔和",
      profile: "以猪肉片裹淀粉后汆煮或烩制，肉质嫩滑，汤底可清可酸辣，是广水民间宴席和家庭餐桌常见菜",
      history: "广水滑肉体现湖北民间以淀粉处理肉片的烹饪智慧，既能保持肉嫩，也适合多人共享，常在年节席面出现。",
      recommendedSeason: "四季皆宜，秋冬热汤版本更暖",
      ingredients: ["猪肉", "红薯淀粉", "青菜", "姜"],
      imageKeywords: ["广水滑肉", "Guangshui slippery pork"]
    },
    {
      id: "hubei-suizhou-xianggu-dunji",
      name: "随州香菇炖鸡",
      englishName: "Suizhou Mushroom Chicken Stew",
      category: "炖菜",
      taste: "菇香浓郁、鸡肉鲜嫩、汤汁醇厚",
      profile: "以随州香菇和土鸡慢炖，干菇香气深入汤中，鸡肉吸足菌香，是随州山珍物产与家常煨炖结合的代表",
      history: "随州香菇产业基础深厚，香菇炖鸡从农家待客菜发展为餐馆招牌，体现本地山货和禽肉的经典搭配。",
      recommendedSeason: "秋冬最佳，干香菇炖汤最香",
      ingredients: ["随州香菇", "土鸡", "姜", "葱"],
      imageKeywords: ["随州香菇炖鸡", "Suizhou mushroom chicken stew"]
    },
    {
      id: "hubei-suizhou-lishan-furu",
      name: "厉山腐乳",
      englishName: "Lishan Fermented Bean Curd",
      category: "酱腌菜",
      taste: "咸香醇厚、豆香发酵、细腻下饭",
      profile: "以豆腐经霉制、腌制和发酵而成，质地细滑，咸鲜浓郁，可佐粥、配饭或入菜，是随州传统豆制品风味",
      history: "厉山腐乳与当地豆腐作坊和家庭腌制传统相关，发酵技艺让普通豆腐转化为耐储存、味道浓郁的佐餐食品。",
      recommendedSeason: "四季皆宜，秋冬配粥更适合",
      ingredients: ["豆腐", "盐", "辣椒", "酒曲"],
      imageKeywords: ["厉山腐乳", "Lishan fermented bean curd"]
    },
    {
      id: "hubei-suizhou-guaizifan",
      name: "随州拐子饭",
      englishName: "Suizhou Pork Trotter Rice",
      category: "主食",
      taste: "猪蹄软糯、酱香浓郁、米饭油润",
      profile: "以卤猪蹄或猪拐子配米饭、卤汁和小菜，肉皮胶质丰富，米饭吸收酱香，是随州街头和小馆很受欢迎的实在餐食",
      history: "拐子饭来自地方卤味和快餐化主食结合，适合午餐和夜宵，体现随州人对卤香、米饭和饱足感的偏爱。",
      recommendedSeason: "四季皆宜，秋冬热食更满足",
      ingredients: ["猪蹄", "米饭", "卤汁", "青菜"],
      imageKeywords: ["随州拐子饭", "Suizhou pork trotter rice"]
    }
  ]),
  makeCity("hubei-enshi", "恩施土家族苗族自治州", [
    {
      id: "hubei-enshi-tujia-larou",
      name: "土家腊肉",
      englishName: "Tujia Smoked Bacon",
      category: "腊味",
      taste: "烟熏浓香、咸鲜醇厚、肥瘦有嚼劲",
      profile: "以猪肉经腌制、晾挂和柴火烟熏而成，可炒蒜苗、炖土豆或蒸食，是恩施土家族家庭年节储肉和待客的重要风味",
      history: "土家腊肉与鄂西山地冬季储藏、柴火灶和年猪习俗紧密相连，烟熏香气承载着山寨生活和节庆记忆。",
      recommendedSeason: "冬春最佳，春节前后最有氛围",
      ingredients: ["猪肉", "食盐", "花椒", "柴火烟熏"],
      imageKeywords: ["恩施土家腊肉", "Tujia smoked bacon"]
    },
    {
      id: "hubei-enshi-hezha",
      name: "合渣",
      englishName: "Enshi Hezha Soybean Soup",
      category: "豆制品",
      taste: "豆香清淡、酸鲜开胃、口感朴实",
      profile: "以黄豆磨浆后连渣煮制，加入青菜或酸菜，既像汤又像菜，味道清爽，是恩施土家族家常餐桌中很有代表性的食品",
      history: "合渣体现山区人家勤俭利用黄豆的传统，豆浆和豆渣不分离，保留营养和豆香，也常出现在农家待客餐中。",
      recommendedSeason: "四季皆宜，夏季酸爽版本更开胃",
      ingredients: ["黄豆", "青菜", "酸菜", "清水"],
      imageKeywords: ["恩施合渣", "Enshi hezha soybean soup"]
    },
    {
      id: "hubei-enshi-kang-tudou",
      name: "恩施炕土豆",
      englishName: "Enshi Kang Potatoes",
      category: "小吃",
      taste: "外焦内糯、香辣咸鲜、土豆香足",
      profile: "以小土豆先煮后炕煎，表皮焦香，撒辣椒面、葱花和折耳根等调味，是恩施街头小吃和景区摊点的高人气风味",
      history: "炕土豆来自鄂西山区土豆主食和炕煎技法，做法简单但火候关键，随着旅游传播成为恩施小吃代表。",
      recommendedSeason: "四季皆宜，秋冬热食最香",
      ingredients: ["小土豆", "辣椒面", "葱花", "折耳根"],
      imageKeywords: ["恩施炕土豆", "Enshi kang potatoes"]
    },
    {
      id: "hubei-enshi-lichuan-chuncai",
      name: "利川莼菜",
      englishName: "Lichuan Water Shield",
      category: "山珍水菜",
      taste: "滑嫩清鲜、汤味淡雅、口感独特",
      profile: "以利川高山水域莼菜入汤或凉拌，叶芽外有天然胶质，入口滑润清鲜，是恩施高山生态食材的代表",
      history: "利川莼菜依赖清洁冷凉水域生长，历来被视为珍贵水生蔬菜，餐馆常用它表达高山物产和清雅风味。",
      recommendedSeason: "春夏最佳，鲜嫩采摘期最适合",
      ingredients: ["莼菜", "鸡汤", "盐", "姜丝"],
      imageKeywords: ["利川莼菜", "Lichuan water shield"]
    },
    {
      id: "hubei-enshi-baiyang-dougan",
      name: "柏杨豆干",
      englishName: "Baiyang Dried Tofu",
      category: "豆制品",
      taste: "豆香浓郁、韧中带嫩、咸香耐嚼",
      profile: "以黄豆制成豆干后卤制或烘干，质地紧实，适合凉拌、炒菜或直接佐餐，是恩施利川柏杨一带有名的地方特产",
      history: "柏杨豆干与山区豆制品作坊和集市贸易有关，耐保存、便携带，长期作为本地人走亲访友和游客购买的伴手礼。",
      recommendedSeason: "四季皆宜，春秋出游携带更方便",
      ingredients: ["黄豆", "卤水", "香料", "食盐"],
      imageKeywords: ["柏杨豆干", "Baiyang dried tofu"]
    }
  ], "自治州")
]
