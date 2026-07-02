import type { CityFood, Food } from "../types"

const province = "贵州"
const provinceId = "guizhou"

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
  return `${seed.name}是${city}很有代表性的地方美食，${seed.profile}。贵州饮食受云贵高原山地、苗侗布依等民族传统、喀斯特水系、茶酒物产、酸汤发酵、米粉小吃和集市餐饮共同影响，形成了酸、辣、鲜、香、糯、清爽并存的味觉性格，也擅长把米粉、酸汤、糯米、豆制品、腊味、山珍、牛羊肉、辣椒蘸水和地方茶酒做出层次。许多菜点看似朴实，却在发酵、舂捣、蒸制、烘烤、熬汤、蘸水调配和火候掌握中体现经验；有的适合清晨粉店，有的适合夜市摊位，有的常在节令宴席和民族待客中出现。对于第一次认识${city}的人来说，它不只是一道菜或一份小吃，也是一条理解贵州山地物产、民族风俗、生活节奏和市井烟火的味觉线索。`
}

function makeHistory(city: string, seed: FoodSeed) {
  return `${seed.name}的流行与${city}的地域物产、民族往来、集市交通、民间节令和本地餐饮传统密切相关。${seed.history}经过粉店摊点、老字号、夜市排档、乡镇集市、家庭厨房和游客餐桌的长期传播，它逐渐形成稳定做法，也保留了不同县区、不同季节和不同师傅手中的细微变化。`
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

export const guizhou: CityFood[] = [
  makeCity("guizhou-guiyang", "贵阳市", [
    food("guizhou-guiyang-changwangmian", "肠旺面", "Changwang Noodles", "面食", "红油香辣、肥肠软韧、血旺嫩滑", "以鸡蛋面配肥肠、血旺、脆哨和红油汤汁，面条筋道，汤味浓香，是贵阳最具代表性的早餐和小吃之一", "肠旺面源于贵阳街头面馆，肥肠与血旺寓意常旺，红油脆哨和碱面组合让它成为老贵阳日常味道。", "四季皆宜，清晨热食最地道", ["鸡蛋面", "肥肠", "血旺", "脆哨"], ["贵阳肠旺面", "Guiyang changwang noodles"]),
    food("guizhou-guiyang-siwawa", "丝娃娃", "Siwawa Rice Pancake Rolls", "小吃", "酸辣清爽、配菜脆嫩、蘸水鲜香", "以薄米皮包入萝卜丝、海带丝、豆芽、折耳根、粉丝等配菜，再灌入酸辣蘸水，清爽开胃，是贵阳街头名小吃", "丝娃娃因包好的形状像襁褓婴儿而得名，贵阳夜市和小吃店把多样配菜与蘸水文化融合成独特体验。", "夏季最佳，四季小吃皆宜", ["米皮", "萝卜丝", "折耳根", "酸辣蘸水"], ["贵阳丝娃娃", "Siwawa rice pancake rolls"]),
    food("guizhou-guiyang-doufu-yuanzi", "豆腐圆子", "Fried Tofu Balls", "豆制品", "外酥内嫩、豆香浓郁、蘸水酸辣", "以豆腐调味后团成圆子油炸，外壳金黄酥香，内里细嫩，常配折耳根辣椒蘸水，是贵阳夜市和小吃摊经典", "豆腐圆子体现贵阳豆制品小吃和蘸水调味传统，简单食材通过油炸和蘸料变得层次鲜明。", "四季皆宜，夜市现炸最香", ["豆腐", "辣椒", "折耳根", "葱"], ["贵阳豆腐圆子", "fried tofu balls"]),
    food("guizhou-guiyang-suantangyu", "酸汤鱼", "Sour Soup Fish", "酸汤菜", "酸香鲜辣、鱼肉细嫩、汤味开胃", "以红酸汤或白酸汤煮鲜鱼，加入番茄、辣椒、木姜子和香草，汤色明亮，酸香醒胃，是贵州最具代表性的酸汤名菜", "酸汤鱼源于苗侗地区酸汤发酵传统，贵阳餐馆吸收各地做法后，使它成为城市宴席和游客餐桌的经典。", "四季皆宜，夏秋酸香最开胃", ["鲜鱼", "红酸汤", "番茄", "木姜子"], ["贵阳酸汤鱼", "sour soup fish"]),
    food("guizhou-guiyang-huaxi-niuroufen", "花溪牛肉粉", "Huaxi Beef Rice Noodles", "米粉", "汤鲜肉香、米粉爽滑、辣椒浓郁", "以米粉配牛肉片、牛骨汤、酸莲花白和糊辣椒，汤味清鲜又有辣香，是贵阳花溪最具代表性的粉食", "花溪牛肉粉依托花溪街头粉店和贵阳早市文化成名，牛汤、米粉和蘸辣椒共同构成稳定口味记忆。", "四季皆宜，早餐热食最常见", ["米粉", "牛肉", "牛骨汤", "糊辣椒"], ["花溪牛肉粉", "Huaxi beef rice noodles"]),
    food("guizhou-guiyang-lianai-doufuguo", "恋爱豆腐果", "Lianai Grilled Tofu", "小吃", "外焦内嫩、豆香发酵、蘸水浓烈", "以发酵豆腐块炭火烤至鼓起，剖开后灌入折耳根辣椒蘸水，香气独特，是贵阳街头极具名字记忆点的小吃", "恋爱豆腐果流行于贵阳夜市和小吃街，名字浪漫，风味却很贵州，体现发酵豆腐与蘸水的地方组合。", "四季皆宜，夜市炭烤最有风味", ["豆腐", "辣椒", "折耳根", "葱花"], ["贵阳恋爱豆腐果", "Lianai grilled tofu"]),
    food("guizhou-guiyang-qingyan-zhujiao", "青岩猪脚", "Qingyan Braised Pork Trotters", "卤味", "猪脚软糯、卤香浓郁、蘸水酸辣", "以猪脚经香料卤煮至软糯，皮肉胶质丰富，常配青岩古镇特有蘸水，是贵阳青岩古镇代表性小吃", "青岩猪脚依托古镇旅游和民间卤味传统成名，游客行走石板街时常以一份猪脚体验当地烟火。", "秋冬最佳，古镇游玩时最常见", ["猪脚", "卤料", "辣椒蘸水", "姜"], ["青岩猪脚", "Qingyan braised pork trotters"]),
    food("guizhou-guiyang-yangyuba", "洋芋粑", "Potato Cakes", "小吃", "外焦内糯、土豆香浓、蘸料酸辣", "以土豆蒸熟压泥后煎成饼，表面焦香，内里绵软，常配辣椒面、折耳根或酸辣蘸水，是贵阳街头常见小吃", "洋芋粑体现贵州山地马铃薯食用传统，夜市摊点和校园周边让这份朴素土豆小吃极具日常感。", "四季皆宜，冬春热煎最香", ["土豆", "辣椒面", "折耳根", "葱"], ["贵阳洋芋粑", "potato cakes"])
  ]),
  makeCity("guizhou-liupanshui", "六盘水市", [
    food("guizhou-liupanshui-shuicheng-yangroufen", "水城羊肉粉", "Shuicheng Lamb Rice Noodles", "米粉", "羊汤鲜香、米粉爽滑、油辣椒浓郁", "以羊肉、羊骨汤和米粉搭配，配油辣椒、薄荷或香菜，汤味浓而不腻，是六盘水水城最具代表性的早餐", "水城羊肉粉与高原凉爽气候和集市粉店传统相关，一碗热粉既暖身也体现贵州西部羊肉饮食特色。", "秋冬最佳，清晨热食最舒服", ["米粉", "羊肉", "羊骨汤", "油辣椒"], ["水城羊肉粉", "Shuicheng lamb rice noodles"]),
    food("guizhou-liupanshui-laoguo", "烙锅", "Guizhou Griddle Grill", "烧烤", "焦香麻辣、菜品丰富、蘸料浓烈", "以平底铁锅烙烤土豆、豆腐、肉片、蔬菜和臭豆腐，边烙边蘸辣椒面，是六盘水夜市聚餐代表", "烙锅在贵州西部矿区和夜市中很流行，围锅慢烙的形式适合朋友聊天，也让普通食材充满烟火气。", "四季皆宜，夜宵聚餐最有氛围", ["土豆", "豆腐", "五花肉", "辣椒面"], ["六盘水烙锅", "Guizhou griddle grill"]),
    food("guizhou-liupanshui-panzhou-huotui", "盘州火腿", "Panzhou Ham", "腊味", "咸香醇厚、肉质紧实、熟成香浓", "以猪后腿腌制风干熟成，可蒸、炖、炒或入汤，肉味浓郁，是盘州传统腌腊特产", "盘州火腿受云贵高原腌腊传统和干爽气候影响，过去为冬季储肉和节庆馈赠，如今也是地方手信。", "秋冬最佳，年节和炖汤最常见", ["猪后腿", "食盐", "花椒", "香料"], ["盘州火腿", "Panzhou ham"]),
    food("guizhou-liupanshui-liuzhi-yanjiaomian", "六枝岩脚面", "Liuzhi Yanjiao Noodles", "面食", "面条筋道、汤臊香浓、辣香适口", "以手工面条配肉臊、红油、酸菜或高汤，面身爽滑耐嚼，是六枝岩脚一带具有地方口碑的面食", "岩脚面依托六枝乡镇集市和手工制面传统流传，街头小店让它成为当地人熟悉的清晨与午间味道。", "四季皆宜，早餐和午餐最常见", ["面条", "肉臊", "红油", "酸菜"], ["六枝岩脚面", "Liuzhi Yanjiao noodles"]),
    food("guizhou-liupanshui-suantangyu", "酸汤鱼", "Sour Soup Fish", "酸汤菜", "酸辣鲜香、鱼肉嫩滑、汤汁开胃", "以酸汤煮鲜鱼，配番茄、辣椒、木姜子和香草，酸味明亮，适合多人围坐，是六盘水餐馆常见贵州味道", "酸汤鱼在贵州多地流行，六盘水版本吸收苗侗酸汤和本地鱼鲜做法，成为宴席和家庭聚餐常见菜。", "四季皆宜，夏秋最开胃", ["鲜鱼", "酸汤", "番茄", "木姜子"], ["六盘水酸汤鱼", "sour soup fish"])
  ]),
  makeCity("guizhou-zunyi", "遵义市", [
    food("guizhou-zunyi-yangroufen", "遵义羊肉粉", "Zunyi Lamb Rice Noodles", "米粉", "羊汤鲜浓、米粉爽滑、油辣椒香", "以羊肉、羊骨汤和米粉搭配，加入遵义辣椒油、香菜和薄荷，汤味热烈，是遵义最具代表性的早餐粉品", "遵义羊肉粉与黔北山地饮食和早市粉店传统密切相关，辣椒香与羊汤结合形成鲜明地方记忆。", "秋冬最佳，清晨热食最舒服", ["米粉", "羊肉", "羊骨汤", "辣椒油"], ["遵义羊肉粉", "Zunyi lamb rice noodles"]),
    food("guizhou-zunyi-douhuamian", "豆花面", "Tofu Pudding Noodles", "面食", "豆花细嫩、蘸水香辣、面条爽滑", "以面条配嫩豆花和蘸水食用，蘸水常含油辣椒、酱油、葱花和折耳根，既有豆香也有辣香", "豆花面是遵义传统小吃，豆花、面条和蘸水三者分食或拌食，体现黔北小吃对蘸水的精细运用。", "四季皆宜，早餐和午餐都适合", ["面条", "豆花", "油辣椒", "折耳根"], ["遵义豆花面", "tofu pudding noodles"]),
    food("guizhou-zunyi-jidangao", "遵义鸡蛋糕", "Zunyi Egg Cake", "糕点", "蛋香浓郁、松软细腻、甜润不腻", "以鸡蛋、面粉和糖烘烤成小糕，口感松软，蛋香明显，是遵义传统糕点和伴手礼之一", "遵义鸡蛋糕与黔北糕点作坊和节礼往来有关，便于携带保存，常作为茶点和走亲访友的甜食。", "四季皆宜，节庆赠礼更常见", ["鸡蛋", "面粉", "白糖", "植物油"], ["遵义鸡蛋糕", "Zunyi egg cake"]),
    food("guizhou-zunyi-chishui-tongtongsunyan", "赤水筒筒笋宴", "Chishui Bamboo Shoot Banquet", "山珍宴", "笋香清鲜、脆嫩爽口、菜式丰富", "以赤水竹海筒筒笋入菜，搭配腊肉、鸡汤、豆制品和时蔬，突出竹笋脆嫩和山地清香", "赤水筒筒笋依托竹海生态和竹笋加工传统，主题宴把山珍物产与文旅餐饮结合，成为赤水地方名片。", "春季鲜笋上市时最佳", ["筒筒笋", "腊肉", "鸡肉", "豆腐"], ["赤水筒筒笋宴", "Chishui bamboo shoot banquet"]),
    food("guizhou-zunyi-renhuai-jiuwenhuacai", "仁怀酒文化菜", "Renhuai Baijiu Culture Cuisine", "酒文化菜", "酒香入味、酱香浓郁、菜式厚重", "以仁怀酱香白酒文化为背景，将酒糟、酒香调味和黔北菜结合，常见酒香肉、酒糟鱼和宴席菜", "仁怀因茅台镇和酱香白酒闻名，酒文化菜把酿酒产业、宴饮礼俗和地方烹调结合，形成独特餐饮表达。", "四季皆宜，宴席和酒旅体验最常见", ["酱香白酒", "酒糟", "猪肉", "鱼肉"], ["仁怀酒文化菜", "Renhuai baijiu culture cuisine"])
  ]),
  makeCity("guizhou-anshun", "安顺市", [
    food("guizhou-anshun-guoguan", "安顺裹卷", "Anshun Rice Roll Wraps", "小吃", "酸辣清爽、粉皮柔韧、配菜丰富", "以薄米皮包入辣椒面、海带丝、豆芽、折耳根、土豆丝等配菜，卷好后蘸酸辣汁，是安顺街头名小吃", "安顺裹卷与贵州米皮小吃和蘸水文化相关，市场摊点和学校周边让它成为本地人熟悉的日常味道。", "四季皆宜，夏季酸辣最清爽", ["米皮", "豆芽", "折耳根", "辣椒面"], ["安顺裹卷", "Anshun rice roll wraps"]),
    food("guizhou-anshun-posubao", "破酥包", "Posu Flaky Steamed Bun", "面点", "外皮层酥、馅料咸鲜、麦香柔和", "以发酵面团做出酥层，包入肉馅或甜馅蒸制，皮层松软细密，是安顺传统早点和茶点", "破酥包体现安顺面点制作技艺，酥层和蒸包结合较有特色，老店和早市长期供应。", "四季皆宜，早餐热食最香", ["面粉", "猪肉", "酵母", "葱"], ["安顺破酥包", "posu flaky steamed bun"]),
    food("guizhou-anshun-duoduofen", "夺夺粉", "Duoduo Rice Noodle Hot Pot", "粉食", "酸辣鲜香、配菜丰富、热锅入味", "以米粉或粉条放入酸辣汤锅中烫煮，配豆腐、蔬菜、肉片和蘸水，边煮边吃，是安顺特色聚餐小吃", "夺夺粉源于安顺街头小锅粉食，热锅共享的形式适合朋友围坐，也体现贵州酸辣汤底和蘸水传统。", "秋冬最佳，热锅聚餐最舒服", ["米粉", "酸汤", "豆腐", "蔬菜"], ["安顺夺夺粉", "Duoduo rice noodle hot pot"]),
    food("guizhou-anshun-tunpu-badawan", "屯堡八大碗", "Tunpu Eight Bowl Banquet", "宴席菜", "菜式丰盛、蒸扣厚重、乡土味浓", "以扣肉、酥肉、豆腐、丸子、鸡鸭等组成多碗席面，讲究实在丰盛，是安顺屯堡人家待客宴席代表", "屯堡八大碗与明代屯堡移民文化、宗族节庆和乡村宴席相关，多碗蒸菜体现礼数与团圆。", "春节和宴席季最佳", ["扣肉", "酥肉", "豆腐", "丸子"], ["屯堡八大碗", "Tunpu eight bowl banquet"]),
    food("guizhou-anshun-zhenning-bobotang", "镇宁波波糖", "Zhenning Bobo Candy", "甜点", "香甜酥脆、芝麻花生香、入口松化", "以麦芽糖、芝麻、花生和米制原料制成，甜香酥脆，是镇宁传统糖点和安顺伴手礼", "波波糖与镇宁地方糖点作坊和节庆礼俗相关，过去常用于走亲访友，如今也是游客常买手信。", "四季皆宜，节庆赠礼更常见", ["麦芽糖", "芝麻", "花生", "白糖"], ["镇宁波波糖", "Zhenning Bobo candy"])
  ]),
  makeCity("guizhou-bijie", "毕节市", [
    food("guizhou-bijie-tangyuan", "毕节汤圆", "Bijie Tangyuan", "甜点", "软糯香甜、馅料细腻、汤汁温润", "以糯米粉包入芝麻、花生、豆沙或肉馅，煮熟后软糯香甜，是毕节节令和小吃店常见食品", "毕节汤圆与元宵、春节和家庭团聚习俗相关，山区糯米食俗让汤圆成为甜蜜又有仪式感的食物。", "冬春最佳，元宵和春节最常见", ["糯米粉", "芝麻", "花生", "白糖"], ["毕节汤圆", "Bijie tangyuan"]),
    food("guizhou-bijie-weining-qiaosu", "威宁荞酥", "Weining Buckwheat Pastry", "糕点", "荞香浓郁、酥松香甜、口感质朴", "以威宁荞麦粉、糖和油制成酥饼，带有高原荞麦香气，是毕节威宁传统糕点和特产", "威宁荞酥依托高原荞麦种植和地方糕点作坊成名，便于保存携带，常作为伴手礼。", "四季皆宜，秋冬佐茶更香", ["荞麦粉", "白糖", "植物油", "芝麻"], ["威宁荞酥", "Weining buckwheat pastry"]),
    food("guizhou-bijie-zhijin-qiaoliangfen", "织金荞凉粉", "Zhijin Buckwheat Jelly", "小吃", "荞香清爽、酸辣开胃、口感细滑", "以荞麦粉制成凉粉，切条后拌辣椒、醋、蒜水和葱花，味道清爽，是织金街头常见小吃", "织金荞凉粉与毕节高原荞麦食俗和集市小吃传统相关，酸辣调味适合夏季解腻。", "夏季最佳，凉拌最清爽", ["荞麦粉", "辣椒", "香醋", "蒜水"], ["织金荞凉粉", "Zhijin buckwheat jelly"]),
    food("guizhou-bijie-dafang-shousi-doufu", "大方手撕豆腐", "Dafang Hand-Torn Tofu", "豆制品", "豆香浓郁、韧中带嫩、蘸水鲜辣", "以大方豆腐经压制或熏烤后手撕食用，可烤、拌或蘸辣椒面，豆香和烟火香明显", "大方手撕豆腐体现毕节豆制品加工和烤食传统，街头摊点和农家餐馆让它成为地方小吃代表。", "四季皆宜，炭烤热食最香", ["豆腐", "辣椒面", "折耳根", "葱"], ["大方手撕豆腐", "Dafang hand torn tofu"]),
    food("guizhou-bijie-hezhang-hetaoyan", "赫章核桃宴", "Hezhang Walnut Banquet", "特产宴", "坚果香浓、菜式温润、山地风味足", "以赫章核桃入菜、入点和入饮，搭配鸡肉、甜品、凉菜和米食，突出高原核桃的油香和营养", "赫章核桃是毕节山地特色农产，主题宴把坚果产业与地方餐饮结合，展示高原生态物产。", "秋冬最佳，核桃成熟季最香", ["赫章核桃", "鸡肉", "蜂蜜", "糯米"], ["赫章核桃宴", "Hezhang walnut banquet"])
  ]),
  makeCity("guizhou-tongren", "铜仁市", [
    food("guizhou-tongren-shefan", "铜仁社饭", "Tongren She Rice", "米食", "草木清香、糯米油润、腊味浓郁", "以糯米、社蒿、腊肉、豆干和花生蒸制，米饭带草木香和腊味香，是铜仁春社节令食品代表", "社饭与贵州东部春社祭祀和农耕节令习俗相关，社蒿入饭寓意迎春祈福，家庭和集市都会制作。", "春季最佳，社日前后最应景", ["糯米", "社蒿", "腊肉", "豆干"], ["铜仁社饭", "Tongren she rice"]),
    food("guizhou-tongren-jiangkou-midoufu", "江口米豆腐", "Jiangkou Rice Tofu", "米食", "米香细嫩、酸辣清爽、口感滑润", "以大米磨浆凝固成块，切片后凉拌或煮食，常配辣椒油和酸汤，是江口街头常见小吃", "江口米豆腐承接黔东米制品和酸辣调味传统，梵净山游客与本地小店共同推动其传播。", "夏秋最佳，凉拌最清爽", ["大米", "石灰水", "辣椒油", "酸汤"], ["江口米豆腐", "Jiangkou rice tofu"]),
    food("guizhou-tongren-sinan-huatianba", "思南花甜粑", "Sinan Huatianba Rice Cake", "糕点", "糯香甜润、花香清雅、口感软糯", "以糯米粉、糖和花香食材制作成粑，甜味温和，口感柔软，是思南传统节令糕点", "花甜粑与黔东北糯米粑粑和节庆礼俗相关，常在年节、赶集和走亲访友时出现。", "春节和春季节庆最佳", ["糯米粉", "白糖", "芝麻", "花香食材"], ["思南花甜粑", "Sinan huatianba rice cake"]),
    food("guizhou-tongren-songtao-luya", "松桃卤鸭", "Songtao Braised Duck", "卤味", "卤香浓郁、鸭肉紧实、咸鲜微辣", "以鸭子经香料卤制，肉质紧实入味，可热食或冷盘，是松桃苗乡餐馆和熟食档常见风味", "松桃卤鸭与黔东苗乡待客和卤味加工传统相关，香料和辣椒让鸭肉更适合佐饭佐酒。", "四季皆宜，秋冬佐酒更常见", ["鸭", "卤料", "辣椒", "姜"], ["松桃卤鸭", "Songtao braised duck"]),
    food("guizhou-tongren-fanjingshan-shanzhenyan", "梵净山山珍宴", "Fanjing Mountain Mountain Delicacy Banquet", "山珍宴", "菌香清雅、菜式清润、山野味足", "以梵净山周边菌菇、竹笋、野菜、腊味和土鸡入菜，突出山地生态食材，是铜仁文旅餐饮代表", "梵净山山珍宴依托世界自然遗产地和黔东山地物产，农家菜馆把山野食材组合成游客容易理解的宴席。", "春秋最佳，山野菜和菌菇季最丰富", ["菌菇", "竹笋", "山野菜", "土鸡"], ["梵净山山珍宴", "Fanjing Mountain delicacy banquet"])
  ]),
  makeCity("guizhou-qianxinan", "黔西南布依族苗族自治州", [
    food("guizhou-qianxinan-xingyi-yangroufen", "兴义羊肉粉", "Xingyi Lamb Rice Noodles", "米粉", "羊汤鲜香、米粉爽滑、辣椒开胃", "以羊肉、羊骨汤和米粉搭配，配油辣椒、薄荷或香菜，是兴义清晨粉店中很有代表性的热汤粉", "兴义羊肉粉与黔西南山地羊肉饮食和早市文化相关，热汤粉适合高原早晚温差，也体现地方日常。", "秋冬最佳，早餐热食最舒服", ["米粉", "羊肉", "羊骨汤", "油辣椒"], ["兴义羊肉粉", "Xingyi lamb rice noodles"]),
    food("guizhou-qianxinan-jirou-tangyuan", "鸡肉汤圆", "Chicken Tangyuan", "小吃", "糯米软滑、鸡肉鲜香、咸鲜独特", "以糯米粉包入鸡肉馅，煮熟后可配汤汁或蘸料，咸口汤圆风味别致，是黔西南地方特色小吃", "鸡肉汤圆体现贵州糯米食俗和地方肉馅点心传统，突破甜汤圆印象，常在小吃店和节庆餐桌出现。", "冬春最佳，节庆和早餐都适合", ["糯米粉", "鸡肉", "葱", "姜"], ["黔西南鸡肉汤圆", "chicken tangyuan"]),
    food("guizhou-qianxinan-zhenfeng-nuomifan", "贞丰糯米饭", "Zhenfeng Glutinous Rice", "米食", "糯米油润、腊味咸香、配料丰富", "以糯米蒸熟后配腊肉、花生、脆哨、辣椒和酸菜，米粒油润香浓，是贞丰最有名的早餐主食", "贞丰糯米饭与布依族糯米食俗和集市早餐传统有关，分量扎实，适合劳作前补充能量。", "四季皆宜，早餐最地道", ["糯米", "腊肉", "花生", "脆哨"], ["贞丰糯米饭", "Zhenfeng glutinous rice"]),
    food("guizhou-qianxinan-anlong-liangjianfen", "安龙凉剪粉", "Anlong Cold Cut Rice Noodles", "粉食", "粉条爽滑、酸辣清爽、口感柔韧", "以米粉剪成条块后凉拌，配酸醋、辣椒、蒜水和花生，清爽开胃，是安龙街头常见小吃", "凉剪粉源于黔西南米制品和集市凉拌小吃传统，剪粉动作和酸辣蘸料形成鲜明地方特色。", "夏季最佳，凉拌最清爽", ["米粉", "酸醋", "辣椒", "花生"], ["安龙凉剪粉", "Anlong cold cut rice noodles"]),
    food("guizhou-qianxinan-bouyei-suasunyu", "布依酸笋鱼", "Bouyei Sour Bamboo Shoot Fish", "民族菜", "酸香鲜辣、鱼肉细嫩、笋味浓郁", "以鲜鱼配酸笋、辣椒和香草煮制，酸笋去腥提香，汤汁开胃，是黔西南布依族地区常见鱼菜", "布依酸笋鱼与布依族酸食传统和水田鱼鲜有关，酸笋发酵让鱼汤更鲜活，也适合湿热山地气候。", "夏秋最佳，酸香最开胃", ["鲜鱼", "酸笋", "辣椒", "香草"], ["布依酸笋鱼", "Bouyei sour bamboo shoot fish"])
  ], "自治州"),
  makeCity("guizhou-qiandongnan", "黔东南苗族侗族自治州", [
    food("guizhou-qiandongnan-kaili-suantangyu", "凯里酸汤鱼", "Kaili Sour Soup Fish", "酸汤菜", "酸香鲜辣、鱼肉嫩滑、木姜子清香", "以红酸汤煮鲜鱼，配番茄、辣椒、木姜子和香草，汤色红亮，酸香醒胃，是凯里和黔东南最具代表性的名菜", "凯里酸汤鱼源于苗族酸汤发酵传统，酸汤坛和鱼鲜结合后成为贵州酸汤菜最有影响力的代表。", "四季皆宜，夏秋最开胃", ["鲜鱼", "红酸汤", "木姜子", "番茄"], ["凯里酸汤鱼", "Kaili sour soup fish"]),
    food("guizhou-qiandongnan-miaojia-suantang-niurou", "苗家酸汤牛肉", "Miao Sour Soup Beef", "民族菜", "酸辣鲜香、牛肉嫩韧、汤味开胃", "以酸汤煮牛肉片、牛杂或蔬菜，加入木姜子和辣椒，酸香浓郁，是黔东南苗家待客餐桌常见热菜", "苗家酸汤牛肉承接苗族酸汤坛发酵和山地牛肉饮食，酸汤既能开胃也能平衡肉味。", "秋冬最佳，热锅聚餐更舒服", ["牛肉", "酸汤", "木姜子", "辣椒"], ["苗家酸汤牛肉", "Miao sour soup beef"]),
    food("guizhou-qiandongnan-dongjia-yanyu", "侗家腌鱼", "Dong Pickled Fish", "腌制鱼", "酸香发酵、鱼肉紧实、米香悠长", "以鲜鱼配盐、糯米饭、辣椒和香料腌制发酵，酸香浓郁，是侗族村寨保存鱼肉和节庆待客的重要食品", "侗家腌鱼源于山地村寨缺少冷藏条件时的保存智慧，发酵风味与糯米文化结合，常在节庆和家庭餐桌中出现。", "秋冬腌制后最佳", ["鲜鱼", "糯米饭", "辣椒", "食盐"], ["侗家腌鱼", "Dong pickled fish"]),
    food("guizhou-qiandongnan-congjiang-xiangzhu", "从江香猪", "Congjiang Mini Pig", "民族肉食", "肉质细嫩、脂香柔和、山地味浓", "以从江香猪烤、炖、白切或做腊味，肉质细嫩，香气自然，是黔东南侗苗地区重要特色肉食", "从江香猪依托当地生态饲养和民族宴席传统成名，小型猪种与山地生活联系紧密。", "四季皆宜，秋冬宴席更常见", ["香猪肉", "姜", "香料", "辣椒"], ["从江香猪", "Congjiang mini pig"]),
    food("guizhou-qiandongnan-leishan-yujiangsuan", "雷山鱼酱酸", "Leishan Fermented Fish Sauce Sour", "发酵菜", "酸香浓烈、鱼味鲜明、开胃下饭", "以鱼、辣椒、米饭或香料发酵成酸味调料，可蘸食、拌菜或烹鱼，味道独特，是雷山苗族风味代表", "鱼酱酸体现苗族酸食和发酵保存传统，酸坛中的鱼鲜与辣椒发酵出强烈地方记忆。", "四季皆宜，夏秋佐餐最开胃", ["鲜鱼", "辣椒", "米饭", "食盐"], ["雷山鱼酱酸", "Leishan fermented fish sauce sour"])
  ], "自治州"),
  makeCity("guizhou-qiannan", "黔南布依族苗族自治州", [
    food("guizhou-qiannan-duyun-chongchonggao", "都匀冲冲糕", "Duyun Steamed Rice Cake", "糕点", "米香松软、热气蓬松、甜润朴实", "以米粉或糯米粉装入小模具蒸制，热气冲起糕体，口感松软，是都匀街头和早市常见传统小吃", "冲冲糕因蒸汽冲起而得名，承接黔南米糕小吃传统，简单热乎，适合清晨赶集和学生小吃。", "四季皆宜，早餐热食最佳", ["米粉", "糯米粉", "白糖", "芝麻"], ["都匀冲冲糕", "Duyun steamed rice cake"]),
    food("guizhou-qiannan-dushan-yansuancai", "独山盐酸菜", "Dushan Salted Sour Pickles", "酱腌菜", "酸咸脆爽、发酵香浓、下饭开胃", "以青菜、萝卜等蔬菜经盐腌和发酵制成，可炒肉、煮汤或佐饭，是独山传统腌菜特产", "独山盐酸菜与黔南山地保存蔬菜和酸食传统有关，酸咸味道支撑了许多家常菜和汤菜。", "四季皆宜，夏季开胃，冬季入汤更香", ["青菜", "萝卜", "食盐", "辣椒"], ["独山盐酸菜", "Dushan salted sour pickles"]),
    food("guizhou-qiannan-libo-suanrou", "荔波酸肉", "Libo Sour Pork", "腌制肉", "酸香发酵、肉味醇厚、糯米香明显", "以猪肉配盐、糯米饭、辣椒和香料腌制发酵，酸香浓郁，是荔波布依族和水族地区传统风味", "荔波酸肉源于民族地区保存肉类的经验，发酵酸味适应湿热气候，也常用于节庆待客。", "秋冬腌制后最佳", ["猪肉", "糯米饭", "辣椒", "食盐"], ["荔波酸肉", "Libo sour pork"]),
    food("guizhou-qiannan-wengan-huangba", "瓮安黄粑", "Weng'an Huangba Rice Cake", "米食", "糯香甜润、叶香清雅、口感扎实", "以糯米、粘米和红糖蒸制，再用粽叶或竹叶包裹，色泽金黄，是瓮安传统节令食品", "瓮安黄粑与贵州糯米食俗和春节礼俗相关，家庭制作和集市售卖让它成为年味食品。", "春节前后最佳，冬季热食更香", ["糯米", "粘米", "红糖", "粽叶"], ["瓮安黄粑", "Weng'an huangba rice cake"]),
    food("guizhou-qiannan-sandu-yubaojiucai", "三都水族鱼包韭菜", "Sandu Shui Fish Wrapped with Chives", "民族菜", "鱼肉鲜嫩、韭菜清香、酸辣开胃", "以鲜鱼剖开后填入韭菜、辣椒和香料，再蒸、煮或酸汤烹制，是三都水族传统待客菜", "鱼包韭菜与水族稻田鱼、韭菜和节庆礼俗相关，鱼与韭菜组合寓意丰足，也展现水族饮食智慧。", "春夏最佳，韭菜鲜嫩时最香", ["鲜鱼", "韭菜", "辣椒", "香料"], ["三都鱼包韭菜", "Sandu fish wrapped with chives"])
  ], "自治州")
]
