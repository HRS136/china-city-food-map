import type { CityFood, Food } from "../types"

const provinceId = "neimenggu"

function inferEnglishName(food: Food) {
  return food.englishName ?? food.imageKeywords.find((keyword) => /[A-Za-z]/.test(keyword)) ?? food.name
}

function completeIntro(cityName: string, food: Food) {
  const intro = food.intro.trim()

  if (intro.length >= 200) {
    return intro
  }

  return `${intro}在${cityName}的饮食文化中，它常与草原牧业、奶食传统、杂粮面食、边贸往来或地方集市生活联系在一起。内蒙古地域辽阔，不同城市和盟的餐桌既保留蒙古族传统饮食，也吸收农区、林区、河套平原和边境口岸的风味。品尝这道美食时，能看到当地人对肉香、奶香、麦香和朴素火候的重视，也能感受到城市日常与草原记忆之间的连接。它适合与本地奶茶、面点、肉食或时令物产一起理解，呈现出北方边疆饮食开放而厚实的层次。`
}

function completeFood(city: CityFood, food: Food): Food {
  return {
    ...food,
    englishName: inferEnglishName(food),
    cityId: food.cityId ?? city.id,
    provinceId: food.provinceId ?? provinceId,
    intro: completeIntro(city.city, food),
    ingredients: food.ingredients ?? []
  }
}

function completeCity(city: CityFood): CityFood {
  return {
    ...city,
    provinceId: city.provinceId ?? provinceId,
    foods: city.foods.map((food) => completeFood(city, food))
  }
}

const neimengguRaw: CityFood[] = [
  {
    id: "neimenggu-hohhot",
    province: "内蒙古",
    city: "呼和浩特市",
    adminType: "地级市",
    foods: [
      {
        id: "hohhot-shaomai",
        name: "呼和浩特烧麦",
        category: "面点",
        taste: "皮薄筋道、肉香浓郁、葱香明显",
        intro: "呼和浩特烧麦是青城最具辨识度的早点之一，常以烫面擀成薄皮，包入羊肉大葱馅，蒸熟后皮薄透亮、汤汁丰盈。当地人常把烧麦与砖茶或奶茶搭配，既能解腻，也能补充清晨所需热量。它的风味不同于南方烧卖，重点在羊肉鲜香和面皮韧性，是呼和浩特街巷餐馆、老字号早点铺和家庭聚餐中都很常见的代表食物。",
        history: "烧麦在呼和浩特流行已久，与归化城商业往来、草原肉食习惯和北方面食技法结合有关，逐渐形成以羊肉大葱馅为核心的地方风味。",
        recommendedSeason: "四季皆宜，秋冬清晨搭配热奶茶尤其合适",
        ingredients: ["羊肉", "大葱", "面粉", "胡麻油"],
        imageKeywords: ["呼和浩特烧麦", "Hohhot shaomai"]
      },
      {
        id: "hohhot-milk-tea",
        name: "蒙古族咸奶茶",
        category: "奶制品",
        taste: "咸香醇厚、奶香突出、茶味柔和",
        intro: "蒙古族咸奶茶是呼和浩特以及内蒙古中西部日常饮食中极重要的饮品，通常用砖茶煮出茶汤，再加入鲜奶、少量盐，有些家庭还会加入炒米、黄油或奶皮子。它不只是饮料，也常承担早餐和待客的功能，入口温热醇厚，能缓和肉食和面食的厚重感。对于许多本地家庭来说，一锅奶茶连接着清晨、亲友相聚和草原生活记忆。",
        history: "咸奶茶源自蒙古族游牧生活，便于与奶制品、炒米、肉干等搭配，适应寒冷干燥气候和高能量饮食需求。",
        recommendedSeason: "秋冬最佳，春季风大时也适合热饮",
        ingredients: ["砖茶", "牛奶", "盐", "炒米"],
        imageKeywords: ["蒙古族咸奶茶", "Mongolian salty milk tea"]
      },
      {
        id: "hohhot-zhuazhou",
        name: "呼市焙子",
        category: "小吃",
        taste: "麦香浓、外酥内韧、咸香朴实",
        intro: "呼市焙子是呼和浩特街头常见的传统面食，形态有圆形、方形或长条，经过烘烤后表面微酥，内部带有韧劲和明显麦香。它可以单独当早点，也常夹入羊杂、牛肉、鸡蛋或咸菜，成为更扎实的一餐。焙子朴素耐吃，价格亲民，体现了内蒙古城市饮食中面食与肉汤、小吃结合的日常性，是许多本地人从小熟悉的味道。",
        history: "焙子与北方烤制面食传统相关，在呼和浩特长期作为大众早点和便携主食流行，逐渐发展出多种形态和夹馅吃法。",
        recommendedSeason: "四季皆宜，冬季配羊杂汤更常见",
        ingredients: ["面粉", "胡麻油", "盐", "芝麻"],
        imageKeywords: ["呼市焙子", "Hohhot baked flatbread"]
      }
    ]
  },
  {
    id: "neimenggu-baotou",
    province: "内蒙古",
    city: "包头市",
    adminType: "地级市",
    foods: [
      {
        id: "baotou-guyang-youmian",
        name: "固阳莜面",
        category: "面食",
        taste: "粗粮香、筋道、蘸汁咸鲜",
        intro: "固阳莜面是包头固阳县一带很有代表性的粗粮面食，常做成莜面窝窝、鱼鱼、拿糕等形态，蒸熟后配羊肉汤、蘑菇汤、酸菜汤或蒜醋蘸汁食用。莜麦耐寒耐旱，适合当地山地和旱作农业环境，因此莜面既是地方主食，也承载着农牧交错地带的饮食智慧。它口感筋道，麦香清晰，吃法丰富，适合搭配肉汤和凉拌菜。",
        history: "固阳地区种植莜麦历史较长，莜面在当地由家庭主食发展为餐馆招牌，反映了阴山南北粗粮饮食传统。",
        recommendedSeason: "四季皆宜，秋冬搭配羊肉汤更暖身",
        ingredients: ["莜麦面", "羊肉汤", "蘑菇", "蒜醋汁"],
        imageKeywords: ["固阳莜面", "Guyang oat noodles"]
      },
      {
        id: "baotou-damao-mutton",
        name: "达茂草原羊肉",
        category: "肉食",
        taste: "鲜嫩、脂香、原味突出",
        intro: "达茂草原羊肉是包头北部草原地区的代表性食材，常用于清炖、手抓、烤制或火锅。当地羊只在草场放牧，肉质紧实而膻味相对柔和，简单加盐炖煮即可呈现肉香。它既可以出现在牧区待客宴席中，也能进入城市餐馆的涮羊肉和羊肉锅。达茂羊肉强调食材本味，体现了包头连接工业城市与北部草原牧区的饮食特点。",
        history: "达茂旗牧业传统深厚，羊肉长期是当地牧民生活、节庆待客和城市餐饮供应的重要食材。",
        recommendedSeason: "秋冬最佳，夏季草原旅游时也常见",
        ingredients: ["草原羊肉", "盐", "葱", "花椒"],
        imageKeywords: ["达茂草原羊肉", "Damao grassland mutton"]
      },
      {
        id: "baotou-huanghe-carp",
        name: "包头黄河鲤鱼",
        category: "鱼鲜",
        taste: "鲜香、肉质细嫩、酱香浓",
        intro: "包头临近黄河，黄河鲤鱼是当地餐桌上有地域符号的河鲜菜。常见做法有红烧、糖醋、酱焖等，鱼肉细嫩，汤汁或酱汁浓厚，适合宴请和家庭聚餐。与草原肉食相比，黄河鲤鱼展现了包头沿黄河城市的另一面，既有北方浓油赤酱的做法，也讲究去腥提鲜。它让包头饮食不只停留在牛羊肉，也呈现出河套水域物产的特色。",
        history: "黄河流经包头南部，沿岸居民长期利用河鲜入菜，鲤鱼因体形大、寓意好而常用于宴席。",
        recommendedSeason: "春秋最佳，节庆宴席也常见",
        ingredients: ["黄河鲤鱼", "酱油", "葱姜蒜", "醋"],
        imageKeywords: ["包头黄河鲤鱼", "Baotou Yellow River carp"]
      }
    ]
  },
  {
    id: "neimenggu-wuhai",
    province: "内蒙古",
    city: "乌海市",
    adminType: "地级市",
    foods: [
      {
        id: "wuhai-grapes",
        name: "乌海葡萄",
        category: "特产",
        taste: "清甜多汁、果香浓郁、酸甜平衡",
        intro: "乌海葡萄是这座黄河岸边城市的重要农产品名片。当地日照充足、昼夜温差大、气候干燥，利于葡萄积累糖分和香气，因此鲜食葡萄、葡萄干、葡萄酒和葡萄汁都很有地方特色。它虽然不是传统意义上的菜肴，却与乌海现代农业、沙漠绿洲景观和沿黄旅游联系紧密。作为餐后水果或伴手礼，乌海葡萄能直接体现当地自然条件对食物风味的塑造。",
        history: "乌海葡萄产业依托黄河灌溉、沙地光照和现代种植技术发展，逐渐成为当地特色农业和旅游消费的重要组成。",
        recommendedSeason: "夏末秋初最佳",
        ingredients: ["葡萄", "阳光玫瑰葡萄", "红提", "葡萄汁"],
        imageKeywords: ["乌海葡萄", "Wuhai grapes"]
      },
      {
        id: "wuhai-huanghe-fish-feast",
        name: "乌海黄河鱼宴",
        category: "鱼鲜",
        taste: "鲜美、汤味醇厚、做法多样",
        intro: "乌海黄河鱼宴以黄河沿岸水产为基础，常见菜式包括炖鱼、红烧鱼、鱼汤和酱焖鱼等。乌海处在黄河与沙漠、矿业城市和葡萄产区交汇的位置，鱼宴因此带有很强的地域识别度。餐桌上既能吃到河鲜的细嫩，也能感受到西北菜偏浓郁、重火候的调味方式。它适合家庭聚会和游客体验，是乌海区别于纯草原城市的一类代表性风味。",
        history: "黄河鱼类长期是沿岸居民补充蛋白质的重要来源，随着乌海城市旅游发展，组合式鱼宴成为地方餐馆常见招牌。",
        recommendedSeason: "春秋最佳",
        ingredients: ["黄河鱼", "豆腐", "葱姜蒜", "干辣椒"],
        imageKeywords: ["乌海黄河鱼宴", "Wuhai Yellow River fish feast"]
      },
      {
        id: "wuhai-shacong-eggs",
        name: "沙葱炒鸡蛋",
        category: "小吃",
        taste: "清香、蛋香柔和、微辛开胃",
        intro: "沙葱炒鸡蛋是内蒙古西部常见的家常风味，在乌海及周边地区也很受欢迎。沙葱带有野菜清香和轻微辛辣，切段后与鸡蛋同炒，做法简单却十分下饭。它体现了干旱地区居民利用本地野菜和常见食材组合成菜的传统，也能缓和肉食餐桌的厚重感。对于游客来说，这道菜容易入口，能感受到沙地植物带来的独特香气，是西部内蒙古餐桌上的清爽补充。",
        history: "沙葱在内蒙古西部草原和荒漠边缘常见，牧区和农区居民长期采食，用于包子、炒菜和凉拌。",
        recommendedSeason: "春夏最佳，鲜沙葱上市时风味更足",
        ingredients: ["沙葱", "鸡蛋", "胡麻油", "盐"],
        imageKeywords: ["沙葱炒鸡蛋", "sand leek scrambled eggs"]
      }
    ]
  },
  {
    id: "neimenggu-chifeng",
    province: "内蒙古",
    city: "赤峰市",
    adminType: "地级市",
    foods: [
      {
        id: "chifeng-duijia",
        name: "赤峰对夹",
        category: "小吃",
        taste: "外酥里香、肉味浓、咸香适口",
        intro: "赤峰对夹是赤峰非常有名的地方小吃，通常用酥脆烧饼从中剖开，夹入熏肉或酱肉，吃起来外层掉渣、内里肉香充足。它兼具便携、耐饱和风味鲜明的特点，常作为早餐、午餐或旅途小吃。对夹的魅力在于烧饼火候和肉料香气的配合，既有北方烤面食的酥香，也有赤峰熟食的浓郁，是游客认识赤峰味道的入门选择。",
        history: "对夹由赤峰街头面点和熏肉熟食结合发展而来，长期在本地早点铺、小吃店和车站周边流行。",
        recommendedSeason: "四季皆宜，热食最佳",
        ingredients: ["烧饼", "熏肉", "面粉", "香料"],
        imageKeywords: ["赤峰对夹", "Chifeng duijia"]
      },
      {
        id: "chifeng-hada-cake",
        name: "哈达饼",
        category: "甜点",
        taste: "酥甜、油香、层次分明",
        intro: "哈达饼是赤峰地区传统糕点，外观朴素，入口酥松香甜，常以面粉、油、糖等制作，层次感较强。它适合搭配茶水，也是本地人节庆、走亲访友或日常点心中常见的选择。与草原肉食相比，哈达饼体现了赤峰农耕和城镇糕点传统的一面，味道不张扬，却有浓厚的地方记忆。作为伴手礼，它也能代表赤峰面点和甜食文化。",
        history: "哈达饼在赤峰民间流传时间较长，与当地面点制作、节庆馈赠和茶食习惯有关。",
        recommendedSeason: "四季皆宜，秋冬配热茶更合适",
        ingredients: ["面粉", "白糖", "植物油", "芝麻"],
        imageKeywords: ["哈达饼", "Chifeng hada cake"]
      },
      {
        id: "chifeng-millet-rice",
        name: "赤峰小米饭",
        category: "主食",
        taste: "谷香浓、软糯、清甜",
        intro: "赤峰小米品质较有名，小米饭、小米粥和小米糕都能体现当地杂粮风味。小米煮熟后颜色金黄，谷香明显，口感细腻，既可以搭配肉菜，也可以与咸菜、奶制品同食。它背后是赤峰及周边旱作农业传统，区别于纯牧区饮食，更能体现农牧交错地带的餐桌结构。赤峰小米饭看似简单，却是理解当地日常主食的重要切口。",
        history: "赤峰地区适合谷子等旱作作物生长，小米长期作为居民主粮之一，并形成粥饭、糕点等多样吃法。",
        recommendedSeason: "四季皆宜，秋季新米上市时最佳",
        ingredients: ["赤峰小米", "清水", "南瓜", "红枣"],
        imageKeywords: ["赤峰小米饭", "Chifeng millet rice"]
      }
    ]
  },
  {
    id: "neimenggu-tongliao",
    province: "内蒙古",
    city: "通辽市",
    adminType: "地级市",
    foods: [
      {
        id: "tongliao-horqin-beef",
        name: "科尔沁牛肉",
        category: "肉食",
        taste: "肉香浓、纤维紧实、鲜嫩多汁",
        intro: "科尔沁牛肉是通辽最具代表性的农牧特产之一，常用于炖煮、煎烤、火锅和牛肉干制作。科尔沁草原牧业基础深厚，牛肉脂香和肉香兼具，适合突出原味的烹调方式。无论是城市餐馆的牛肉锅，还是家庭餐桌上的炖牛肉，都能体现通辽与草原牧业之间的紧密关系。它也是当地农畜产品品牌化的重要代表，具有很强的地方识别度。",
        history: "科尔沁地区自古畜牧业发达，牛肉作为重要肉食资源，随着现代养殖和加工体系形成更稳定的地方品牌。",
        recommendedSeason: "秋冬最佳，烧烤和火锅季节尤其受欢迎",
        ingredients: ["科尔沁牛肉", "葱", "姜", "盐"],
        imageKeywords: ["科尔沁牛肉", "Horqin beef"]
      },
      {
        id: "tongliao-beef-jerky",
        name: "通辽风干牛肉干",
        category: "特产",
        taste: "咸香耐嚼、肉味集中、微辣可选",
        intro: "通辽风干牛肉干以牛肉条腌制、风干或烘干制成，口感耐嚼，肉香集中，是草原旅行和日常零食中常见的特产。它便于保存和携带，既保留了牧区肉食加工的实用性，也适应了现代伴手礼消费。不同店铺会做成原味、孜然味、香辣味等，适合长途路上补充能量。牛肉干浓缩了科尔沁牛肉的风味，是通辽城市形象中很重要的食物标签。",
        history: "风干肉源于草原地区保存肉食的传统方法，后来结合调味、包装和烘干技术，成为通辽常见旅游特产。",
        recommendedSeason: "四季皆宜，旅行携带最方便",
        ingredients: ["牛肉", "盐", "孜然", "辣椒"],
        imageKeywords: ["通辽风干牛肉干", "Tongliao beef jerky"]
      },
      {
        id: "tongliao-mongolian-pie",
        name: "蒙古馅饼",
        category: "面点",
        taste: "外皮柔韧、馅料多汁、肉香明显",
        intro: "蒙古馅饼在通辽及科尔沁地区常见，多以面皮包入牛羊肉馅，煎烙至表面金黄，咬开后肉汁丰盈。它比普通烙饼更重馅料，也比包子更突出煎烙香气，适合作为早餐、正餐或家庭待客食物。馅饼常配奶茶、咸菜或清汤，既有面食的饱腹感，也有草原肉食的厚实风味，是农牧交错地区饮食融合的典型例子。",
        history: "蒙古馅饼与游牧肉食、北方面食技法结合有关，在科尔沁地区家庭和餐馆中长期流行。",
        recommendedSeason: "四季皆宜，冬季热食更香",
        ingredients: ["面粉", "牛肉", "羊肉", "大葱"],
        imageKeywords: ["蒙古馅饼", "Mongolian meat pie"]
      }
    ]
  },
  {
    id: "neimenggu-ordos",
    province: "内蒙古",
    city: "鄂尔多斯市",
    adminType: "地级市",
    foods: [
      {
        id: "ordos-roast-whole-lamb",
        name: "鄂尔多斯烤全羊",
        category: "名菜",
        taste: "外皮焦香、肉质鲜嫩、脂香浓郁",
        intro: "鄂尔多斯烤全羊是草原宴席中极具仪式感的代表菜，通常选用膘情合适的羔羊，经腌制、烤制后整只上桌。外皮色泽金黄，肉质鲜嫩，适合多人分享，常出现在节庆、旅游接待和重要宴请中。它不只是美食，也带有草原待客礼俗和表演性，能直接呈现鄂尔多斯草原肉食文化的豪放气质。蘸盐、孜然或辣椒食用，风味更加鲜明。",
        history: "烤全羊源于蒙古族传统宴饮礼俗，鄂尔多斯牧区长期以羊肉待客，逐渐形成旅游餐饮中的标志性菜式。",
        recommendedSeason: "夏秋草原旅游季和节庆宴席最佳",
        ingredients: ["整羊", "盐", "孜然", "葱姜"],
        imageKeywords: ["鄂尔多斯烤全羊", "Ordos roast whole lamb"]
      },
      {
        id: "ordos-suanma-rou",
        name: "酸粥炒米配羊肉",
        category: "主食",
        taste: "酸香开胃、米香浓、肉香厚",
        intro: "酸粥、炒米与羊肉搭配是鄂尔多斯及周边地区较有地方气息的吃法。炒米带有谷物焦香，酸粥清爽开胃，羊肉提供厚实脂香，组合在一起既能解腻，也很耐饱。它不像宴席菜那样华丽，却贴近日常牧区和农区生活，体现了当地用谷物、乳食和肉食平衡餐桌的智慧。对于初到鄂尔多斯的人来说，这类组合能呈现更生活化的草原味道。",
        history: "炒米和酸粥都与蒙古族、鄂尔多斯地区日常饮食有关，常与奶茶、肉食同桌，适应游牧和农牧交错生活。",
        recommendedSeason: "四季皆宜，夏季酸粥更开胃",
        ingredients: ["炒米", "酸粥", "羊肉", "奶茶"],
        imageKeywords: ["鄂尔多斯炒米羊肉", "Ordos fried millet with mutton"]
      },
      {
        id: "ordos-airag",
        name: "马奶酒",
        category: "特产饮品",
        taste: "酸甜微醺、乳香清爽、发酵味明显",
        intro: "马奶酒是蒙古族传统发酵乳饮，在鄂尔多斯草原宴席和旅游体验中常见。新鲜马奶经发酵后带有酸甜和微醺口感，乳香清爽，适合少量品尝。它不同于蒸馏酒，更接近草原乳食体系中的发酵饮品，常与歌舞、敬酒礼和草原待客场景联系在一起。对于美食地图来说，马奶酒能补充肉食之外的传统饮品维度，展示蒙古族饮食文化的完整性。",
        history: "马奶酒在蒙古族牧民生活中历史悠久，与马文化、乳食加工和草原待客礼仪密切相关。",
        recommendedSeason: "夏秋最佳，牧草丰美、乳源充足时更常见",
        ingredients: ["马奶", "乳酸菌", "酵母", "清洁皮囊或容器"],
        imageKeywords: ["马奶酒", "fermented mare milk"]
      }
    ]
  },
  {
    id: "neimenggu-hulunbuir",
    province: "内蒙古",
    city: "呼伦贝尔市",
    adminType: "地级市",
    foods: [
      {
        id: "hulunbuir-shouba-rou",
        name: "呼伦贝尔手把肉",
        category: "肉食",
        taste: "原味鲜香、肉质紧实、蘸盐清爽",
        intro: "呼伦贝尔手把肉常选用草原羊肉或牛肉，切大块清水煮熟，食用时用手持肉块，蘸盐、韭菜花或蒜泥。它强调食材本身的鲜味，调味克制，能直接体现呼伦贝尔草原牧场的肉质优势。手把肉常出现在牧区待客、节庆聚餐和旅游餐桌上，吃法豪爽而亲切。与复杂烹调相比，它更重视肉的品质、火候和同桌分享的氛围。",
        history: "手把肉是蒙古族和北方草原牧民传统肉食方式，适合大块煮制和多人分享，长期作为待客重菜存在。",
        recommendedSeason: "夏秋草原旅游季最佳，冬季热食也很暖身",
        ingredients: ["草原羊肉", "盐", "韭菜花", "蒜泥"],
        imageKeywords: ["呼伦贝尔手把肉", "Hulunbuir hand-grabbed meat"]
      },
      {
        id: "hulunbuir-milk-skin",
        name: "奶皮子",
        category: "奶制品",
        taste: "奶香浓郁、柔韧微甜、脂香明显",
        intro: "奶皮子是呼伦贝尔乳制品中的经典代表，将牛奶或羊奶加热后表面凝结的奶脂层取下晾制，入口奶香浓厚，带有柔韧口感。它可以直接吃，也能放入奶茶、点心或甜品中。呼伦贝尔牧场辽阔，乳源优质，奶皮子因此特别能体现当地奶制品的醇厚。它既是日常食品，也是待客和伴手礼中常见的草原味道。",
        history: "奶皮子源于牧区保存和利用乳脂的传统方法，是蒙古族乳食体系中的重要组成，常与奶茶、炒米同食。",
        recommendedSeason: "四季皆宜，夏秋乳源充足时更常制作",
        ingredients: ["鲜牛奶", "鲜羊奶", "奶脂", "白糖"],
        imageKeywords: ["奶皮子", "Mongolian milk skin"]
      },
      {
        id: "hulunbuir-liubali",
        name: "列巴",
        category: "面点",
        taste: "麦香浓、微酸、质地扎实",
        intro: "列巴在呼伦贝尔尤其是海拉尔、满洲里等地较常见，受俄式面包影响明显。它个头较大，组织紧实，带有发酵麦香和轻微酸味，适合搭配黄油、果酱、红肠或奶茶。呼伦贝尔位于中俄蒙文化交汇地带，列巴体现了边境城市饮食交流的一面。与草原肉食和奶制品并列，它让当地餐桌呈现出更丰富的民族和地域层次。",
        history: "列巴随俄式饮食文化传入呼伦贝尔边境城市，与当地乳制品、肉制品搭配后成为具有边疆特色的面包类食品。",
        recommendedSeason: "四季皆宜，冬季搭配热饮更合适",
        ingredients: ["面粉", "酵母", "牛奶", "黄油"],
        imageKeywords: ["呼伦贝尔列巴", "Hulunbuir leba bread"]
      }
    ]
  },
  {
    id: "neimenggu-bayannur",
    province: "内蒙古",
    city: "巴彦淖尔市",
    adminType: "地级市",
    foods: [
      {
        id: "bayannur-hetao-braised-pork",
        name: "河套硬四盘",
        category: "宴席菜",
        taste: "咸香厚重、肉味足、家常浓郁",
        intro: "河套硬四盘是巴彦淖尔河套地区宴席中很有代表性的菜品组合，常由扒肉条、酥鸡、丸子、肘子或其他硬菜搭配而成，特点是分量足、味道厚、适合多人共享。它体现了河套平原农耕富庶和节庆待客的饮食风格，与草原牧区的清煮肉食不同，更强调炖、炸、扣、烧等家常宴席技法。逢年过节或婚宴聚会时，硬四盘很能烘托热闹气氛。",
        history: "河套地区农业发达，宴席菜受北方汉族家常硬菜和地方物产影响，逐渐形成重分量、重待客的组合式菜品。",
        recommendedSeason: "秋冬和节庆宴席最佳",
        ingredients: ["猪肉", "鸡肉", "丸子", "酱油"],
        imageKeywords: ["河套硬四盘", "Hetao four banquet dishes"]
      },
      {
        id: "bayannur-braised-noodles",
        name: "河套焖面",
        category: "面食",
        taste: "咸香、面条入味、豆角清香",
        intro: "河套焖面是巴彦淖尔家庭餐桌上常见的主食，通常将豆角、土豆、肉片或排骨炒香后加汤，再铺上面条焖熟。面条吸收菜汁和肉香，口感柔韧而入味，既有主食也有菜肴的满足感。河套平原盛产小麦和蔬菜，焖面正好体现当地粮食、农家菜和肉食结合的特点。它做法朴实，适合一家人围桌分享，是很接地气的地方味道。",
        history: "焖面在内蒙古西部和晋陕蒙交界地区广泛流行，河套地区依托优质小麦和农家蔬菜形成自己的家常做法。",
        recommendedSeason: "四季皆宜，夏秋豆角新鲜时最佳",
        ingredients: ["河套面粉", "豆角", "土豆", "猪肉"],
        imageKeywords: ["河套焖面", "Hetao braised noodles"]
      },
      {
        id: "bayannur-sunflower-seeds",
        name: "五原葵花籽",
        category: "特产",
        taste: "香脆、籽仁饱满、坚果香明显",
        intro: "五原葵花籽是巴彦淖尔重要的农产品特产，颗粒饱满，炒制后香气突出，是休闲零食和伴手礼中非常常见的选择。河套地区日照充足、灌溉条件好，适合向日葵种植，因此葵花籽产业与当地农业关系密切。它虽不是正餐菜肴，却极能代表巴彦淖尔农牧结合地区的物产优势。无论原味、咸香还是焦糖口味，都很适合旅行途中分享。",
        history: "巴彦淖尔河套灌区发展向日葵种植较早，五原葵花籽逐渐成为当地特色农产品品牌。",
        recommendedSeason: "秋季新籽上市最佳，四季可作零食",
        ingredients: ["葵花籽", "盐", "香料", "清水"],
        imageKeywords: ["五原葵花籽", "Wuyuan sunflower seeds"]
      }
    ]
  },
  {
    id: "neimenggu-ulanqab",
    province: "内蒙古",
    city: "乌兰察布市",
    adminType: "地级市",
    foods: [
      {
        id: "ulanqab-potato-feast",
        name: "乌兰察布马铃薯宴",
        category: "特产",
        taste: "粉糯、清香、做法多样",
        intro: "乌兰察布被称为重要的马铃薯产区，马铃薯宴以土豆为核心，可以做成土豆泥、炸土豆、炖土豆、莜面土豆鱼鱼等多种形式。当地气候冷凉、昼夜温差大，马铃薯淀粉含量高，口感粉糯。马铃薯宴体现了乌兰察布高原旱作农业特色，也让一种普通食材拥有丰富变化。它既适合农家菜，也能进入现代餐厅，成为当地物产展示窗口。",
        history: "乌兰察布马铃薯种植规模大，随着农业品牌化和旅游餐饮发展，围绕土豆形成了多样化菜品组合。",
        recommendedSeason: "秋季新土豆上市最佳",
        ingredients: ["马铃薯", "莜面", "羊肉汤", "胡麻油"],
        imageKeywords: ["乌兰察布马铃薯宴", "Ulanqab potato feast"]
      },
      {
        id: "ulanqab-jining-oat-noodles",
        name: "集宁莜面",
        category: "面食",
        taste: "粗粮香、筋道、蘸汁浓郁",
        intro: "集宁莜面是乌兰察布常见主食，可制作成窝窝、鱼鱼、饸饹等形态，常搭配羊肉汤、蘑菇汤或酸辣蘸汁。莜麦适合高寒旱作环境，正好契合乌兰察布的自然条件，因此莜面不仅是食物，也是当地农业生态的反映。它口感筋道，饱腹感强，与肉汤和土豆类菜肴搭配特别合适，是认识乌兰察布餐桌不可缺少的一项。",
        history: "莜麦在内蒙古中部和晋北地区长期种植，集宁作为交通和商贸节点，使莜面饮食在城市中持续流行。",
        recommendedSeason: "四季皆宜，冬季配热汤更佳",
        ingredients: ["莜麦面", "羊肉汤", "蘑菇", "蒜汁"],
        imageKeywords: ["集宁莜面", "Jining oat noodles"]
      },
      {
        id: "ulanqab-zhuozi-smoked-chicken",
        name: "卓资山熏鸡",
        category: "熟食",
        taste: "烟熏香、肉质紧实、咸香入味",
        intro: "卓资山熏鸡是乌兰察布卓资县知名熟食，整鸡经卤煮、熏制等工序后色泽红亮，肉质入味，烟熏香气明显。它既可冷食，也能切盘上桌，适合旅途携带和节庆待客。与草原肉食不同，熏鸡体现了当地熟食加工和交通沿线饮食传统。许多经过乌兰察布的人会把卓资山熏鸡作为伴手礼，说明它已经成为地方味道记忆的一部分。",
        history: "卓资山位于交通要道，熏鸡因便于保存、携带和售卖而流行，逐渐形成地方熟食品牌。",
        recommendedSeason: "四季皆宜，春运和节庆返乡时常作伴手礼",
        ingredients: ["整鸡", "老汤", "香料", "柏木或熏料"],
        imageKeywords: ["卓资山熏鸡", "Zhuozishan smoked chicken"]
      }
    ]
  },
  {
    id: "neimenggu-hinggan",
    province: "内蒙古",
    city: "兴安盟",
    adminType: "盟",
    foods: [
      {
        id: "hinggan-arxan-mineral-hotpot",
        name: "阿尔山矿泉火锅",
        category: "火锅",
        taste: "汤味清爽、肉香突出、山野气息浓",
        intro: "阿尔山矿泉火锅是兴安盟旅游餐饮中很有辨识度的吃法，常以当地矿泉水或清汤为底，涮食牛羊肉、山野菜、蘑菇和豆制品。它的重点不在重辣重油，而在清爽汤底和食材本味，适合寒冷地区和森林草原旅游场景。阿尔山拥有火山、森林和温泉资源，矿泉火锅把自然环境转化为餐桌体验，是兴安盟区别于西部草原肉食的一种清新表达。",
        history: "阿尔山以矿泉和温泉资源闻名，随着旅游发展，当地餐馆将矿泉水概念与火锅结合，形成特色接待菜。",
        recommendedSeason: "秋冬最佳，夏季避暑旅游时也适合",
        ingredients: ["矿泉水", "羊肉", "牛肉", "山野菜"],
        imageKeywords: ["阿尔山矿泉火锅", "Arxan mineral water hot pot"]
      },
      {
        id: "hinggan-wild-vegetable-baozi",
        name: "兴安山野菜包子",
        category: "面点",
        taste: "清香、咸鲜、面皮柔软",
        intro: "兴安盟森林和山地资源丰富，山野菜包子常用柳蒿芽、蕨菜、蘑菇或其他时令野菜入馅，再配少量肉末或鸡蛋。它入口有植物清香，能缓和牛羊肉餐桌的厚重感，也体现了大兴安岭南麓居民利用山林物产的传统。山野菜包子既可以当早餐，也能作为农家乐和旅游餐桌上的特色点心，让人从面食中尝到兴安盟的山林气息。",
        history: "兴安盟居民长期采集食用山野菜，包子、饺子和炖菜是常见做法，体现林区和农牧区饮食融合。",
        recommendedSeason: "春夏最佳，鲜野菜上市时风味最明显",
        ingredients: ["面粉", "柳蒿芽", "蘑菇", "猪肉或鸡蛋"],
        imageKeywords: ["兴安山野菜包子", "Hinggan wild vegetable buns"]
      },
      {
        id: "hinggan-rice",
        name: "兴安盟大米",
        category: "特产",
        taste: "米香清雅、口感软糯、回甘明显",
        intro: "兴安盟部分地区具备优质水稻种植条件，当地大米颗粒饱满，蒸熟后米香清雅、口感软糯。它常作为家庭主食，也可搭配炖肉、炖鱼和山野菜。与内蒙古大众印象中的牛羊肉、奶制品相比，兴安盟大米展示了东部盟市农耕资源的一面。把它放入美食地图，有助于呈现内蒙古饮食内部的差异，不同自然环境会塑造完全不同的主食结构。",
        history: "兴安盟东部和嫩江流域周边农业条件较好，水稻种植逐渐发展出具有地方品牌属性的优质大米。",
        recommendedSeason: "秋季新米上市最佳",
        ingredients: ["兴安盟大米", "清水", "山泉水", "杂粮"],
        imageKeywords: ["兴安盟大米", "Hinggan rice"]
      }
    ]
  },
  {
    id: "neimenggu-xilingol",
    province: "内蒙古",
    city: "锡林郭勒盟",
    adminType: "盟",
    foods: [
      {
        id: "xilingol-sheep",
        name: "锡林郭勒羊肉",
        category: "肉食",
        taste: "鲜嫩、脂香清爽、膻味轻",
        intro: "锡林郭勒羊肉是内蒙古最具知名度的草原羊肉之一，常用于清炖、涮锅、手抓和烧烤。当地草场广阔，羊肉肉质紧实而细嫩，简单烹调即可呈现鲜味。它是锡林郭勒盟餐饮的核心食材，也是当地农牧产品品牌的重要代表。无论在牧户家中还是城市餐馆，锡林郭勒羊肉都能体现草原畜牧业、天然牧场和蒙古族待客文化之间的联系。",
        history: "锡林郭勒草原畜牧业历史悠久，羊肉长期是牧民生活、节庆宴请和商品流通中的重要资源。",
        recommendedSeason: "秋冬最佳，夏季草原旅游时也常见",
        ingredients: ["锡林郭勒羊肉", "盐", "韭菜花", "葱"],
        imageKeywords: ["锡林郭勒羊肉", "Xilingol mutton"]
      },
      {
        id: "xilingol-cheese",
        name: "蒙古奶酪",
        category: "奶制品",
        taste: "酸香、奶味浓、质地紧实",
        intro: "蒙古奶酪在锡林郭勒牧区很常见，通常由牛奶、羊奶或混合乳制成，经发酵、凝固、晾晒等步骤形成便于保存的乳制品。它可以直接食用，也能泡入奶茶或与炒米搭配，酸香味明显，营养密度高。奶酪体现了牧民充分利用乳源、延长保存时间的生活智慧，也是草原待客盘中常见内容。对于外地游客来说，它的风味非常具有草原辨识度。",
        history: "蒙古族乳食体系发达，奶酪、奶豆腐、奶皮子等长期服务于游牧生活中的储存、携带和待客需求。",
        recommendedSeason: "夏秋乳源充足时最佳，四季可食",
        ingredients: ["牛奶", "羊奶", "酸奶引子", "盐"],
        imageKeywords: ["蒙古奶酪", "Mongolian cheese"]
      },
      {
        id: "xilingol-butter-fried-rice",
        name: "黄油炒米",
        category: "主食",
        taste: "奶香、谷物焦香、酥脆耐嚼",
        intro: "黄油炒米是锡林郭勒以及内蒙古草原地区常见的传统吃法，将炒米与黄油、奶茶或奶皮子搭配，既可当早餐，也能作为待客茶点。炒米本身带有谷物焦香，黄油提供浓郁乳脂香，组合后热量充足且便于快速食用。它看似简单，却浓缩了草原饮食中谷物、乳制品和热饮的关系，是牧区日常生活非常有代表性的食物之一。",
        history: "炒米便于储存和携带，黄油来自乳食加工，两者结合适应游牧生活节奏，并长期保留在蒙古族家庭餐桌上。",
        recommendedSeason: "四季皆宜，冬季配热奶茶更暖身",
        ingredients: ["炒米", "黄油", "奶茶", "奶皮子"],
        imageKeywords: ["黄油炒米", "butter fried millet"]
      }
    ]
  },
  {
    id: "neimenggu-alxa",
    province: "内蒙古",
    city: "阿拉善盟",
    adminType: "盟",
    foods: [
      {
        id: "alxa-camel-meat",
        name: "阿拉善驼肉",
        category: "肉食",
        taste: "肉香浓、纤维紧实、脂香独特",
        intro: "阿拉善驼肉是内蒙古西部荒漠地区极具特色的肉食，常见做法有清炖、红烧、酱卤和驼肉馅饼等。骆驼适应沙漠环境，驼肉纤维较紧实，风味不同于牛羊肉，入口肉香浓厚。它能够体现阿拉善盟与戈壁、沙漠和骆驼文化之间的关系，是当地餐馆和旅游体验中很有辨识度的菜品。对于美食地图来说，驼肉能补充内蒙古西部荒漠饮食特色。",
        history: "阿拉善地区骆驼养殖历史悠久，骆驼既是交通和生产伙伴，也提供乳、肉等食物资源，形成独特驼文化。",
        recommendedSeason: "秋冬最佳，炖煮类热菜更适合寒冷季节",
        ingredients: ["驼肉", "洋葱", "胡萝卜", "香料"],
        imageKeywords: ["阿拉善驼肉", "Alxa camel meat"]
      },
      {
        id: "alxa-camel-milk",
        name: "驼奶",
        category: "奶制品",
        taste: "清甜微咸、奶香柔和、口感清爽",
        intro: "驼奶是阿拉善盟很有地方代表性的乳制品，味道清爽，带有微咸和淡淡甜味。它可以鲜饮，也能加工成奶粉、酸奶或其他乳制品，是当地骆驼产业的重要产品。相比牛奶和羊奶，驼奶更能体现荒漠牧业特征，与阿拉善双峰驼文化紧密相连。它不仅是食物，也承载着当地生态环境、牧民生活和现代特色产业之间的联系。",
        history: "阿拉善双峰驼长期适应戈壁荒漠环境，驼奶作为牧民乳食来源之一，近年来逐渐发展为特色农牧产品。",
        recommendedSeason: "春夏乳源较充足时最佳，四季可加工饮用",
        ingredients: ["鲜驼奶", "乳酸菌", "清水", "奶粉"],
        imageKeywords: ["阿拉善驼奶", "Alxa camel milk"]
      },
      {
        id: "alxa-cistanche-stew",
        name: "苁蓉炖羊肉",
        category: "名菜",
        taste: "汤味醇厚、药香淡雅、羊肉鲜香",
        intro: "苁蓉炖羊肉是阿拉善盟常见的地方滋补型菜肴，以当地肉苁蓉与羊肉同炖，汤色清亮或微黄，羊肉鲜香，苁蓉带有淡淡草本气息。阿拉善地处荒漠，肉苁蓉是具有地域辨识度的特产，将它与羊肉结合，既符合当地肉食传统，也体现沙生植物资源的利用。它适合寒冷季节和家庭炖汤场景，是阿拉善风味中较有地方象征的一道菜。",
        history: "肉苁蓉是阿拉善荒漠地区知名特产，民间常将其与羊肉、鸡肉等炖煮，形成带有滋补意味的地方菜。",
        recommendedSeason: "秋冬最佳",
        ingredients: ["羊肉", "肉苁蓉", "枸杞", "姜片"],
        imageKeywords: ["苁蓉炖羊肉", "cistanche stewed mutton"]
      }
    ]
  }
]

export const neimenggu: CityFood[] = neimengguRaw.map(completeCity)
