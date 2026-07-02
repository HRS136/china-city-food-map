import { memo } from 'react';
import type { CityFood } from '../data';
import { useFavorites } from '../hooks/useFavorites';
import { FoodCard } from './FoodCard';

interface CityDetailProps {
  city?: CityFood;
}

export const CityDetail = memo(function CityDetail({ city }: CityDetailProps) {
  const { isCityFavorite, toggleCityFavorite } = useFavorites();

  if (!city) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-6 text-sm text-slate-500 shadow-sm">
        请选择一个城市查看美食详情。
      </section>
    );
  }

  const isFavorite = isCityFavorite(city.id);

  return (
    <section className="min-w-0 rounded-lg border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-red-700">{city.province}</p>
          <h2 className="mt-1 text-3xl font-semibold tracking-normal text-slate-950">
            {city.city}
          </h2>
          <p className="mt-1 text-sm text-slate-500">{city.adminType}</p>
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
          <span className="w-fit rounded-full bg-slate-900 px-3 py-2 text-sm font-medium text-white">
            {city.foods.length} 道代表美食
          </span>
        </div>
      </div>

      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {city.foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </section>
  );
});
