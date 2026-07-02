import type { CityFood, Food } from "../types"

const province = "福建"
const provinceId = "fujian"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。福建饮食受闽江流域、东南海洋、山地丘陵、侨乡商贸、茶文化和多元民系共同影响，既讲究海鲜河鲜的清甜，也重视汤头、酱料、米面、芋薯、豆制品和节令糕点的细腻变化。许多菜点看似家常，却常把鲜、香、甜、酸、咸和微辣处理得很有层次，有的适合宴席慢慢品尝，有的则出现在街巷早点、夜市小摊、茶桌点心和家庭团聚中。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地物产、历史记忆、民间礼俗和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、海陆交通、民间节令和本地餐饮传统密切相关。${seed.history}经过酒楼、街头小店、老字号、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const fujian: CityFood[] = [
  makeCity("fujian-fuzhou", "福州市", [
    {
      id: "fujian-fuzhou-fotiaoqiang",
      name: "佛跳墙",
      englishName: "Buddha Jumps Over the Wall",
      category: "名菜",
      taste: "汤香醇厚、海味丰腴、层次浓郁",
      profile: "以海参、鲍鱼、鱼翅替代食材、蹄筋、鸡鸭、火腿、干贝等多种山海珍味煨制成坛菜，汤体浓香而不浑，食材软糯入味，是闽菜宴席中最具代表性的高档名菜",
      history: "佛跳墙成名于福州酒楼文化，常与聚春园等老字号和清末民初宴席故事相连，体现闽菜善用山珍海味和慢火煨汤的传统。",
      recommendedSeason: "秋冬宴席最佳，节庆聚餐常见",
      ingredients: ["海参", "鲍鱼", "干贝", "鸡肉", "绍酒"],
      imageKeywords: ["佛跳墙", "Buddha jumps over the wall"]
    },
    {
      id: "fujian-fuzhou-yuwan",
      name: "福州鱼丸",
      englishName: "Fuzhou Fish Balls",
      category: "小吃",
      taste: "鱼皮弹嫩、肉馅鲜香、汤味清爽",
      profile: "以鱼肉打成鱼浆制皮，包入猪肉馅或海鲜馅，煮熟后外皮洁白弹牙，内馅多汁，是福州街头、早点铺和家宴中都常见的传统小吃",
      history: "福州鱼丸依托闽江口和沿海鱼产发展，鱼糜加工技艺在民间长期传承，逐渐成为福州人乡愁味道的代表。",
      recommendedSeason: "四季皆宜，秋冬热汤最佳",
      ingredients: ["鲜鱼肉", "猪肉", "淀粉", "葱姜"],
      imageKeywords: ["福州鱼丸", "Fuzhou fish balls"]
    },
    {
      id: "fujian-fuzhou-rouyan",
      name: "肉燕",
      englishName: "Fuzhou Rouyan",
      category: "小吃",
      taste: "燕皮柔韧、肉馅鲜美、汤清味雅",
      profile: "以猪肉和淀粉捶打制成薄如纸的燕皮，再包入肉馅煮汤，口感介于馄饨和鱼丸之间，是福州喜庆宴席和日常小吃中的经典",
      history: "肉燕又称太平燕，常出现在福州婚嫁、寿宴和团圆场合，寓意平安吉祥，燕皮制作体现福州传统手工技艺。",
      recommendedSeason: "四季皆宜，婚宴和年节最应景",
      ingredients: ["燕皮", "猪肉", "葱", "高汤"],
      imageKeywords: ["福州肉燕", "Fuzhou Rouyan"]
    },
    {
      id: "fujian-fuzhou-lizhi-rou",
      name: "荔枝肉",
      englishName: "Litchi Pork",
      category: "名菜",
      taste: "酸甜开胃、外酥里嫩、色泽红亮",
      profile: "以猪肉切花刀后炸制，再用糖醋汁烹调，成菜外形似荔枝，颜色红润，酸甜鲜香，是福州传统宴席和家常餐馆中很受欢迎的闽菜",
      history: "荔枝肉体现福州菜善用酸甜调味和刀工造型的特点，因外观与福建荔枝意象相连而得名，长期在酒楼和家庭中流传。",
      recommendedSeason: "四季皆宜，夏季酸甜口更开胃",
      ingredients: ["猪肉", "荸荠", "香醋", "白糖"],
      imageKeywords: ["福州荔枝肉", "Litchi pork"]
    },
    {
      id: "fujian-fuzhou-dingbianhu",
      name: "鼎边糊",
      englishName: "Dingbianhu Rice Paste",
      category: "小吃",
      taste: "米香柔滑、汤头鲜美、配料丰富",
      profile: "以米浆沿热锅边浇成薄片，刮入汤中与虾米、蛏干、香菇、青菜等同煮，米片柔软滑口，是福州早点和夜宵中很有烟火气的传统汤食",
      history: "鼎边糊来自福州民间锅边制糊技法，旧时适合快速供应街市食客，后来成为城市小吃店里的经典品类。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["米浆", "虾米", "蛏干", "香菇"],
      imageKeywords: ["福州鼎边糊", "Dingbianhu rice paste"]
    },
    {
      id: "fujian-fuzhou-guobianhu",
      name: "锅边糊",
      englishName: "Guobianhu Rice Paste Soup",
      category: "小吃",
      taste: "汤鲜米滑、口感温润、海味清香",
      profile: "以锅边烫熟的米浆片为主体，加入海鲜干货、肉丝、葱花和蔬菜煮成，做法与鼎边糊相近，强调锅气、米香和汤头鲜味",
      history: "锅边糊是福州及闽东南常见早餐，源于民间米浆利用和街头热汤小吃传统，在不同店家中有不同配料习惯。",
      recommendedSeason: "秋冬热食最舒服，四季可食",
      ingredients: ["米浆", "肉丝", "葱花", "海鲜干货"],
      imageKeywords: ["福州锅边糊", "Guobianhu rice paste soup"]
    },
    {
      id: "fujian-fuzhou-yuni",
      name: "芋泥",
      englishName: "Fuzhou Taro Paste",
      category: "甜点",
      taste: "绵密香甜、芋香浓郁、油润细腻",
      profile: "以槟榔芋蒸熟压泥，加入糖和猪油或植物油拌制，口感细腻绵密，常点缀红枣、瓜子仁，是福州宴席甜品中的经典",
      history: "福州芋泥与闽地芋类种植和宴席甜品传统有关，旧时常作为酒席压轴甜味，象征甜美圆满。",
      recommendedSeason: "秋冬芋头粉糯时最佳，年节宴席常见",
      ingredients: ["槟榔芋", "白糖", "猪油", "红枣"],
      imageKeywords: ["福州芋泥", "Fuzhou taro paste"]
    },
    {
      id: "fujian-fuzhou-xianmian",
      name: "福州线面",
      englishName: "Fuzhou Thin Longevity Noodles",
      category: "面食",
      taste: "面细柔滑、汤味清鲜、寓意吉祥",
      profile: "以细长线面入汤，常配太平蛋、肉燕、鸡汤或海鲜，面条柔软顺滑，寓意长寿平安，是福州生日、婚嫁和节庆场合的重要食品",
      history: "福州线面承载福州民间礼俗，长线不断象征长寿与顺遂，家庭和小吃店都会根据场景搭配不同汤料。",
      recommendedSeason: "四季皆宜，生日和节庆最应景",
      ingredients: ["线面", "鸡汤", "鸡蛋", "葱花"],
      imageKeywords: ["福州线面", "Fuzhou thin longevity noodles"]
    }
  ]),
  makeCity("fujian-xiamen", "厦门市", [
    {
      id: "fujian-xiamen-shachamian",
      name: "沙茶面",
      englishName: "Xiamen Satay Noodles",
      category: "面食",
      taste: "沙茶浓香、汤头微辣、配料鲜美",
      profile: "以沙茶酱调成浓郁汤底，搭配面条、豆腐、海鲜、肉片、鸭血等配料，香气带有花生、蒜香和微辣，是厦门街头最具代表性的面食",
      history: "沙茶面与厦门侨乡贸易、东南亚调味影响和本地海鲜面馆文化有关，经过街头小店长期经营形成城市名片。",
      recommendedSeason: "四季皆宜，清晨和夜宵都适合",
      ingredients: ["面条", "沙茶酱", "海鲜", "豆腐"],
      imageKeywords: ["厦门沙茶面", "Xiamen satay noodles"]
    },
    {
      id: "fujian-xiamen-hailijian",
      name: "海蛎煎",
      englishName: "Oyster Omelette",
      category: "小吃",
      taste: "外缘焦香、海蛎鲜甜、蛋香浓郁",
      profile: "以海蛎、地瓜粉浆、鸡蛋和青蒜煎成，口感软糯中带焦脆，蘸甜辣酱食用，是厦门夜市和闽南小吃店里的高人气菜点",
      history: "海蛎煎广泛流行于闽南沿海，厦门版本依托近海牡蛎和街头小吃文化，成为游客认识闽南海味的重要入口。",
      recommendedSeason: "秋冬海蛎肥美时最佳",
      ingredients: ["海蛎", "鸡蛋", "地瓜粉", "青蒜"],
      imageKeywords: ["厦门海蛎煎", "oyster omelette"]
    },
    {
      id: "fujian-xiamen-tusundong",
      name: "土笋冻",
      englishName: "Tusundong Sea Worm Jelly",
      category: "小吃",
      taste: "清凉弹滑、鲜味独特、蒜醋开胃",
      profile: "以海边土笋虫熬煮出胶质后冷凝成冻，食用时配蒜泥、酱油、香醋和辣酱，口感冰凉弹润，是厦门极具地方个性的传统冷盘",
      history: "土笋冻源于闽南沿海渔民对海产胶质的利用，后进入小吃摊、宴席冷盘和旅游美食清单。",
      recommendedSeason: "夏季冷食最佳，四季可尝",
      ingredients: ["土笋虫", "蒜泥", "酱油", "香醋"],
      imageKeywords: ["厦门土笋冻", "Tusundong sea worm jelly"]
    },
    {
      id: "fujian-xiamen-huashengtang",
      name: "花生汤",
      englishName: "Peanut Soup",
      category: "甜点",
      taste: "花生绵软、汤水清甜、口感温润",
      profile: "以去皮花生慢煮至酥软，再加糖调味，汤色清亮，花生入口即化，常配油条、馅饼或甜点，是厦门老字号甜汤代表",
      history: "花生汤与厦门甜品店和茶点文化关系密切，黄则和等老店使这道朴素甜汤成为城市记忆。",
      recommendedSeason: "四季皆宜，冬季热饮更暖",
      ingredients: ["花生", "白糖", "清水"],
      imageKeywords: ["厦门花生汤", "Xiamen peanut soup"]
    },
    {
      id: "fujian-xiamen-shaorouzong",
      name: "烧肉粽",
      englishName: "Xiamen Savory Meat Zongzi",
      category: "小吃",
      taste: "糯米油润、肉香浓郁、酱香咸鲜",
      profile: "以糯米包入卤肉、香菇、虾米、栗子或咸蛋黄等馅料，蒸煮后米粒吸足酱香，常配甜辣酱，是厦门传统粽类小吃",
      history: "烧肉粽承接闽南端午食俗和日常粽子店经营传统，后来成为全年都能吃到的厦门风味。",
      recommendedSeason: "端午前后最应景，四季可食",
      ingredients: ["糯米", "五花肉", "香菇", "虾米"],
      imageKeywords: ["厦门烧肉粽", "Xiamen savory meat zongzi"]
    }
  ]),
  makeCity("fujian-putian", "莆田市", [
    {
      id: "fujian-putian-lumian",
      name: "莆田卤面",
      englishName: "Putian Braised Noodles",
      category: "面食",
      taste: "汤汁浓稠、海味鲜香、面条入味",
      profile: "以面条配海蛎、蛏干、虾仁、肉片、香菇和青菜卤煮而成，汤汁浓而不浊，面条吸足海陆鲜味，是莆田宴席和家常都常见的主食",
      history: "莆田卤面依托兴化平原和沿海海产，既是家庭待客菜，也是婚宴、节庆和民俗活动中的重要食品。",
      recommendedSeason: "四季皆宜，节庆团圆时最常见",
      ingredients: ["面条", "海蛎", "蛏干", "香菇"],
      imageKeywords: ["莆田卤面", "Putian braised noodles"]
    },
    {
      id: "fujian-putian-xinghua-mifen",
      name: "兴化米粉",
      englishName: "Xinghua Rice Vermicelli",
      category: "面食",
      taste: "米香细滑、干爽清鲜、配料多样",
      profile: "以细米粉炒制或汤煮，常配海鲜、肉丝、蔬菜和香菇，米粉细而不断，口感轻盈，是莆田兴化地区最具代表性的米制品",
      history: "兴化米粉制作历史较久，因米粉细白、便于保存和烹调多样而随莆田人迁徙传播到各地。",
      recommendedSeason: "四季皆宜，宴席和家常都适合",
      ingredients: ["米粉", "虾仁", "肉丝", "青菜"],
      imageKeywords: ["兴化米粉", "Xinghua rice vermicelli"]
    },
    {
      id: "fujian-putian-hailibing",
      name: "海蛎饼",
      englishName: "Putian Oyster Cake",
      category: "小吃",
      taste: "外壳酥脆、海蛎鲜甜、馅料咸香",
      profile: "以米浆或豆浆调糊，包入海蛎、肉馅、紫菜和蔬菜后油炸，外皮金黄酥脆，内馅鲜香，是莆田街头很有地方感的小吃",
      history: "海蛎饼来自莆田沿海海蛎资源和民间油炸点心传统，常见于集市、早点摊和节庆餐桌。",
      recommendedSeason: "秋冬海蛎肥美时最佳",
      ingredients: ["海蛎", "米浆", "猪肉", "紫菜"],
      imageKeywords: ["莆田海蛎饼", "Putian oyster cake"]
    },
    {
      id: "fujian-putian-mendoufu",
      name: "焖豆腐",
      englishName: "Putian Braised Tofu",
      category: "名菜",
      taste: "豆腐细嫩、汤汁鲜浓、海味温润",
      profile: "以豆腐配海鲜、肉末、香菇和高汤焖煮，豆腐吸收汤汁后柔嫩入味，口味清鲜，是莆田家宴和餐馆中的传统菜",
      history: "莆田焖豆腐体现兴化菜善用海鲜提鲜和细火焖煮的做法，常在宴席中作为温和细腻的一道。",
      recommendedSeason: "四季皆宜，秋冬热食最佳",
      ingredients: ["豆腐", "海鲜", "肉末", "香菇"],
      imageKeywords: ["莆田焖豆腐", "Putian braised tofu"]
    },
    {
      id: "fujian-putian-hongtuan",
      name: "莆田红团",
      englishName: "Putian Red Rice Cake",
      category: "甜点",
      taste: "软糯香甜、色泽喜庆、馅心细腻",
      profile: "以糯米粉制皮，包入绿豆、花生、芝麻或甜馅，印上花纹后蒸熟，外观红润喜庆，是莆田节庆祭祖和婚嫁场合的重要糕点",
      history: "红团承载莆田民间礼俗，常在春节、元宵、婚嫁和祭祖时制作，象征团圆和吉祥。",
      recommendedSeason: "春节和元宵前后最佳",
      ingredients: ["糯米粉", "绿豆", "花生", "红曲粉"],
      imageKeywords: ["莆田红团", "Putian red rice cake"]
    }
  ]),
  makeCity("fujian-sanming", "三明市", [
    {
      id: "fujian-sanming-shaxian-xiaochi",
      name: "沙县小吃",
      englishName: "Shaxian Snacks",
      category: "小吃",
      taste: "品类丰富、咸鲜实惠、风味亲切",
      profile: "以扁肉、拌面、蒸饺、炖罐、烧麦等组成小吃体系，价格亲民，出餐快捷，是三明沙县最具全国影响力的餐饮品牌",
      history: "沙县小吃从地方小吃店和外出经营者网络中发展壮大，依托标准化经营和大众化口味传播到全国。",
      recommendedSeason: "四季皆宜，早餐和简餐最常见",
      ingredients: ["面粉", "猪肉", "花生酱", "高汤"],
      imageKeywords: ["沙县小吃", "Shaxian snacks"]
    },
    {
      id: "fujian-sanming-shaxian-bianrou",
      name: "沙县扁肉",
      englishName: "Shaxian Bianrou Wontons",
      category: "小吃",
      taste: "皮薄馅弹、汤清味鲜、口感爽滑",
      profile: "以薄皮包入捶打上劲的肉馅，煮熟后汤清馅弹，常配葱花和紫菜，是沙县小吃中最经典、最具辨识度的品类之一",
      history: "沙县扁肉体现当地捶肉制馅的手艺，随着沙县小吃外出经营而成为全国熟悉的福建小吃。",
      recommendedSeason: "四季皆宜，清晨热汤最佳",
      ingredients: ["扁肉皮", "猪肉", "葱花", "高汤"],
      imageKeywords: ["沙县扁肉", "Shaxian bianrou wontons"]
    },
    {
      id: "fujian-sanming-shaxian-banmian",
      name: "沙县拌面",
      englishName: "Shaxian Peanut Sauce Noodles",
      category: "面食",
      taste: "花生酱香、面条爽滑、咸香微甜",
      profile: "以煮熟面条拌入花生酱、酱油、蒜汁和葱花，香气浓而不腻，常与扁肉汤搭配，是沙县小吃店的经典组合",
      history: "沙县拌面来自当地简餐和小吃店传统，凭借制作快捷、味道稳定，与扁肉一起成为沙县小吃的标志搭配。",
      recommendedSeason: "四季皆宜，午餐和夜宵都适合",
      ingredients: ["面条", "花生酱", "酱油", "葱花"],
      imageKeywords: ["沙县拌面", "Shaxian peanut sauce noodles"]
    },
    {
      id: "fujian-sanming-yongan-guotiao",
      name: "永安粿条",
      englishName: "Yong'an Rice Noodles",
      category: "面食",
      taste: "米香柔滑、汤味清鲜、口感爽利",
      profile: "以米浆制成宽薄粿条，可汤煮、干拌或炒制，常配肉片、青菜、香菇和高汤，是永安本地人熟悉的日常米食",
      history: "永安粿条承接闽西北米制品传统，适合山城早市和家庭餐桌，做法朴素但变化丰富。",
      recommendedSeason: "四季皆宜，清晨热汤粿条最佳",
      ingredients: ["粿条", "猪肉", "青菜", "香菇"],
      imageKeywords: ["永安粿条", "Yong'an rice noodles"]
    },
    {
      id: "fujian-sanming-datian-gutourou",
      name: "大田骨头肉",
      englishName: "Datian Bone-In Pork",
      category: "名菜",
      taste: "肉香浓郁、骨边鲜美、咸香下饭",
      profile: "以带骨猪肉或骨边肉炖煮、酱烧或卤制，肉质紧实，骨香突出，是大田乡土餐馆和家宴中很有分量的肉菜",
      history: "大田骨头肉来自闽中山区朴素实在的肉食传统，讲究火候和调味，让普通骨边肉成为待客菜。",
      recommendedSeason: "秋冬最佳，热锅炖煮最香",
      ingredients: ["带骨猪肉", "酱油", "黄酒", "葱姜"],
      imageKeywords: ["大田骨头肉", "Datian bone in pork"]
    }
  ]),
  makeCity("fujian-quanzhou", "泉州市", [
    {
      id: "fujian-quanzhou-mianxianhu",
      name: "泉州面线糊",
      englishName: "Quanzhou Misua Soup",
      category: "面食",
      taste: "汤糊柔滑、海味鲜香、配料丰盛",
      profile: "以细面线煮成糊状汤食，加入醋肉、大肠、海蛎、虾仁、卤蛋等配料，口感顺滑，汤味鲜浓，是泉州早餐和夜宵代表",
      history: "面线糊依托泉州港口城市的海味和小吃传统，街巷摊店长期经营，让它成为本地人日常生活的一部分。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["面线", "海蛎", "醋肉", "高汤"],
      imageKeywords: ["泉州面线糊", "Quanzhou misua soup"]
    },
    {
      id: "fujian-quanzhou-jiangmuya",
      name: "姜母鸭",
      englishName: "Ginger Duck",
      category: "名菜",
      taste: "姜香辛暖、鸭肉酥香、汤汁浓郁",
      profile: "以鸭肉和老姜在砂锅中慢煲或焖烧，姜香浓烈，鸭肉入味，兼具温补意味，是泉州及闽南地区秋冬很受欢迎的菜",
      history: "姜母鸭源于闽南民间滋补食俗，常见于街头砂锅店和家庭餐桌，体现闽南人善用姜驱寒提香的习惯。",
      recommendedSeason: "秋冬最佳，寒冷雨天尤其适合",
      ingredients: ["鸭肉", "老姜", "米酒", "芝麻油"],
      imageKeywords: ["泉州姜母鸭", "ginger duck"]
    },
    {
      id: "fujian-quanzhou-rouzong",
      name: "肉粽",
      englishName: "Quanzhou Savory Meat Zongzi",
      category: "小吃",
      taste: "糯米软糯、馅料丰厚、酱香浓郁",
      profile: "以糯米包入卤肉、香菇、虾米、栗子、蛋黄等，蒸煮后油润咸香，常配甜辣酱或蒜蓉酱，是泉州传统粽类小吃",
      history: "泉州肉粽承接闽南端午和日常小吃传统，随着侨乡往来和街头店铺经营，成为全年可食的地方味道。",
      recommendedSeason: "端午前后最应景，四季可食",
      ingredients: ["糯米", "五花肉", "香菇", "虾米"],
      imageKeywords: ["泉州肉粽", "Quanzhou savory meat zongzi"]
    },
    {
      id: "fujian-quanzhou-tusundong",
      name: "泉州土笋冻",
      englishName: "Quanzhou Tusundong Sea Worm Jelly",
      category: "小吃",
      taste: "冰凉弹滑、鲜味独特、蒜醋爽口",
      profile: "以土笋虫熬煮成胶质冻，切块后配蒜泥、醋、酱油和辣酱，口感清凉弹润，是泉州沿海很具辨识度的冷盘小吃",
      history: "土笋冻在泉州、厦门等闽南沿海都很流行，泉州版本与海港渔民饮食和宴席冷盘传统关系密切。",
      recommendedSeason: "夏季冷食最佳，四季可尝",
      ingredients: ["土笋虫", "蒜泥", "香醋", "酱油"],
      imageKeywords: ["泉州土笋冻", "Quanzhou Tusundong sea worm jelly"]
    },
    {
      id: "fujian-quanzhou-shishi-tianguo",
      name: "石狮甜粿",
      englishName: "Shishi Sweet Rice Cake",
      category: "甜点",
      taste: "软糯香甜、米香浓郁、口感绵密",
      profile: "以糯米粉和糖蒸制而成，质地黏糯，颜色红润或金黄，常切片煎食，是石狮和泉州年节糕点中的传统代表",
      history: "石狮甜粿与闽南春节祭祖、拜拜和走亲访友习俗相连，寓意甜蜜、年年高升和团圆。",
      recommendedSeason: "春节前后最佳，年节馈赠常见",
      ingredients: ["糯米粉", "红糖", "白糖", "食用油"],
      imageKeywords: ["石狮甜粿", "Shishi sweet rice cake"]
    }
  ]),
  makeCity("fujian-zhangzhou", "漳州市", [
    {
      id: "fujian-zhangzhou-lumian",
      name: "漳州卤面",
      englishName: "Zhangzhou Braised Noodles",
      category: "面食",
      taste: "卤汁浓稠、配料丰富、咸鲜微甜",
      profile: "以面条浇上由肉片、虾仁、香菇、笋丝、蛋花和高汤调成的卤汁，汤汁浓而顺滑，是漳州街头和宴席都常见的面食",
      history: "漳州卤面承接闽南卤汁面食传统，既适合日常早餐，也常在红白喜事和节庆聚餐中出现。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["面条", "虾仁", "香菇", "笋丝"],
      imageKeywords: ["漳州卤面", "Zhangzhou braised noodles"]
    },
    {
      id: "fujian-zhangzhou-siguotang",
      name: "四果汤",
      englishName: "Four Fruits Sweet Soup",
      category: "甜点",
      taste: "清凉甜润、配料丰富、口感爽滑",
      profile: "以石花膏、莲子、绿豆、薏米、仙草、芋圆、水果等多种配料加糖水和碎冰制成，清爽解暑，是漳州夏季甜品代表",
      history: "四果汤源于闽南夏季凉食和街头甜品文化，漳州版本配料灵活，深受夜市和甜品摊欢迎。",
      recommendedSeason: "夏季最佳，夜市冷饮最受欢迎",
      ingredients: ["石花膏", "莲子", "绿豆", "糖水"],
      imageKeywords: ["漳州四果汤", "four fruits sweet soup"]
    },
    {
      id: "fujian-zhangzhou-maozaizhou",
      name: "猫仔粥",
      englishName: "Maozai Seafood Porridge",
      category: "粥品",
      taste: "粥汤鲜美、海味浓郁、口感温润",
      profile: "以米粥为底，加入鱼片、虾、海蛎、肉片、猪肝和葱花等现煮，粥汤鲜甜，配料丰富，是漳州夜宵和早餐中的传统粥品",
      history: "猫仔粥名称带有地方俗称色彩，源于漳州街头现煮粥摊，体现闽南沿海善用海鲜煮粥的习惯。",
      recommendedSeason: "四季皆宜，夜宵和雨天最适合",
      ingredients: ["米粥", "鱼片", "虾", "海蛎"],
      imageKeywords: ["漳州猫仔粥", "Maozai seafood porridge"]
    },
    {
      id: "fujian-zhangzhou-shouzhuamian",
      name: "手抓面",
      englishName: "Zhangzhou Hand-Grasped Noodles",
      category: "小吃",
      taste: "酱香浓郁、面片柔韧、酸甜微辣",
      profile: "以油面或面片搭配豆干、五香卷、海蛎煎、甜辣酱和花生酱等，用手卷抓食用，风味复合，是漳州很有地方个性的小吃",
      history: "手抓面来自漳州街头摊点和民间便餐传统，吃法自由，反映闽南小吃重酱料和组合的特点。",
      recommendedSeason: "四季皆宜，午后小吃和夜宵常见",
      ingredients: ["油面", "豆干", "甜辣酱", "花生酱"],
      imageKeywords: ["漳州手抓面", "Zhangzhou hand grasped noodles"]
    },
    {
      id: "fujian-zhangzhou-dongshan-haixian",
      name: "东山海鲜",
      englishName: "Dongshan Seafood",
      category: "海鲜",
      taste: "鲜甜清爽、海味饱满、做法多样",
      profile: "依托东山岛海域，常见小管、鲍鱼、海鱼、虾蟹和贝类，做法以清蒸、白灼、酱油水和烧烤为主，突出鲜活海味",
      history: "东山海鲜与漳州海岛渔业、港口贸易和旅游餐饮紧密相连，海鲜排档和渔家乐让其成为城市名片。",
      recommendedSeason: "春秋海鲜肥美时最佳",
      ingredients: ["海鱼", "小管", "虾", "贝类"],
      imageKeywords: ["东山海鲜", "Dongshan seafood"]
    }
  ]),
  makeCity("fujian-nanping", "南平市", [
    {
      id: "fujian-nanping-jianou-banya",
      name: "建瓯板鸭",
      englishName: "Jian'ou Pressed Duck",
      category: "特产",
      taste: "咸香紧实、鸭香浓郁、风干味足",
      profile: "以鸭子腌制、压制和风干制成，肉质紧实，香味浓郁，可蒸可炖，是建瓯传统腌腊食品和南平山城风味代表",
      history: "建瓯板鸭依托闽北山区气候和腌腊技艺发展，旧时便于保存和馈赠，至今仍是地方伴手礼。",
      recommendedSeason: "秋冬最佳，年节馈赠常见",
      ingredients: ["鸭肉", "盐", "花椒", "香料"],
      imageKeywords: ["建瓯板鸭", "Jian'ou pressed duck"]
    },
    {
      id: "fujian-nanping-wuyi-xune",
      name: "武夷熏鹅",
      englishName: "Wuyi Smoked Goose",
      category: "名菜",
      taste: "烟香浓烈、鹅肉紧实、辛香开胃",
      profile: "以鹅肉经卤制、熏制和香料调味而成，常带辣香和烟熏味，肉质紧实耐嚼，是武夷山地区最有辨识度的传统菜",
      history: "武夷熏鹅与闽北山区腌熏保存技艺和武夷山旅游餐饮相结合，逐渐成为游客必尝的地方味道。",
      recommendedSeason: "秋冬最佳，配茶或佐酒都适合",
      ingredients: ["鹅肉", "辣椒", "茶叶", "香料"],
      imageKeywords: ["武夷熏鹅", "Wuyi smoked goose"]
    },
    {
      id: "fujian-nanping-guangze-honggu-dunji",
      name: "光泽红菇炖鸡",
      englishName: "Guangze Red Mushroom Chicken Stew",
      category: "汤羹",
      taste: "菌香浓郁、鸡汤鲜醇、滋味清润",
      profile: "以光泽红菇和土鸡同炖，汤色清亮带红菇香气，鸡肉鲜嫩，山珍味道突出，是闽北山区家宴和滋补汤品代表",
      history: "光泽红菇炖鸡依托闽北山林菌菇资源和农家炖汤传统，常在秋季红菇上市和重要待客场合出现。",
      recommendedSeason: "秋季红菇上市时最佳，冬季炖汤也适合",
      ingredients: ["红菇", "土鸡", "姜片", "清水"],
      imageKeywords: ["光泽红菇炖鸡", "Guangze red mushroom chicken stew"]
    },
    {
      id: "fujian-nanping-yanping-sunyan",
      name: "延平笋燕",
      englishName: "Yanping Bamboo Shoot Yan",
      category: "小吃",
      taste: "笋香清鲜、口感柔韧、汤味雅致",
      profile: "以笋丝或笋制品搭配肉馅、淀粉皮或汤料制成，形态类似燕皮小吃，口感清鲜柔韧，是延平地区利用竹笋资源的特色风味",
      history: "延平笋燕与闽北竹笋物产和民间节令小吃有关，体现山区把笋干、鲜笋转化为精巧菜点的传统。",
      recommendedSeason: "春季鲜笋上市时最佳",
      ingredients: ["竹笋", "猪肉", "淀粉", "高汤"],
      imageKeywords: ["延平笋燕", "Yanping bamboo shoot yan"]
    },
    {
      id: "fujian-nanping-jianyang-bailian-yan",
      name: "建阳白莲宴",
      englishName: "Jianyang White Lotus Banquet",
      category: "宴席菜",
      taste: "莲香清雅、甜润温和、菜式细腻",
      profile: "以建阳白莲入甜羹、炖品、糕点和热菜，莲子粉糯清香，适合与银耳、百合、鸡肉和米糕搭配，是地方农产特产的宴席化呈现",
      history: "建阳白莲种植和加工历史较久，白莲宴随着特色农产品推广和乡村旅游发展而形成。",
      recommendedSeason: "夏秋莲子成熟时最佳",
      ingredients: ["白莲", "银耳", "百合", "冰糖"],
      imageKeywords: ["建阳白莲宴", "Jianyang white lotus banquet"]
    }
  ]),
  makeCity("fujian-longyan", "龙岩市", [
    {
      id: "fujian-longyan-kejia-niangdoufu",
      name: "客家酿豆腐",
      englishName: "Hakka Stuffed Tofu",
      category: "名菜",
      taste: "豆腐嫩滑、肉馅鲜香、汤汁醇和",
      profile: "以豆腐块填入猪肉、香菇等馅料后煎焖或清炖，豆香和肉香融合，是龙岩客家餐桌上最具代表性的传统菜之一",
      history: "客家酿豆腐与客家迁徙、豆制品制作和年节待客传统有关，寓意团圆丰盛，在闽西家宴中地位很高。",
      recommendedSeason: "四季皆宜，年节家宴最常见",
      ingredients: ["豆腐", "猪肉", "香菇", "葱姜"],
      imageKeywords: ["客家酿豆腐", "Hakka stuffed tofu"]
    },
    {
      id: "fujian-longyan-liancheng-baiya-tang",
      name: "连城白鸭汤",
      englishName: "Liancheng White Duck Soup",
      category: "汤羹",
      taste: "汤清味鲜、鸭肉细嫩、滋味温润",
      profile: "以连城白鸭炖汤，鸭肉细嫩，汤味清醇，常搭配姜片和少量药食食材，是闽西滋补汤品和地方名产代表",
      history: "连城白鸭是当地特色禽类资源，白鸭汤与客家炖汤、滋补食俗和地方养殖传统关系密切。",
      recommendedSeason: "秋冬滋补最佳，四季可食",
      ingredients: ["连城白鸭", "姜片", "枸杞", "清水"],
      imageKeywords: ["连城白鸭汤", "Liancheng white duck soup"]
    },
    {
      id: "fujian-longyan-yongding-niurouwan",
      name: "永定牛肉丸",
      englishName: "Yongding Beef Balls",
      category: "小吃",
      taste: "肉丸弹牙、牛香浓郁、汤味鲜美",
      profile: "以牛肉反复捶打上劲后制成丸子，煮汤或入火锅，口感弹韧，牛肉香突出，是永定客家地区很受欢迎的传统小吃",
      history: "永定牛肉丸与客家肉丸制作技艺和集镇小吃传统有关，常见于汤粉、宴席和家庭餐桌。",
      recommendedSeason: "四季皆宜，秋冬热汤最佳",
      ingredients: ["牛肉", "淀粉", "胡椒", "高汤"],
      imageKeywords: ["永定牛肉丸", "Yongding beef balls"]
    },
    {
      id: "fujian-longyan-changting-doufugan",
      name: "长汀豆腐干",
      englishName: "Changting Dried Tofu",
      category: "特产",
      taste: "豆香紧实、卤味咸鲜、嚼劲明显",
      profile: "以豆腐干经卤制、压制或烟熏而成，口感紧实，豆香和卤香浓郁，可佐茶、佐酒或入菜，是长汀客家特产代表",
      history: "长汀豆腐干依托客家豆制品传统和古城商贸，因便于保存、携带和馈赠而长期流行。",
      recommendedSeason: "四季皆宜，旅途伴手礼常见",
      ingredients: ["黄豆", "酱油", "香料", "盐"],
      imageKeywords: ["长汀豆腐干", "Changting dried tofu"]
    },
    {
      id: "fujian-longyan-huasheng",
      name: "龙岩花生",
      englishName: "Longyan Peanuts",
      category: "特产",
      taste: "颗粒香脆、坚果味浓、咸香回甘",
      profile: "以龙岩本地花生加工而成，常见咸酥、蒜香、五香等口味，颗粒饱满，香脆耐嚼，是闽西伴手礼和佐茶小食",
      history: "龙岩花生依托本地种植和炒制加工传统，随着特产经营和旅游消费成为城市名片。",
      recommendedSeason: "秋季新花生上市时最佳，四季可作零食",
      ingredients: ["花生", "盐", "蒜", "五香粉"],
      imageKeywords: ["龙岩花生", "Longyan peanuts"]
    }
  ]),
  makeCity("fujian-ningde", "宁德市", [
    {
      id: "fujian-ningde-fuding-roupian",
      name: "福鼎肉片",
      englishName: "Fuding Pork Slices",
      category: "小吃",
      taste: "肉片弹滑、汤酸微辣、香菜提鲜",
      profile: "以猪肉和淀粉搅打成肉浆，刮成薄片入汤，加入醋、辣椒、香菜和紫菜，口感弹滑爽口，是福鼎街头最具代表性的小吃",
      history: "福鼎肉片来自福鼎民间小吃摊和夜宵文化，凭借酸辣鲜爽的味道在宁德和福建多地走红。",
      recommendedSeason: "四季皆宜，夜宵和雨天热食最适合",
      ingredients: ["猪肉", "淀粉", "香醋", "香菜"],
      imageKeywords: ["福鼎肉片", "Fuding pork slices"]
    },
    {
      id: "fujian-ningde-fuding-baicha-yan",
      name: "福鼎白茶宴",
      englishName: "Fuding White Tea Banquet",
      category: "宴席菜",
      taste: "茶香清雅、菜味鲜爽、回甘温润",
      profile: "以福鼎白茶入菜或佐餐，常与鸡、鱼、虾、糕点和甜品搭配，茶香清淡，突出茶乡物产和闽东山海食材的结合",
      history: "福鼎白茶是宁德重要名茶，白茶宴随着茶旅融合、茶文化推广和地方餐饮创新逐渐形成。",
      recommendedSeason: "春季新茶上市时最佳",
      ingredients: ["福鼎白茶", "土鸡", "海鱼", "糕点"],
      imageKeywords: ["福鼎白茶宴", "Fuding white tea banquet"]
    },
    {
      id: "fujian-ningde-xiapu-haixian",
      name: "霞浦海鲜",
      englishName: "Xiapu Seafood",
      category: "海鲜",
      taste: "鲜甜清爽、海味浓郁、做法多样",
      profile: "依托霞浦滩涂和海湾水产，常见海带、紫菜、虾蟹、贝类和鱼鲜，清蒸、白灼、酱油水和煮汤都很常见",
      history: "霞浦海鲜与闽东渔业、滩涂养殖和摄影旅游餐饮相连，海产种类丰富，形成鲜明海岸味道。",
      recommendedSeason: "春秋海鲜肥美时最佳",
      ingredients: ["海鱼", "贝类", "海带", "紫菜"],
      imageKeywords: ["霞浦海鲜", "Xiapu seafood"]
    },
    {
      id: "fujian-ningde-dahuangyu",
      name: "宁德大黄鱼",
      englishName: "Ningde Large Yellow Croaker",
      category: "海鲜",
      taste: "鱼肉细嫩、鲜味清甜、汤汁醇美",
      profile: "以宁德海域养殖或捕捞的大黄鱼为主，可清蒸、红烧、煲汤或香煎，鱼肉细腻鲜甜，是宁德最具代表性的海产名品",
      history: "宁德大黄鱼依托三都澳等海域养殖产业和东海鱼鲜传统，逐渐成为福建海产的重要品牌。",
      recommendedSeason: "春秋最佳，鲜鱼上市时最美",
      ingredients: ["大黄鱼", "葱姜", "黄酒", "酱油"],
      imageKeywords: ["宁德大黄鱼", "Ningde large yellow croaker"]
    },
    {
      id: "fujian-ningde-gutian-yiner-geng",
      name: "古田银耳羹",
      englishName: "Gutian Tremella Soup",
      category: "甜点",
      taste: "清甜滑润、银耳软糯、滋味温和",
      profile: "以古田银耳炖煮成甜羹，常配莲子、红枣、枸杞和冰糖，汤体胶质感明显，清润甜美，是宁德山珍特产的经典吃法",
      history: "古田银耳是福建著名食用菌特产，银耳羹伴随菌菇种植、滋补甜品和伴手礼文化广泛流行。",
      recommendedSeason: "秋冬温热甜羹最佳，夏季冷藏也清爽",
      ingredients: ["古田银耳", "莲子", "红枣", "冰糖"],
      imageKeywords: ["古田银耳羹", "Gutian tremella soup"]
    }
  ])
]
