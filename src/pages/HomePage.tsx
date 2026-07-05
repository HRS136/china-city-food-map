import { Suspense, lazy, useCallback, useDeferredValue, useEffect, useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { FoodCard } from "../components/FoodCard"
import { Header } from "../components/Header"
import { cuisineBrowseGroups, foodMatchesCuisineGroup } from "../data/foodKnowledgeGraph"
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
    title:
      selectedProvince === ALL_PROVINCES || isGlobalSearch
        ? "中国城市美食地图"
        : `${selectedProvince}美食地图`,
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

  const handleProvinceChange = useCallback((province: string) => {
    setSelectedProvince(province)
    setSelectedCategory(DEFAULT_CATEGORY)
    setSelectedCuisine(DEFAULT_CUISINE)
  }, [])

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,#fff7ed_0,#f7f2ea_34%,#f4efe8_100%)] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-[1600px] flex-col px-4 py-5 sm:px-6 lg:px-8">
        <Header cityCount={totalCityCount} foodCount={totalFoodCount} />

        <section className="mt-5 grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[320px_minmax(0,1fr)_340px]">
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
        </section>

        <section className="mt-5 rounded-xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur sm:p-5">
          <Breadcrumb activeCity={activeCity} isGlobalSearch={isGlobalSearch} selectedProvince={selectedProvince} />

          {isLoading ? (
            <ContentSkeleton />
          ) : filteredCities.length === 0 ? (
            <EmptyState title="暂无匹配数据" description="换一个省份、菜系、城市或美食关键词试试。" />
          ) : (
            <>
              <div className="mt-5 grid max-h-[460px] gap-3 overflow-auto pr-1 md:grid-cols-2 xl:grid-cols-4">
                {filteredCities.map((city) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => setActiveCityId(city.id)}
                    className={`rounded-xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md ${
                      city.id === activeCity?.id
                        ? "border-red-500 bg-red-50 text-red-950"
                        : "border-slate-200 bg-white text-slate-800 hover:border-orange-200"
                    }`}
                  >
                    <span className="text-sm font-semibold">{city.city}</span>
                    <span className="mt-2 block text-xs text-slate-500">
                      {city.province} · {city.adminType} · {city.foods.length} 道美食
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-950">热门美食</h2>
                  <p className="mt-1 text-sm text-slate-500">当前筛选下展示 {filteredFoods.length} 道代表美食</p>
                </div>
                {activeCity ? (
                  <Link
                    to={`/city/${activeCity.id}`}
                    className="w-fit rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                  >
                    查看 {activeCity.city} 详情
                  </Link>
                ) : null}
              </div>

              {filteredFoods.length === 0 ? (
                <EmptyState title="没有匹配的美食" description="可以清空分类或菜系筛选，或尝试更宽泛的关键词。" />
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
      </div>
    </main>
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
    <aside className="rounded-xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur lg:sticky lg:top-5 lg:self-start">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700">Explore</p>
        <h2 className="mt-2 text-xl font-semibold text-slate-950">搜索与筛选</h2>
      </div>

      <label className="mt-5 block">
        <span className="text-sm font-medium text-slate-700">全局搜索</span>
        <input
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="搜索省份、城市、菜名或别名"
          className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-400 focus:bg-white focus:ring-4 focus:ring-red-100"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-sm font-medium text-slate-700">分类</span>
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-red-400 focus:ring-4 focus:ring-red-100"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <section className="mt-5">
        <h3 className="text-sm font-semibold text-slate-800">菜系浏览</h3>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {cuisineBrowseGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              onClick={() => onCuisineChange(group.id)}
              className={`rounded-xl border px-3 py-2 text-left text-sm transition ${
                selectedCuisine === group.id
                  ? "border-red-500 bg-red-50 text-red-800 shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50"
              }`}
            >
              {group.label}
            </button>
          ))}
        </div>
      </section>

      <div className="mt-5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800">省级区域</h3>
          <button
            type="button"
            onClick={() => onProvinceChange(ALL_PROVINCES)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedProvince === ALL_PROVINCES
                ? "bg-slate-950 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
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
                  ? "border-red-500 bg-red-50 text-red-800 shadow-sm"
                  : "border-slate-200 bg-white text-slate-700 hover:border-orange-200 hover:bg-orange-50"
              }`}
            >
              <span className="block font-medium">{summary.province}</span>
              <span className="mt-1 block text-xs text-slate-500">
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
    <aside className="rounded-xl border border-white/70 bg-white/90 p-4 shadow-sm backdrop-blur lg:col-span-2 xl:sticky xl:top-5 xl:col-span-1 xl:self-start">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-700">Insight</p>
      <h2 className="mt-2 text-xl font-semibold text-slate-950">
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
            <h3 className="text-sm font-semibold text-slate-800">Top Cities</h3>
            {rankedCities.length === 0 ? (
              <p className="mt-3 rounded-xl bg-slate-50 px-4 py-6 text-sm text-slate-500">当前区域暂无城市数据。</p>
            ) : (
              <div className="mt-3 max-h-[420px] space-y-2 overflow-auto pr-1">
                {rankedCities.map((city, index) => (
                  <button
                    key={city.id}
                    type="button"
                    onClick={() => onSelectCity(city.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left transition hover:-translate-y-0.5 hover:shadow-sm ${
                      activeCity?.id === city.id ? "border-red-500 bg-red-50" : "border-slate-200 bg-white hover:border-orange-200"
                    }`}
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-950 text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-900">{city.city}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">{city.foods.length} 道代表美食</span>
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>

          {activeCity ? (
            <section className="mt-5 rounded-xl bg-gradient-to-br from-slate-950 to-slate-800 p-4 text-white">
              <p className="text-xs text-slate-300">当前城市</p>
              <h3 className="mt-1 text-lg font-semibold">{activeCity.city}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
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
    <nav className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
      <span className="font-medium text-slate-900">中国</span>
      <span>/</span>
      <span className="font-medium text-red-700">
        {isGlobalSearch ? "全局搜索" : selectedProvince === ALL_PROVINCES ? "全国" : selectedProvince}
      </span>
      {activeCity ? (
        <>
          <span>/</span>
          <span className="font-medium text-slate-900">{activeCity.city}</span>
        </>
      ) : null}
    </nav>
  )
}

function StatTile({ label, value, accent = false }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`rounded-xl px-4 py-3 ${accent ? "bg-red-700 text-white" : "bg-slate-100 text-slate-950"}`}>
      <p className={accent ? "text-xs text-red-50" : "text-xs text-slate-500"}>{label}</p>
      <p className="mt-1 text-2xl font-semibold">{value}</p>
    </div>
  )
}

function MapSkeleton() {
  return (
    <section className="rounded-xl border border-white/70 bg-white/90 p-4 shadow-sm">
      <div className="h-[360px] animate-pulse rounded-xl bg-slate-100 md:h-[460px] xl:h-[590px]" />
    </section>
  )
}

function ContentSkeleton() {
  return (
    <div className="mt-5 space-y-5">
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-xl bg-slate-100" />
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="h-72 animate-pulse rounded-xl bg-slate-100" />
        ))}
      </div>
    </div>
  )
}

function SkeletonLine() {
  return <div className="h-16 animate-pulse rounded-xl bg-slate-100" />
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return (
    <div className="mt-5 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-5 py-12 text-center">
      <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">{description}</p>
    </div>
  )
}
