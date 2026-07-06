import { useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { EmptyStatePanel, SectionHeader } from "../components/CyberUI"
import { Header } from "../components/Header"
import { provinceSummaries, totalCityCount, totalFoodCount } from "../data/provinceLoaders"
import { loadCityById, loadFoodById, type FoodRouteRecord } from "../data/routeLoaders"
import type { CityFood } from "../data/types"
import { useFavorites } from "../hooks/useFavorites"
import { usePageMeta } from "../hooks/usePageMeta"
import { preloadFoodImages } from "@/utils/foodImageResolver"

export function FavoritesPage() {
  const { favoriteCityIds, favoriteFoodIds, toggleCityFavorite, toggleFoodFavorite } = useFavorites()
  const [favoriteCities, setFavoriteCities] = useState<CityFood[]>([])
  const [favoriteFoods, setFavoriteFoods] = useState<FoodRouteRecord[]>([])
  const [isLoading, setIsLoading] = useState(true)

  usePageMeta({
    title: "我的收藏",
    description: "查看你收藏的中国城市和地方美食，快速回到城市详情与美食百科页面。",
  })

  const cityKey = useMemo(() => favoriteCityIds.join("|"), [favoriteCityIds])
  const foodKey = useMemo(() => favoriteFoodIds.join("|"), [favoriteFoodIds])

  useEffect(() => {
    let isCurrent = true

    async function loadFavorites() {
      setIsLoading(true)
      const [cities, foods] = await Promise.all([
        Promise.all(favoriteCityIds.map(loadCityById)),
        Promise.all(favoriteFoodIds.map(loadFoodById)),
      ])

      if (isCurrent) {
        setFavoriteCities(cities.filter(Boolean) as CityFood[])
        setFavoriteFoods(foods.filter(Boolean) as FoodRouteRecord[])
        setIsLoading(false)
      }
    }

    loadFavorites()

    return () => {
      isCurrent = false
    }
  }, [cityKey, foodKey, favoriteCityIds, favoriteFoodIds])

  useEffect(() => {
    preloadFoodImages(favoriteFoods.map(({ food }) => food))
  }, [favoriteFoods])

  const hasFavorites = favoriteCities.length > 0 || favoriteFoods.length > 0

  return (
    <main className="cyber-page">
      <div className="cyber-shell max-w-7xl">
        <Header provinceCount={provinceSummaries.length} cityCount={totalCityCount} foodCount={totalFoodCount} />

        <section className="cyber-panel mt-5 p-4 sm:p-5">
          <div className="flex flex-col gap-2 border-b border-orange-300/16 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="cyber-kicker">Favorites</p>
              <h1 className="cyber-title mt-1 text-4xl">我的收藏</h1>
              <p className="mt-2 text-sm text-orange-50/64">这里保存你收藏的城市和美食，数据存储在当前浏览器本地。</p>
            </div>
            <Link to="/" className="cyber-button w-fit">返回首页</Link>
          </div>

          {isLoading ? (
            <FavoritesLoading />
          ) : !hasFavorites ? (
            <EmptyStatePanel
              className="mt-6"
              title="你还没有收藏任何城市或美食"
              description="在城市卡片、城市详情页或美食详情页点击收藏后，这里会自动形成你的个人风味清单。"
              action={<Link to="/" className="neon-button neon-button-active">去地图探索</Link>}
            />
          ) : (
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <section>
                <SectionHeader
                  className="mb-3"
                  eyebrow="Saved Cities"
                  title="收藏的城市"
                  action={<span className="neon-chip">{favoriteCities.length} 个</span>}
                />
                <div className="grid gap-3">
                  {favoriteCities.length === 0 ? (
                    <EmptyStatePanel title="暂无收藏城市" description="你可以在城市列表或城市详情页收藏感兴趣的城市。" />
                  ) : (
                    favoriteCities.map((city) => (
                      <article key={city.id} className="graph-card">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <Link to={`/city/${city.id}`} className="min-w-0 hover:text-cyber-gold">
                            <h3 className="text-lg font-semibold text-orange-50">{city.city}</h3>
                            <p className="mt-1 text-sm text-orange-100/58">
                              {city.province} · {city.adminType} · {city.foods.length} 道美食
                            </p>
                          </Link>
                          <button type="button" onClick={() => toggleCityFavorite(city.id)} className="cyber-button cyber-button-active w-fit">
                            已收藏
                          </button>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>

              <section>
                <SectionHeader
                  className="mb-3"
                  eyebrow="Saved Foods"
                  title="收藏的美食"
                  action={<span className="neon-chip">{favoriteFoods.length} 道</span>}
                />
                <div className="grid gap-3">
                  {favoriteFoods.length === 0 ? (
                    <EmptyStatePanel title="暂无收藏美食" description="你可以在美食卡片或美食详情页收藏想回看的菜品。" />
                  ) : (
                    favoriteFoods.map(({ city, food }) => (
                      <article key={food.id} className="graph-card">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <Link to={`/food/${food.id}`} className="min-w-0 hover:text-cyber-gold">
                            <h3 className="text-lg font-semibold text-orange-50">{food.name}</h3>
                            <p className="mt-1 text-sm text-orange-100/58">
                              {city.province} · {city.city} · {food.category}
                            </p>
                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-orange-50/62">{food.intro}</p>
                          </Link>
                          <button type="button" onClick={() => toggleFoodFavorite(food.id)} className="cyber-button cyber-button-active w-fit">
                            已收藏
                          </button>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

function FavoritesLoading() {
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      {Array.from({ length: 2 }).map((_, columnIndex) => (
        <div key={columnIndex} className="space-y-3">
          {Array.from({ length: 3 }).map((__, rowIndex) => (
            <div key={rowIndex} className="h-24 animate-pulse rounded-2xl bg-orange-100/10" />
          ))}
        </div>
      ))}
    </div>
  )
}
