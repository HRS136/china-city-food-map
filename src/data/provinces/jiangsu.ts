import type { CityFood, Food } from "../types"

const province = "江苏"
const provinceId = "jiangsu"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。江苏饮食横跨江南水乡、淮扬菜系、运河商埠、沿江沿海物产和苏北平原风味，讲究鲜味、火候、刀工与季节感，也重视小吃摊、茶社、老字号和家庭餐桌之间延续下来的日常口味。这道美食既能让人吃到当地食材的质感，也能感受到城市生活的节奏：有的适合清晨热腾腾地端上桌，有的常在宴席中压轴出现，有的则是逛街、赶集、走亲访友时最容易记住的味道。对于第一次认识${city}的人来说，它不仅是一道菜或点心，更像是一条入口清晰的味觉线索，把历史、物产、手艺和市井烟火连在一起。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、商贸往来和本地饮食传统密切相关。${seed.history}经过餐馆、茶社、街头摊点和家庭厨房的长期传播，它逐渐形成稳定做法，也保留了不同店家和不同季节里的细微变化。`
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

export const jiangsu: CityFood[] = [
  makeCity("jiangsu-nanjing", "南京市", [
    {
      id: "jiangsu-nanjing-yanshuiya",
      name: "盐水鸭",
      englishName: "Nanjing Salted Duck",
      category: "名菜",
      taste: "咸鲜清香、皮白肉嫩、油润不腻",
      profile: "以肥瘦适中的鸭子经腌、卤、晾等工序制成，成品皮白肉红，鸭香清爽，盐味入骨而不过重，是南京人宴席与日常熟食铺中都绕不开的风味",
      history: "南京自古有食鸭传统，盐水鸭在明清以来的城市饮食中不断成熟，因做法强调咸鲜清雅，被视作金陵菜的重要名片。",
      recommendedSeason: "秋季桂花鸭最有名，四季皆宜",
      ingredients: ["鸭肉", "盐", "花椒", "葱姜"],
      imageKeywords: ["南京盐水鸭", "Nanjing salted duck"]
    },
    {
      id: "jiangsu-nanjing-yaxue-fensi-tang",
      name: "鸭血粉丝汤",
      englishName: "Duck Blood Vermicelli Soup",
      category: "小吃",
      taste: "汤鲜味厚、粉丝爽滑、鸭杂鲜香",
      profile: "以鸭汤为底，加入鸭血、粉丝、鸭肠、鸭肝和油豆腐等配料，汤面清亮却滋味充足，是南京街头从早餐到夜宵都很常见的热汤小吃",
      history: "南京鸭馔丰富，鸭血粉丝汤从熟食摊和小吃店中发展起来，集合了鸭汤、鸭杂和粉丝的平民化吃法。",
      recommendedSeason: "秋冬热食最暖身，雨天也很适合",
      ingredients: ["鸭血", "粉丝", "鸭肠", "鸭肝", "鸭汤"],
      imageKeywords: ["南京鸭血粉丝汤", "duck blood vermicelli soup"]
    },
    {
      id: "jiangsu-nanjing-niurou-guotie",
      name: "牛肉锅贴",
      englishName: "Beef Pot Stickers",
      category: "小吃",
      taste: "底壳焦脆、馅心多汁、牛肉鲜香",
      profile: "以面皮包入调味牛肉馅，入平底锅煎至底部金黄酥脆，入口先脆后嫩，常配辣油、香醋或汤品，是南京早点铺的经典选择",
      history: "牛肉锅贴与南京回民饮食、市井早点文化关系紧密，长期在夫子庙、老门东和社区小店中流传。",
      recommendedSeason: "四季皆宜，清晨现煎最香",
      ingredients: ["面粉", "牛肉", "葱姜", "香油"],
      imageKeywords: ["南京牛肉锅贴", "Nanjing beef pot stickers"]
    },
    {
      id: "jiangsu-nanjing-kaoya",
      name: "南京烤鸭",
      englishName: "Nanjing Roast Duck",
      category: "名菜",
      taste: "皮香肉嫩、卤汁咸鲜、回味微甜",
      profile: "以烤制鸭肉搭配特制卤汁食用，鸭皮油润，鸭肉细嫩，吃法更重卤汁的鲜香与本地口味的柔和，是南京熟食店和饭馆中的招牌鸭馔",
      history: "南京烤鸭历史悠久，与金陵食鸭传统一脉相承，对后来多地烤鸭做法也有影响。",
      recommendedSeason: "四季皆宜，节假日聚餐常见",
      ingredients: ["鸭肉", "麦芽糖", "卤汁", "葱姜"],
      imageKeywords: ["南京烤鸭", "Nanjing roast duck"]
    },
    {
      id: "jiangsu-nanjing-guihua-tang-yumiao",
      name: "桂花糖芋苗",
      englishName: "Sweet Taro Sprouts with Osmanthus",
      category: "甜点",
      taste: "甜润软糯、桂花清香、入口温和",
      profile: "以芋苗或小芋艿煮至软糯，再加入红糖、藕粉和桂花调成浓稠甜羹，香气细柔，是南京秋冬季很受欢迎的传统甜品",
      history: "桂花糖芋苗依托江南桂花与芋类食材，常见于南京甜品铺和夫子庙小吃场景。",
      recommendedSeason: "秋冬最佳，桂花上市时风味更足",
      ingredients: ["芋苗", "红糖", "藕粉", "桂花"],
      imageKeywords: ["桂花糖芋苗", "sweet taro osmanthus soup"]
    },
    {
      id: "jiangsu-nanjing-meihuagao",
      name: "梅花糕",
      englishName: "Plum Blossom Cake",
      category: "甜点",
      taste: "外壳焦香、内馅软甜、造型讨喜",
      profile: "以梅花形模具烘烤米面糊，内包豆沙、果仁或小元宵，表面点缀红绿丝，热食时甜香明显，是南京街头点心的怀旧代表",
      history: "梅花糕在江南多地流传，南京版本因夫子庙等小吃街区而被更多游客熟悉。",
      recommendedSeason: "秋冬热食最佳，节庆逛街时常见",
      ingredients: ["米粉", "豆沙", "白糖", "果仁"],
      imageKeywords: ["南京梅花糕", "plum blossom cake"]
    },
    {
      id: "jiangsu-nanjing-chidou-yuanxiao",
      name: "赤豆元宵",
      englishName: "Red Bean Glutinous Rice Balls",
      category: "甜点",
      taste: "豆香浓郁、元宵软糯、甜而不腻",
      profile: "以赤豆熬成细腻甜汤，加入小元宵、藕粉和桂花调味，汤体浓润，适合做饭后甜羹，也是南京小吃铺里很有亲和力的甜味选择",
      history: "赤豆元宵结合江南甜羹传统与元宵节食俗，后来成为南京全年都能吃到的日常甜品。",
      recommendedSeason: "冬春最佳，元宵节前后更应景",
      ingredients: ["赤豆", "糯米粉", "藕粉", "桂花"],
      imageKeywords: ["南京赤豆元宵", "red bean glutinous rice balls"]
    },
    {
      id: "jiangsu-nanjing-pidumian",
      name: "皮肚面",
      englishName: "Pork Skin Noodles",
      category: "面食",
      taste: "汤头鲜香、皮肚蓬松、面条筋道",
      profile: "以炸发猪皮肚配面条、青菜、肉丝或腰花等浇头，汤面热闹丰盛，皮肚吸汤后口感松软，是南京面馆里的特色品类",
      history: "皮肚面来自南京本地面馆文化，体现了熟食、汤面和浇头组合的城市化吃法。",
      recommendedSeason: "秋冬热汤面最受欢迎，四季可食",
      ingredients: ["面条", "皮肚", "青菜", "肉丝", "高汤"],
      imageKeywords: ["南京皮肚面", "Nanjing pork skin noodles"]
    }
  ]),
  makeCity("jiangsu-wuxi", "无锡市", [
    {
      id: "jiangsu-wuxi-xiaolong",
      name: "无锡小笼",
      englishName: "Wuxi Soup Dumplings",
      category: "面点",
      taste: "甜咸鲜香、汤汁充盈、皮薄馅嫩",
      profile: "以薄皮包入鲜肉馅和皮冻，蒸熟后汤汁充足，无锡口味甜意较明显，入口鲜甜柔和，是当地早茶和点心铺中的代表",
      history: "无锡小笼吸收江南点心技艺，又形成偏甜的梁溪风味，常与本地老字号点心店联系在一起。",
      recommendedSeason: "四季皆宜，清晨现蒸最佳",
      ingredients: ["面粉", "猪肉", "皮冻", "酱油"],
      imageKeywords: ["无锡小笼", "Wuxi soup dumplings"]
    },
    {
      id: "jiangsu-wuxi-jiangpaigu",
      name: "酱排骨",
      englishName: "Wuxi Braised Spare Ribs",
      category: "名菜",
      taste: "酱香甜润、肉质酥烂、色泽红亮",
      profile: "以猪肋排经焯煮、收汁和酱烧而成，糖色与酱香融合，成品红亮油润，是无锡本帮风味中最具辨识度的甜口肉菜之一",
      history: "无锡酱排骨依托近代城市餐饮和熟食作坊发展，甜咸浓油赤酱的风格成为地方名片。",
      recommendedSeason: "秋冬适合热食，伴手礼四季常见",
      ingredients: ["猪肋排", "酱油", "冰糖", "黄酒"],
      imageKeywords: ["无锡酱排骨", "Wuxi braised spare ribs"]
    },
    {
      id: "jiangsu-wuxi-taihu-sanbai",
      name: "太湖三白",
      englishName: "Taihu Three Whites",
      category: "河鲜",
      taste: "清鲜细嫩、湖味明显、口感轻盈",
      profile: "通常指太湖白鱼、白虾和银鱼，做法以清蒸、白灼、羹汤为主，突出湖鲜本味，是无锡太湖饮食最直接的物产表达",
      history: "太湖三白得益于太湖水产资源，长期出现在湖滨饭店和渔家餐桌上，代表江南湖鲜审美。",
      recommendedSeason: "春夏湖鲜肥美时最佳",
      ingredients: ["白鱼", "白虾", "银鱼", "葱姜"],
      imageKeywords: ["太湖三白", "Taihu three whites"]
    },
    {
      id: "jiangsu-wuxi-yulanbing",
      name: "玉兰饼",
      englishName: "Yulan Cake",
      category: "小吃",
      taste: "外酥内糯、馅心咸香、油润不腻",
      profile: "以糯米面包入肉馅或豆沙馅后煎炸，外层金黄香脆，内里软糯，是无锡传统点心中兼具饱腹感和香气的一种",
      history: "玉兰饼在无锡点心铺中流传已久，因外形与玉兰花意象相关而得名，常作为早点或茶点。",
      recommendedSeason: "秋冬热食最佳，四季可作早点",
      ingredients: ["糯米粉", "猪肉", "葱姜", "酱油"],
      imageKeywords: ["无锡玉兰饼", "Wuxi yulan cake"]
    },
    {
      id: "jiangsu-wuxi-liangxi-cuishan",
      name: "梁溪脆鳝",
      englishName: "Liangxi Crispy Eel",
      category: "名菜",
      taste: "酥脆甜咸、鳝香浓郁、回味微酸",
      profile: "以鳝丝炸至酥脆后挂汁调味，讲究火候和收汁，入口先脆后香，甜、咸、鲜、酸交织，是无锡传统宴席菜代表",
      history: "梁溪脆鳝与无锡水乡鳝鱼资源和本地甜口调味有关，常见于传统锡帮菜馆。",
      recommendedSeason: "夏秋鳝鱼肥美时最佳",
      ingredients: ["鳝鱼", "酱油", "糖", "醋"],
      imageKeywords: ["梁溪脆鳝", "Liangxi crispy eel"]
    }
  ]),
  makeCity("jiangsu-xuzhou", "徐州市", [
    {
      id: "jiangsu-xuzhou-diguoji",
      name: "地锅鸡",
      englishName: "Diguo Chicken",
      category: "名菜",
      taste: "酱香浓郁、鸡肉入味、饼香吸汤",
      profile: "以铁锅炖鸡为主，锅边贴上面饼，鸡肉、土豆和饼子在同一锅中成熟，汤汁浓厚，饼底吸满肉香，是徐州豪爽饮食的代表",
      history: "地锅鸡源于苏鲁豫皖交界地区的农家锅灶饮食，后在徐州餐饮中形成稳定招牌。",
      recommendedSeason: "秋冬围锅热食最佳",
      ingredients: ["鸡肉", "面粉", "土豆", "辣椒"],
      imageKeywords: ["徐州地锅鸡", "Xuzhou diguo chicken"]
    },
    {
      id: "jiangsu-xuzhou-bazirou",
      name: "徐州把子肉",
      englishName: "Xuzhou Braised Pork Slices",
      category: "名菜",
      taste: "酱香厚重、肥而不腻、下饭浓郁",
      profile: "以大片五花肉经酱卤慢炖而成，常与米饭、青菜、豆制品同食，肉片软烂入味，是徐州快餐和家常肉菜的高人气选择",
      history: "把子肉在鲁南苏北一带流行，徐州版本因城市饭铺和工薪餐饮场景而广为人知。",
      recommendedSeason: "四季皆宜，冬季热饭搭配最满足",
      ingredients: ["五花肉", "酱油", "香料", "青菜"],
      imageKeywords: ["徐州把子肉", "Xuzhou braised pork slices"]
    },
    {
      id: "jiangsu-xuzhou-yangroutang",
      name: "羊肉汤",
      englishName: "Xuzhou Mutton Soup",
      category: "汤羹",
      taste: "汤白鲜浓、羊肉香醇、胡椒暖胃",
      profile: "以羊骨和羊肉长时间熬汤，汤色乳白，肉片鲜嫩，常配烧饼、辣椒油和香菜，是徐州及周边冬季最有存在感的热汤",
      history: "徐州地处南北交汇，羊肉汤吸收北方羊肉饮食习惯，并融入本地早市和夜市文化。",
      recommendedSeason: "冬季最佳，寒冷清晨尤其适合",
      ingredients: ["羊肉", "羊骨", "胡椒", "香菜"],
      imageKeywords: ["徐州羊肉汤", "Xuzhou mutton soup"]
    },
    {
      id: "jiangsu-xuzhou-luomo-sanzi",
      name: "烙馍卷馓子",
      englishName: "Luomo with Sanzi",
      category: "小吃",
      taste: "薄饼柔韧、馓子酥脆、咸香爽口",
      profile: "以薄而韧的烙馍卷入酥脆馓子、蔬菜和酱料，软硬对比鲜明，做法朴素却很有地方性，是徐州街头和家庭常见吃法",
      history: "烙馍是苏北面食传统的重要组成，卷馓子的吃法来自民间日常搭配，方便携带又有饱腹感。",
      recommendedSeason: "春夏配凉菜清爽，四季可食",
      ingredients: ["面粉", "馓子", "黄瓜", "酱料"],
      imageKeywords: ["烙馍卷馓子", "luomo sanzi wrap"]
    },
    {
      id: "jiangsu-xuzhou-peixian-gourou",
      name: "沛县狗肉",
      englishName: "Peixian Dog Meat",
      category: "传统肉食",
      taste: "酱香浓厚、肉质紧实、香料味足",
      profile: "以沛县传统卤制方式烹调，重香料、重火候，成品色泽深红，常作为地方老味道被提及，现代食客也会依据个人饮食习惯选择尝试",
      history: "沛县狗肉在当地有较长民俗记忆，旧时多与集市熟食、节令进补和民间宴饮有关。",
      recommendedSeason: "秋冬传统食用较多",
      ingredients: ["狗肉", "酱油", "八角", "桂皮"],
      imageKeywords: ["沛县狗肉", "Peixian dog meat"]
    }
  ]),
  makeCity("jiangsu-changzhou", "常州市", [
    {
      id: "jiangsu-changzhou-damagao",
      name: "常州大麻糕",
      englishName: "Changzhou Sesame Cake",
      category: "面点",
      taste: "芝麻香浓、层次酥松、甜咸皆宜",
      profile: "以面粉、芝麻和油酥制成，形大而薄，烘烤后香脆酥松，可做甜馅或咸馅，是常州传统点心和伴手礼代表",
      history: "常州大麻糕与江南糕点铺和茶食文化关系密切，因芝麻铺面、香气突出而流传。",
      recommendedSeason: "四季皆宜，秋冬配热茶更香",
      ingredients: ["面粉", "芝麻", "猪油", "白糖"],
      imageKeywords: ["常州大麻糕", "Changzhou sesame cake"]
    },
    {
      id: "jiangsu-changzhou-yinsimian",
      name: "银丝面",
      englishName: "Silver Thread Noodles",
      category: "面食",
      taste: "面细如丝、汤清味鲜、口感柔韧",
      profile: "以细白面条入清汤，讲究面条细匀不断、汤头清爽鲜美，常配少量浇头，是常州面食中最能体现细作功夫的一类",
      history: "银丝面在常州老面馆和点心店中流传，名字来自面条洁白纤细如银丝的视觉特点。",
      recommendedSeason: "四季皆宜，清晨热汤面最佳",
      ingredients: ["面粉", "鸡蛋", "高汤", "青菜"],
      imageKeywords: ["常州银丝面", "silver thread noodles"]
    },
    {
      id: "jiangsu-changzhou-jiaxie-xiaolongbao",
      name: "加蟹小笼包",
      englishName: "Crab Roe Soup Dumplings",
      category: "面点",
      taste: "蟹香鲜甜、汤汁丰盈、皮薄馅润",
      profile: "在鲜肉小笼基础上加入蟹粉或蟹黄，蒸熟后汤汁更鲜浓，蟹香与肉香交融，是常州秋季点心中的精致代表",
      history: "加蟹小笼包承袭江南小笼工艺，并借助太湖、长江流域蟹鲜资源形成时令特色。",
      recommendedSeason: "秋季蟹肥时最佳",
      ingredients: ["面粉", "猪肉", "蟹粉", "皮冻"],
      imageKeywords: ["常州加蟹小笼包", "crab roe soup dumplings"]
    },
    {
      id: "jiangsu-changzhou-tianmuhu-yutou",
      name: "天目湖砂锅鱼头",
      englishName: "Tianmu Lake Fish Head Casserole",
      category: "名菜",
      taste: "汤白鲜浓、鱼肉细嫩、香气醇厚",
      profile: "以天目湖鳙鱼头入砂锅慢炖，汤色乳白，鱼肉滑嫩，常配豆腐、笋片等食材，是溧阳和常州周边湖鲜宴的代表菜",
      history: "天目湖砂锅鱼头依托天目湖水产资源发展，随旅游餐饮兴起成为常州地区名菜。",
      recommendedSeason: "秋冬最佳，春季湖鲜也适合",
      ingredients: ["鳙鱼头", "豆腐", "笋片", "葱姜"],
      imageKeywords: ["天目湖砂锅鱼头", "Tianmu Lake fish head casserole"]
    },
    {
      id: "jiangsu-changzhou-liyang-wumifan",
      name: "溧阳乌米饭",
      englishName: "Liyang Black Rice",
      category: "特产",
      taste: "米香清甜、色泽乌亮、软糯耐嚼",
      profile: "以乌饭树叶汁浸染糯米后蒸制，米粒乌亮带有植物清香，可甜食也可配菜，带有鲜明的江南山乡节令气息",
      history: "溧阳乌米饭与江南立夏、农时和山野植物利用传统有关，是当地节令食俗的重要内容。",
      recommendedSeason: "立夏前后最应景，春夏最佳",
      ingredients: ["糯米", "乌饭树叶", "白糖", "红枣"],
      imageKeywords: ["溧阳乌米饭", "Liyang black rice"]
    }
  ]),
  makeCity("jiangsu-suzhou", "苏州市", [
    {
      id: "jiangsu-suzhou-songshu-guiyu",
      name: "松鼠桂鱼",
      englishName: "Squirrel-Shaped Mandarin Fish",
      category: "名菜",
      taste: "外脆里嫩、酸甜开胃、造型灵动",
      profile: "以桂鱼改刀炸制定型，再浇酸甜卤汁，成菜形似松鼠，色泽明亮，是苏帮菜中兼具刀工、火候和审美的代表名菜",
      history: "松鼠桂鱼出自苏州传统宴席菜，长期作为苏帮菜代表进入江南餐馆和旅游餐桌。",
      recommendedSeason: "春夏鱼鲜时最佳，宴席四季常见",
      ingredients: ["桂鱼", "番茄酱", "糖", "醋"],
      imageKeywords: ["苏州松鼠桂鱼", "squirrel shaped mandarin fish"]
    },
    {
      id: "jiangsu-suzhou-sushi-mian",
      name: "苏式面",
      englishName: "Suzhou Style Noodles",
      category: "面食",
      taste: "汤清而鲜、浇头精致、面条爽滑",
      profile: "以细面、清汤和多样浇头构成，常见焖肉、爆鱼、鳝糊、三虾等时令选择，讲究汤、面、浇头分明，是苏州早晨的标志味道",
      history: "苏式面依托苏州面馆文化形成，老字号、社区面馆和时令浇头共同塑造了它的精致气质。",
      recommendedSeason: "四季皆宜，三虾面等浇头有明显时令",
      ingredients: ["细面", "高汤", "焖肉", "青蒜"],
      imageKeywords: ["苏式面", "Suzhou style noodles"]
    },
    {
      id: "jiangsu-suzhou-yangchenghu-dazhaxie",
      name: "阳澄湖大闸蟹",
      englishName: "Yangcheng Lake Hairy Crab",
      category: "河鲜",
      taste: "蟹黄丰腴、蟹肉清甜、鲜味悠长",
      profile: "以秋季成熟的大闸蟹为主，清蒸最能体现蟹黄、蟹膏和蟹肉的细腻，常配姜茶、香醋，是苏州秋日最具话题性的湖鲜",
      history: "阳澄湖大闸蟹依托苏州湖荡水域和蟹文化传播，逐渐成为江南秋季饮食符号。",
      recommendedSeason: "秋季最佳，农历九月至十一月最盛",
      ingredients: ["大闸蟹", "姜", "香醋", "黄酒"],
      imageKeywords: ["阳澄湖大闸蟹", "Yangcheng Lake hairy crab"]
    },
    {
      id: "jiangsu-suzhou-cangshu-yangrou",
      name: "藏书羊肉",
      englishName: "Cangshu Mutton",
      category: "名菜",
      taste: "汤鲜肉酥、羊香温润、膻味轻",
      profile: "以苏州藏书地区羊肉烹制见长，常见白汤羊肉、红烧羊肉和羊肉面，肉质软烂，汤头醇厚，是冬季苏州人很爱的暖食",
      history: "藏书羊肉源于吴中藏书镇周边的羊肉经营传统，后随羊肉馆扩散成为苏州地方名吃。",
      recommendedSeason: "冬季最佳，立冬后最受欢迎",
      ingredients: ["羊肉", "羊骨汤", "葱姜", "黄酒"],
      imageKeywords: ["藏书羊肉", "Cangshu mutton"]
    },
    {
      id: "jiangsu-suzhou-sushi-yuebing",
      name: "苏式月饼",
      englishName: "Suzhou Style Mooncake",
      category: "甜点",
      taste: "酥皮层叠、馅心鲜香、甜咸兼备",
      profile: "以油酥皮包裹鲜肉、豆沙、椒盐等馅料，烘烤后层层起酥，其中鲜肉月饼热食尤其受欢迎，是苏州中秋前后的排队点心",
      history: "苏式月饼体现江南酥皮点心技艺，节令消费和老字号糕团店让它持续流行。",
      recommendedSeason: "秋季和中秋前后最佳",
      ingredients: ["面粉", "猪油", "猪肉", "豆沙"],
      imageKeywords: ["苏式月饼", "Suzhou style mooncake"]
    }
  ]),
  makeCity("jiangsu-nantong", "南通市", [
    {
      id: "jiangsu-nantong-wenge",
      name: "文蛤",
      englishName: "Nantong Clam",
      category: "海鲜",
      taste: "肉质细嫩、鲜味清甜、海味纯正",
      profile: "以南通沿海滩涂出产的文蛤为主，可清蒸、炖蛋、煮汤或爆炒，壳薄肉嫩，鲜味直接，是江海交汇物产的典型代表",
      history: "文蛤长期依托南通滩涂养殖和捕捞传统，既是家常海味，也常进入地方宴席。",
      recommendedSeason: "春夏鲜活上市时最佳",
      ingredients: ["文蛤", "葱姜", "黄酒", "鸡蛋"],
      imageKeywords: ["南通文蛤", "Nantong clam"]
    },
    {
      id: "jiangsu-nantong-langshanji",
      name: "狼山鸡",
      englishName: "Langshan Chicken",
      category: "名菜",
      taste: "鸡肉紧实、汤味鲜醇、香气自然",
      profile: "以南通地方鸡种入菜，适合白切、炖汤或红烧，肉质紧致，鸡味足，是南通地方物产与家宴菜中常被提到的名品",
      history: "狼山鸡因南通狼山地区而知名，作为地方优良鸡种，在近代农牧和餐饮资料中均有记录。",
      recommendedSeason: "秋冬炖汤最佳，四季可食",
      ingredients: ["狼山鸡", "葱姜", "黄酒", "香菇"],
      imageKeywords: ["南通狼山鸡", "Langshan chicken"]
    },
    {
      id: "jiangsu-nantong-rugao-dongtang",
      name: "如皋董糖",
      englishName: "Rugao Dong Candy",
      category: "甜点",
      taste: "酥松香甜、入口即化、芝麻花生香浓",
      profile: "以糖、芝麻、花生粉等制成，质地细腻酥松，甜香明显却不粘牙，是如皋传统糕糖，也是南通常见伴手礼",
      history: "如皋董糖与当地糕糖作坊和节庆礼俗有关，因制作细致、便于馈赠而流传。",
      recommendedSeason: "秋冬最佳，春节礼盒常见",
      ingredients: ["白糖", "芝麻", "花生", "麦芽糖"],
      imageKeywords: ["如皋董糖", "Rugao Dong candy"]
    },
    {
      id: "jiangsu-nantong-haimen-shanyangrou",
      name: "海门山羊肉",
      englishName: "Haimen Goat Mutton",
      category: "名菜",
      taste: "肉香浓郁、汤汁醇厚、口感温润",
      profile: "以海门山羊为主要食材，可红烧、白汤或火锅，肉质较细，香气足，常在冬季餐馆和家庭聚餐中出现",
      history: "海门山羊肉依托当地畜牧传统和江海平原饮食习惯，形成较稳定的冬令食俗。",
      recommendedSeason: "冬季最佳，立冬后更受欢迎",
      ingredients: ["山羊肉", "羊骨汤", "萝卜", "葱姜"],
      imageKeywords: ["海门山羊肉", "Haimen goat mutton"]
    },
    {
      id: "jiangsu-nantong-tiaomian",
      name: "南通跳面",
      englishName: "Nantong Jumping Noodles",
      category: "面食",
      taste: "面条筋道、汤头鲜美、口感利落",
      profile: "因传统制面时用竹杠压面、动作似跳而得名，面条细而有韧性，常配清汤、浇头或海鲜，体现南通面点手艺",
      history: "南通跳面来自手工压面传统，旧时多见于面馆和早点铺，名字保留了制作工艺记忆。",
      recommendedSeason: "四季皆宜，清晨热汤面最佳",
      ingredients: ["面粉", "鸡蛋", "高汤", "青菜"],
      imageKeywords: ["南通跳面", "Nantong jumping noodles"]
    }
  ]),
  makeCity("jiangsu-lianyungang", "连云港市", [
    {
      id: "jiangsu-lianyungang-huaguoshan-fenge",
      name: "花果山风鹅",
      englishName: "Huaguoshan Wind-Dried Goose",
      category: "特产",
      taste: "咸香紧实、风味浓郁、越嚼越香",
      profile: "以鹅肉经腌制、风干和熟制而成，肉质紧实，咸香明显，常切片冷食或加热上桌，是连云港传统风味和伴手礼之一",
      history: "花果山风鹅依托本地禽类养殖和腌腊风干技艺，因花果山地域名片而更具识别度。",
      recommendedSeason: "秋冬最佳，节庆馈赠常见",
      ingredients: ["鹅肉", "盐", "花椒", "香料"],
      imageKeywords: ["花果山风鹅", "Huaguoshan wind dried goose"]
    },
    {
      id: "jiangsu-lianyungang-haixian",
      name: "连云港海鲜",
      englishName: "Lianyungang Seafood",
      category: "海鲜",
      taste: "鲜甜清爽、海味充足、做法多样",
      profile: "依托黄海渔场和港口城市物产，常见梭子蟹、虾、贝类和海鱼，做法以清蒸、辣炒、烧烤和炖汤为主，突出新鲜度",
      history: "连云港海鲜随港口、渔业和旅游餐饮发展而成为城市餐桌的重要组成。",
      recommendedSeason: "春秋海鲜肥美时最佳，伏季休渔后尤受期待",
      ingredients: ["海鱼", "虾", "贝类", "梭子蟹"],
      imageKeywords: ["连云港海鲜", "Lianyungang seafood"]
    },
    {
      id: "jiangsu-lianyungang-ganyu-jianbing",
      name: "赣榆煎饼",
      englishName: "Ganyu Pancake",
      category: "小吃",
      taste: "薄韧耐嚼、谷香质朴、可卷可配",
      profile: "以杂粮或小麦面糊摊成薄饼，质地柔韧，常卷蔬菜、馓子、酱料或海鲜小菜，是赣榆及苏北地区家常主食之一",
      history: "赣榆煎饼承续苏北煎饼传统，适应农家劳动和日常携带需求，后来进入小吃摊与餐饮店。",
      recommendedSeason: "四季皆宜，春夏卷菜更清爽",
      ingredients: ["小麦粉", "杂粮粉", "葱花", "酱料"],
      imageKeywords: ["赣榆煎饼", "Ganyu pancake"]
    },
    {
      id: "jiangsu-lianyungang-donghai-laohuaizhurou",
      name: "东海老淮猪肉",
      englishName: "Donghai Old Huai Pork",
      category: "特产",
      taste: "肉香浓郁、肥瘦相间、炖煮软糯",
      profile: "以地方猪种老淮猪肉入菜，适合红烧、炖汤和卤制，肉味较足，口感醇厚，是东海县农牧特产与家常菜结合的代表",
      history: "老淮猪是淮海地区传统猪种，东海老淮猪肉因品种保护和地方餐饮推广而被更多人认识。",
      recommendedSeason: "秋冬炖煮最佳，四季可食",
      ingredients: ["老淮猪肉", "酱油", "葱姜", "香料"],
      imageKeywords: ["东海老淮猪肉", "Donghai old Huai pork"]
    },
    {
      id: "jiangsu-lianyungang-banpu-liangfen",
      name: "板浦凉粉",
      englishName: "Banpu Jelly Noodles",
      category: "小吃",
      taste: "爽滑清凉、酸辣开胃、蒜香明显",
      profile: "以淀粉制成凉粉，切条后拌入醋、辣油、蒜泥和香菜，入口滑爽，是连云港板浦一带很有地方性的夏季小吃",
      history: "板浦凉粉依托古镇集市小吃传统，因做法简便、口味清爽而长期流行。",
      recommendedSeason: "夏季最佳，炎热午后尤其适合",
      ingredients: ["淀粉", "香醋", "辣油", "蒜泥"],
      imageKeywords: ["板浦凉粉", "Banpu jelly noodles"]
    }
  ]),
  makeCity("jiangsu-huaian", "淮安市", [
    {
      id: "jiangsu-huaian-ruandou-changyu",
      name: "软兜长鱼",
      englishName: "Stir-Fried Eel",
      category: "名菜",
      taste: "滑嫩鲜香、蒜香浓郁、入口柔软",
      profile: "以鳝鱼脊背肉快炒而成，讲究火候短、口感嫩，芡汁明亮，常带蒜香和胡椒香，是淮扬菜中极具代表性的鳝鱼名菜",
      history: "软兜长鱼是淮扬菜经典，淮安河湖水网丰富，鳝鱼入馔传统让这道菜成为宴席代表。",
      recommendedSeason: "夏季鳝鱼肥美时最佳",
      ingredients: ["鳝鱼", "蒜", "胡椒", "酱油"],
      imageKeywords: ["软兜长鱼", "Huaiyang stir fried eel"]
    },
    {
      id: "jiangsu-huaian-chasan",
      name: "淮安茶馓",
      englishName: "Huaian Tea Sanzi",
      category: "小吃",
      taste: "细脆焦香、油香轻盈、越嚼越香",
      profile: "以细面条盘绕后油炸成型，形如金丝，口感酥脆，常配茶食或作为点心，是淮安传统小吃和伴手礼之一",
      history: "淮安茶馓历史悠久，常与淮安茶点、节庆礼俗和民间手工技艺联系在一起。",
      recommendedSeason: "四季皆宜，春节和走亲访友时常见",
      ingredients: ["面粉", "食用油", "盐", "芝麻"],
      imageKeywords: ["淮安茶馓", "Huaian tea sanzi"]
    },
    {
      id: "jiangsu-huaian-pingqiao-doufu",
      name: "平桥豆腐",
      englishName: "Pingqiao Tofu",
      category: "名菜",
      taste: "汤鲜豆嫩、细滑清雅、火腿香显",
      profile: "以嫩豆腐切细，配鸡汤、火腿、香菇等烩制，口感滑嫩，汤味清鲜，是淮扬菜重刀工和清鲜风格的经典体现",
      history: "平桥豆腐相传源于淮安平桥一带，后进入淮扬菜馆，成为地方宴席的常见菜。",
      recommendedSeason: "四季皆宜，春秋清淡餐桌最适合",
      ingredients: ["豆腐", "鸡汤", "火腿", "香菇"],
      imageKeywords: ["平桥豆腐", "Pingqiao tofu"]
    },
    {
      id: "jiangsu-huaian-xuyi-longxia",
      name: "盱眙龙虾",
      englishName: "Xuyi Crayfish",
      category: "河鲜",
      taste: "麻辣鲜香、虾肉弹嫩、香料浓郁",
      profile: "以小龙虾配多种香料烧制，十三香、蒜蓉、麻辣等口味常见，虾肉紧实，汤汁适合拌面拌饭，是盱眙最有知名度的美食品牌",
      history: "盱眙龙虾随小龙虾养殖、节庆活动和餐饮连锁传播而兴起，已成为淮安乃至江苏夜宵文化的重要符号。",
      recommendedSeason: "夏季最佳，五月至八月最热闹",
      ingredients: ["小龙虾", "十三香", "辣椒", "蒜"],
      imageKeywords: ["盱眙龙虾", "Xuyi crayfish"]
    },
    {
      id: "jiangsu-huaian-huaiyang-shizitou",
      name: "淮扬狮子头",
      englishName: "Huaiyang Lion's Head Meatball",
      category: "名菜",
      taste: "肉质松嫩、汤汁清鲜、入口丰腴",
      profile: "以肥瘦相间的猪肉细切成粒，团成大肉丸后清炖或红烧，讲究松而不散、嫩而有形，是淮扬菜宴席中的经典菜式",
      history: "狮子头在淮扬菜体系中源远流长，淮安版本重视刀工、火候和清鲜汤味。",
      recommendedSeason: "秋冬最佳，宴席四季常见",
      ingredients: ["猪肉", "荸荠", "鸡汤", "青菜"],
      imageKeywords: ["淮扬狮子头", "Huaiyang lion's head meatball"]
    }
  ]),
  makeCity("jiangsu-yancheng", "盐城市", [
    {
      id: "jiangsu-yancheng-dongtai-yutangmian",
      name: "东台鱼汤面",
      englishName: "Dongtai Fish Soup Noodles",
      category: "面食",
      taste: "汤白鲜浓、面条爽滑、鱼香温润",
      profile: "以鱼骨、鱼肉和猪骨熬成乳白汤底，配细面和少量青蒜，汤鲜而不腥，是东台早晨最有辨识度的面食",
      history: "东台鱼汤面与里下河水网和当地早茶面馆传统有关，因汤头讲究而成为盐城名吃。",
      recommendedSeason: "四季皆宜，秋冬热汤面最佳",
      ingredients: ["鱼骨", "面条", "猪骨", "青蒜"],
      imageKeywords: ["东台鱼汤面", "Dongtai fish soup noodles"]
    },
    {
      id: "jiangsu-yancheng-wuyou-zuiluo",
      name: "伍佑醉螺",
      englishName: "Wuyou Drunken Snails",
      category: "特产",
      taste: "咸鲜酒香、螺肉脆嫩、回味甘美",
      profile: "以海螺或泥螺经盐渍、酒醉和调味制成，酒香与海味交融，常作佐餐小菜，是盐城沿海风味的传统代表",
      history: "伍佑醉螺源于沿海渔民保存海产的经验，后来进入地方酱菜和宴席小碟体系。",
      recommendedSeason: "夏秋最佳，佐粥佐饭皆宜",
      ingredients: ["泥螺", "黄酒", "盐", "糖"],
      imageKeywords: ["伍佑醉螺", "Wuyou drunken snails"]
    },
    {
      id: "jiangsu-yancheng-jianhu-oufen-yuanzi",
      name: "建湖藕粉圆子",
      englishName: "Jianhu Lotus Root Starch Dumplings",
      category: "甜点",
      taste: "晶莹软糯、甜香细腻、馅心丰富",
      profile: "以藕粉包裹果仁、芝麻、豆沙等馅料，煮熟后半透明而有弹性，甜味柔和，是建湖传统甜食与宴席点心",
      history: "建湖藕粉圆子依托里下河莲藕资源和地方甜品手艺，常见于节庆与待客场景。",
      recommendedSeason: "秋冬最佳，莲藕收获季更应景",
      ingredients: ["藕粉", "芝麻", "核桃", "白糖"],
      imageKeywords: ["建湖藕粉圆子", "Jianhu lotus root starch dumplings"]
    },
    {
      id: "jiangsu-yancheng-dazonghu-zuixie",
      name: "大纵湖醉蟹",
      englishName: "Dazong Lake Drunken Crab",
      category: "河鲜",
      taste: "酒香浓郁、蟹肉鲜甜、咸甜协调",
      profile: "以大纵湖螃蟹经黄酒、酱油和香料腌制而成，蟹黄丰腴，酒香入味，是盐城湖荡水乡极有代表性的时令风味",
      history: "大纵湖醉蟹来自盐城湖区食蟹与酒腌传统，节令性强，常作为秋季待客佳品。",
      recommendedSeason: "秋季最佳，蟹肥时最受欢迎",
      ingredients: ["螃蟹", "黄酒", "酱油", "香料"],
      imageKeywords: ["大纵湖醉蟹", "Dazong Lake drunken crab"]
    },
    {
      id: "jiangsu-yancheng-funing-dagao",
      name: "阜宁大糕",
      englishName: "Funing Rice Cake",
      category: "甜点",
      taste: "松软细腻、甜香清雅、入口绵润",
      profile: "以糯米粉、白糖和果仁制成，糕体洁白松软，切片整齐，常作年节礼品和茶点，是盐城阜宁的传统糕点名片",
      history: "阜宁大糕与当地米食加工和节庆馈赠习俗密切相关，因寓意步步高而常在年节出现。",
      recommendedSeason: "春节前后最应景，四季可作茶点",
      ingredients: ["糯米粉", "白糖", "核桃仁", "桂花"],
      imageKeywords: ["阜宁大糕", "Funing rice cake"]
    }
  ]),
  makeCity("jiangsu-yangzhou", "扬州市", [
    {
      id: "jiangsu-yangzhou-chaofan",
      name: "扬州炒饭",
      englishName: "Yangzhou Fried Rice",
      category: "名菜",
      taste: "粒粒分明、鲜香丰富、色彩明快",
      profile: "以米饭、鸡蛋、火腿、虾仁、青豆等翻炒而成，讲究米粒松散、配料细切均匀，既是家常饭食也是扬州餐饮的国际化名片",
      history: "扬州炒饭与淮扬菜刀工、配料精细和城市宴饮文化有关，后随中餐传播成为世界熟悉的中国炒饭代表。",
      recommendedSeason: "四季皆宜，午餐和宴席主食常见",
      ingredients: ["米饭", "鸡蛋", "虾仁", "火腿", "青豆"],
      imageKeywords: ["扬州炒饭", "Yangzhou fried rice"]
    },
    {
      id: "jiangsu-yangzhou-zaocha",
      name: "扬州早茶",
      englishName: "Yangzhou Morning Tea",
      category: "早点",
      taste: "点心精细、汤茶清雅、节奏从容",
      profile: "以茶、包点、蒸饺、干丝、烧卖等组成，重在慢慢吃、细细品，是扬州人生活方式的缩影，也最能体现淮扬点心的精致",
      history: "扬州早茶依托盐商文化、茶社传统和淮扬点心技艺形成，富春、冶春等老字号使其声名远播。",
      recommendedSeason: "四季皆宜，春秋清晨最舒适",
      ingredients: ["茶", "包子", "干丝", "蒸饺"],
      imageKeywords: ["扬州早茶", "Yangzhou morning tea"]
    },
    {
      id: "jiangsu-yangzhou-xiefen-shizitou",
      name: "蟹粉狮子头",
      englishName: "Crab Roe Lion's Head Meatball",
      category: "名菜",
      taste: "肉丸松嫩、蟹香鲜美、汤汁醇和",
      profile: "在传统狮子头中加入蟹粉，清炖后肉香与蟹香融合，汤清味厚，口感丰腴，是扬州秋季宴席上很有分量的淮扬菜",
      history: "蟹粉狮子头承袭淮扬菜狮子头技法，借秋季蟹粉入馔，体现扬州时令宴席的精细。",
      recommendedSeason: "秋季蟹粉肥美时最佳",
      ingredients: ["猪肉", "蟹粉", "荸荠", "鸡汤"],
      imageKeywords: ["蟹粉狮子头", "crab roe lion's head meatball"]
    },
    {
      id: "jiangsu-yangzhou-dazhu-gansi",
      name: "大煮干丝",
      englishName: "Boiled Tofu Threads",
      category: "名菜",
      taste: "汤鲜丝细、豆香清雅、口感绵柔",
      profile: "以豆腐干切成细丝，配鸡汤、火腿、虾仁等煮制，刀工细密，汤味清鲜，是淮扬菜以寻常食材见功夫的代表",
      history: "大煮干丝与扬州茶社、淮扬菜刀工和清鲜审美关系紧密，常作为早茶和宴席菜出现。",
      recommendedSeason: "四季皆宜，春秋清淡餐桌最适合",
      ingredients: ["豆腐干", "鸡汤", "火腿", "虾仁"],
      imageKeywords: ["大煮干丝", "boiled tofu threads"]
    },
    {
      id: "jiangsu-yangzhou-sandingbao",
      name: "三丁包",
      englishName: "Three-Diced Bun",
      category: "面点",
      taste: "皮暄馅鲜、丁料分明、咸鲜微甜",
      profile: "以发面包入鸡丁、肉丁、笋丁等馅料，蒸熟后包皮松软，馅心鲜香，是扬州早茶点心中最经典的包子之一",
      history: "三丁包源于扬州点心铺和茶社，体现淮扬点心讲究刀工、调味和馅料层次的传统。",
      recommendedSeason: "四季皆宜，清晨早茶最佳",
      ingredients: ["面粉", "鸡肉", "猪肉", "笋丁"],
      imageKeywords: ["扬州三丁包", "three diced bun"]
    }
  ]),
  makeCity("jiangsu-zhenjiang", "镇江市", [
    {
      id: "jiangsu-zhenjiang-guogaimian",
      name: "锅盖面",
      englishName: "Pot Cover Noodles",
      category: "面食",
      taste: "面条筋道、汤酱浓香、蒜香鲜明",
      profile: "以跳面入锅煮制，传统做法会在面锅中漂一只小锅盖，面条有韧性，酱油汤底香气足，是镇江最知名的日常面食",
      history: "锅盖面源于镇江面馆传统，锅盖入锅的做法形成独特记忆点，也成为城市小吃符号。",
      recommendedSeason: "四季皆宜，清晨和夜宵都适合",
      ingredients: ["面条", "酱油", "蒜苗", "高汤"],
      imageKeywords: ["镇江锅盖面", "Zhenjiang pot cover noodles"]
    },
    {
      id: "jiangsu-zhenjiang-yaorou",
      name: "镇江肴肉",
      englishName: "Zhenjiang Crystal Pork",
      category: "名菜",
      taste: "咸鲜清香、肉冻晶莹、肥而不腻",
      profile: "以猪蹄膀或猪肉经硝卤、煮制和压制定型，切片后肉冻透明，常配镇江香醋和姜丝，是镇江冷菜代表",
      history: "镇江肴肉与当地熟食作坊、宴席冷盘和香醋文化相伴流传，常被称作水晶肴蹄。",
      recommendedSeason: "四季皆宜，夏季冷食尤其清爽",
      ingredients: ["猪蹄膀", "盐", "香料", "镇江香醋"],
      imageKeywords: ["镇江肴肉", "Zhenjiang crystal pork"]
    },
    {
      id: "jiangsu-zhenjiang-xiangcu",
      name: "镇江香醋",
      englishName: "Zhenjiang Aromatic Vinegar",
      category: "特产",
      taste: "酸而不涩、香气醇厚、回味微甜",
      profile: "以糯米等粮食酿造，色泽深褐，香气复合，常用于蘸肴肉、拌凉菜和调味热菜，是镇江乃至江苏饮食中极有辨识度的调味特产",
      history: "镇江香醋酿造历史悠久，恒顺等品牌和传统酿造技艺让它成为中国名醋代表之一。",
      recommendedSeason: "四季皆宜，夏季凉菜和冷盘中使用更多",
      ingredients: ["糯米", "麸皮", "稻壳", "水"],
      imageKeywords: ["镇江香醋", "Zhenjiang aromatic vinegar"]
    },
    {
      id: "jiangsu-zhenjiang-xiehuang-tangbao",
      name: "蟹黄汤包",
      englishName: "Crab Roe Soup Dumpling",
      category: "面点",
      taste: "皮薄汤多、蟹香浓郁、鲜甜丰润",
      profile: "以薄面皮包入蟹黄、肉馅和皮冻，蒸熟后汤汁充盈，食用时讲究先吸汤再吃皮馅，是镇江秋冬点心中的鲜味代表",
      history: "镇江蟹黄汤包吸收江南汤包技艺，又借长江、湖荡蟹鲜形成地方时令特色。",
      recommendedSeason: "秋冬最佳，蟹黄肥美时最香",
      ingredients: ["面粉", "蟹黄", "猪肉", "皮冻"],
      imageKeywords: ["镇江蟹黄汤包", "Zhenjiang crab roe soup dumpling"]
    },
    {
      id: "jiangsu-zhenjiang-danyang-fenggangjiu",
      name: "丹阳封缸酒",
      englishName: "Danyang Fenggang Wine",
      category: "特产",
      taste: "酒香甘醇、甜润厚实、米香明显",
      profile: "以糯米酿造后封缸陈化，酒体甜润醇厚，可佐餐也可入菜调味，是丹阳传统酒类特产和地方饮食文化的一部分",
      history: "丹阳封缸酒与江南米酒酿造传统相关，旧时常用于节庆待客、婚宴和家常滋补。",
      recommendedSeason: "秋冬饮用更暖身，节庆宴席常见",
      ingredients: ["糯米", "酒曲", "水", "冰糖"],
      imageKeywords: ["丹阳封缸酒", "Danyang Fenggang wine"]
    }
  ]),
  makeCity("jiangsu-taizhou", "泰州市", [
    {
      id: "jiangsu-taizhou-jingjiang-xiehuang-tangbao",
      name: "靖江蟹黄汤包",
      englishName: "Jingjiang Crab Roe Soup Dumpling",
      category: "面点",
      taste: "汤汁丰盈、蟹黄鲜美、皮薄如纸",
      profile: "以蟹黄、蟹肉、猪肉和皮冻制馅，蒸熟后包内汤汁饱满，常用吸管或开口饮汤，是靖江最具知名度的点心",
      history: "靖江蟹黄汤包依托长江蟹鲜和汤包制作技艺，逐渐成为泰州地区的代表性名吃。",
      recommendedSeason: "秋冬最佳，蟹肥时风味最足",
      ingredients: ["面粉", "蟹黄", "蟹肉", "皮冻"],
      imageKeywords: ["靖江蟹黄汤包", "Jingjiang crab roe soup dumpling"]
    },
    {
      id: "jiangsu-taizhou-huangqiao-shaobing",
      name: "黄桥烧饼",
      englishName: "Huangqiao Sesame Cake",
      category: "面点",
      taste: "酥香掉渣、芝麻浓郁、馅味咸鲜",
      profile: "以油酥面团包入葱油、肉松或甜馅，表面撒芝麻烘烤，外皮层层酥脆，是泰兴黄桥地区最有名的传统烧饼",
      history: "黄桥烧饼因黄桥地区而得名，也因地方历史记忆和小吃传播而成为泰州美食名片。",
      recommendedSeason: "四季皆宜，刚出炉时最佳",
      ingredients: ["面粉", "芝麻", "猪油", "葱花"],
      imageKeywords: ["黄桥烧饼", "Huangqiao sesame cake"]
    },
    {
      id: "jiangsu-taizhou-zaocha",
      name: "泰州早茶",
      englishName: "Taizhou Morning Tea",
      category: "早点",
      taste: "茶点丰富、汤包鲜美、节奏闲适",
      profile: "以鱼汤面、干丝、包子、蒸饺、茶水等组成，吃法从容，味道清鲜，是泰州人社交和日常生活中很重要的早餐形式",
      history: "泰州早茶与里下河水乡生活、茶楼传统和淮扬点心体系相连，保留了慢食与会友的地方气质。",
      recommendedSeason: "四季皆宜，春秋清晨最舒服",
      ingredients: ["茶", "干丝", "汤包", "鱼汤面"],
      imageKeywords: ["泰州早茶", "Taizhou morning tea"]
    },
    {
      id: "jiangsu-taizhou-qinhu-baxian",
      name: "溱湖八鲜",
      englishName: "Qinhu Eight Fresh Delicacies",
      category: "河鲜",
      taste: "湖鲜清甜、品类丰富、鲜味层次足",
      profile: "以溱湖地区鱼、虾、蟹、螺、蚌等水产组合成席，做法可蒸可炖可炒，重在展示湖荡水乡的丰饶物产",
      history: "溱湖八鲜依托姜堰溱湖湿地和水产资源，随着湖区旅游与农家餐饮发展而形成品牌。",
      recommendedSeason: "春秋最佳，秋季蟹鲜更突出",
      ingredients: ["湖鱼", "湖虾", "螃蟹", "螺蛳"],
      imageKeywords: ["溱湖八鲜", "Qinhu eight fresh delicacies"]
    },
    {
      id: "jiangsu-taizhou-jiangyan-subing",
      name: "姜堰酥饼",
      englishName: "Jiangyan Crispy Cake",
      category: "面点",
      taste: "酥皮松脆、馅香浓郁、甜咸可选",
      profile: "以油酥面皮包入甜馅或咸馅烘烤，层次分明，入口酥松，是姜堰传统茶点和节庆点心之一",
      history: "姜堰酥饼承续里下河地区糕点制作传统，常见于集市、糕饼铺和年节馈赠。",
      recommendedSeason: "秋冬配茶最佳，四季可食",
      ingredients: ["面粉", "猪油", "芝麻", "豆沙"],
      imageKeywords: ["姜堰酥饼", "Jiangyan crispy cake"]
    }
  ]),
  makeCity("jiangsu-suqian", "宿迁市", [
    {
      id: "jiangsu-suqian-luomahu-yinyu",
      name: "骆马湖银鱼",
      englishName: "Luoma Lake Whitebait",
      category: "河鲜",
      taste: "鲜嫩清甜、鱼体细软、汤味清雅",
      profile: "以骆马湖出产银鱼为主，可蒸蛋、煮汤或清炒，鱼体细小透明，鲜味轻盈，是宿迁湖鲜物产中最具辨识度的一类",
      history: "骆马湖银鱼依托湖区捕捞传统和水产资源，长期出现在宿迁家常餐桌和湖鲜餐馆。",
      recommendedSeason: "春夏最佳，鲜鱼上市时最清甜",
      ingredients: ["银鱼", "鸡蛋", "葱姜", "高汤"],
      imageKeywords: ["骆马湖银鱼", "Luoma Lake whitebait"]
    },
    {
      id: "jiangsu-suqian-sihong-dazhaxie",
      name: "泗洪大闸蟹",
      englishName: "Sihong Hairy Crab",
      category: "河鲜",
      taste: "蟹黄丰厚、蟹肉鲜甜、湖味浓郁",
      profile: "以泗洪湖荡养殖的大闸蟹为主，清蒸最能体现蟹黄和蟹肉的鲜美，是宿迁秋季餐桌和礼品市场的重要湖鲜",
      history: "泗洪大闸蟹借助洪泽湖、湿地水域和现代养殖品牌化发展，逐渐成为地方特产。",
      recommendedSeason: "秋季最佳，蟹肥时最受欢迎",
      ingredients: ["大闸蟹", "姜", "香醋", "黄酒"],
      imageKeywords: ["泗洪大闸蟹", "Sihong hairy crab"]
    },
    {
      id: "jiangsu-suqian-qianlong-gongsu",
      name: "乾隆贡酥",
      englishName: "Qianlong Tribute Pastry",
      category: "甜点",
      taste: "酥松香甜、层次细密、油香柔和",
      profile: "以面粉、油酥、糖和果仁制成，口感酥松，名称带有地方传说色彩，是宿迁糕点铺和伴手礼中常见的传统点心",
      history: "乾隆贡酥与宿迁地方传说、糕饼作坊和节庆馈赠习惯相结合，逐渐形成具有旅游辨识度的点心。",
      recommendedSeason: "四季皆宜，节庆走亲访友时常见",
      ingredients: ["面粉", "白糖", "芝麻", "花生"],
      imageKeywords: ["乾隆贡酥", "Qianlong tribute pastry"]
    },
    {
      id: "jiangsu-suqian-chelunbing",
      name: "宿迁车轮饼",
      englishName: "Suqian Wheel Cake",
      category: "小吃",
      taste: "外皮香软、馅心甜润、热食可口",
      profile: "因外形圆厚似车轮而得名，常见豆沙、芝麻、糖馅等口味，现烤现卖时外皮微脆、内馅温热，是宿迁街头点心代表",
      history: "车轮饼在苏北集市点心中流传，宿迁版本因地方摊点和学校周边小吃记忆而被许多人熟悉。",
      recommendedSeason: "秋冬热食最佳，四季可作零食",
      ingredients: ["面粉", "豆沙", "芝麻", "白糖"],
      imageKeywords: ["宿迁车轮饼", "Suqian wheel cake"]
    },
    {
      id: "jiangsu-suqian-yanghe-jiuwenhua-meishi",
      name: "洋河酒文化美食",
      englishName: "Yanghe Wine Cuisine",
      category: "宴席菜",
      taste: "酒香入味、咸鲜醇厚、菜品组合丰富",
      profile: "围绕洋河酒文化形成的佐酒菜、酒香肉菜和地方宴席组合，常以白酒入味或配餐，体现宿迁酒乡身份和苏北待客传统",
      history: "洋河酒文化美食依托洋河酿酒历史和当地宴饮习俗，餐饮店常将酒香调味与地方河鲜、肉菜结合展示。",
      recommendedSeason: "秋冬宴席最佳，节庆聚餐常见",
      ingredients: ["洋河酒", "猪肉", "河鲜", "葱姜"],
      imageKeywords: ["洋河酒文化美食", "Yanghe wine cuisine"]
    }
  ])
]
