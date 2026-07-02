import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { cityCount, citySearchRecords, foodCount, foodRecords } from '../data/catalog';
import { useFavorites } from '../hooks/useFavorites';

export function FavoritesPage() {
  const { favoriteCityIds, favoriteFoodIds, toggleCityFavorite, toggleFoodFavorite } =
    useFavorites();
  const favoriteCityIdSet = useMemo(() => new Set(favoriteCityIds), [favoriteCityIds]);
  const favoriteFoodIdSet = useMemo(() => new Set(favoriteFoodIds), [favoriteFoodIds]);
  const favoriteCities = useMemo(
    () =>
      citySearchRecords
        .filter(({ city }) => favoriteCityIdSet.has(city.id))
        .map(({ city }) => city),
    [favoriteCityIdSet],
  );
  const favoriteFoods = useMemo(
    () => foodRecords.filter(({ food }) => favoriteFoodIdSet.has(food.id)),
    [favoriteFoodIdSet],
  );
  const hasFavorites = favoriteCities.length > 0 || favoriteFoods.length > 0;

  return (
    <main className="min-h-screen bg-[#f7f2ea] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <Header
          cityCount={cityCount}
          foodCount={foodCount}
        />

        <section className="mt-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-red-700">Favorites</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-normal">我的收藏</h1>
              <p className="mt-2 text-sm text-slate-600">
                这里保存你收藏的城市和美食，数据存储在当前浏览器本地。
              </p>
            </div>
            <Link
              to="/"
              className="w-fit rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
            >
              返回首页
            </Link>
          </div>

          {!hasFavorites ? (
            <div className="mt-6 rounded-lg bg-slate-50 px-4 py-12 text-center text-sm text-slate-500">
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
                    <p className="rounded-lg bg-slate-50 px-4 py-6 text-sm text-slate-500">
                      暂无收藏城市。
                    </p>
                  ) : (
                    favoriteCities.map((city) => (
                      <article
                        key={city.id}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                      >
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
                            className="w-fit rounded-md border border-red-600 bg-white px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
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
                    <p className="rounded-lg bg-slate-50 px-4 py-6 text-sm text-slate-500">
                      暂无收藏美食。
                    </p>
                  ) : (
                    favoriteFoods.map(({ city, food }) => (
                      <article
                        key={food.id}
                        className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                      >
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
                            className="w-fit rounded-md border border-red-600 bg-white px-3 py-2 text-sm font-medium text-red-700 transition hover:bg-red-50"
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
