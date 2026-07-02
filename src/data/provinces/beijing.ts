import type { CityFood } from "../types"

export const beijing: CityFood[] = [
  {
    id: "beijing-beijing",
    provinceId: "beijing",
    province: "北京",
    city: "北京市",
    adminType: "直辖市",
    foods: [
      {
        id: "beijing-roast-duck",
        name: "北京烤鸭",
        englishName: "Beijing Roast Duck",
        cityId: "beijing-beijing",
        provinceId: "beijing",
        category: "名菜",
        intro: "北京烤鸭是北京最具代表性的传统名菜，以鸭皮酥脆、鸭肉鲜嫩著称。传统吃法是将片好的鸭肉卷入薄饼，配甜面酱、葱丝和黄瓜条，口感层次丰富，是北京宴席和旅游餐饮中的标志性美食。它不仅出现在老字号餐馆和正式宴请中，也常被游客视为认识北京饮食文化的第一站。烤制过程讲究炉温、挂炉或焖炉技法、片鸭刀工和配料平衡，既体现北方肉食的厚重，也保留了精细化服务和仪式感。围绕一只烤鸭展开的点菜、片鸭和卷饼过程，也让它成为具有社交属性和城市记忆的北京味道。",
        history: "北京烤鸭的发展与元明清以来的都城饮食、宫廷宴席和老字号餐馆传承密切相关。经过长期演变，挂炉烤鸭、焖炉烤鸭等流派逐渐成熟，成为北京城市形象中辨识度极高的饮食符号。",
        recommendedSeason: "四季皆宜，秋冬宴席和节庆聚餐更常见",
        ingredients: ["填鸭", "甜面酱", "薄饼", "葱丝", "黄瓜条"],
        imageKeywords: ["Beijing roast duck", "北京烤鸭"]
      },
      {
        id: "beijing-zhajiangmian",
        name: "炸酱面",
        englishName: "Beijing Zhajiangmian",
        cityId: "beijing-beijing",
        provinceId: "beijing",
        category: "面食",
        intro: "炸酱面是老北京家常面食代表，核心在于用黄酱或甜面酱炒制肉丁酱，再搭配黄瓜丝、豆芽、萝卜丝等菜码。味道咸香浓郁，既有市井气息，也体现了北京人对面食的偏爱。它适合家庭午餐、街巷小馆和大众餐桌，吃法看似朴素，却讲究酱香、面条筋道和菜码清爽之间的比例。不同家庭会根据季节调整菜码，夏季偏清爽，冬季则更突出酱香和热拌的满足感。一碗面里能看到北京日常生活的节奏，也能看到家常饮食对季节、口味和实惠的平衡，是很有亲和力的城市味道。",
        history: "炸酱面长期流行于北京民间，与北方面食传统、酱缸文化和城市胡同生活密不可分。它从家庭厨房走向面馆餐桌，逐渐成为表现老北京日常饮食记忆的重要代表。",
        recommendedSeason: "四季皆宜，夏季搭配清爽菜码尤其受欢迎",
        ingredients: ["面条", "黄酱", "猪肉丁", "黄瓜丝", "豆芽"],
        imageKeywords: ["Zhajiangmian", "北京炸酱面"]
      },
      {
        id: "beijing-luzhu-huoshao",
        name: "卤煮火烧",
        englishName: "Luzhu Huoshao",
        cityId: "beijing-beijing",
        provinceId: "beijing",
        category: "小吃",
        intro: "卤煮火烧是北京传统市井小吃，以火烧、猪肠、猪肺、豆腐等一起卤煮而成。汤味厚重，常配蒜汁、腐乳、韭菜花食用，风味浓烈，是老北京胡同饮食文化的代表。它的魅力在于卤汤的层次和食材的处理，火烧吸饱汤汁后绵韧耐嚼，豆腐和下水则带来更浓郁的香气。对许多本地食客来说，卤煮不是精致宴席菜，而是带有烟火气和地域记忆的一碗热食。它也体现了北京小吃善于把边角食材、主食和重口调味结合起来的民间智慧，适合在街巷小馆中慢慢体会。",
        history: "卤煮火烧源于北京民间对廉价肉类和面食的综合利用，后来在小吃铺和胡同餐馆中不断固定做法。它保留了市井饮食重汤底、重调味、重实惠的特点。",
        recommendedSeason: "秋冬最佳，天气转凉时热汤卤煮更受欢迎",
        ingredients: ["火烧", "猪肠", "猪肺", "豆腐", "卤汤"],
        imageKeywords: ["Luzhu huoshao", "卤煮火烧"]
      }
    ]
  }
]
