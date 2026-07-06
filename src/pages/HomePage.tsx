import { Suspense, lazy, useCallback, useDeferredValue, useEffect, useMemo, useState } from "react"
import { EmptyStatePanel, ExploreCard, SectionHeader } from "../components/CyberUI"
import { Link } from "react-router-dom"
import { FoodCard } from "../components/FoodCard"
import { Header } from "../components/Header"
import { cuisineBrowseGroups, foodMatchesCuisineGroup } from "../data/cuisineBrowse"
import { ALL_PROVINCES } from "../data/provinceRegions"
import {
  loadAllProvinceData,
  loadProvinceData,
  provinceSummaries,
  provinceSummaryByName,
  totalCityCount,
  totalFoodCount,
} from "../data/provinceLoaders"
import type { CityFood, Food } from "../data/types"
import { usePageMeta } from "../hooks/usePageMeta"
import { preloadFoodImages } from "@/utils/foodImageResolver"

const ChinaMap = lazy(() => import("../components/ChinaMap").then((module) => ({ default: module.ChinaMap })))

const DEFAULT_PROVINCE = ALL_PROVINCES
const DEFAULT_CATEGORY = "全部"
const DEFAULT_CUISINE = "all"
const FEATURED_ENTRY_COUNT = 6
const PRIMARY_CATEGORIES = ["小吃", "面点", "名菜", "海鲜", "特产", "甜点", "宴席菜"]

interface FoodWithCity {
  city: CityFood
  food: Food
}

export function HomePage() {
  const [selectedProvince, setSelectedProvince] = useState(DEFAULT_PROVINCE)
  const [selectedCategory, setSelectedCategory] = useState(DEFAULT_CATEGORY)
  const [selectedCuisine, setSelectedCuisine] = useState(DEFAULT_CUISINE)
  const [searchTerm, setSearchTerm] = useState("")
  const deferredSearchTerm = useDeferredValue(searchTerm)
  const [cities, setCities] = useState<CityFood[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeCityId, setActiveCityId] = useState("")
  const keyword = deferredSearchTerm.trim().toLowerCase()
  const isGlobalSearch = keyword.length > 0
  const shouldLoadAll = selectedProvince === ALL_PROVINCES || isGlobalSearch

  usePageMeta({
    title: selectedProvince === ALL_PROVINCES || isGlobalSearch ? "中国城市美食图谱" : `${selectedProvince}美食图谱`,
    description:
      selectedProvince === ALL_PROVINCES || isGlobalSearch
        ? "探索中国337个城市的代表美食、地方风味、菜系分类和美食知识图谱。"
        : `探索${selectedProvince}各城市代表美食、热门城市和地方饮食文化。`,
  })

  useEffect(() => {
    let isCurrent = true

    async function loadCities() {
      setIsLoading(true)

      try {
        const nextCities = shouldLoadAll ? await loadAllProvinceData() : await loadProvinceData(selectedProvince)

        if (isCurrent) {
          setCities(nextCities)
        }
      } finally {
        if (isCurrent) {
          setIsLoading(false)
        }
      }
    }

    loadCities()

    return () => {
      isCurrent = false
    }
  }, [selectedProvince, shouldLoadAll])

  const categories = useMemo(() => {
    const dynamicCategories = cities.flatMap((city) => city.foods.map((food) => food.category))
    return [DEFAULT_CATEGORY, ...Array.from(new Set([...PRIMARY_CATEGORIES, ...dynamicCategories]))]
  }, [cities])

  const filteredCities = useMemo(() => {
    return cities.filter((city) => {
      const citySearchText = [
        city.province,
        city.city,
        city.adminType,
        ...city.foods.flatMap((food) => [
          food.name,
          food.englishName ?? "",
          food.category,
          food.taste ?? "",
          ...(food.imageKeywords ?? []),
        ]),
      ]
        .join(" ")
        .toLowerCase()
      const matchesSearch = keyword.length === 0 || citySearchText.includes(keyword)
      const matchesCategory =
        selectedCategory === DEFAULT_CATEGORY || city.foods.some((food) => food.category === selectedCategory)
      const matchesCuisine =
        selectedCuisine === DEFAULT_CUISINE || city.foods.some((food) => foodMatchesCuisineGroup(food, selectedCuisine))

      return matchesSearch && matchesCategory && matchesCuisine
    })
  }, [cities, keyword, selectedCategory, selectedCuisine])

  const activeCity = useMemo(
    () => filteredCities.find((city) => city.id === activeCityId) ?? filteredCities[0],
    [activeCityId, filteredCities],
  )

  useEffect(() => {
    setActiveCityId("")
  }, [selectedProvince, selectedCategory, selectedCuisine, keyword])

  const filteredFoods = useMemo<FoodWithCity[]>(() => {
    return filteredCities
      .flatMap((city) =>
        city.foods
          .filter((food) => selectedCategory === DEFAULT_CATEGORY || food.category === selectedCategory)
          .filter((food) => selectedCuisine === DEFAULT_CUISINE || foodMatchesCuisineGroup(food, selectedCuisine))
          .filter((food) => {
            if (keyword.length === 0) {
              return true
            }

            return [
              city.province,
              city.city,
              food.name,
              food.englishName ?? "",
              food.category,
              food.taste ?? "",
              ...(food.ingredients ?? []),
              ...(food.imageKeywords ?? []),
            ]
              .join(" ")
              .toLowerCase()
              .includes(keyword)
          })
          .map((food) => ({ city, food })),
      )
      .slice(0, 24)
  }, [filteredCities, keyword, selectedCategory, selectedCuisine])

  useEffect(() => {
    preloadFoodImages(filteredFoods.map(({ food }) => food))
  }, [filteredFoods])

  const provinceMatches = useMemo(() => {
    if (keyword.length === 0) {
      return provinceSummaries
    }

    return provinceSummaries.filter((summary) =>
      [summary.province, summary.geoName, summary.provinceId].join(" ").toLowerCase().includes(keyword),
    )
  }, [keyword])

  const selectedSummary =
    selectedProvince === ALL_PROVINCES || isGlobalSearch ? undefined : provinceSummaryByName.get(selectedProvince)

  const featuredCities = useMemo(() => {
    const hotCityNames = new Set(provinceSummaries.flatMap((summary) => summary.hotCities))
    return cities.filter((city) => hotCityNames.has(city.city)).slice(0, FEATURED_ENTRY_COUNT)
  }, [cities])

  const handleProvinceChange = useCallback((province: string) => {
    setSelectedProvince(province)
    setSelectedCategory(DEFAULT_CATEGORY)
    setSelectedCuisine(DEFAULT_CUISINE)
  }, [])

  return (
    <main className="cyber-page">
      <div className="cyber-shell max-w-[1600px]">
        <Header provinceCount={provinceSummaries.length} cityCount={totalCityCount} foodCount={totalFoodCount} />

        <ExploreEntrySection />

        <section className="cyber-section">
          <SectionHeader
            eyebrow="Atlas Stage"
            title="从地图进入中国风味网络"
            description="先选择省级区域，再深入城市节点与代表美食；搜索、分类和菜系筛选会与地图、城市墙、内容卡片同步联动。"
            action={<span className="stage-badge">Stage 01</span>}
          />

          <div id="knowledge-entry" className="mt-4 grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)_340px]">
            <DashboardSidebar
              categories={categories}
              provinceMatches={provinceMatches}
              searchTerm={searchTerm}
              selectedCategory={selectedCategory}
              selectedCuisine={selectedCuisine}
              selectedProvince={selectedProvince}
              onCategoryChange={setSelectedCategory}
              onCuisineChange={setSelectedCuisine}
              onProvinceChange={handleProvinceChange}
              onSearchTermChange={setSearchTerm}
            />

            <div className="min-w-0">
              <Suspense fallback={<MapSkeleton />}>
                <ChinaMap selectedProvince={selectedProvince} onProvinceChange={handleProvinceChange} />
              </Suspense>
            </div>

            <ProvinceInsightPanel
              activeCity={activeCity}
              cities={filteredCities}
              isLoading={isLoading}
              isGlobalSearch={isGlobalSearch}
              selectedProvince={selectedProvince}
              summary={selectedSummary}
              onSelectCity={setActiveCityId}
            />
          </div>
        </section>

        <section className="cyber-section glass-panel p-4 sm:p-5">
          <Breadcrumb activeCity={activeCity} isGlobalSearch={isGlobalSearch} selectedProvince={selectedProvince} />

          {isLoading ? (
            <ContentSkeleton />
          ) : filteredCities.length === 0 ? (
            <EmptyStatePanel
              title="暂无匹配数据"
              description="换一个省份、菜系、城市或美食关键词试试，也可以回到全国视角重新探索。"
              action={<button type="button" onClick={() => handleProvinceChange(ALL_PROVINCES)} className="neon-button neon-button-active">回到全国</button>}
            />
          ) : (
            <>
              <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="cyber-kicker">City Nodes</p>
                  <h2 className="section-title-cyber mt-1 text-2xl">城市节点墙</h2>
                </div>
                <p className="section-subtitle-cyber">当前显示 {filteredCities.length} 个城市，滚动浏览完整结果</p>
              </div>

              <div className="mt-4 grid max-h-[460px] gap-3 overflow-auto pr-1 md:grid-cols-2 xl:grid-cols-4">
                {filteredCities.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setActiveCityId(city.id)}
                    className={`city-chip ${city.id === activeCity?.id ? "city-chip-active" : ""}`}
                  >
                    <span className="text-sm font-semibold">{city.city}</span>
                    <span className="mt-2 block text-xs text-orange-100/62">
                      {city.province} · {city.adminType} · {city.foods.length} 道美食
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="cyber-kicker">Flavor Stream</p>
                  <h2 className="mt-1 text-2xl font-semibold text-orange-50">代表美食流</h2>
                  <p className="mt-1 text-sm text-orange-50/62">当前筛选下展示 {filteredFoods.length} 道代表美食</p>
                </div>
                {activeCity ? (
                  <Link to={`/city/${activeCity.id}`} className="cyber-button w-fit">
                    查看 {activeCity.city} 详情
                  </Link>
                ) : null}
              </div>

              {filteredFoods.length === 0 ? (
                <EmptyStatePanel
                  title="没有匹配的美食"
                  description="可以清空分类或菜系筛选，或尝试更宽泛的关键词。当前城市结果不会被截断，筛选条件变化后会重新计算。"
                />
              ) : (
                <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                  {filteredFoods.map(({ food }) => (
                    <FoodCard key={food.id} food={food} compact />
                  ))}
                </div>
              )}
            </>
          )}
        </section>

        <KnowledgeShowcase activeCity={activeCity} featuredFood={filteredFoods[0]} />
        <FeaturedShowcase cities={featuredCities} foods={filteredFoods.slice(0, FEATURED_ENTRY_COUNT)} />
        <ClosingCTA />
      </div>
    </main>
  )
}

function ExploreEntrySection() {
  return (
    <section className="cyber-section grid gap-4 lg:grid-cols-3">
      <ExploreCard
        eyebrow="Route 01"
        title="按省份与城市探索"
        description="从 34 个省级区域进入 337 个城市节点，快速查看各地代表风味和城市饮食结构。"
        meta="地图主入口"
        action={<a href="#atlas-stage" className="neon-button neon-button-active">进入地图</a>}
      />
      <ExploreCard
        eyebrow="Route 02"
        title="按菜系与风味筛选"
        description="使用分类、菜系和关键词组合筛选，从面点、小吃、海鲜到宴席菜建立内容路径。"
        meta="风味筛选"
        action={<a href="#knowledge-entry" className="neon-button">打开筛选</a>}
      />
      <ExploreCard
        eyebrow="Route 03"
        title="按关联关系扩展"
        description="进入具体菜品后，沿着别名、同类、地方变体和相似食材继续浏览美食知识图谱。"
        meta="知识图谱"
        action={<a href="#knowledge-graph-showcase" className="neon-button">查看亮点</a>}
      />
    </section>
  )
}

function DashboardSidebar({
  categories,
  provinceMatches,
  searchTerm,
  selectedCategory,
  selectedCuisine,
  selectedProvince,
  onCategoryChange,
  onCuisineChange,
  onProvinceChange,
  onSearchTermChange,
}: {
  categories: string[]
  provinceMatches: typeof provinceSummaries
  searchTerm: string
  selectedCategory: string
  selectedCuisine: string
  selectedProvince: string
  onCategoryChange: (category: string) => void
  onCuisineChange: (cuisine: string) => void
  onProvinceChange: (province: string) => void
  onSearchTermChange: (value: string) => void
}) {
  return (
    <aside className="cyber-panel p-4 lg:sticky lg:top-5 lg:self-start">
      <div>
        <p className="cyber-kicker">Explore</p>
        <h2 className="mt-2 text-xl font-semibold text-orange-50">搜索与筛选</h2>
      </div>

      <label className="mt-5 block">
        <span className="text-sm font-medium text-orange-100/80">全局搜索</span>
        <input
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="搜索省份、城市、菜名或别名"
          className="mt-2 w-full rounded-xl border border-orange-300/18 bg-slate-950/65 px-4 py-3 text-sm text-orange-50 outline-none transition placeholder:text-orange-100/35 focus:border-cyber-gold focus:ring-4 focus:ring-orange-500/15"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-sm font-medium text-orange-100/80">分类</span>
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="mt-2 w-full rounded-xl border border-orange-300/18 bg-slate-950/80 px-4 py-3 text-sm text-orange-50 outline-none transition focus:border-cyber-gold focus:ring-4 focus:ring-orange-500/15"
        >
          {categories.map((category) => (
            <option key={category} value={category} className="bg-slate-950 text-orange-50">
              {category}
            </option>
          ))}
        </select>
      </label>

      <section className="mt-5">
        <h3 className="text-sm font-semibold text-cyber-gold">菜系浏览</h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {cuisineBrowseGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => onCuisineChange(group.id)}
              className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                selectedCuisine === group.id
                  ? "border-cyber-gold bg-gradient-to-r from-red-600/70 to-orange-500/50 text-white shadow-glow"
                  : "border-orange-300/18 bg-slate-950/55 text-orange-50/76 hover:border-cyber-gold hover:text-white"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>
      </section>

      <div className="mt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-cyber-gold">省级区域</h3>
          <button
            type="button"
            onClick={() => onProvinceChange(ALL_PROVINCES)}
            className={selectedProvince === ALL_PROVINCES ? "cyber-button cyber-button-active px-3 py-1 text-xs" : "cyber-button px-3 py-1 text-xs"}
          >
            全国
          </button>
        </div>
        <div className="mt-3 grid max-h-[420px] grid-cols-2 gap-2 overflow-auto pr-1">
          {provinceMatches.map((summary) => (
            <button
              key={summary.provinceId}
              type="button"
              onClick={() => onProvinceChange(summary.province)}
              className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                selectedProvince === summary.province
                  ? "border-cyber-gold bg-gradient-to-r from-red-600/75 to-orange-500/55 text-white shadow-glow"
                  : "border-orange-300/18 bg-slate-950/55 text-orange-50/76 hover:border-cyber-gold hover:text-white"
              }`}
            >
              <span className="block font-medium">{summary.province}</span>
              <span className="mt-1 block text-xs text-orange-100/58">
                {summary.cityCount} 城 · {summary.foodCount} 食
              </span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

function ProvinceInsightPanel({
  activeCity,
  cities,
  isLoading,
  isGlobalSearch,
  selectedProvince,
  summary,
  onSelectCity,
}: {
  activeCity?: CityFood
  cities: CityFood[]
  isLoading: boolean
  isGlobalSearch: boolean
  selectedProvince: string
  summary?: ReturnType<typeof provinceSummaryByName.get>
  onSelectCity: (cityId: string) => void
}) {
  const rankedCities = useMemo(() => [...cities].sort((left, right) => right.foods.length - left.foods.length), [cities])

  return (
    <aside className="cyber-panel p-4 lg:col-span-2 xl:sticky xl:top-5 xl:col-span-1 xl:self-start">
      <p className="cyber-kicker">Insight</p>
      <h2 className="mt-2 text-xl font-semibold text-orange-50">
        {isGlobalSearch ? "全局搜索结果" : selectedProvince === ALL_PROVINCES ? "全国概览" : `${selectedProvince}详情`}
      </h2>

      {isLoading ? (
        <div className="mt-5 space-y-3">
          <SkeletonLine />
          <SkeletonLine />
          <SkeletonLine />
        </div>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <StatTile label="城市" value={summary?.cityCount ?? cities.length} />
            <StatTile label="美食" value={summary?.foodCount ?? cities.reduce((sum, city) => sum + city.foods.length, 0)} accent />
          </div>

          <section className="mt-5">
            <h3 className="text-sm font-semibold text-cyber-gold">Top Cities</h3>
            {rankedCities.length === 0 ? (
              <p className="mt-3 rounded-xl bg-slate-950/45 px-4 py-6 text-sm text-orange-50/58">当前区域暂无城市数据。</p>
            ) : (
              <div className="mt-3 max-h-[420px] space-y-2 overflow-auto pr-1">
                {rankedCities.map((city, index) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => onSelectCity(city.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition hover:-translate-y-0.5 ${
                      activeCity?.id === city.id
                        ? "border-cyber-gold bg-orange-500/16 shadow-glow-gold"
                        : "border-orange-300/14 bg-slate-950/45 hover:border-cyber-gold"
                    }`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-red-600 to-orange-400 text-sm font-semibold text-white shadow-glow-gold">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-orange-50">{city.city}</span>
                      <span className="mt-0.5 block text-xs text-orange-100/58">{city.foods.length} 道代表美食</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>

          {activeCity ? (
            <section className="mt-5 rounded-2xl border border-orange-300/18 bg-gradient-to-br from-red-950/70 to-slate-950/80 p-4 text-white shadow-glow-gold">
              <p className="text-xs text-orange-200/70">当前城市</p>
              <h3 className="mt-1 text-lg font-semibold">{activeCity.city}</h3>
              <p className="mt-2 text-sm leading-6 text-orange-50/72">
                {activeCity.province} · {activeCity.adminType} · {activeCity.foods.length} 道美食
              </p>
            </section>
          ) : null}
        </>
      )}
    </aside>
  )
}

function Breadcrumb({
  activeCity,
  isGlobalSearch,
  selectedProvince,
}: {
  activeCity?: CityFood
  isGlobalSearch: boolean
  selectedProvince: string
}) {
  return (
    <nav className="flex flex-wrap items-center gap-2 text-sm text-orange-100/58">
      <span className="font-medium text-cyber-gold">中国</span>
      <span>/</span>
      <span className="font-medium text-orange-50">
        {isGlobalSearch ? "全局搜索" : selectedProvince === ALL_PROVINCES ? "全国" : selectedProvince}
      </span>
      {activeCity ? (
        <>
          <span>/</span>
          <span className="font-medium text-orange-50">{activeCity.city}</span>
        </>
      ) : null}
    </nav>
  )
}

function StatTile({ label, value, accent = false }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`stat-card ${accent ? "bg-gradient-to-br from-red-600/45 to-orange-500/25" : ""}`}>
      <p className="relative z-10 text-xs text-orange-100/62">{label}</p>
      <p className="relative z-10 mt-1 text-2xl font-semibold tabular-nums text-white">{value}</p>
    </div>
  )
}

function MapSkeleton() {
  return (
    <section className="cyber-panel p-4">
      <div className="h-[360px] animate-pulse rounded-2xl bg-orange-100/10 md:h-[460px] xl:h-[590px]" />
    </section>
  )
}

function ContentSkeleton() {
  return (
    <div className="mt-5 space-y-5">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-2xl bg-orange-100/10" />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-72 animate-pulse rounded-2xl bg-orange-100/10" />
        ))}
      </div>
    </div>
  )
}

function SkeletonLine() {
  return <div className="h-16 animate-pulse rounded-2xl bg-orange-100/10" />
}

function KnowledgeShowcase({
  activeCity,
  featuredFood,
}: {
  activeCity?: CityFood
  featuredFood?: FoodWithCity
}) {
  return (
    <section id="knowledge-graph-showcase" className="cyber-section cyber-grid-panel p-4 sm:p-5">
      <div className="relative z-10 grid gap-5 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="cyber-kicker">Knowledge Graph</p>
          <h2 className="section-title-cyber mt-2 text-3xl">让菜品之间产生连接</h2>
          <p className="section-subtitle-cyber mt-3">
            这不是单纯的列表站点。每道菜都可以连接到别名、同类菜品、地方变体、城市来源和食材线索，形成可继续探索的美食知识网络。
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <span className="neon-chip">alias 匹配</span>
            <span className="neon-chip">similar 关联</span>
            <span className="neon-chip">variant 变体</span>
            <span className="neon-chip">parent 节点</span>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            {featuredFood ? (
              <Link to={`/food/${featuredFood.food.id}`} className="neon-button neon-button-active">
                进入 {featuredFood.food.name}
              </Link>
            ) : null}
            {activeCity ? (
              <Link to={`/city/${activeCity.id}`} className="neon-button">
                查看 {activeCity.city}
              </Link>
            ) : (
              <a href="#atlas-stage" className="neon-button">先选一个省份</a>
            )}
          </div>
        </div>

        <div className="relative min-h-72 overflow-hidden rounded-2xl border border-orange-300/20 bg-slate-950/50 p-5 shadow-glow-gold">
          <div className="absolute left-[14%] top-[18%] h-20 w-20 rounded-full border border-cyber-gold/35 bg-orange-400/10 shadow-glow-gold" />
          <div className="absolute right-[18%] top-[28%] h-16 w-16 rounded-full border border-red-400/35 bg-red-500/10 shadow-glow" />
          <div className="absolute bottom-[18%] left-[38%] h-24 w-24 rounded-full border border-orange-300/30 bg-slate-950/55 shadow-glow-gold" />
          <div className="absolute left-[28%] top-[38%] h-px w-[42%] rotate-12 bg-gradient-to-r from-transparent via-cyber-gold/60 to-transparent" />
          <div className="absolute left-[30%] top-[58%] h-px w-[38%] -rotate-12 bg-gradient-to-r from-transparent via-orange-400/50 to-transparent" />
          <div className="relative z-10 grid h-full place-items-center">
            <div className="rounded-2xl border border-orange-300/18 bg-slate-950/70 p-5 text-center backdrop-blur">
              <p className="cyber-kicker">Graph Preview</p>
              <h3 className="mt-2 text-2xl font-semibold text-orange-50">{featuredFood?.food.name ?? "风味节点"}</h3>
              <p className="mt-2 text-sm leading-6 text-orange-50/62">
                {featuredFood ? `${featuredFood.city.province} · ${featuredFood.city.city} · ${featuredFood.food.category}` : "选择城市或菜品后，图谱关系会在详情页展开。"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedShowcase({ cities, foods }: { cities: CityFood[]; foods: FoodWithCity[] }) {
  return (
    <section className="cyber-section">
      <SectionHeader
        eyebrow="Curated Entry"
        title="精选城市与代表菜品"
        description="这里不伪造热度数据，只从当前已加载内容中挑出适合作为入口的城市与菜品，帮助你继续浏览。"
      />

      <div className="mt-4 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-panel p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-orange-50">精选城市</h3>
            <span className="neon-chip">{cities.length} 个入口</span>
          </div>
          {cities.length ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {cities.map((city) => (
                <Link key={city.id} to={`/city/${city.id}`} className="city-chip">
                  <span className="font-semibold">{city.city}</span>
                  <span className="mt-2 block text-xs text-orange-100/62">
                    {city.province} · {city.foods.length} 道美食
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyStatePanel title="等待内容加载" description="城市数据加载完成后，这里会显示精选城市入口。" />
          )}
        </div>

        <div className="glass-panel p-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-orange-50">代表菜品</h3>
            <span className="neon-chip">{foods.length} 道</span>
          </div>
          {foods.length ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {foods.map(({ city, food }) => (
                <Link key={food.id} to={`/food/${food.id}`} className="graph-card">
                  <span className="neon-chip">{food.category}</span>
                  <h3 className="mt-3 text-lg font-semibold text-orange-50">{food.name}</h3>
                  <p className="mt-1 text-xs text-orange-100/58">
                    {city.province} · {city.city}
                  </p>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyStatePanel title="暂无菜品结果" description="调整筛选条件后，精选菜品入口会随当前结果刷新。" />
          )}
        </div>
      </div>
    </section>
  )
}

function ClosingCTA() {
  return (
    <section className="cyber-section neon-panel p-5 text-center sm:p-7">
      <div className="guochao-corner guochao-corner-left" />
      <div className="relative z-10 mx-auto max-w-3xl">
        <p className="cyber-kicker">Continue Exploring</p>
        <h2 className="section-title-cyber mt-2 text-3xl">继续探索中国味觉地图</h2>
        <p className="section-subtitle-cyber mx-auto mt-3 max-w-2xl">
          从一座城市、一种菜系或一道熟悉的菜开始，顺着地图与知识图谱继续展开地方风味。
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href="#atlas-stage" className="neon-button neon-button-active">回到地图</a>
          <a href="#knowledge-entry" className="neon-button">重新筛选</a>
          <Link to="/favorites" className="neon-button">查看收藏</Link>
        </div>
      </div>
    </section>
  )
}
