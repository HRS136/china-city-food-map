import { Link, useParams } from 'react-router-dom';
import { FoodCard } from '../components/FoodCard';
import { cityById } from '../data/catalog';
import { useFavorites } from '../hooks/useFavorites';

const CITY_ID_ALIASES: Record<string, string> = {
  'neimenggu-huhehaote': 'neimenggu-hohhot',
};

export function CityPage() {
  const { cityId = '' } = useParams();
  const { isCityFavorite, toggleCityFavorite } = useFavorites();
  const resolvedCityId = CITY_ID_ALIASES[cityId] ?? cityId;
  const city = cityById.get(resolvedCityId);

  if (!city) {
    return (
      <main className="min-h-screen bg-[#f7f2ea] px-4 py-8 text-slate-950 sm:px-6 lg:px-8">
        <section className="mx-auto max-w-3xl rounded-lg border border-slate-200 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-semibold text-red-700">City Not Found</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal">未找到该城市</h1>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            当前地址没有匹配到已收录的城市数据，可以返回首页继续搜索和筛选。
          </p>
          <div className="mt-6 flex justify-center gap-2">
            <Link
              to="/"
              className="inline-flex rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              返回首页
            </Link>
            <Link
              to="/favorites"
              className="inline-flex rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300"
            >
              我的收藏
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const isFavorite = isCityFavorite(city.id);

  return (
    <main className="min-h-screen bg-[#f7f2ea] px-4 py-5 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap gap-2">
          <Link
            to="/"
            className="inline-flex rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            返回首页
          </Link>
          <Link
            to="/favorites"
            className="inline-flex rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:text-slate-950"
          >
            我的收藏
          </Link>
        </div>

        <section className="mt-5 rounded-lg border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-red-700">{city.province}</p>
              <h1 className="mt-1 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
                {city.city}
              </h1>
              <p className="mt-2 text-sm text-slate-500">{city.adminType}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => toggleCityFavorite(city.id)}
                className={`rounded-md border px-3 py-2 text-sm font-medium transition ${
                  isFavorite
                    ? 'border-red-600 bg-red-50 text-red-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:text-red-700'
                }`}
              >
                {isFavorite ? '已收藏' : '收藏城市'}
              </button>
              <div className="w-fit rounded-lg bg-slate-900 px-4 py-3 text-white">
                <p className="text-xs text-slate-300">城市美食数量</p>
                <p className="mt-1 text-2xl font-semibold">{city.foods.length}</p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {city.foods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
