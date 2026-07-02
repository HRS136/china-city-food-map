import type { CityFood, Food } from "../types"

const province = "江西"
const provinceId = "jiangxi"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。江西饮食受赣江水系、鄱阳湖物产、赣南客家山地、赣西辣味传统和赣东北稻作文化共同影响，口味普遍鲜辣、香浓、下饭，也十分重视米粉、腊味、湖鲜、山珍、茶点和节令糕粑的日常表达。许多菜点看似朴素，却把辣椒、米香、烟火味、发酵香、锅气和本地食材处理得层次分明；有的适合在小馆里热辣上桌，有的常见于早市、夜宵、乡镇圩场和家庭宴席。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解当地物产、历史记忆、生活节奏和待客方式的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、交通往来、民间节令和本地餐饮传统密切相关。${seed.history}经过餐馆、街头摊点、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const jiangxi: CityFood[] = [
  makeCity("jiangxi-nanchang", "南昌市", [
    {
      id: "jiangxi-nanchang-banfen",
      name: "南昌拌粉",
      englishName: "Nanchang Mixed Rice Noodles",
      category: "米粉",
      taste: "米粉爽滑、酱香微辣、葱蒜香足",
      profile: "以细米粉烫熟后沥干，拌入酱油、辣椒油、萝卜干、花生米、葱花和蒜汁，口感清爽利落，是南昌人清晨最熟悉的一碗烟火味",
      history: "南昌拌粉依托江西稻米和米粉传统，在早点摊、小吃店和社区粉店中长期流行，逐渐成为外地人认识南昌早餐的第一入口。",
      recommendedSeason: "四季皆宜，清晨现拌最佳",
      ingredients: ["米粉", "辣椒油", "萝卜干", "花生米"],
      imageKeywords: ["南昌拌粉", "Nanchang mixed rice noodles"]
    },
    {
      id: "jiangxi-nanchang-waguan-tang",
      name: "瓦罐汤",
      englishName: "Jiangxi Clay Pot Soup",
      category: "汤羹",
      taste: "汤味醇厚、火候温润、原香清鲜",
      profile: "以小瓦罐盛入肉类、禽类、药食食材或菌菇，置入大缸中慢煨，汤汁清而有味，常与拌粉搭配，是南昌早餐和简餐的经典组合",
      history: "瓦罐汤与江西民间煨汤传统和城市早点文化密切相关，瓦罐慢火保留食材原味，形成南昌餐饮中的独特符号。",
      recommendedSeason: "秋冬最佳，四季早餐都常见",
      ingredients: ["排骨", "瓦罐", "莲藕", "枸杞"],
      imageKeywords: ["南昌瓦罐汤", "Jiangxi clay pot soup"]
    },
    {
      id: "jiangxi-nanchang-lihao-chaolarou",
      name: "藜蒿炒腊肉",
      englishName: "Stir-Fried Artemisia with Cured Pork",
      category: "名菜",
      taste: "藜蒿清香、腊肉咸香、鲜辣下饭",
      profile: "以鄱阳湖区藜蒿嫩茎搭配腊肉快炒，藜蒿带独特清香，腊肉提供油脂和烟熏味，是江西春季餐桌上辨识度极高的代表菜",
      history: "藜蒿炒腊肉依托鄱阳湖湿地野菜和江西腊味传统，过去是时令家常菜，如今成为赣菜馆的招牌菜之一。",
      recommendedSeason: "春季藜蒿鲜嫩时最佳",
      ingredients: ["藜蒿", "腊肉", "辣椒", "蒜"],
      imageKeywords: ["藜蒿炒腊肉", "stir fried artemisia cured pork"]
    },
    {
      id: "jiangxi-nanchang-baitanggao",
      name: "白糖糕",
      englishName: "Jiangxi White Sugar Cake",
      category: "甜点",
      taste: "外酥内糯、甜香柔和、米香明显",
      profile: "以糯米粉或米浆制成糕坯，炸至外层微酥后裹糖，入口甜润软糯，是南昌街头小吃和传统糕点中很受欢迎的一类",
      history: "白糖糕承接江西米食和油炸糕点传统，旧时常见于集市、庙会和早点摊，甜味朴素却很有怀旧感。",
      recommendedSeason: "四季皆宜，刚炸出锅最佳",
      ingredients: ["糯米粉", "白糖", "食用油", "米浆"],
      imageKeywords: ["南昌白糖糕", "Jiangxi white sugar cake"]
    },
    {
      id: "jiangxi-nanchang-chaofen",
      name: "南昌炒粉",
      englishName: "Nanchang Fried Rice Noodles",
      category: "米粉",
      taste: "锅气浓郁、米粉干香、咸鲜微辣",
      profile: "以米粉配鸡蛋、肉丝、青菜、豆芽和辣椒大火快炒，粉条干爽有韧性，锅气明显，是南昌夜宵、快餐和家常餐桌的高频选择",
      history: "南昌炒粉与江西米粉主食传统和城市小馆文化相连，因出餐快、饱腹感强、口味下饭而长期流行。",
      recommendedSeason: "四季皆宜，夜宵时段最常见",
      ingredients: ["米粉", "鸡蛋", "肉丝", "豆芽"],
      imageKeywords: ["南昌炒粉", "Nanchang fried rice noodles"]
    },
    {
      id: "jiangxi-nanchang-poyanghu-yutou",
      name: "鄱阳湖鱼头",
      englishName: "Poyang Lake Fish Head",
      category: "湖鲜",
      taste: "鱼肉鲜嫩、汤汁浓郁、鲜辣开胃",
      profile: "以鄱阳湖大鱼头为主，可剁椒蒸、红烧或炖汤，鱼头胶质丰厚，湖鲜味足，是南昌及周边湖鲜餐馆里的代表性大菜",
      history: "鄱阳湖鱼头依托鄱阳湖水产资源和江西鲜辣烹调传统，随湖鲜餐饮和旅游消费逐渐形成地方品牌。",
      recommendedSeason: "秋冬鱼头肥美时最佳",
      ingredients: ["鱼头", "剁椒", "姜蒜", "高汤"],
      imageKeywords: ["鄱阳湖鱼头", "Poyang Lake fish head"]
    },
    {
      id: "jiangxi-nanchang-sanbeiji",
      name: "三杯鸡",
      englishName: "Jiangxi Three-Cup Chicken",
      category: "名菜",
      taste: "酱香浓郁、鸡肉鲜嫩、酒香微甜",
      profile: "以鸡肉配米酒、酱油和油焖烧收汁，香气浓郁，肉质入味，江西版本常带赣菜鲜辣和家常火候，是宴席和餐馆中常见菜",
      history: "三杯鸡在江西、台湾等地都有流传，江西宁都等地尤具代表性，做法体现客家和赣南家常焖烧传统。",
      recommendedSeason: "四季皆宜，秋冬热食更香",
      ingredients: ["鸡肉", "米酒", "酱油", "姜蒜"],
      imageKeywords: ["江西三杯鸡", "Jiangxi three cup chicken"]
    },
    {
      id: "jiangxi-nanchang-mifen-zhengrou",
      name: "米粉蒸肉",
      englishName: "Steamed Pork with Rice Flour",
      category: "名菜",
      taste: "米粉软糯、肉香浓郁、咸鲜微辣",
      profile: "以五花肉裹炒香米粉和调味料，上笼蒸至肉质酥软，米粉吸收油脂后香糯入味，是江西家宴和年节餐桌上很常见的传统菜",
      history: "米粉蒸肉与江西稻米文化和蒸菜传统密切相关，既适合家庭制作，也常作为赣菜馆展示乡土味的一道菜。",
      recommendedSeason: "秋冬和年节最佳",
      ingredients: ["五花肉", "蒸肉米粉", "辣椒", "酱油"],
      imageKeywords: ["江西米粉蒸肉", "steamed pork with rice flour"]
    }
  ]),
  makeCity("jiangxi-jingdezhen", "景德镇市", [
    {
      id: "jiangxi-jingdezhen-lengfen",
      name: "冷粉",
      englishName: "Jingdezhen Cold Rice Noodles",
      category: "米粉",
      taste: "粉条爽滑、酸辣开胃、蒜香明显",
      profile: "以粗米粉煮熟冷却后拌入辣椒、蒜汁、酱油、醋、萝卜干和葱花，口感弹爽，味道直接，是景德镇街头最具代表性的凉拌粉",
      history: "冷粉源于景德镇市井小吃和夏季凉食传统，陶瓷工人、学生和游客都很熟悉这份快捷鲜辣的地方味道。",
      recommendedSeason: "夏季最佳，四季可作小吃",
      ingredients: ["米粉", "辣椒", "蒜汁", "萝卜干"],
      imageKeywords: ["景德镇冷粉", "Jingdezhen cold rice noodles"]
    },
    {
      id: "jiangxi-jingdezhen-jianshuiba",
      name: "碱水粑",
      englishName: "Alkaline Rice Cake",
      category: "小吃",
      taste: "米香筋韧、口感清爽、炒食咸香",
      profile: "以大米磨浆加碱水蒸制成粑，切片后可炒、煮或拌，口感韧而不黏，常配辣椒、腊肉和青菜，是景德镇日常米食代表",
      history: "碱水粑承接赣东北稻米加工传统，碱水让米粑更有韧性，适合保存和多种烹调。",
      recommendedSeason: "四季皆宜，春秋炒食最佳",
      ingredients: ["大米", "碱水", "腊肉", "辣椒"],
      imageKeywords: ["景德镇碱水粑", "alkaline rice cake"]
    },
    {
      id: "jiangxi-jingdezhen-cini-weiji",
      name: "瓷泥煨鸡",
      englishName: "Porcelain Clay-Baked Chicken",
      category: "名菜",
      taste: "鸡肉酥嫩、香气集中、原汁浓郁",
      profile: "以整鸡调味后包裹荷叶或纸，再用瓷泥封裹煨烤，开封时香气集中，鸡肉软嫩多汁，带有景德镇陶瓷城市的独特意象",
      history: "瓷泥煨鸡将景德镇陶瓷文化与民间泥封烹饪结合，常作为地方餐馆展示城市特色的创意传统菜。",
      recommendedSeason: "秋冬最佳，宴席聚餐适合",
      ingredients: ["土鸡", "荷叶", "葱姜", "瓷泥"],
      imageKeywords: ["瓷泥煨鸡", "porcelain clay baked chicken"]
    },
    {
      id: "jiangxi-jingdezhen-banji",
      name: "景德板鸡",
      englishName: "Jingde Pressed Chicken",
      category: "特产",
      taste: "咸香紧实、肉香浓郁、卤味耐嚼",
      profile: "以鸡肉腌制、卤制或压制成型，肉质紧实，香料味深入，可冷切佐酒，也可加热入菜，是景德镇周边传统禽肉制品",
      history: "景德板鸡来自地方熟食和腌卤传统，便于保存和携带，常见于年节馈赠和家庭待客。",
      recommendedSeason: "秋冬最佳，年节伴手礼常见",
      ingredients: ["鸡肉", "盐", "酱油", "香料"],
      imageKeywords: ["景德板鸡", "Jingde pressed chicken"]
    },
    {
      id: "jiangxi-jingdezhen-leping-taosu",
      name: "乐平桃酥",
      englishName: "Leping Walnut Cookie",
      category: "甜点",
      taste: "酥松香甜、入口易化、油香浓郁",
      profile: "以面粉、糖、油和核桃或芝麻烘烤而成，口感酥松，甜香明显，是乐平传统糕点和景德镇地区常见茶点",
      history: "乐平桃酥承接赣东北糕点作坊和茶食传统，因便于保存、适合馈赠而长期流行。",
      recommendedSeason: "四季皆宜，秋冬配茶更香",
      ingredients: ["面粉", "白糖", "食用油", "核桃"],
      imageKeywords: ["乐平桃酥", "Leping walnut cookie"]
    }
  ]),
  makeCity("jiangxi-pingxiang", "萍乡市", [
    {
      id: "jiangxi-pingxiang-xiaochaorou",
      name: "萍乡小炒肉",
      englishName: "Pingxiang Stir-Fried Pork",
      category: "名菜",
      taste: "鲜辣浓香、锅气十足、肉片嫩香",
      profile: "以猪肉片配辣椒、蒜苗和豆豉大火快炒，味道辛辣直接，锅气明显，是萍乡家常馆子里最能体现赣西辣味的一道菜",
      history: "萍乡小炒肉来自赣湘交界地区小炒传统，口味受辣椒饮食影响，适合下饭和快速出菜。",
      recommendedSeason: "四季皆宜，午晚餐最常见",
      ingredients: ["猪肉", "辣椒", "蒜苗", "豆豉"],
      imageKeywords: ["萍乡小炒肉", "Pingxiang stir fried pork"]
    },
    {
      id: "jiangxi-pingxiang-lianhua-xueya",
      name: "莲花血鸭",
      englishName: "Lianhua Blood Duck",
      category: "名菜",
      taste: "鲜辣醇厚、鸭肉紧实、酱汁浓郁",
      profile: "以鸭肉、鸭血和辣椒同炒同焖，鸭血包裹鸭肉形成浓厚酱汁，鲜辣下饭，是萍乡莲花县最具代表性的传统名菜",
      history: "莲花血鸭与莲花地方宴席和赣西辣味饮食有关，因独特的鸭血调味方式而在江西名菜中辨识度很高。",
      recommendedSeason: "秋冬最佳，宴席四季常见",
      ingredients: ["鸭肉", "鸭血", "辣椒", "姜蒜"],
      imageKeywords: ["莲花血鸭", "Lianhua blood duck"]
    },
    {
      id: "jiangxi-pingxiang-chaofen",
      name: "萍乡炒粉",
      englishName: "Pingxiang Fried Rice Noodles",
      category: "米粉",
      taste: "鲜辣干香、粉条爽韧、锅气浓郁",
      profile: "以米粉配肉丝、鸡蛋、豆芽和辣椒大火快炒，口味比许多地方炒粉更辣更香，是萍乡夜宵和街头快餐中的常见主食",
      history: "萍乡炒粉承接江西米粉传统，又受赣西辣味和小炒文化影响，形成干香重口的地方风格。",
      recommendedSeason: "四季皆宜，夜宵时段最受欢迎",
      ingredients: ["米粉", "鸡蛋", "豆芽", "辣椒"],
      imageKeywords: ["萍乡炒粉", "Pingxiang fried rice noodles"]
    },
    {
      id: "jiangxi-pingxiang-wugongshan-yansun",
      name: "武功山烟笋",
      englishName: "Wugong Mountain Smoked Bamboo Shoots",
      category: "山珍",
      taste: "笋香烟熏、口感脆韧、咸鲜下饭",
      profile: "以武功山山区竹笋经烟熏或晒制成笋干，再与腊肉、辣椒或肉片同炒，山野香气明显，是萍乡山区物产的代表",
      history: "武功山烟笋来自山区保存竹笋的传统方法，烟熏风味便于跨季节食用，也与当地腊味饮食相配。",
      recommendedSeason: "春季鲜笋加工，秋冬入菜最佳",
      ingredients: ["烟笋", "腊肉", "辣椒", "蒜"],
      imageKeywords: ["武功山烟笋", "Wugong Mountain smoked bamboo shoots"]
    },
    {
      id: "jiangxi-pingxiang-anyuan-huotui",
      name: "安源火腿",
      englishName: "Anyuan Ham",
      category: "特产",
      taste: "咸香浓郁、肉味醇厚、烟腊味足",
      profile: "以猪腿或猪肉经盐腌、风干和成熟制成，肉香浓郁，适合蒸食、炒菜和炖汤，是萍乡安源一带传统腌腊风味",
      history: "安源火腿与赣西腌腊肉食和矿区、乡镇年节饮食有关，过去常作为冬季储肉和待客食材。",
      recommendedSeason: "冬季腌制和年节食用最佳",
      ingredients: ["猪腿肉", "盐", "时间发酵", "香料"],
      imageKeywords: ["安源火腿", "Anyuan ham"]
    }
  ]),
  makeCity("jiangxi-jiujiang", "九江市", [
    {
      id: "jiangxi-jiujiang-chabing",
      name: "九江茶饼",
      englishName: "Jiujiang Tea Cake",
      category: "甜点",
      taste: "酥松香甜、茶点清雅、馅香细腻",
      profile: "以酥皮包入芝麻、桂花、糖馅或坚果馅烘烤，个头小巧，甜香不腻，是九江传统糕点和茶食伴手礼代表",
      history: "九江茶饼依托长江商埠和茶食文化流传，旧时适合旅途携带和待客佐茶，至今仍是地方名点。",
      recommendedSeason: "四季皆宜，秋冬配茶最佳",
      ingredients: ["面粉", "芝麻", "桂花", "白糖"],
      imageKeywords: ["九江茶饼", "Jiujiang tea cake"]
    },
    {
      id: "jiangxi-jiujiang-luobobing",
      name: "萝卜饼",
      englishName: "Jiujiang Radish Cake",
      category: "小吃",
      taste: "外酥内软、萝卜清甜、咸香温润",
      profile: "以面皮或米粉皮包入萝卜丝、肉末和葱花，经煎炸或烙制而成，外皮焦香，馅心清甜，是九江街头常见小吃",
      history: "萝卜饼来自江西民间糕粑和集市小吃传统，萝卜易得、清甜耐吃，适合冬季和早点摊供应。",
      recommendedSeason: "秋冬萝卜清甜时最佳",
      ingredients: ["萝卜", "面粉", "猪肉", "葱花"],
      imageKeywords: ["九江萝卜饼", "Jiujiang radish cake"]
    },
    {
      id: "jiangxi-jiujiang-poyanghu-yinyu",
      name: "鄱阳湖银鱼",
      englishName: "Poyang Lake Whitebait",
      category: "湖鲜",
      taste: "鱼体细嫩、鲜味清甜、口感轻盈",
      profile: "以鄱阳湖银鱼为主，可蒸蛋、煮汤或清炒，鱼体细小洁白，鲜味温和，是九江湖鲜餐桌上清雅的一类代表",
      history: "鄱阳湖银鱼依托江西最大淡水湖水产资源，长期出现在湖区家庭、酒楼和土特产市场中。",
      recommendedSeason: "春夏鲜鱼上市时最佳",
      ingredients: ["银鱼", "鸡蛋", "葱姜", "高汤"],
      imageKeywords: ["鄱阳湖银鱼", "Poyang Lake whitebait"]
    },
    {
      id: "jiangxi-jiujiang-xiushui-shaozi",
      name: "修水哨子",
      englishName: "Xiushui Shaozi",
      category: "小吃",
      taste: "外皮软糯、馅料咸香、乡土味浓",
      profile: "以薯粉、米粉或面皮包入肉丁、豆干、笋干等馅料，蒸熟后口感柔韧，是修水民间节令和待客场景中的传统小吃",
      history: "修水哨子与赣西北山区薯粉、米粉利用和年节礼俗有关，常在家庭手作和乡镇集市中出现。",
      recommendedSeason: "冬春和年节最佳",
      ingredients: ["薯粉", "猪肉", "豆干", "笋干"],
      imageKeywords: ["修水哨子", "Xiushui Shaozi"]
    },
    {
      id: "jiangxi-jiujiang-lushan-shiji",
      name: "庐山石鸡",
      englishName: "Lushan Stone Frog",
      category: "山珍",
      taste: "肉质细嫩、汤味鲜美、山野气息足",
      profile: "传统上指庐山山区石鸡类山珍，现代餐饮更强调合规养殖和保护要求，常以炖汤、清蒸或红烧呈现细嫩鲜味",
      history: "庐山石鸡作为地方名目与庐山山珍饮食记忆有关，现代食用需遵守野生动物保护和合规来源要求。",
      recommendedSeason: "夏秋传统食用较多，建议选择合规养殖来源",
      ingredients: ["合规石蛙", "姜片", "黄酒", "高汤"],
      imageKeywords: ["庐山石鸡", "Lushan stone frog"]
    }
  ]),
  makeCity("jiangxi-xinyu", "新余市", [
    {
      id: "jiangxi-xinyu-mala-yatou",
      name: "新余麻辣鸭头",
      englishName: "Xinyu Spicy Duck Head",
      category: "小吃",
      taste: "麻辣浓香、卤味厚重、越啃越香",
      profile: "以鸭头经卤制后加入辣椒、花椒和香料调味，香辣入骨，适合夜宵和佐酒，是新余街头熟食和小馆里很有存在感的风味",
      history: "新余麻辣鸭头与江西夜宵卤味、赣味重辣和街头小吃文化相关，因口味直接、社交属性强而流行。",
      recommendedSeason: "四季皆宜，夏夜和宵夜最常见",
      ingredients: ["鸭头", "辣椒", "花椒", "卤料"],
      imageKeywords: ["新余麻辣鸭头", "Xinyu spicy duck head"]
    },
    {
      id: "jiangxi-xinyu-xiannvhu-yuyan",
      name: "仙女湖鱼宴",
      englishName: "Xiannv Lake Fish Banquet",
      category: "宴席菜",
      taste: "湖鲜清甜、菜式丰富、汤味鲜醇",
      profile: "以仙女湖鱼类和水产组成宴席，可清蒸、红烧、炖汤、做鱼丸或鱼头菜，突出湖区鲜味和本地鲜辣调味",
      history: "仙女湖鱼宴依托新余仙女湖水域、旅游餐饮和湖鲜资源发展，成为地方待客和文旅体验的代表。",
      recommendedSeason: "春秋最佳，湖鲜肥美时最适合",
      ingredients: ["湖鱼", "鱼头", "豆腐", "辣椒"],
      imageKeywords: ["仙女湖鱼宴", "Xiannv Lake fish banquet"]
    },
    {
      id: "jiangxi-xinyu-fenyi-fagao",
      name: "分宜发糕",
      englishName: "Fenyi Rice Sponge Cake",
      category: "甜点",
      taste: "米香松软、甜润绵密、发酵香自然",
      profile: "以米粉或糯米粉发酵蒸制，糕体蓬松柔软，甜味温和，常在年节、婚庆和待客时出现，是分宜传统糕点代表",
      history: "分宜发糕与江西米食加工和节庆祈福习俗有关，名称寓意发达、高升，常作为喜庆食品。",
      recommendedSeason: "春节和喜庆宴席最应景",
      ingredients: ["米粉", "酒酿", "白糖", "红枣"],
      imageKeywords: ["分宜发糕", "Fenyi rice sponge cake"]
    },
    {
      id: "jiangxi-xinyu-chaofen",
      name: "新余炒粉",
      englishName: "Xinyu Fried Rice Noodles",
      category: "米粉",
      taste: "米粉干香、鲜辣下饭、锅气明显",
      profile: "以米粉配鸡蛋、肉丝、豆芽和辣椒快炒，粉条爽韧，味道鲜辣，是新余街头简餐和夜宵中很常见的主食",
      history: "新余炒粉延续江西米粉文化和城市小炒习惯，凭借快捷、实惠和重口味成为日常餐饮主角。",
      recommendedSeason: "四季皆宜，夜宵时段最受欢迎",
      ingredients: ["米粉", "鸡蛋", "肉丝", "辣椒"],
      imageKeywords: ["新余炒粉", "Xinyu fried rice noodles"]
    },
    {
      id: "jiangxi-xinyu-larou",
      name: "新余腊肉",
      englishName: "Xinyu Cured Pork",
      category: "特产",
      taste: "烟熏咸香、肉味浓郁、油润下饭",
      profile: "以猪肉经腌制、风干或烟熏制成，可炒笋干、蒜苗、辣椒或蒸食，香味浓郁，是新余冬季餐桌和年节储肉的代表",
      history: "新余腊肉与江西冬季腌腊传统、乡村年节和家庭储藏食材习惯有关，常与辣椒和山货同炒。",
      recommendedSeason: "冬季腌制和年节食用最佳",
      ingredients: ["猪肉", "盐", "辣椒", "烟熏料"],
      imageKeywords: ["新余腊肉", "Xinyu cured pork"]
    }
  ]),
  makeCity("jiangxi-yingtan", "鹰潭市", [
    {
      id: "jiangxi-yingtan-guixi-nacai",
      name: "贵溪捺菜",
      englishName: "Guixi Pickled Mustard Greens",
      category: "特产",
      taste: "酸香脆爽、咸鲜开胃、发酵味足",
      profile: "以芥菜或地方青菜经腌制发酵而成，口感脆爽，酸香开胃，可炒肉、拌粉、煮汤或作佐粥小菜，是贵溪地方特产",
      history: "贵溪捺菜源于民间保存蔬菜的经验，适应山区和乡镇饮食需求，后来成为鹰潭具有辨识度的酱腌菜。",
      recommendedSeason: "秋冬腌制最佳，四季佐餐可食",
      ingredients: ["芥菜", "盐", "辣椒", "米酒"],
      imageKeywords: ["贵溪捺菜", "Guixi pickled mustard greens"]
    },
    {
      id: "jiangxi-yingtan-shangqing-doufu",
      name: "上清豆腐",
      englishName: "Shangqing Tofu",
      category: "特产",
      taste: "豆香细嫩、口感清鲜、汤味温和",
      profile: "以上清镇一带豆腐入菜，质地细嫩，适合煎、炖、烧和入汤，豆香清雅，是龙虎山周边餐馆和农家菜中的常见食材",
      history: "上清豆腐与当地水质、豆制品作坊和道教名山旅游餐饮相连，体现鹰潭朴素清鲜的一面。",
      recommendedSeason: "四季皆宜，春秋清淡烹调最佳",
      ingredients: ["黄豆", "卤水", "清水", "葱花"],
      imageKeywords: ["上清豆腐", "Shangqing tofu"]
    },
    {
      id: "jiangxi-yingtan-niugufen",
      name: "鹰潭牛骨粉",
      englishName: "Yingtan Beef Bone Rice Noodles",
      category: "米粉",
      taste: "汤头浓香、米粉爽滑、牛骨味厚",
      profile: "以牛骨熬汤为底，配米粉、牛肉、辣椒和葱花，汤香浓郁，粉条顺滑，是鹰潭早餐和粉店中很受欢迎的一类",
      history: "鹰潭牛骨粉结合江西米粉传统和本地牛骨汤粉做法，随着车站、早市和社区粉店发展而流行。",
      recommendedSeason: "四季皆宜，冬季热汤粉最佳",
      ingredients: ["米粉", "牛骨汤", "牛肉", "辣椒"],
      imageKeywords: ["鹰潭牛骨粉", "Yingtan beef bone rice noodles"]
    },
    {
      id: "jiangxi-yingtan-longhushan-banli-shaoji",
      name: "龙虎山板栗烧鸡",
      englishName: "Longhu Mountain Chestnut Chicken",
      category: "名菜",
      taste: "鸡肉鲜嫩、板栗粉甜、酱香浓郁",
      profile: "以土鸡和板栗同烧，栗子吸收鸡汁后粉糯香甜，鸡肉入味，适合热锅上桌，是龙虎山周边农家菜代表",
      history: "龙虎山板栗烧鸡依托山地板栗资源和农家土鸡烹饪传统，随龙虎山旅游餐饮形成地方菜名片。",
      recommendedSeason: "秋季板栗上市时最佳",
      ingredients: ["土鸡", "板栗", "酱油", "姜蒜"],
      imageKeywords: ["龙虎山板栗烧鸡", "Longhu Mountain chestnut chicken"]
    },
    {
      id: "jiangxi-yingtan-yujiang-qiezigan",
      name: "余江茄子干",
      englishName: "Yujiang Dried Eggplant",
      category: "特产",
      taste: "茄香浓郁、咸鲜微辣、嚼劲明显",
      profile: "以茄子蒸晒或腌晒制成干菜，可炒肉、炖菜或拌辣椒，口感柔韧，味道浓缩，是余江乡土干菜代表",
      history: "余江茄子干来自江西农家晒制蔬菜和冬季储菜传统，便于保存，也适合与腊肉、辣椒同炒。",
      recommendedSeason: "夏秋晒制，秋冬入菜最佳",
      ingredients: ["茄子", "盐", "辣椒", "蒜"],
      imageKeywords: ["余江茄子干", "Yujiang dried eggplant"]
    }
  ]),
  makeCity("jiangxi-ganzhou", "赣州市", [
    {
      id: "jiangxi-ganzhou-xiaochaoyu",
      name: "赣南小炒鱼",
      englishName: "Gannan Stir-Fried Fish",
      category: "名菜",
      taste: "鱼肉鲜嫩、酸辣开胃、锅气浓郁",
      profile: "以草鱼或鲜鱼切块上浆滑炒，再配辣椒、姜蒜、米酒和酸味调料快炒，鱼肉嫩滑，味道鲜辣，是赣南客家风味代表菜",
      history: "赣南小炒鱼相传与王阳明在赣南的故事有关，现代赣州餐馆将其作为客家小炒和地方名菜推广。",
      recommendedSeason: "四季皆宜，春秋鱼鲜时最佳",
      ingredients: ["草鱼", "辣椒", "米酒", "姜蒜"],
      imageKeywords: ["赣南小炒鱼", "Gannan stir fried fish"]
    },
    {
      id: "jiangxi-ganzhou-ningdu-sanbeiji",
      name: "宁都三杯鸡",
      englishName: "Ningdu Three-Cup Chicken",
      category: "名菜",
      taste: "酒香浓郁、酱汁浓亮、鸡肉鲜嫩",
      profile: "以鸡肉配米酒、酱油和油焖烧收汁，宁都版本强调客家家常火候和浓香酱汁，是赣南餐桌上非常有代表性的鸡肉菜",
      history: "宁都三杯鸡被视为江西三杯鸡的重要源流之一，与客家迁徙、家常焖鸡和酒香调味传统密切相关。",
      recommendedSeason: "四季皆宜，秋冬热食更香",
      ingredients: ["鸡肉", "米酒", "酱油", "姜"],
      imageKeywords: ["宁都三杯鸡", "Ningdu three cup chicken"]
    },
    {
      id: "jiangxi-ganzhou-xingguo-mifenyu",
      name: "兴国米粉鱼",
      englishName: "Xingguo Steamed Fish with Rice Flour",
      category: "名菜",
      taste: "米粉香糯、鱼肉鲜嫩、辣香下饭",
      profile: "以鲜鱼块裹米粉和辣椒调料蒸制，米粉吸收鱼汁后香糯，鱼肉细嫩，是兴国客家宴席和家常蒸菜中的代表",
      history: "兴国米粉鱼承接赣南稻米、米粉和蒸菜传统，常在节庆、待客和家庭团聚时出现。",
      recommendedSeason: "四季皆宜，秋冬蒸食最佳",
      ingredients: ["鲜鱼", "蒸肉米粉", "辣椒", "姜蒜"],
      imageKeywords: ["兴国米粉鱼", "Xingguo steamed fish rice flour"]
    },
    {
      id: "jiangxi-ganzhou-ruijin-niuroutang",
      name: "瑞金牛肉汤",
      englishName: "Ruijin Beef Soup",
      category: "汤羹",
      taste: "汤鲜肉嫩、胡椒暖胃、咸香温润",
      profile: "以牛骨或牛肉熬汤，加入牛肉片、香菜、胡椒和米粉或粉丝，汤味鲜浓，是瑞金早餐和街头餐馆中常见的热汤",
      history: "瑞金牛肉汤结合赣南客家汤食和集镇早餐传统，适合山地城市清晨补充热量。",
      recommendedSeason: "秋冬最佳，清晨热汤最舒服",
      ingredients: ["牛肉", "牛骨汤", "香菜", "胡椒"],
      imageKeywords: ["瑞金牛肉汤", "Ruijin beef soup"]
    },
    {
      id: "jiangxi-ganzhou-navel-orange-banquet",
      name: "赣南脐橙宴",
      englishName: "Gannan Navel Orange Banquet",
      category: "宴席菜",
      taste: "果香清甜、酸甜开胃、菜式清爽",
      profile: "以赣南脐橙入凉菜、甜品、肉菜和饮品，橙香明亮，酸甜解腻，是当地农产品特产与现代餐饮结合的代表",
      history: "赣南脐橙是赣州重要农业品牌，脐橙宴随着特色农产品推广、乡村旅游和餐饮创新逐渐形成。",
      recommendedSeason: "冬季脐橙成熟时最佳",
      ingredients: ["赣南脐橙", "鸡肉", "蜂蜜", "米酒"],
      imageKeywords: ["赣南脐橙宴", "Gannan navel orange banquet"]
    }
  ]),
  makeCity("jiangxi-jian", "吉安市", [
    {
      id: "jiangxi-jian-jinggang-yansun",
      name: "井冈烟笋",
      englishName: "Jinggang Smoked Bamboo Shoots",
      category: "山珍",
      taste: "烟香浓郁、笋质脆韧、咸鲜下饭",
      profile: "以井冈山竹笋经烟熏或晒制成笋干，再与腊肉、辣椒、肉片同炒，山野香气明显，是井冈山区最具代表性的山珍之一",
      history: "井冈烟笋来自山区保存竹笋的传统，也与井冈山农家菜和红色旅游餐饮紧密相连。",
      recommendedSeason: "春季制笋，秋冬入菜最佳",
      ingredients: ["烟笋", "腊肉", "辣椒", "蒜"],
      imageKeywords: ["井冈烟笋", "Jinggang smoked bamboo shoots"]
    },
    {
      id: "jiangxi-jian-yongxin-gourou",
      name: "永新狗肉",
      englishName: "Yongxin Dog Meat",
      category: "传统肉食",
      taste: "香料浓郁、肉质紧实、咸香厚重",
      profile: "这是永新地方传统名目中的肉食菜，现代餐饮呈现需遵守当地法规和食材规范，通常强调香料焖烧、酱卤火候和冬令进补语境",
      history: "永新狗肉作为地方老味道保留在饮食记忆中，过去与乡镇集市、冬季宴饮和民间滋补习惯有关，现代食用选择因个人习惯差异较大。",
      recommendedSeason: "冬季传统食用较多",
      ingredients: ["合规肉食材", "辣椒", "香料", "米酒"],
      imageKeywords: ["永新狗肉", "Yongxin dog meat"]
    },
    {
      id: "jiangxi-jian-bosu-bing",
      name: "吉安薄酥饼",
      englishName: "Ji'an Thin Crispy Pastry",
      category: "甜点",
      taste: "薄脆酥松、甜香清雅、入口易化",
      profile: "以面粉、油酥、芝麻和糖馅烘烤成薄饼，层次轻薄，口感酥松，是吉安传统糕点和茶食伴手礼",
      history: "吉安薄酥饼与赣中糕饼作坊、茶食文化和节庆馈赠习俗有关，因便于保存和携带而流传。",
      recommendedSeason: "四季皆宜，秋冬配茶更香",
      ingredients: ["面粉", "芝麻", "白糖", "食用油"],
      imageKeywords: ["吉安薄酥饼", "Ji'an thin crispy pastry"]
    },
    {
      id: "jiangxi-jian-suichuan-banya",
      name: "遂川板鸭",
      englishName: "Suichuan Pressed Duck",
      category: "特产",
      taste: "咸香紧实、鸭香浓郁、腌腊味足",
      profile: "以鸭子经腌制、压制和风干制成，肉质紧实，香味浓郁，可蒸、炖或切片佐酒，是遂川传统腌腊食品",
      history: "遂川板鸭依托山区气候和腌腊技艺，旧时便于保存和馈赠，至今仍常见于年节餐桌。",
      recommendedSeason: "秋冬最佳，春节前后常见",
      ingredients: ["鸭肉", "盐", "香料", "姜"],
      imageKeywords: ["遂川板鸭", "Suichuan pressed duck"]
    },
    {
      id: "jiangxi-jian-anfu-huotui",
      name: "安福火腿",
      englishName: "Anfu Ham",
      category: "特产",
      taste: "咸鲜醇香、肉味浓郁、回味悠长",
      profile: "以猪后腿经腌制、晾晒和成熟制成，香气醇厚，可蒸食、炖汤或炒菜，是江西著名传统火腿之一",
      history: "安福火腿制作历史较久，依托吉安山区气候和传统腌制技艺，长期作为地方名产和宴席食材。",
      recommendedSeason: "秋冬入菜最佳，年节馈赠常见",
      ingredients: ["猪后腿", "盐", "时间发酵", "黄酒"],
      imageKeywords: ["安福火腿", "Anfu ham"]
    }
  ]),
  makeCity("jiangxi-yichun", "宜春市", [
    {
      id: "jiangxi-yichun-zhafen",
      name: "宜春扎粉",
      englishName: "Yichun Zha Rice Noodles",
      category: "米粉",
      taste: "粉条爽滑、汤拌皆宜、米香清晰",
      profile: "以大米制成细白米粉，可炒、拌、煮汤，常配辣椒、肉丝、鸡蛋和青菜，是宜春早市和家庭餐桌中很常见的主食",
      history: "宜春扎粉依托赣西稻米加工传统，因口感细滑、做法多样而长期在本地粉店和乡镇集市流行。",
      recommendedSeason: "四季皆宜，早餐和夜宵都常见",
      ingredients: ["米粉", "肉丝", "辣椒", "青菜"],
      imageKeywords: ["宜春扎粉", "Yichun rice noodles"]
    },
    {
      id: "jiangxi-yichun-yifeng-shaomai",
      name: "宜丰烧卖",
      englishName: "Yifeng Shaomai",
      category: "面点",
      taste: "皮薄馅香、糯米软润、咸鲜适口",
      profile: "以薄皮包入糯米、肉丁、香菇等馅料蒸制，外形紧凑，馅料油润，是宜丰传统早点和节庆点心代表",
      history: "宜丰烧卖承接赣西早点和米面点心传统，常见于茶点铺、早餐店和家庭宴席。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["面皮", "糯米", "猪肉", "香菇"],
      imageKeywords: ["宜丰烧卖", "Yifeng shaomai"]
    },
    {
      id: "jiangxi-yichun-gaoan-fuzhu",
      name: "高安腐竹",
      englishName: "Gao'an Tofu Skin Sticks",
      category: "特产",
      taste: "豆香浓郁、口感筋韧、吸汁入味",
      profile: "以黄豆浆表面凝结的豆皮晾干制成，泡发后可炒、炖、凉拌，豆香明显，是高安传统豆制品和家常菜重要食材",
      history: "高安腐竹与当地黄豆加工和豆制品作坊传统有关，因品质稳定、便于保存而成为宜春特产。",
      recommendedSeason: "四季皆宜，秋冬炖菜最佳",
      ingredients: ["黄豆", "清水", "盐", "高汤"],
      imageKeywords: ["高安腐竹", "Gao'an tofu skin sticks"]
    },
    {
      id: "jiangxi-yichun-zhangshu-yaoshan",
      name: "樟树药膳",
      englishName: "Zhangshu Herbal Cuisine",
      category: "药膳",
      taste: "药香温和、汤味醇厚、滋补感强",
      profile: "以樟树药材入汤、炖品和宴席菜，常与鸡、鸭、排骨、山药和菌菇搭配，强调药食同源，是药都樟树的餐饮表达",
      history: "樟树有药都之称，药膳随药材集散、养生文化和地方餐饮结合，形成具有城市标签的宴席体系。",
      recommendedSeason: "秋冬滋补最佳，四季可按体感选择",
      ingredients: ["中药材", "土鸡", "山药", "排骨"],
      imageKeywords: ["樟树药膳", "Zhangshu herbal cuisine"]
    },
    {
      id: "jiangxi-yichun-fengcheng-dongmitang",
      name: "丰城冻米糖",
      englishName: "Fengcheng Puffed Rice Candy",
      category: "甜点",
      taste: "酥脆香甜、米香浓郁、芝麻花生香足",
      profile: "以冻米、糖浆、芝麻和花生压制成块，口感酥脆，甜香不腻，是丰城传统年节糕糖和伴手礼",
      history: "丰城冻米糖与江西年节糖点、米食加工和走亲访友礼俗有关，春节前后制作和购买最为集中。",
      recommendedSeason: "春节前后最佳，秋冬配茶也适合",
      ingredients: ["冻米", "麦芽糖", "芝麻", "花生"],
      imageKeywords: ["丰城冻米糖", "Fengcheng puffed rice candy"]
    }
  ]),
  makeCity("jiangxi-fuzhou", "抚州市", [
    {
      id: "jiangxi-fuzhou-linchuan-niuza",
      name: "临川牛杂",
      englishName: "Linchuan Beef Offal",
      category: "小吃",
      taste: "卤香浓郁、鲜辣开胃、口感丰富",
      profile: "以牛肚、牛肠、牛肺等牛杂配辣椒和香料卤煮或炒制，口感层次丰富，香辣下饭，是临川街头和小馆里的代表风味",
      history: "临川牛杂与抚州集镇熟食、夜宵和牛肉汤粉文化相连，体现赣东饮食重香辣和实惠的特点。",
      recommendedSeason: "四季皆宜，秋冬热食最佳",
      ingredients: ["牛肚", "牛肠", "辣椒", "卤料"],
      imageKeywords: ["临川牛杂", "Linchuan beef offal"]
    },
    {
      id: "jiangxi-fuzhou-paofen",
      name: "抚州泡粉",
      englishName: "Fuzhou Jiangxi Rice Noodle Soup",
      category: "米粉",
      taste: "粉条柔滑、汤味鲜辣、配料家常",
      profile: "以米粉泡入热汤，配肉丝、青菜、辣椒、酸菜或牛杂等浇头，出餐快捷，汤粉温热，是抚州早餐和简餐中的常见选择",
      history: "抚州泡粉承接江西米粉文化和本地早点传统，粉店遍布街巷，是本地人日常生活的一部分。",
      recommendedSeason: "四季皆宜，清晨热汤粉最佳",
      ingredients: ["米粉", "肉丝", "青菜", "辣椒"],
      imageKeywords: ["抚州泡粉", "Fuzhou Jiangxi rice noodle soup"]
    },
    {
      id: "jiangxi-fuzhou-nanfeng-miju-yan",
      name: "南丰蜜橘宴",
      englishName: "Nanfeng Tangerine Banquet",
      category: "宴席菜",
      taste: "果香清甜、酸甜开胃、菜式清润",
      profile: "以南丰蜜橘入凉菜、甜点、肉菜和饮品，橘香清新，酸甜解腻，是地方水果特产与现代餐饮结合的代表",
      history: "南丰蜜橘种植历史悠久，是抚州重要农产品品牌，蜜橘宴随农旅融合和特色餐饮推广而形成。",
      recommendedSeason: "秋冬蜜橘成熟时最佳",
      ingredients: ["南丰蜜橘", "蜂蜜", "鸡肉", "糯米"],
      imageKeywords: ["南丰蜜橘宴", "Nanfeng tangerine banquet"]
    },
    {
      id: "jiangxi-fuzhou-guangchang-bailian-geng",
      name: "广昌白莲羹",
      englishName: "Guangchang White Lotus Soup",
      category: "甜点",
      taste: "莲香清雅、甜润软糯、口感温和",
      profile: "以广昌白莲配银耳、百合、红枣或冰糖炖成甜羹，莲子粉糯清香，是抚州广昌最具代表性的特产吃法",
      history: "广昌白莲种植历史较久，白莲羹结合地方农产、节庆甜品和滋补食俗，常作为待客甜汤。",
      recommendedSeason: "夏秋莲子上市时最佳，冬季热羹也适合",
      ingredients: ["白莲", "银耳", "冰糖", "红枣"],
      imageKeywords: ["广昌白莲羹", "Guangchang white lotus soup"]
    },
    {
      id: "jiangxi-fuzhou-chongren-maji",
      name: "崇仁麻鸡",
      englishName: "Chongren Spotted Chicken",
      category: "名菜",
      taste: "鸡肉鲜嫩、汤味醇厚、香气自然",
      profile: "以崇仁麻鸡为食材，可白切、炖汤或红烧，肉质细嫩，鸡味浓郁，是抚州地方禽类特产和宴席菜代表",
      history: "崇仁麻鸡依托本地家禽品种和养殖传统成名，常在农家菜、宴席和滋补汤品中出现。",
      recommendedSeason: "秋冬炖汤最佳，四季可食",
      ingredients: ["麻鸡", "姜片", "黄酒", "香菇"],
      imageKeywords: ["崇仁麻鸡", "Chongren spotted chicken"]
    }
  ]),
  makeCity("jiangxi-shangrao", "上饶市", [
    {
      id: "jiangxi-shangrao-yanshan-tangfen",
      name: "铅山烫粉",
      englishName: "Yanshan Hot Rice Noodles",
      category: "米粉",
      taste: "粉条柔韧、汤味鲜辣、浇头丰富",
      profile: "以铅山米粉烫熟后加入肉丝、青菜、辣椒和高汤，粉条细韧爽滑，是上饶铅山最具知名度的早餐小吃",
      history: "铅山烫粉依托当地米粉制作和早市粉店文化，因粉质好、汤头鲜而成为上饶代表性米粉。",
      recommendedSeason: "四季皆宜，清晨热食最佳",
      ingredients: ["铅山米粉", "肉丝", "辣椒", "高汤"],
      imageKeywords: ["铅山烫粉", "Yanshan hot rice noodles"]
    },
    {
      id: "jiangxi-shangrao-yiyang-niangao",
      name: "弋阳年糕",
      englishName: "Yiyang Rice Cake",
      category: "面点",
      taste: "米香筋糯、口感细腻、可甜可咸",
      profile: "以优质大米水磨蒸制成条状年糕，可炒、煮、煎或做汤，口感细白柔韧，是弋阳传统米食和年节食品",
      history: "弋阳年糕与赣东北稻作文化和春节步步高寓意有关，水磨工艺让其口感更细腻。",
      recommendedSeason: "春节前后最应景，冬季热炒也适合",
      ingredients: ["大米", "清水", "青菜", "肉丝"],
      imageKeywords: ["弋阳年糕", "Yiyang rice cake"]
    },
    {
      id: "jiangxi-shangrao-wuyuan-qigao",
      name: "婺源汽糕",
      englishName: "Wuyuan Steamed Rice Cake",
      category: "小吃",
      taste: "糕体松软、米香清甜、馅料咸香",
      profile: "以米浆发酵后蒸制，表面常撒肉末、豆干、虾米、葱花等，糕体柔软带孔，是婺源传统早点和乡土点心",
      history: "婺源汽糕与徽州米食和乡村早餐传统相连，蒸汽成糕的做法让其名字和口感都很有地方性。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["米浆", "肉末", "豆干", "葱花"],
      imageKeywords: ["婺源汽糕", "Wuyuan steamed rice cake"]
    },
    {
      id: "jiangxi-shangrao-poyanghu-yuyan",
      name: "鄱阳湖鱼宴",
      englishName: "Poyang Lake Fish Banquet",
      category: "宴席菜",
      taste: "湖鲜清甜、菜式丰富、鲜辣兼具",
      profile: "以鄱阳湖鱼虾蟹组成宴席，可清蒸、红烧、炖汤、剁椒蒸和鱼丸汤，突出湖区水产的鲜味和江西鲜辣调味",
      history: "鄱阳湖鱼宴依托上饶鄱阳湖水域和湖区渔业，随着旅游餐饮和农家乐发展形成地方品牌。",
      recommendedSeason: "春秋最佳，秋季鱼蟹更肥美",
      ingredients: ["湖鱼", "河虾", "螃蟹", "辣椒"],
      imageKeywords: ["鄱阳湖鱼宴", "Poyang Lake fish banquet"]
    },
    {
      id: "jiangxi-shangrao-wannian-gongmi-fan",
      name: "万年贡米饭",
      englishName: "Wannian Tribute Rice",
      category: "特产",
      taste: "米香清雅、饭粒软糯、回甘明显",
      profile: "以万年贡米蒸饭或入宴，米粒晶莹，香气清雅，可搭配腊味、鱼鲜和家常菜，是上饶万年县重要农产名片",
      history: "万年贡米种植历史悠久，名称带有贡品记忆，随着品牌化推广成为江西稻米文化的代表之一。",
      recommendedSeason: "秋季新米上市时最佳",
      ingredients: ["万年贡米", "清水", "腊肉", "青菜"],
      imageKeywords: ["万年贡米饭", "Wannian tribute rice"]
    }
  ])
]
