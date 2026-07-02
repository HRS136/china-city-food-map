import type { CityFood, Food } from "../types"

const province = "浙江"
const provinceId = "zhejiang"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。浙江饮食受山海江湖、钱塘水系、浙东港口、浙西山地和江南市镇生活共同影响，既重视清鲜本味，也讲究时令、刀工、火候和细致调味。许多菜点看似温和，却把湖鲜、海鲜、笋蔬、米面、酱腌、酒香和茶香处理得层次分明；有些适合在老字号餐馆慢慢品尝，有些则常出现在早市、夜宵、集市和家庭饭桌上。对于第一次认识${city}的人来说，它不只是一道可口的菜或点心，也是一条理解当地物产、历史记忆、生活节奏和待客方式的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的水土物产、商贸往来、节令习俗和本地餐饮传统密切相关。${seed.history}经过餐馆、街头小店、老字号、家庭厨房和旅游餐桌的长期传播，它逐渐形成稳定做法，也保留了不同地区、不同季节和不同师傅手中的细微变化。`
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

export const zhejiang: CityFood[] = [
  makeCity("zhejiang-hangzhou", "杭州市", [
    {
      id: "zhejiang-hangzhou-xihu-cuyu",
      name: "西湖醋鱼",
      englishName: "West Lake Vinegar Fish",
      category: "名菜",
      taste: "酸甜清鲜、鱼肉细嫩、芡汁明亮",
      profile: "以西湖草鱼或鲜活淡水鱼为主，汆熟后浇上糖醋芡汁，鱼肉保持嫩滑，酸甜味不厚重，是杭州湖鲜菜肴中最有知名度的一道",
      history: "西湖醋鱼常与杭州西湖文化和宋嫂鱼羹等传说相连，在传统杭帮菜馆中长期作为招牌菜出现。",
      recommendedSeason: "春秋最佳，鱼鲜肥美且口味清爽",
      ingredients: ["草鱼", "香醋", "白糖", "姜末"],
      imageKeywords: ["西湖醋鱼", "West Lake vinegar fish"]
    },
    {
      id: "zhejiang-hangzhou-longjing-xiaren",
      name: "龙井虾仁",
      englishName: "Longjing Shrimp",
      category: "名菜",
      taste: "虾仁鲜嫩、茶香清雅、口感洁净",
      profile: "以鲜虾仁搭配西湖龙井新茶炒制，虾仁洁白弹嫩，茶叶清香入味，色泽淡雅，是杭州把茶文化融入菜肴的代表",
      history: "龙井虾仁依托杭州龙井茶与江南河鲜食材发展，近现代杭帮菜馆将其打磨成极具地域辨识度的名菜。",
      recommendedSeason: "春季龙井新茶上市时最佳",
      ingredients: ["虾仁", "龙井茶", "蛋清", "淀粉"],
      imageKeywords: ["龙井虾仁", "Longjing shrimp"]
    },
    {
      id: "zhejiang-hangzhou-dongpo-rou",
      name: "东坡肉",
      englishName: "Dongpo Pork",
      category: "名菜",
      taste: "酱香醇厚、肥而不腻、入口软糯",
      profile: "以带皮五花肉切块，配黄酒、酱油和糖慢火焖制，成菜红亮油润，肉皮软糯，肥瘦层次分明，是杭帮菜中最具人文色彩的肉菜",
      history: "东坡肉与苏轼在杭州任职的故事相连，后在江南菜馆和家庭宴席中不断流传，成为杭州饮食文化标志。",
      recommendedSeason: "秋冬最佳，节庆家宴也常见",
      ingredients: ["五花肉", "黄酒", "酱油", "冰糖"],
      imageKeywords: ["杭州东坡肉", "Dongpo pork"]
    },
    {
      id: "zhejiang-hangzhou-jiaohua-tongji",
      name: "叫化童鸡",
      englishName: "Beggar's Chicken",
      category: "名菜",
      taste: "鸡肉酥嫩、荷香泥封、香气浓郁",
      profile: "以嫩鸡调味后包荷叶，再以泥封或现代烤制方式慢烤，开封时香气集中，鸡肉软烂入味，是杭州传统宴席菜之一",
      history: "叫化童鸡带有民间传说色彩，旧式泥封烹饪与荷叶香气结合，后来被杭帮菜馆规范成经典菜式。",
      recommendedSeason: "秋冬最佳，宴席聚餐尤其适合",
      ingredients: ["童子鸡", "荷叶", "黄酒", "葱姜"],
      imageKeywords: ["叫化童鸡", "Beggar's chicken Hangzhou"]
    },
    {
      id: "zhejiang-hangzhou-pianerchuan",
      name: "片儿川",
      englishName: "Pian Er Chuan Noodles",
      category: "面食",
      taste: "汤鲜面滑、笋香菜香、咸鲜开胃",
      profile: "以面条配雪菜、笋片和肉片烧制，汤头鲜咸，笋片脆嫩，雪菜提味，是杭州人熟悉的日常面食和早午餐选择",
      history: "片儿川源自杭州老面馆，名字与片状浇头和川烫面条的做法有关，长期服务于本地市民日常饮食。",
      recommendedSeason: "春季笋鲜时最佳，四季可食",
      ingredients: ["面条", "雪菜", "笋片", "猪肉片"],
      imageKeywords: ["杭州片儿川", "Pian Er Chuan noodles"]
    },
    {
      id: "zhejiang-hangzhou-congbaohui",
      name: "葱包桧",
      englishName: "Cong Bao Hui",
      category: "小吃",
      taste: "外脆内韧、葱香浓郁、酱味咸甜",
      profile: "以薄饼包裹油条和葱段，再压烤至焦香，刷甜面酱或辣酱食用，口感脆韧交错，是杭州街头很有故事感的小吃",
      history: "葱包桧的名称常与岳飞、秦桧的民间记忆相连，小吃本身在杭州早点摊和夜市中长期流传。",
      recommendedSeason: "四季皆宜，清晨现烤最香",
      ingredients: ["面饼", "油条", "葱", "甜面酱"],
      imageKeywords: ["杭州葱包桧", "Cong Bao Hui snack"]
    },
    {
      id: "zhejiang-hangzhou-dingshenggao",
      name: "定胜糕",
      englishName: "Dingsheng Cake",
      category: "甜点",
      taste: "米香松软、甜味温和、豆沙细腻",
      profile: "以米粉、糯米粉和豆沙蒸制，常呈淡红色，入口松软香甜，寓意吉祥，是杭州传统糕团中带有祝愿意味的点心",
      history: "定胜糕与江南节庆、考试和祈愿习俗有关，名称寄托必胜、顺遂之意，在糕团铺中很常见。",
      recommendedSeason: "春秋和节庆时最佳，四季可作茶点",
      ingredients: ["粳米粉", "糯米粉", "豆沙", "白糖"],
      imageKeywords: ["杭州定胜糕", "Dingsheng cake"]
    },
    {
      id: "zhejiang-hangzhou-xiaolongbao",
      name: "杭州小笼包",
      englishName: "Hangzhou Soup Dumplings",
      category: "面点",
      taste: "皮薄汤多、肉馅鲜香、口感柔润",
      profile: "以薄面皮包入鲜肉馅和皮冻，蒸熟后汤汁充盈，杭州版本口味较清雅，常在早点铺、面馆和小吃店中作为热腾腾的主角出现",
      history: "杭州小笼包吸收江南小笼点心技艺，并在本地早点文化中形成温和鲜美的日常风味。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["面粉", "猪肉", "皮冻", "葱姜"],
      imageKeywords: ["杭州小笼包", "Hangzhou soup dumplings"]
    }
  ]),
  makeCity("zhejiang-ningbo", "宁波市", [
    {
      id: "zhejiang-ningbo-tangyuan",
      name: "宁波汤圆",
      englishName: "Ningbo Tangyuan",
      category: "甜点",
      taste: "软糯香甜、黑芝麻浓郁、汤清味润",
      profile: "以糯米粉包入黑芝麻猪油馅，煮熟后外皮洁白细滑，馅心流沙香甜，是宁波最具知名度的传统甜食",
      history: "宁波汤圆与元宵节、团圆食俗和宁波糕团店传统密切相关，缸鸭狗等老字号让它广为传播。",
      recommendedSeason: "冬春最佳，元宵节前后最应景",
      ingredients: ["糯米粉", "黑芝麻", "猪油", "白糖"],
      imageKeywords: ["宁波汤圆", "Ningbo tangyuan"]
    },
    {
      id: "zhejiang-ningbo-honggao-qiangxie",
      name: "红膏炝蟹",
      englishName: "Marinated Red Roe Crab",
      category: "海鲜",
      taste: "咸鲜冰爽、蟹膏丰腴、海味浓烈",
      profile: "以膏蟹经盐水或调味汁腌渍后生食或冷食，蟹膏红润，蟹肉鲜甜，是宁波海鲜中极具地方个性的冷盘",
      history: "红膏炝蟹来自宁波沿海渔民保存和品尝鲜蟹的习惯，后来进入宴席冷菜与海鲜餐馆。",
      recommendedSeason: "秋冬蟹肥时最佳",
      ingredients: ["膏蟹", "盐", "黄酒", "姜"],
      imageKeywords: ["宁波红膏炝蟹", "marinated red roe crab"]
    },
    {
      id: "zhejiang-ningbo-xuecai-dahuangyu",
      name: "雪菜大黄鱼",
      englishName: "Yellow Croaker with Pickled Mustard",
      category: "海鲜",
      taste: "鱼肉细嫩、雪菜咸鲜、汤味醇厚",
      profile: "以大黄鱼配宁波雪菜烧制，雪菜的咸香衬出鱼肉鲜甜，汤汁下饭，是宁波海味与腌菜风味结合的经典菜",
      history: "宁波人善用雪菜与海鲜搭配，大黄鱼又曾是东海重要鱼获，这道菜体现了港口城市的家常智慧。",
      recommendedSeason: "春秋鱼鲜时最佳，冬季热烧也适合",
      ingredients: ["大黄鱼", "雪菜", "笋片", "葱姜"],
      imageKeywords: ["雪菜大黄鱼", "yellow croaker pickled mustard"]
    },
    {
      id: "zhejiang-ningbo-niangao",
      name: "宁波年糕",
      englishName: "Ningbo Rice Cake",
      category: "面点",
      taste: "米香清淡、口感筋糯、可甜可咸",
      profile: "以粳米制成年糕，质地细白有韧性，可炒、煮、汤烩或甜食，常见雪菜肉丝年糕和汤年糕，是宁波日常主食和年节食品",
      history: "宁波年糕与江南稻作文化和年节步步高寓意有关，水磨制作技艺让口感更细腻。",
      recommendedSeason: "冬春和春节前后最应景",
      ingredients: ["粳米", "雪菜", "猪肉丝", "高汤"],
      imageKeywords: ["宁波年糕", "Ningbo rice cake"]
    },
    {
      id: "zhejiang-ningbo-fenghua-yunaitou",
      name: "奉化芋艿头",
      englishName: "Fenghua Taro",
      category: "特产",
      taste: "粉糯细腻、香甜绵密、口感温和",
      profile: "以奉化出产的大芋艿入菜，可清蒸、红烧或做甜羹，芋肉粉糯细滑，带自然清香，是宁波农产特产代表",
      history: "奉化芋艿头依托当地土壤和种植传统成名，常在秋冬家宴、农家菜和节庆餐桌上出现。",
      recommendedSeason: "秋冬芋艿收获季最佳",
      ingredients: ["芋艿头", "葱", "酱油", "冰糖"],
      imageKeywords: ["奉化芋艿头", "Fenghua taro"]
    }
  ]),
  makeCity("zhejiang-wenzhou", "温州市", [
    {
      id: "zhejiang-wenzhou-yuwan",
      name: "温州鱼丸",
      englishName: "Wenzhou Fish Balls",
      category: "小吃",
      taste: "鱼肉弹嫩、汤清微酸、胡椒提香",
      profile: "以鲜鱼肉剁泥后调味成条状或丸状，下入清汤中煮熟，口感弹嫩，常配醋、胡椒和葱花，是温州街头小吃代表",
      history: "温州鱼丸依托瓯江口和东海鱼产，民间鱼糜加工技艺让它成为本地人熟悉的日常汤食。",
      recommendedSeason: "四季皆宜，秋冬热汤最佳",
      ingredients: ["鲜鱼肉", "淀粉", "醋", "胡椒"],
      imageKeywords: ["温州鱼丸", "Wenzhou fish balls"]
    },
    {
      id: "zhejiang-wenzhou-dengzhangao",
      name: "灯盏糕",
      englishName: "Dengzhan Cake",
      category: "小吃",
      taste: "外壳酥脆、馅心咸香、萝卜清甜",
      profile: "以米浆或面糊包裹萝卜丝、肉末等馅料油炸，形似灯盏，外脆里嫩，是温州人从小吃到大的街头点心",
      history: "灯盏糕在温州民间小吃摊中流传久远，名字来自传统器形，常见于集市和学校周边。",
      recommendedSeason: "秋冬热食最佳，四季可作小吃",
      ingredients: ["米浆", "萝卜丝", "猪肉", "葱花"],
      imageKeywords: ["温州灯盏糕", "Wenzhou Dengzhan cake"]
    },
    {
      id: "zhejiang-wenzhou-airen-songgao",
      name: "矮人松糕",
      englishName: "Airen Rice Cake",
      category: "甜点",
      taste: "松软甜润、米香明显、入口细腻",
      profile: "以糯米粉、粳米粉和糖蒸制，糕体松软，常夹豆沙或撒桂花，是温州传统糕点中很有知名度的一种",
      history: "矮人松糕因温州老字号和民间糕点师傅而成名，长期作为早餐、茶点和伴手礼流行。",
      recommendedSeason: "四季皆宜，秋冬配热茶更香",
      ingredients: ["糯米粉", "粳米粉", "豆沙", "白糖"],
      imageKeywords: ["矮人松糕", "Airen rice cake"]
    },
    {
      id: "zhejiang-wenzhou-yashe",
      name: "温州鸭舌",
      englishName: "Wenzhou Duck Tongue",
      category: "小吃",
      taste: "卤香浓郁、口感筋韧、咸鲜回甜",
      profile: "以鸭舌经卤制、酱制或风味包装加工而成，小巧耐嚼，香料味足，是温州夜宵、下酒菜和伴手礼中的代表",
      history: "温州鸭舌从地方卤味和熟食产业中走红，因便携、风味集中而逐渐成为城市名片。",
      recommendedSeason: "四季皆宜，夜宵和聚会常见",
      ingredients: ["鸭舌", "酱油", "香料", "黄酒"],
      imageKeywords: ["温州鸭舌", "Wenzhou duck tongue"]
    },
    {
      id: "zhejiang-wenzhou-nuomifan",
      name: "糯米饭",
      englishName: "Wenzhou Glutinous Rice",
      category: "早点",
      taste: "糯米软韧、肉汁咸香、油条酥脆",
      profile: "以蒸糯米搭配肉末汤汁、油条碎、香菇和葱花，软糯与酥脆并存，是温州早餐店中最有烟火气的一碗",
      history: "温州糯米饭来自本地早餐文化，简单食材通过肉汁和油条形成强烈记忆点，深受市民喜爱。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["糯米", "肉末", "油条", "香菇"],
      imageKeywords: ["温州糯米饭", "Wenzhou glutinous rice breakfast"]
    }
  ]),
  makeCity("zhejiang-jiaxing", "嘉兴市", [
    {
      id: "zhejiang-jiaxing-zongzi",
      name: "嘉兴粽子",
      englishName: "Jiaxing Zongzi",
      category: "小吃",
      taste: "糯米软糯、肉香浓郁、咸鲜油润",
      profile: "以糯米包裹五花肉、蛋黄或豆沙等馅料，经粽叶包扎蒸煮，咸肉粽最具代表性，是嘉兴最有全国知名度的传统食品",
      history: "嘉兴粽子与江南端午食俗、运河商贸和近现代品牌化经营有关，逐渐从节令食品变成全年可见的名吃。",
      recommendedSeason: "端午前后最应景，四季可食",
      ingredients: ["糯米", "五花肉", "粽叶", "酱油"],
      imageKeywords: ["嘉兴粽子", "Jiaxing zongzi"]
    },
    {
      id: "zhejiang-jiaxing-nanhu-chuancai",
      name: "南湖船菜",
      englishName: "Nanhu Boat Cuisine",
      category: "宴席菜",
      taste: "湖鲜清雅、菜式精细、口味柔和",
      profile: "以南湖水域风物和江南宴席为基础，常用鱼虾、菱藕、时蔬和家禽成席，讲究边游湖边品菜的水乡体验",
      history: "南湖船菜与嘉兴水乡生活、游船宴饮和江南文人雅集传统有关，现代旅游餐饮进一步强化了它的城市符号。",
      recommendedSeason: "春秋游湖时最佳",
      ingredients: ["湖鱼", "河虾", "莲藕", "时蔬"],
      imageKeywords: ["南湖船菜", "Nanhu boat cuisine"]
    },
    {
      id: "zhejiang-jiaxing-wufangzhai-zongzi",
      name: "五芳斋粽子",
      englishName: "Wufangzhai Zongzi",
      category: "小吃",
      taste: "米粒入味、馅料丰厚、粽香浓郁",
      profile: "以五芳斋品牌最具代表性的鲜肉粽、蛋黄肉粽等为主，糯米吸收酱香和肉香，粽叶清香突出，是嘉兴粽子的经典品牌表达",
      history: "五芳斋作为嘉兴老字号，把传统粽子制作、门店经营和现代食品工业结合起来，推动嘉兴粽子走向全国。",
      recommendedSeason: "端午最热闹，伴手礼四季常见",
      ingredients: ["糯米", "猪肉", "咸蛋黄", "粽叶"],
      imageKeywords: ["五芳斋粽子", "Wufangzhai zongzi"]
    },
    {
      id: "zhejiang-jiaxing-haining-gangrou",
      name: "海宁缸肉",
      englishName: "Haining Jar-Braised Pork",
      category: "名菜",
      taste: "酱香浓厚、肉质酥烂、肥而不腻",
      profile: "以猪肉放入缸器或深锅中慢火焖烧，酱色红亮，肉块酥软入味，是海宁地方宴席和家常待客中的传统肉菜",
      history: "海宁缸肉与江南酱烧肉食和乡土宴席习惯有关，缸器慢焖保留了旧式烹调记忆。",
      recommendedSeason: "秋冬最佳，节庆家宴常见",
      ingredients: ["五花肉", "酱油", "黄酒", "冰糖"],
      imageKeywords: ["海宁缸肉", "Haining jar braised pork"]
    },
    {
      id: "zhejiang-jiaxing-tongxiang-hangbaiju",
      name: "桐乡杭白菊美食",
      englishName: "Tongxiang White Chrysanthemum Cuisine",
      category: "特产",
      taste: "菊香清雅、甜润回甘、口味轻盈",
      profile: "以桐乡杭白菊入茶、甜羹、糕点或炖品，花香清淡，适合与梨、米糕、蜂蜜等搭配，展现嘉兴农产特产的清润气质",
      history: "桐乡杭白菊种植历史较久，既是茶饮药食资源，也逐渐被用于地方餐饮和文旅伴手礼。",
      recommendedSeason: "秋季菊花采收期最佳",
      ingredients: ["杭白菊", "冰糖", "梨", "糯米"],
      imageKeywords: ["桐乡杭白菊美食", "Tongxiang white chrysanthemum cuisine"]
    }
  ]),
  makeCity("zhejiang-huzhou", "湖州市", [
    {
      id: "zhejiang-huzhou-dahuntun",
      name: "湖州大馄饨",
      englishName: "Huzhou Large Wontons",
      category: "小吃",
      taste: "皮薄馅足、汤鲜味和、口感饱满",
      profile: "以较大的馄饨皮包入鲜肉、笋丁或蔬菜馅，煮入清汤，馅料实在，汤味温和，是湖州早点和正餐都常见的传统小吃",
      history: "湖州大馄饨承续江南馄饨传统，因个头较大、馅心丰富而形成地方特色。",
      recommendedSeason: "四季皆宜，秋冬热汤最佳",
      ingredients: ["馄饨皮", "猪肉", "笋丁", "高汤"],
      imageKeywords: ["湖州大馄饨", "Huzhou large wontons"]
    },
    {
      id: "zhejiang-huzhou-zhoushengji-huntun",
      name: "周生记馄饨",
      englishName: "Zhoushengji Wontons",
      category: "小吃",
      taste: "汤清味鲜、馄饨滑嫩、老店风味",
      profile: "以湖州老字号周生记的馄饨最为知名，馅料咸鲜，汤底清爽，常与鸡爪、卤味等搭配，是湖州城市小吃记忆的一部分",
      history: "周生记作为湖州老字号，长期经营馄饨和熟食，让本地馄饨从日常小吃变成游客也会专程寻找的味道。",
      recommendedSeason: "四季皆宜，清晨和午间最适合",
      ingredients: ["馄饨皮", "猪肉", "虾皮", "葱花"],
      imageKeywords: ["周生记馄饨", "Zhoushengji wontons"]
    },
    {
      id: "zhejiang-huzhou-taihu-sanbai",
      name: "太湖三白",
      englishName: "Taihu Three Whites",
      category: "河鲜",
      taste: "湖鲜清甜、肉质细嫩、味道轻盈",
      profile: "以太湖白鱼、白虾、银鱼为代表，湖州临太湖，常以清蒸、白灼、煮羹等方式突出鲜味，是湖鲜餐桌的重要组合",
      history: "太湖三白依托太湖渔业资源，在环太湖城市都有影响，湖州版本更强调清鲜和水乡时令。",
      recommendedSeason: "春夏湖鲜肥美时最佳",
      ingredients: ["白鱼", "白虾", "银鱼", "葱姜"],
      imageKeywords: ["湖州太湖三白", "Taihu three whites Huzhou"]
    },
    {
      id: "zhejiang-huzhou-changxing-gantiaomian",
      name: "长兴干挑面",
      englishName: "Changxing Dry Tossed Noodles",
      category: "面食",
      taste: "酱香浓郁、面条筋道、葱油鲜香",
      profile: "以面条煮熟后沥干，拌入酱油、葱油、肉燥或浇头，口感利落，香气集中，是长兴本地人熟悉的早餐面",
      history: "长兴干挑面来自本地面馆和早市文化，干拌形式方便快捷，适合忙碌清晨。",
      recommendedSeason: "四季皆宜，清晨现拌最佳",
      ingredients: ["面条", "酱油", "葱油", "肉燥"],
      imageKeywords: ["长兴干挑面", "Changxing dry tossed noodles"]
    },
    {
      id: "zhejiang-huzhou-anji-baicha-yan",
      name: "安吉白茶宴",
      englishName: "Anji White Tea Banquet",
      category: "宴席菜",
      taste: "茶香清雅、菜味鲜爽、山野气息足",
      profile: "以安吉白茶入菜或配餐，常与笋、鸡、鱼、豆腐和山野蔬菜组成茶宴，突出茶乡清香和山地物产的轻盈口味",
      history: "安吉白茶宴伴随安吉白茶品牌和乡村旅游发展而成熟，把茶饮文化延伸到地方宴席中。",
      recommendedSeason: "春季新茶上市时最佳",
      ingredients: ["安吉白茶", "春笋", "土鸡", "溪鱼"],
      imageKeywords: ["安吉白茶宴", "Anji white tea banquet"]
    }
  ]),
  makeCity("zhejiang-shaoxing", "绍兴市", [
    {
      id: "zhejiang-shaoxing-zuiji",
      name: "绍兴醉鸡",
      englishName: "Shaoxing Drunken Chicken",
      category: "名菜",
      taste: "酒香浓郁、鸡肉细嫩、咸鲜清爽",
      profile: "以熟鸡浸入绍兴黄酒和调味汁中入味，冷食时酒香清透，鸡肉紧实滑嫩，是绍兴酒香入菜的经典表达",
      history: "绍兴醉鸡依托黄酒酿造传统，宴席冷菜和家常待客都常见，体现酒乡菜肴的柔和风味。",
      recommendedSeason: "夏秋冷食最佳，宴席四季可见",
      ingredients: ["鸡肉", "绍兴黄酒", "盐", "葱姜"],
      imageKeywords: ["绍兴醉鸡", "Shaoxing drunken chicken"]
    },
    {
      id: "zhejiang-shaoxing-meigancai-kourou",
      name: "梅干菜扣肉",
      englishName: "Pork with Preserved Mustard Greens",
      category: "名菜",
      taste: "咸香浓郁、肉质酥软、菜香下饭",
      profile: "以五花肉先炸后蒸，搭配绍兴梅干菜慢蒸，菜香吸收油脂，肉片酥烂入味，是绍兴乡土宴席中的经典硬菜",
      history: "梅干菜扣肉与绍兴腌菜传统和农家待客习惯有关，梅干菜保存蔬菜的智慧成就了这道菜的核心风味。",
      recommendedSeason: "秋冬最佳，节庆家宴常见",
      ingredients: ["五花肉", "梅干菜", "酱油", "黄酒"],
      imageKeywords: ["绍兴梅干菜扣肉", "pork preserved mustard greens"]
    },
    {
      id: "zhejiang-shaoxing-huangjiu",
      name: "绍兴黄酒",
      englishName: "Shaoxing Rice Wine",
      category: "特产",
      taste: "酒香醇厚、入口柔和、回味甘润",
      profile: "以糯米、麦曲和水酿成，酒体琥珀色，既可饮用，也常用于烹调去腥增香，是绍兴饮食中贯穿菜肴、宴席和礼俗的重要风味",
      history: "绍兴黄酒酿造历史悠久，鉴湖水、酒坊工艺和酒文化共同塑造了绍兴酒乡形象。",
      recommendedSeason: "秋冬温饮最佳，四季可入菜",
      ingredients: ["糯米", "麦曲", "鉴湖水"],
      imageKeywords: ["绍兴黄酒", "Shaoxing rice wine"]
    },
    {
      id: "zhejiang-shaoxing-choudoufu",
      name: "臭豆腐",
      englishName: "Shaoxing Stinky Tofu",
      category: "小吃",
      taste: "外脆内嫩、闻臭吃香、酱香微辣",
      profile: "以发酵豆腐坯油炸，外壳金黄酥脆，内部柔软，蘸甜酱、辣酱或蒜汁食用，是绍兴街头最有辨识度的小吃之一",
      history: "绍兴臭豆腐与江南豆制品发酵传统和街头小吃文化有关，鲁迅故里等景区周边也常见。",
      recommendedSeason: "四季皆宜，冬季热食最香",
      ingredients: ["豆腐", "卤水", "甜酱", "辣酱"],
      imageKeywords: ["绍兴臭豆腐", "Shaoxing stinky tofu"]
    },
    {
      id: "zhejiang-shaoxing-huixiangdou",
      name: "茴香豆",
      englishName: "Fennel-Flavored Beans",
      category: "小吃",
      taste: "豆香软韧、茴香浓郁、咸鲜耐嚼",
      profile: "以蚕豆加茴香、盐和香料煮制，入口朴素耐嚼，常作为佐酒小食，与绍兴黄酒和老酒馆气质十分契合",
      history: "茴香豆因鲁迅作品和绍兴酒馆场景而广为人知，也是真实存在的本地佐酒小吃。",
      recommendedSeason: "四季皆宜，配黄酒最有地方感",
      ingredients: ["蚕豆", "茴香", "盐", "桂皮"],
      imageKeywords: ["绍兴茴香豆", "fennel flavored beans"]
    }
  ]),
  makeCity("zhejiang-jinhua", "金华市", [
    {
      id: "zhejiang-jinhua-huotui",
      name: "金华火腿",
      englishName: "Jinhua Ham",
      category: "特产",
      taste: "咸鲜醇香、肉香浓郁、回味悠长",
      profile: "以猪后腿经腌制、洗晒、发酵和成熟制成，肉色红润，香气深厚，可蒸、炖汤或入菜调味，是中国传统火腿代表",
      history: "金华火腿制作历史悠久，受当地气候、盐腌工艺和商贸传播影响，长期作为金华最具声誉的食品名片。",
      recommendedSeason: "秋冬入菜最佳，年节馈赠常见",
      ingredients: ["猪后腿", "盐", "时间发酵"],
      imageKeywords: ["金华火腿", "Jinhua ham"]
    },
    {
      id: "zhejiang-jinhua-subing",
      name: "金华酥饼",
      englishName: "Jinhua Crispy Cake",
      category: "面点",
      taste: "酥脆掉渣、梅干菜香、咸鲜油润",
      profile: "以油酥面皮包入梅干菜肉馅烘烤，外壳层层酥脆，内馅咸香，是金华街头和伴手礼中都很受欢迎的传统点心",
      history: "金华酥饼依托当地梅干菜、火腿和烘烤点心传统，随小吃店和旅游消费不断传播。",
      recommendedSeason: "四季皆宜，刚出炉时最佳",
      ingredients: ["面粉", "梅干菜", "猪肉", "芝麻"],
      imageKeywords: ["金华酥饼", "Jinhua crispy cake"]
    },
    {
      id: "zhejiang-jinhua-lanxi-jiziguo",
      name: "兰溪鸡子馃",
      englishName: "Lanxi Egg Pastry",
      category: "小吃",
      taste: "外皮焦香、蛋香浓郁、馅心鲜嫩",
      profile: "以面皮包入肉馅，煎烙时灌入鸡蛋液，使蛋香和肉香融合，成品外脆内嫩，是兰溪很有辨识度的传统小吃",
      history: "兰溪鸡子馃来自地方街头摊点和民间早点，灌蛋技法让它在金华小吃中格外有记忆点。",
      recommendedSeason: "四季皆宜，清晨现煎最香",
      ingredients: ["面粉", "鸡蛋", "猪肉", "葱花"],
      imageKeywords: ["兰溪鸡子馃", "Lanxi egg pastry"]
    },
    {
      id: "zhejiang-jinhua-yiwu-hongtang-mahua",
      name: "义乌红糖麻花",
      englishName: "Yiwu Brown Sugar Mahua",
      category: "甜点",
      taste: "香甜酥脆、红糖味浓、越嚼越香",
      profile: "以面团搓成麻花后油炸，再裹红糖或以红糖入味，口感酥脆甜香，是义乌传统糖点和伴手礼之一",
      history: "义乌红糖麻花依托义乌红糖加工与民间糕点传统，随市场商贸和节庆馈赠不断流传。",
      recommendedSeason: "秋冬最佳，春节前后常见",
      ingredients: ["面粉", "红糖", "芝麻", "食用油"],
      imageKeywords: ["义乌红糖麻花", "Yiwu brown sugar mahua"]
    },
    {
      id: "zhejiang-jinhua-dongyang-womian",
      name: "东阳沃面",
      englishName: "Dongyang Womian Noodles",
      category: "面食",
      taste: "汤汁浓稠、面条软滑、浇头丰盛",
      profile: "以面条配肉丝、笋干、豆腐皮、青菜等煮成浓汤面，汤面稠润，料多味足，是东阳家常和餐馆中都常见的面食",
      history: "东阳沃面来自当地民间面食传统，适合多人分享，常出现在婚宴、家宴和日常餐桌。",
      recommendedSeason: "秋冬热食最佳，四季可食",
      ingredients: ["面条", "肉丝", "笋干", "豆腐皮"],
      imageKeywords: ["东阳沃面", "Dongyang Womian noodles"]
    }
  ]),
  makeCity("zhejiang-quzhou", "衢州市", [
    {
      id: "zhejiang-quzhou-yatou",
      name: "衢州鸭头",
      englishName: "Quzhou Duck Head",
      category: "小吃",
      taste: "麻辣鲜香、卤味浓郁、越啃越香",
      profile: "以鸭头经卤煮后重口调味，辣味、香料味和卤香层层叠加，是衢州夜宵、街头熟食和外地游客印象最深的小吃之一",
      history: "衢州鸭头随本地卤味摊和夜宵文化兴起，麻辣鲜香的口味让衢州菜形成鲜明标签。",
      recommendedSeason: "四季皆宜，夜宵场景最常见",
      ingredients: ["鸭头", "辣椒", "花椒", "卤料"],
      imageKeywords: ["衢州鸭头", "Quzhou duck head"]
    },
    {
      id: "zhejiang-quzhou-santou-yizhang",
      name: "三头一掌",
      englishName: "Three Heads and One Palm",
      category: "名菜",
      taste: "香辣浓郁、卤香厚重、口感丰富",
      profile: "通常指兔头、鸭头、鱼头和鸭掌等衢州重口卤味组合，香辣鲜明，适合朋友聚餐和夜宵，是衢州风味的集中展示",
      history: "三头一掌由衢州卤味和辣味餐饮文化发展而来，集合多个高人气部位，成为外地人认识衢州菜的入口。",
      recommendedSeason: "四季皆宜，夏夜配饮品最热闹",
      ingredients: ["兔头", "鸭头", "鱼头", "鸭掌"],
      imageKeywords: ["衢州三头一掌", "Quzhou three heads and one palm"]
    },
    {
      id: "zhejiang-quzhou-longyou-fagao",
      name: "龙游发糕",
      englishName: "Longyou Rice Sponge Cake",
      category: "甜点",
      taste: "米香松软、甜润绵密、发酵香自然",
      profile: "以米粉发酵后蒸制，糕体松软有弹性，甜味温和，常在年节和喜庆场合出现，是龙游传统糕点代表",
      history: "龙游发糕与当地稻米加工和节庆祈福习俗有关，寓意发达、高升，常作为礼品和年糕点心。",
      recommendedSeason: "春节前后最应景，四季可作茶点",
      ingredients: ["米粉", "酒酿", "白糖", "红枣"],
      imageKeywords: ["龙游发糕", "Longyou rice sponge cake"]
    },
    {
      id: "zhejiang-quzhou-kaihua-qingshuiyu",
      name: "开化清水鱼",
      englishName: "Kaihua Clear Water Fish",
      category: "河鲜",
      taste: "鱼肉细嫩、汤味清鲜、山泉气息足",
      profile: "以开化山溪清水养殖或捕捞的鱼为主，常清蒸、炖汤或红烧，肉质紧实鲜甜，体现浙西山水物产的清爽风味",
      history: "开化清水鱼依托钱江源生态水域和山地渔业，随着生态旅游和农家乐发展成为地方名菜。",
      recommendedSeason: "春秋最佳，山溪鱼鲜活时最美",
      ingredients: ["清水鱼", "姜", "葱", "山泉水"],
      imageKeywords: ["开化清水鱼", "Kaihua clear water fish"]
    },
    {
      id: "zhejiang-quzhou-kaobing",
      name: "衢州烤饼",
      englishName: "Quzhou Baked Flatbread",
      category: "面点",
      taste: "外壳焦香、馅料咸香、葱肉味足",
      profile: "以面皮包入葱肉馅或梅干菜馅，贴炉或烤炉烤至外皮焦脆，个头不大却香气集中，是衢州街头常见小吃",
      history: "衢州烤饼来自本地炉烤面点传统，适合赶路和逛街时热食，后来成为游客爱买的小吃。",
      recommendedSeason: "四季皆宜，刚出炉时最佳",
      ingredients: ["面粉", "猪肉", "葱", "梅干菜"],
      imageKeywords: ["衢州烤饼", "Quzhou baked flatbread"]
    }
  ]),
  makeCity("zhejiang-zhoushan", "舟山市", [
    {
      id: "zhejiang-zhoushan-haixian",
      name: "舟山海鲜",
      englishName: "Zhoushan Seafood",
      category: "海鲜",
      taste: "鲜甜清爽、海味浓郁、做法多样",
      profile: "依托舟山群岛和东海渔场，常见鱼、虾、蟹、贝等海产，清蒸、白灼、红烧和盐烤都很常见，是海岛餐桌最直接的表达",
      history: "舟山海鲜与渔港、海岛生活和海洋捕捞传统密不可分，沈家门等渔港夜排档让它更具旅游知名度。",
      recommendedSeason: "春秋海鲜肥美时最佳",
      ingredients: ["海鱼", "虾", "贝类", "螃蟹"],
      imageKeywords: ["舟山海鲜", "Zhoushan seafood"]
    },
    {
      id: "zhejiang-zhoushan-daiyu",
      name: "舟山带鱼",
      englishName: "Zhoushan Hairtail",
      category: "海鲜",
      taste: "肉质细嫩、鲜味清甜、油脂丰润",
      profile: "以东海带鱼为主，舟山带鱼体形修长、肉质细腻，可清蒸、红烧、香煎或做风干制品，是舟山最具代表性的鱼类之一",
      history: "舟山带鱼依托东海渔场资源成名，长期是本地渔业、年货和家常餐桌的重要海味。",
      recommendedSeason: "冬季带鱼肥美时最佳",
      ingredients: ["带鱼", "姜", "黄酒", "酱油"],
      imageKeywords: ["舟山带鱼", "Zhoushan hairtail"]
    },
    {
      id: "zhejiang-zhoushan-suozixie",
      name: "梭子蟹",
      englishName: "Swimming Crab",
      category: "海鲜",
      taste: "蟹肉鲜甜、蟹膏丰腴、海味清爽",
      profile: "以舟山海域梭子蟹清蒸、葱油或红烧，肉质细甜，蟹壳鲜亮，是当地夏秋季海鲜排档和家庭餐桌的主角",
      history: "梭子蟹是舟山重要海产，随渔汛、港口市场和海鲜餐饮形成稳定消费习惯。",
      recommendedSeason: "秋季最佳，蟹肥时最受欢迎",
      ingredients: ["梭子蟹", "姜", "葱", "黄酒"],
      imageKeywords: ["舟山梭子蟹", "Zhoushan swimming crab"]
    },
    {
      id: "zhejiang-zhoushan-huangyuxiang",
      name: "黄鱼鲞",
      englishName: "Dried Yellow Croaker",
      category: "特产",
      taste: "咸鲜紧实、鱼香浓郁、越蒸越香",
      profile: "以黄鱼经剖洗、盐腌和晾晒制成，蒸食或红烧后咸香集中，是舟山传统海产保存方式和年节餐桌常见风味",
      history: "黄鱼鲞来自海岛居民保存鱼获的经验，风干腌制让海味可以跨季节食用，也形成独特家乡味。",
      recommendedSeason: "冬春最佳，年节餐桌常见",
      ingredients: ["黄鱼", "盐", "姜", "黄酒"],
      imageKeywords: ["舟山黄鱼鲞", "dried yellow croaker"]
    },
    {
      id: "zhejiang-zhoushan-shengsi-yibei",
      name: "嵊泗贻贝",
      englishName: "Shengsi Mussels",
      category: "海鲜",
      taste: "肉质肥嫩、海味鲜甜、口感饱满",
      profile: "以嵊泗海域养殖贻贝为主，可清蒸、蒜蓉、煮汤或做海鲜面，贝肉饱满，鲜味直接，是海岛养殖海鲜代表",
      history: "嵊泗贻贝依托海岛养殖产业和清洁海域资源，逐渐成为舟山海鲜品牌之一。",
      recommendedSeason: "夏秋最佳，鲜活贻贝上市时最美",
      ingredients: ["贻贝", "蒜蓉", "葱", "黄酒"],
      imageKeywords: ["嵊泗贻贝", "Shengsi mussels"]
    }
  ]),
  makeCity("zhejiang-taizhou", "台州市", [
    {
      id: "zhejiang-taizhou-shibingtong",
      name: "台州食饼筒",
      englishName: "Taizhou Stuffed Pancake Roll",
      category: "小吃",
      taste: "饼皮柔韧、馅料丰盛、咸鲜家常",
      profile: "以薄饼卷入炒米面、肉丝、蛋皮、豆芽、海鲜和蔬菜等多种馅料，卷成筒状食用，是台州节令和家常都常见的特色小吃",
      history: "食饼筒与台州民间节令、家庭团聚和沿海物产有关，清明、端午等时节尤其常见。",
      recommendedSeason: "春夏节令最应景，四季可食",
      ingredients: ["薄饼", "米面", "肉丝", "豆芽"],
      imageKeywords: ["台州食饼筒", "Taizhou stuffed pancake roll"]
    },
    {
      id: "zhejiang-taizhou-linhai-maixia",
      name: "临海麦虾",
      englishName: "Linhai Maixia Noodles",
      category: "面食",
      taste: "汤鲜面滑、配料丰富、咸鲜温润",
      profile: "以面糊或面团拨入汤中形成虾形面疙瘩，配虾皮、肉丝、香菇和蔬菜，汤面热乎丰盛，是临海传统家常面食",
      history: "临海麦虾并非真虾，而是因面疙瘩形似小虾得名，来自台州民间厨房和街头小店。",
      recommendedSeason: "秋冬热食最佳，四季可食",
      ingredients: ["面粉", "虾皮", "肉丝", "香菇"],
      imageKeywords: ["临海麦虾", "Linhai Maixia noodles"]
    },
    {
      id: "zhejiang-taizhou-wenling-qiangao",
      name: "温岭嵌糕",
      englishName: "Wenling Stuffed Rice Cake",
      category: "小吃",
      taste: "米糕软糯、馅料咸香、口感扎实",
      profile: "以热年糕片包入炒菜、肉丝、油条、豆腐干等馅料，像口袋一样装满配料，是温岭极具地方性的早餐和便餐",
      history: "温岭嵌糕来自台州年糕和街头早餐传统，因可自由搭配馅料而深受本地人喜爱。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["年糕", "油条", "肉丝", "豆腐干"],
      imageKeywords: ["温岭嵌糕", "Wenling stuffed rice cake"]
    },
    {
      id: "zhejiang-taizhou-jiangtangmian",
      name: "姜汤面",
      englishName: "Ginger Soup Noodles",
      category: "面食",
      taste: "姜香辛暖、汤味鲜浓、面条爽滑",
      profile: "以姜汤为底，加入面条、海鲜、肉片、蛋皮和青菜，辛香暖胃，常被视作台州沿海地区驱寒和待客的特色面",
      history: "姜汤面与台州沿海湿冷气候、渔民饮食和产妇食补习俗有关，后来成为日常餐馆常见面食。",
      recommendedSeason: "冬春最佳，雨天和寒冷时尤其适合",
      ingredients: ["面条", "生姜", "蛏子", "鸡蛋"],
      imageKeywords: ["台州姜汤面", "ginger soup noodles"]
    },
    {
      id: "zhejiang-taizhou-sanmen-qingxie",
      name: "三门青蟹",
      englishName: "Sanmen Mud Crab",
      category: "海鲜",
      taste: "蟹肉鲜甜、蟹膏丰厚、海味浓郁",
      profile: "以三门湾青蟹为主，常清蒸、葱油或红烧，肉质饱满，蟹黄蟹膏丰润，是台州沿海海鲜中最具品牌知名度的一种",
      history: "三门青蟹依托三门湾滩涂养殖和海水资源，随着品牌化推广成为浙江知名海鲜特产。",
      recommendedSeason: "秋季最佳，蟹肥时最鲜美",
      ingredients: ["青蟹", "姜", "葱", "黄酒"],
      imageKeywords: ["三门青蟹", "Sanmen mud crab"]
    }
  ]),
  makeCity("zhejiang-lishui", "丽水市", [
    {
      id: "zhejiang-lishui-jinyun-shaobing",
      name: "缙云烧饼",
      englishName: "Jinyun Baked Flatbread",
      category: "面点",
      taste: "外酥内香、梅干菜肉馅浓郁、炭火味足",
      profile: "以面皮包入梅干菜、猪肉和葱花，贴入炉壁烘烤，外皮焦香酥脆，内馅咸香油润，是丽水最有知名度的小吃之一",
      history: "缙云烧饼依托山区面食和炉烤技艺，随摊点经营和外出创业者传播到全国许多城市。",
      recommendedSeason: "四季皆宜，刚出炉时最佳",
      ingredients: ["面粉", "梅干菜", "猪肉", "葱花"],
      imageKeywords: ["缙云烧饼", "Jinyun baked flatbread"]
    },
    {
      id: "zhejiang-lishui-shanfenjiao",
      name: "丽水山粉饺",
      englishName: "Lishui Sweet Potato Starch Dumplings",
      category: "小吃",
      taste: "皮韧透明、馅料咸鲜、山乡味浓",
      profile: "以番薯粉制皮，包入萝卜丝、肉末、笋干等馅料，蒸熟后半透明有韧性，是丽水山地饮食中很有特色的传统小吃",
      history: "山粉饺来自浙西南山区对番薯粉的利用，旧时常在年节和待客时制作。",
      recommendedSeason: "冬春最佳，春节前后最应景",
      ingredients: ["番薯粉", "萝卜丝", "猪肉", "笋干"],
      imageKeywords: ["丽水山粉饺", "Lishui sweet potato starch dumplings"]
    },
    {
      id: "zhejiang-lishui-suichang-changzong",
      name: "遂昌长粽",
      englishName: "Suichang Long Zongzi",
      category: "小吃",
      taste: "糯米软香、形制修长、咸鲜耐嚼",
      profile: "以粽叶包裹糯米和肉、豆等馅料，形状较长，蒸煮后粽香浓郁，是遂昌山乡端午和年节中很有仪式感的食品",
      history: "遂昌长粽与山区端午食俗、家族制作和农家礼俗有关，长形外观让它区别于常见三角粽。",
      recommendedSeason: "端午前后最佳，节庆馈赠常见",
      ingredients: ["糯米", "粽叶", "猪肉", "赤豆"],
      imageKeywords: ["遂昌长粽", "Suichang long zongzi"]
    },
    {
      id: "zhejiang-lishui-qingtian-tianyu",
      name: "青田田鱼",
      englishName: "Qingtian Rice Field Fish",
      category: "河鲜",
      taste: "鱼肉细嫩、稻香清鲜、土腥味轻",
      profile: "以稻田共生养殖的田鱼为主，可红烧、清炖或油炸，肉质细嫩，带有山地稻田生态风味，是青田农耕文化的代表食材",
      history: "青田稻鱼共生系统历史悠久，被视作传统农业智慧，田鱼也因此成为地方餐桌和文旅展示的重要内容。",
      recommendedSeason: "秋季稻熟鱼肥时最佳",
      ingredients: ["田鱼", "姜", "葱", "酱油"],
      imageKeywords: ["青田田鱼", "Qingtian rice field fish"]
    },
    {
      id: "zhejiang-lishui-longquan-anren-yutou",
      name: "龙泉安仁鱼头",
      englishName: "Longquan Anren Fish Head",
      category: "名菜",
      taste: "汤味鲜辣、鱼头肥嫩、香气浓郁",
      profile: "以龙泉安仁一带鱼头入锅烧制，常带微辣和酱香，鱼头胶质丰富，汤汁浓厚，是丽水山城餐馆中的特色热菜",
      history: "安仁鱼头依托龙泉溪流湖库鱼产和地方餐馆经营，逐渐从乡镇风味发展成丽水代表菜之一。",
      recommendedSeason: "秋冬最佳，热锅食用最满足",
      ingredients: ["鱼头", "辣椒", "豆腐", "葱姜"],
      imageKeywords: ["龙泉安仁鱼头", "Longquan Anren fish head"]
    }
  ])
]
