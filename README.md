# 中国城市美食地图

一个使用 React + Vite + TypeScript + Tailwind CSS 创建的中国城市美食地图网站。当前已支持城市搜索、省份筛选、分类筛选、城市详情和美食卡片展示，数据可以按省份持续补充。

## 功能

- 顶部展示网站标题和数据统计
- 支持按城市名、美食名搜索
- 支持按省份筛选
- 支持按分类筛选，例如小吃、面点、名菜、海鲜、特产、甜点、宴席菜
- 点击城市后展示该城市全部代表美食
- 美食卡片展示名称、分类、口味、介绍、主要食材和图片关键词
- 暂无真实图片时使用渐变占位图
- 电脑端左右布局，手机端上下布局

## 运行项目

推荐使用 pnpm：

```bash
pnpm install
pnpm run dev
```

构建生产版本：

```bash
pnpm run build
```

本地预览生产构建：

```bash
pnpm run preview
```

也可以使用 npm：

```bash
npm install
npm run dev
npm run build
```

## 数据结构

数据类型定义在：

```text
src/data/types.ts
```

省份数据按文件拆分，放在：

```text
src/data/provinces/
```

当前聚合入口是：

```text
src/data/index.ts
```

页面从 `src/data/index.ts` 读取 `cityFoods`，不要直接在页面中引用单个省份文件。

## 如何继续添加省份数据

1. 在 `src/data/provinces/` 下新增省份文件，例如 `shanxi.ts`。
2. 在文件中导入类型并导出该省份的城市数组：

```ts
import type { CityFood } from "../types"

export const shanxi: CityFood[] = [
  {
    id: "shanxi-taiyuan",
    province: "山西",
    city: "太原市",
    adminType: "地级市",
    foods: [
      {
        id: "taiyuan-daoxiaomian",
        name: "刀削面",
        category: "面食",
        taste: "筋道、咸香",
        intro: "刀削面是山西代表性面食之一，面片中厚边薄，口感筋道。",
        ingredients: ["面粉", "肉臊子", "青菜"],
        imageKeywords: ["刀削面", "Daoxiao noodles"]
      }
    ]
  }
]
```

3. 在 `src/data/index.ts` 中导入并合并：

```ts
import { shanxi } from "./provinces/shanxi"

export const cityFoods: CityFood[] = [
  ...beijing,
  ...tianjin,
  ...hebei,
  ...shanxi
]
```

4. 运行 `pnpm run build` 确认类型和构建通过。

## 部署到 Vercel

项目已经包含 `vercel.json`，会把所有路径重写到 `index.html`：

```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

因此直接访问 `/city/:cityId`、`/food/:foodId`、`/favorites` 这类 React Router 路由时，Vercel 会先返回 SPA 入口，再由前端路由渲染对应页面。

部署前建议执行：

```bash
pnpm install
pnpm run validate:data
pnpm run build
```

静态 SEO 文件位于：

```text
public/favicon.svg
public/robots.txt
public/sitemap.xml
```

如果正式部署域名不是 `https://china-city-food-map.vercel.app/`，请在上线前把 `public/sitemap.xml` 中的域名替换为真实域名。

### GitHub + Vercel 新手部署步骤

1. 在 GitHub 创建一个空仓库，例如 `china-city-food-map`。
2. 在本地把项目提交到 Git，并推送到 GitHub。
3. 打开 Vercel，选择 `Add New Project`，导入刚才的 GitHub 仓库。
4. Vercel 项目配置保持默认的 Vite 识别结果即可：
   - Framework Preset: `Vite`
   - Install Command: `pnpm install`
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
5. 部署完成后，如果域名不是 `https://china-city-food-map.vercel.app/`，请同步更新：
   - `public/sitemap.xml`
   - `public/robots.txt`
