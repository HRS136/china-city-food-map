import { useEffect, useMemo, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { EmptyStatePanel, MiniStat, SectionHeader } from "../components/CyberUI"
import { FoodCard } from "../components/FoodCard"
import { totalCityCount, totalFoodCount } from "../data/provinceLoaders"
import { loadCityById } from "../data/routeLoaders"
import type { CityFood } from "../data/types"
import { useFavorites } from "../hooks/useFavorites"
import { usePageMeta } from "../hooks/usePageMeta"
import { preloadFoodImages } from "@/utils/foodImageResolver"

export function CityPage() {
  const { cityId = "" } = useParams()
  const { isCityFavorite, toggleCityFavorite } = useFavorites()
  const [city, setCity] = useState<CityFood>()
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let isCurrent = true

    async function loadCity() {
      setIsLoading(true)
      const nextCity = await loadCityById(cityId)

      if (isCurrent) {
        setCity(nextCity)
        setIsLoading(false)
      }
    }

    loadCity()

    return () => {
      isCurrent = false
    }
  }, [cityId])

  usePageMeta({
    title: city ? `${city.city}特色美食` : "城市特色美食",
    description: city
      ? `探索${city.province}${city.city}的${city.foods.length}道代表美食、地方风味和饮食文化。`
      : "探索中国城市特色美食、地方风味和饮食文化。",
  })

  useEffect(() => {
    preloadFoodImages(city?.foods ?? [])
  }, [city])

  const categoryStats = useMemo(() => {
    if (!city) {
      return []
    }

    const counts = new Map<string, number>()
    city.foods.forEach((food) => counts.set(food.category, (counts.get(food.category) ?? 0) + 1))
    return Array.from(counts.entries()).sort((left, right) => right[1] - left[1])
  }, [city])

  if (isLoading) {
    return <DetailLoading />
  }

  if (!city) {
    return (
      <main className="cyber-page px-4 py-8 sm:px-6 lg:px-8">
        <section className="cyber-panel mx-auto max-w-3xl p-6 text-center">
          <p className="cyber-kicker">City Not Found</p>
          <h1 className="cyber-title mt-2 text-3xl">未找到该城市</h1>
          <p className="mt-3 text-sm leading-6 text-orange-50/65">当前地址没有匹配到已收录的城市数据，可以返回首页继续搜索和筛选。</p>
          <div className="mt-6 flex justify-center gap-2">
            <Link to="/" className="cyber-button cyber-button-active">返回首页</Link>
            <Link to="/favorites" className="cyber-button">我的收藏</Link>
          </div>
        </section>
      </main>
    )
  }

  const isFavorite = isCityFavorite(city.id)

  return (
    <main className="cyber-page px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <PageNav />

        <section className="cyber-panel mt-5 overflow-hidden">
          <div className="relative border-b border-orange-300/16 p-4 sm:p-6">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_0%,rgba(255,122,24,0.22),transparent_36%),radial-gradient(circle_at_90%_20%,rgba(255,209,102,0.16),transparent_32%)]" />
            <div className="relative z-10">
              <nav className="text-sm text-orange-100/58">
                中国 / <span className="font-medium text-cyber-gold">{city.province}</span> /{" "}
                <span className="font-medium text-orange-50">{city.city}</span>
              </nav>

              <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="cyber-kicker">{city.province}</p>
                  <h1 className="cyber-title mt-1 text-4xl sm:text-5xl">{city.city}</h1>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-orange-50/70">
                    探索这座城市的代表风味、地方名吃与饮食记忆，从城市节点继续进入具体菜品的百科详情和关联图谱。
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCityFavorite(city.id)}
                    className={isFavorite ? "cyber-button cyber-button-active" : "cyber-button"}
                  >
                    {isFavorite ? "已收藏" : "收藏城市"}
                  </button>
                  <MiniStat label="城市美食数量" value={city.foods.length} accent />
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 p-4 sm:p-5 lg:grid-cols-[280px_minmax(0,1fr)]">
            <aside className="space-y-4">
              <div className="micro-panel">
                <p className="cyber-kicker">City Flavor Index</p>
                <h2 className="mt-2 text-xl font-semibold text-orange-50">城市风味索引</h2>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <MiniStat label="行政类型" value={city.adminType} />
                  <MiniStat label="分类数" value={categoryStats.length} />
                </div>
              </div>

              <div className="micro-panel">
                <h3 className="text-sm font-semibold text-cyber-gold">分类分布</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {categoryStats.map(([category, count]) => (
                    <span key={category} className="neon-chip">
                      {category} · {count}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            <section className="min-w-0">
              <SectionHeader
                eyebrow="City Collection"
                title={`${city.city}代表美食`}
                description="点击任意菜品进入详情页，查看历史、食材、图片画廊与关联菜品。"
              />
              {city.foods.length ? (
                <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                  {city.foods.map((food) => (
                    <FoodCard key={food.id} food={food} />
                  ))}
                </div>
              ) : (
                <EmptyStatePanel title="暂无城市美食" description="该城市数据仍在整理中，可以返回地图继续浏览其他城市。" />
              )}
            </section>
          </div>
        </section>
      </div>
    </main>
  )
}

function PageNav() {
  return (
    <div className="cyber-panel-soft flex flex-wrap items-center justify-between gap-3 p-3">
      <div className="text-sm text-orange-50/62">
        已收录 {totalCityCount} 城 · {totalFoodCount} 道美食
      </div>
      <div className="flex flex-wrap gap-2">
        <Link to="/" className="cyber-button">返回首页</Link>
        <Link to="/favorites" className="cyber-button">我的收藏</Link>
      </div>
    </div>
  )
}

function DetailLoading() {
  return (
    <main className="cyber-page px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="h-16 animate-pulse rounded-2xl bg-orange-100/10" />
        <div className="mt-5 h-[560px] animate-pulse rounded-2xl bg-orange-100/10" />
      </div>
    </main>
  )
}
