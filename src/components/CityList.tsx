import { memo } from 'react';
import type { CityFood } from '../data';
import { useFavorites } from '../hooks/useFavorites';

interface CityListProps {
  activeCityId: string;
  cities: CityFood[];
  onSelectCity: (cityId: string) => void;
}

export const CityList = memo(function CityList({ activeCityId, cities, onSelectCity }: CityListProps) {
  const { isCityFavorite, toggleCityFavorite } = useFavorites();

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-950">城市列表</h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {cities.length} 个城市
        </span>
      </div>

      <div className="grid max-h-[520px] gap-2 overflow-auto pr-1 sm:grid-cols-2 lg:grid-cols-1">
        {cities.map((city) => {
          const isActive = city.id === activeCityId;
          const isFavorite = isCityFavorite(city.id);

          return (
            <div
              key={city.id}
              className={`rounded-lg border p-3 transition ${
                isActive
                  ? 'border-red-600 bg-red-50 text-red-900 shadow-sm'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-white'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectCity(city.id)}
                className="w-full text-left"
              >
                <span className="flex items-start justify-between gap-3">
                  <span>
                    <span className="block text-sm font-semibold">{city.city}</span>
                    <span className="mt-1 block text-xs text-slate-500">
                      {city.province} · {city.adminType}
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-white px-2 py-1 text-xs text-slate-500">
                    {city.foods.length} 道
                  </span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleCityFavorite(city.id)}
                className={`mt-3 w-full rounded-md border px-3 py-2 text-xs font-medium transition ${
                  isFavorite
                    ? 'border-red-600 bg-white text-red-700'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-red-200 hover:text-red-700'
                }`}
              >
                {isFavorite ? '已收藏' : '收藏城市'}
              </button>
            </div>
          );
        })}

        {cities.length === 0 && (
          <p className="rounded-lg bg-slate-50 px-3 py-6 text-center text-sm text-slate-500">
            暂无匹配城市。
          </p>
        )}
      </div>
    </section>
  );
});
