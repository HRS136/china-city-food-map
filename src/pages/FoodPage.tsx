import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { EmptyStatePanel, MiniStat, SectionHeader } from "../components/CyberUI"
import { InfoPill, InfoRow, TagSection, TextSection } from "../components/DetailFields"
import { FoodImageGallery } from "../components/FoodImageGallery"
import {
  getFoodKnowledgeNode,
  getRelatedFoodPreviews,
  type RelatedFoodPreview,
} from "../data/foodKnowledgeGraph"
import { loadFoodById, type FoodRouteRecord } from "../data/routeLoaders"
import type { FoodKnowledgeNode } from "../data/types"
import { useFavorites } from "../hooks/useFavorites"
import { usePageMeta } from "../hooks/usePageMeta"
import { preloadFoodImages } from "@/utils/foodImageResolver"

const RELATION_LABELS: Record<RelatedFoodPreview["relationType"], string> = {
  similar: "相似菜品",
  variant: "地方变体",
  parent: "基础菜品",
}

export function FoodPage() {
  const { foodId = "" } = useParams()
  const { isFoodFavorite, toggleFoodFavorite } = useFavorites()
  const [record, setRecord] = useState<FoodRouteRecord>()
  const [knowledgeNode, setKnowledgeNode] = useState<FoodKnowledgeNode>()
  const [relatedFoods, setRelatedFoods] = useState<RelatedFoodPreview[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isGraphLoading, setIsGraphLoading] = useState(false)

  useEffect(() => {
    let isCurrent = true

    async function loadFood() {
      setIsLoading(true)
      setKnowledgeNode(undefined)
      setRelatedFoods([])
      const nextRecord = await loadFoodById(foodId)

      if (isCurrent) {
        setRecord(nextRecord)
        setIsLoading(false)
      }
    }

    loadFood()

    return () => {
      isCurrent = false
    }
  }, [foodId])

  const matchedCity = record?.city
  const food = record?.food

  useEffect(() => {
    if (!food) {
      return
    }

    let isCurrent = true
    const currentFood = food

    async function loadGraph() {
      setIsGraphLoading(true)
      const [nextNode, nextRelatedFoods] = await Promise.all([
        getFoodKnowledgeNode(currentFood.id),
        getRelatedFoodPreviews(currentFood.id, 8),
      ])

      if (isCurrent) {
        setKnowledgeNode(nextNode)
        setRelatedFoods(nextRelatedFoods)
        setIsGraphLoading(false)
      }
    }

    loadGraph()

    return () => {
      isCurrent = false
    }
  }, [food])

  usePageMeta({
    title: food ? `${food.name}美食百科` : "美食百科",
    description:
      matchedCity && food
        ? `${food.name}是${matchedCity.province}${matchedCity.city}代表美食，查看别名、关联菜品、历史、食材和多图资料。`
        : "探索中国地方美食百科、关联菜品、历史故事、推荐季节和主要食材。",
  })

  useEffect(() => {
    preloadFoodImages(food ? [food] : [])
  }, [food])

  if (isLoading) {
    return <DetailLoading />
  }

  if (!matchedCity || !food) {
    return (
      <main className="cyber-page px-4 py-8 sm:px-6 lg:px-8">
        <section className="glass-panel mx-auto max-w-3xl p-6 text-center">
          <p className="cyber-kicker">Food Not Found</p>
          <h1 className="section-title-cyber mt-2 text-3xl">未找到该美食</h1>
          <p className="section-subtitle-cyber mt-3">当前地址没有匹配到已收录的美食数据，可以返回首页继续搜索和筛选。</p>
          <div className="mt-6 flex justify-center gap-2">
            <Link to="/" className="neon-button neon-button-active">返回首页</Link>
            <Link to="/favorites" className="neon-button">我的收藏</Link>
          </div>
        </section>
      </main>
    )
  }

  const isFavorite = isFoodFavorite(food.id)
  const aliases = knowledgeNode?.aliases.filter((alias) => alias !== food.id) ?? []

  return (
    <main className="cyber-page px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-2">
          <Link to={`/city/${matchedCity.id}`} className="neon-button">返回城市详情</Link>
          <Link to="/" className="neon-button">返回首页</Link>
          <Link to="/favorites" className="neon-button">我的收藏</Link>
        </div>

        <section className="neon-panel mt-5 overflow-hidden">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_430px]">
            <div className="relative p-4 sm:p-6">
              <div className="guochao-corner guochao-corner-left" />
              <nav className="text-sm text-orange-100/58">
                中国 / <span className="font-medium text-cyber-gold">{matchedCity.province}</span> /{" "}
                <Link to={`/city/${matchedCity.id}`} className="font-medium text-orange-50 hover:text-cyber-gold">
                  {matchedCity.city}
                </Link>{" "}
                / <span className="font-medium text-orange-50">{food.name}</span>
              </nav>

              <p className="cyber-kicker mt-5">{matchedCity.province} · {matchedCity.city} · Food Knowledge Graph</p>
              <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h1 className="section-title-cyber text-4xl sm:text-5xl">{food.name}</h1>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-orange-50/72">{food.intro.slice(0, 120)}...</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggleFoodFavorite(food.id)}
                  className={isFavorite ? "neon-button neon-button-active w-fit" : "neon-button w-fit"}
                >
                  {isFavorite ? "已收藏" : "收藏美食"}
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <InfoPill label="分类" value={food.category} />
                <InfoPill label="口味" value={food.taste ?? "待补充"} />
                <InfoPill label="关联" value={isGraphLoading ? "加载中" : `${knowledgeNode?.relations.length ?? 0} 个节点`} />
              </div>

              <div className="mt-6 grid gap-4">
                {aliases.length ? <TagSection title="别名与检索词" items={aliases} tone="slate" /> : null}
                <TextSection title="详细介绍" content={food.intro} />
                <TextSection title="历史故事" content={food.history ?? "待补充"} />
                <TextSection title="推荐季节" content={food.recommendedSeason ?? "四季皆宜"} />
                <TagSection title="主要食材" items={food.ingredients?.length ? food.ingredients : ["待补充"]} tone="amber" />
                <TagSection title="图片关键词" items={food.imageKeywords} tone="slate" />
              </div>
            </div>

            <aside className="border-t border-orange-300/16 bg-slate-950/34 p-4 sm:p-5 lg:border-l lg:border-t-0">
              <FoodImageGallery food={food} />

              <section className="micro-panel mt-5">
                <p className="cyber-kicker">Exhibit File</p>
                <h2 className="mt-2 text-xl font-semibold text-orange-50">展品档案</h2>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <MiniStat label="图谱关联" value={isGraphLoading ? "..." : knowledgeNode?.relations.length ?? 0} accent />
                  <MiniStat label="主要食材" value={food.ingredients?.length ?? 0} />
                </div>
                <dl className="mt-4 grid gap-3 text-sm">
                  <InfoRow label="所属城市" value={matchedCity.city} />
                  <InfoRow label="所属省份" value={matchedCity.province} />
                  <InfoRow label="分类" value={food.category} />
                  <InfoRow label="口味" value={food.taste ?? "待补充"} />
                </dl>
              </section>
            </aside>
          </div>
        </section>

        <section id="knowledge-graph" className="cyber-section cyber-grid-panel mt-5 p-4 sm:p-5">
          <SectionHeader
            className="relative z-10"
            eyebrow="Knowledge Graph"
            title="关联菜品"
            description="沿着 similar、variant、parent 三类关系继续浏览同类菜品、地方变体和基础菜品。"
            action={<span className="neon-chip">similar / variant / parent</span>}
          />

          {isGraphLoading ? (
            <div className="relative z-10 mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-36 animate-pulse rounded-2xl bg-orange-100/10" />
              ))}
            </div>
          ) : relatedFoods.length ? (
            <div className="relative z-10 mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {relatedFoods.map((relatedFood) => (
                <Link key={`${relatedFood.relationType}-${relatedFood.foodId}`} to={`/food/${relatedFood.foodId}`} className="graph-card graph-node-card">
                  <span className="neon-chip">{RELATION_LABELS[relatedFood.relationType]}</span>
                  <h3 className="mt-3 text-lg font-semibold text-orange-50">{relatedFood.name}</h3>
                  <p className="mt-1 text-xs text-orange-100/58">
                    {relatedFood.province} · {relatedFood.city} · {relatedFood.category}
                  </p>
                  {relatedFood.reason ? <p className="mt-3 line-clamp-2 text-sm leading-6 text-orange-50/66">{relatedFood.reason}</p> : null}
                </Link>
              ))}
            </div>
          ) : (
            <EmptyStatePanel
              className="relative z-10 mt-4"
              title="暂无自动关联菜品"
              description="后续补充别名、食材和分类细节后，这里会自动生成更多可继续探索的关系。"
            />
          )}
        </section>
      </div>
    </main>
  )
}

function DetailLoading() {
  return (
    <main className="cyber-page px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="h-12 animate-pulse rounded-2xl bg-orange-100/10" />
        <div className="mt-5 h-[640px] animate-pulse rounded-2xl bg-orange-100/10" />
      </div>
    </main>
  )
}
