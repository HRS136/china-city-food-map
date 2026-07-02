import type { CityFood } from "../types"

export const tianjin: CityFood[] = [
  {
    id: "tianjin-tianjin",
    provinceId: "tianjin",
    province: "天津",
    city: "天津市",
    adminType: "直辖市",
    foods: [
      {
        id: "tianjin-jianbing-guozi",
        name: "煎饼果子",
        englishName: "Tianjin Jianbing Guozi",
        cityId: "tianjin-tianjin",
        provinceId: "tianjin",
        category: "早点",
        intro: "煎饼果子是天津极具代表性的早餐小吃，以绿豆面摊成薄饼，加入鸡蛋、果箅儿或油条，再刷酱、撒葱花。它口感酥脆咸香，制作快捷，是天津街头饮食文化的重要符号。清晨的摊位、热锅上的面糊香和果箅儿的脆响，共同构成了这座城市很有辨识度的日常场景。它看似简单，却讲究饼皮薄韧、酱料适口和夹料酥脆之间的平衡，是天津人熟悉而亲切的早点选择。不同摊主在酱料、火候和夹料上各有习惯，也让这份早餐带着鲜明的街头个性，适合趁热现买现吃。",
        history: "煎饼果子在天津民间早点摊中长期流行，逐渐形成以绿豆面饼、鸡蛋、果箅儿和酱料为核心的地方吃法。随着城市流动和媒体传播，它也成为外地人认识天津小吃的重要入口。",
        recommendedSeason: "四季皆宜，清晨现摊热食风味最佳",
        ingredients: ["绿豆面", "鸡蛋", "果箅儿", "甜面酱", "葱花"],
        imageKeywords: ["Tianjin jianbing guozi", "天津煎饼果子"]
      },
      {
        id: "tianjin-goubuli-baozi",
        name: "狗不理包子",
        englishName: "Goubuli Baozi",
        cityId: "tianjin-tianjin",
        provinceId: "tianjin",
        category: "面点",
        intro: "狗不理包子是天津传统名吃，讲究皮薄馅大、褶花细密、汤汁充盈。传统猪肉馅调味鲜香，蒸熟后包子松软多汁，是天津老字号饮食文化的代表。它既是游客熟悉的天津名片，也连接着本地人对面点、早点和老城餐饮的记忆。制作时需要控制发面、打馅、包褶和蒸制火候，成品入口既有面香，也有肉馅汤汁的鲜润感，体现了北方面点从家常到名吃的精细化发展。作为城市招牌，它也承载了天津商业餐饮和老字号服务方式的历史印记，常被放在城市伴手礼和宴请场景中理解。",
        history: "狗不理包子源于天津近代商业街市和老字号餐饮传统，因独特名称、包制技法和稳定出品而广为流传。它见证了天津港口城市商业繁荣和市民饮食文化的发展。",
        recommendedSeason: "四季皆宜，早餐、午餐和伴手礼场景都常见",
        ingredients: ["面粉", "猪肉馅", "葱姜水", "酱油", "香油"],
        imageKeywords: ["Goubuli baozi", "狗不理包子"]
      },
      {
        id: "tianjin-erduoyan-fried-cake",
        name: "耳朵眼炸糕",
        englishName: "Erduoyan Fried Cake",
        cityId: "tianjin-tianjin",
        provinceId: "tianjin",
        category: "甜点",
        intro: "耳朵眼炸糕是天津传统甜食，外皮以糯米制成，炸后金黄酥脆，内馅多为豆沙。它外酥里糯、甜而不腻，常作为天津特色糕点和伴手礼出现。刚出锅时外层带有油炸后的香脆感，内里糯米皮柔软黏润，豆沙馅细腻温热，适合趁热品尝。它既能作为街头小吃，也能进入节庆礼盒，呈现了天津甜点重口感、重手艺和重老字号记忆的一面。从油温控制到糯米皮处理，都体现了传统小吃对口感层次的细致追求，也是许多游客认识天津甜食的经典入口，香气很有记忆点。",
        history: "耳朵眼炸糕与天津老城小吃铺和糕点传统关系紧密，因店铺所在街巷名称而得名。经过多年经营和传播，它逐渐成为天津糕点类名吃中的代表之一。",
        recommendedSeason: "四季皆宜，冬春趁热食用更显香甜软糯",
        ingredients: ["糯米粉", "豆沙馅", "食用油", "白糖"],
        imageKeywords: ["Erduoyan fried cake", "耳朵眼炸糕"]
      }
    ]
  }
]
