import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { totalCityCount, totalFoodCount } from '../data/provinceLoaders';
import { loadCityById, loadFoodById, type FoodRouteRecord } from '../data/routeLoaders';
import type { CityFood } from '../data/types';
import { useFavorites } from '../hooks/useFavorites';
import { usePageMeta } from '../hooks/usePageMeta';
import { preloadFoodImages } from '@/utils/foodImageResolver';

export function FavoritesPage() {
  const { favoriteCityIds, favoriteFoodIds, toggleCityFavorite, toggleFoodFavorite } =
    useFavorites();
  const [favoriteCities, setFavoriteCities] = useState<CityFood[]>([]);
  const [favoriteFoods, setFavoriteFoods] = useState<FoodRouteRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  usePageMeta({
    title: '我的收藏',
    description: '查看你收藏的中国城市和地方美食，快速回到城市详情与美食详情页面。',
  });

  const cityKey = useMemo(() => favoriteCityIds.join('|'), [favoriteCityIds]);
  const foodKey = useMemo(() => favoriteFoodIds.join('|'), [favoriteFoodIds]);

  useEffect(() => {
    let isCurrent = true;

    async function loadFavorites() {
      setIsLoading(true);
      const [cities, foods] = await Promise.all([
        Promise.all(favoriteCityIds.map(loadCityById)),
        Promise.all(favoriteFoodIds.map(loadFoodById)),
      ]);

      if (isCurrent) {
        setFavoriteCities(cities.filter(Boolean) as CityFood[]);
        setFavoriteFoods(foods.filter(Boolean) as FoodRouteRecord[]);
        setIsLoading(false);
      }
    }

    loadFavorites();

    return () => {
      isCurrent = false;
    };
  }, [cityKey, foodKey, favoriteCityIds, favoriteFoodIds]);

  useEffect(() => {
    preloadFoodImages(favoriteFoods.map(({ food }) => food));
  }, [favoriteFoods]);

  const hasFavorites = favoriteCities.length > 0 || favoriteFoods.length > 0;

  return (
    <main className="min-h-screen bg-[#f7f2ea] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <Header cityCount={totalCityCount} foodCount={totalFoodCount} />

        <section className="mt-5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-red-700">Favorites</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-normal">我的收藏</h1>
              <p className="mt-2 text-sm text-slate-600">
                这里保存你收藏的城市和美食，数据存储在当前浏览器本地。
              </p>
            </div>
            <Link to="/" className="w-fit rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950">
              返回首页
            </Link>
          </div>

          {isLoading ? (
            <FavoritesLoading />
          ) : !hasFavorites ? (
            <div className="mt-6 rounded-xl bg-slate-50 px-4 py-12 text-center text-sm text-slate-500">
              你还没有收藏任何城市或美食。
            </div>
          ) : (
            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-lg font-semibold">收藏的城市</h2>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                    {favoriteCities.length} 个
                  </span>
                </div>
                <div className="grid gap-3">
                  {favoriteCities.length === 0 ? (
                    <p className="rounded-xl bg-slate-50 px-4 py-6 text-sm text-slate-500">
                      暂无收藏城市。
                    </p>
                  ) : (
                    favoriteCities.map((city) => (
                      <article key={city.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <Link to={`/city/${city.id}`} className="min-w-0 hover:text-red-700">
                            <h3 className="text-lg font-semibold">{city.city}</h3>
                            <p className="mt-1 text-sm text-slate-500">
                              {city.province} · {city.adminType} · {city.foods.length} 道美食
                            </p>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleCityFavorite(city.id)}
                            className="w-fit rounded-xl border border-red-600 bg-white px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
                          >
                            已收藏
                          </button>
                        </div>
                      </article>
                    ))
                  )}
                </div>
              </section>

              <section>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-lg font-semibold">收藏的美食</h2>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                    {favoriteFoods.length} 道
                  </span>
                </div>
                <div className="grid gap-3">
                  {favoriteFoods.length === 0 ? (
                    <p className="rounded-xl bg-slate-50 px-4 py-6 text-sm text-slate-500">
                      暂无收藏美食。
                    </p>
                  ) : (
                    favoriteFoods.map(({ city, food }) => (
                      <article key={food.id} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <Link to={`/food/${food.id}`} className="min-w-0 hover:text-red-700">
                            <h3 className="text-lg font-semibold">{food.name}</h3>
                            <p className="mt-1 text-sm text-slate-500">
                              {city.province} · {city.city} · {food.category}
                            </p>
                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                              {food.intro}
                            </p>
                          </Link>
                          <button
                            type="button"
                            onClick={() => toggleFoodFavorite(food.id)}
                            className="w-fit rounded-xl border border-red-600 bg-white px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
                          >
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
  );
}

function FavoritesLoading() {
  return (
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      {Array.from({ length: 2 }).map((_, columnIndex) => (
        <div key={columnIndex} className="space-y-3">
          {Array.from({ length: 3 }).map((__, rowIndex) => (
            <div key={rowIndex} className="h-24 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      ))}
    </div>
  );
}
