import { useEffect, useMemo, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { InfoPill, InfoRow, TagSection, TextSection } from "../components/DetailFields"
import { FoodImageGallery } from "../components/FoodImageGallery"
import {
  getFoodKnowledgeNode,
  getRelatedFoodPreviews,
  type RelatedFoodPreview,
} from "../data/foodKnowledgeGraph"
import { loadFoodById, type FoodRouteRecord } from "../data/routeLoaders"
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
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isCurrent = true

    async function loadFood() {
      setIsLoading(true)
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
  const knowledgeNode = useMemo(() => (food ? getFoodKnowledgeNode(food.id) : undefined), [food])
  const relatedFoods = useMemo(() => (food ? getRelatedFoodPreviews(food.id, 8) : []), [food])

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
      <main className="min-h-screen bg-[#f7f2ea] px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-semibold text-red-700">Food Not Found</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">未找到该美食</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            当前地址没有匹配到已收录的美食数据，可以返回首页继续搜索和筛选。
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link
              to="/"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              返回首页
            </Link>
            <Link
              to="/favorites"
              className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300"
            >
              我的收藏
            </Link>
          </div>
        </section>
      </main>
    )
  }

  const isFavorite = isFoodFavorite(food.id)
  const aliases = knowledgeNode?.aliases.filter((alias) => alias !== food.id) ?? []

  return (
    <main className="min-h-screen bg-[#f7f2ea] px-4 py-5 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-2">
          <Link
            to={`/city/${matchedCity.id}`}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            返回城市详情
          </Link>
          <Link
            to="/"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            返回首页
          </Link>
          <Link
            to="/favorites"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            我的收藏
          </Link>
        </div>

        <section className="mt-5 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_420px]">
            <div className="p-4 sm:p-5">
              <nav className="text-sm text-slate-500">
                中国 / <span className="font-medium text-red-700">{matchedCity.province}</span> /{" "}
                <Link to={`/city/${matchedCity.id}`} className="font-medium text-slate-900 hover:text-red-700">
                  {matchedCity.city}
                </Link>{" "}
                / <span className="font-medium text-slate-900">{food.name}</span>
              </nav>

              <p className="mt-5 text-sm font-semibold text-red-700">
                {matchedCity.province} · {matchedCity.city} · Food Knowledge Graph
              </p>
              <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <h1 className="text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                  {food.name}
                </h1>
                <button
                  type="button"
                  onClick={() => toggleFoodFavorite(food.id)}
                  className={`w-fit rounded-xl border px-3 py-2 text-sm font-medium transition ${
                    isFavorite
                      ? "border-red-600 bg-red-50 text-red-800"
                      : "border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:text-red-700"
                  }`}
                >
                  {isFavorite ? "已收藏" : "收藏美食"}
                </button>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <InfoPill label="分类" value={food.category} />
                <InfoPill label="口味" value={food.taste ?? "待补充"} />
                <InfoPill label="关联" value={`${knowledgeNode?.relations.length ?? 0} 个节点`} />
              </div>

              <div className="mt-6 space-y-6">
                {aliases.length ? <TagSection title="别名与检索词" items={aliases} tone="slate" /> : null}
                <TextSection title="详细介绍" content={food.intro} />
                <TextSection title="历史故事" content={food.history ?? "待补充"} />
                <TextSection title="推荐季节" content={food.recommendedSeason ?? "四季皆宜"} />
                <TagSection title="主要食材" items={food.ingredients?.length ? food.ingredients : ["待补充"]} tone="amber" />
                <TagSection title="图片关键词" items={food.imageKeywords} tone="slate" />
              </div>
            </div>

            <aside className="border-t border-slate-200 bg-[#fbf7ef] p-4 sm:p-5 lg:border-l lg:border-t-0">
              <FoodImageGallery food={food} />

              <dl className="mt-5 grid gap-3 text-sm">
                <InfoRow label="所属城市" value={matchedCity.city} />
                <InfoRow label="所属省份" value={matchedCity.province} />
                <InfoRow label="分类" value={food.category} />
                <InfoRow label="口味" value={food.taste ?? "待补充"} />
              </dl>
            </aside>
          </div>
        </section>

        <section className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700">Knowledge Graph</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-950">关联菜品</h2>
            </div>
            <p className="text-sm text-slate-500">similar / variant / parent</p>
          </div>

          {relatedFoods.length ? (
            <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              {relatedFoods.map((relatedFood) => (
                <Link
                  key={`${relatedFood.relationType}-${relatedFood.foodId}`}
                  to={`/food/${relatedFood.foodId}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-orange-200 hover:bg-white hover:shadow-sm"
                >
                  <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-800">
                    {RELATION_LABELS[relatedFood.relationType]}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-slate-950">{relatedFood.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {relatedFood.province} · {relatedFood.city} · {relatedFood.category}
                  </p>
                  {relatedFood.reason ? (
                    <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{relatedFood.reason}</p>
                  ) : null}
                </Link>
              ))}
            </div>
          ) : (
            <p className="mt-4 rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
              暂无自动关联菜品，后续补充别名和食材后会自动生成更多关系。
            </p>
          )}
        </section>
      </div>
    </main>
  )
}

function DetailLoading() {
  return (
    <main className="min-h-screen bg-[#f7f2ea] px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="h-12 animate-pulse rounded-xl bg-white/80 shadow-sm" />
        <div className="mt-5 h-[640px] animate-pulse rounded-xl bg-white/80 shadow-sm" />
      </div>
    </main>
  )
}
