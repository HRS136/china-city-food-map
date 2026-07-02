import { memo } from 'react';
import { Link } from 'react-router-dom';
import type { Food } from '../data';
import { useFavorites } from '../hooks/useFavorites';
import { InfoPill, TagList } from './DetailFields';
import { FoodImage } from './FoodImage';

interface FoodCardProps {
  food: Food;
  compact?: boolean;
}

export const FoodCard = memo(function FoodCard({ food, compact = false }: FoodCardProps) {
  const { isFoodFavorite, toggleFoodFavorite } = useFavorites();
  const isFavorite = isFoodFavorite(food.id);

  return (
    <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-lg">
      <Link to={`/food/${food.id}`} className="block focus:outline-none focus:ring-4 focus:ring-red-100">
        <div className="p-3">
          <FoodImage
            imageUrl={food.imageUrl}
            name={food.name}
            className="shadow-md"
            imageClassName="transition duration-500 group-hover:scale-105"
            titleClassName={compact ? 'text-lg' : 'text-2xl'}
          />
        </div>
      </Link>

      <div className="space-y-4 px-4 pb-4">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <Link to={`/food/${food.id}`} className="hover:text-red-700">
              <h3 className="text-xl font-semibold tracking-normal text-slate-950">
                {food.name}
              </h3>
            </Link>
            <span className="rounded-full bg-red-100 px-2.5 py-1 text-xs font-medium text-red-800">
              {food.category}
            </span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <InfoPill label="分类" value={food.category} />
            <InfoPill label="口味" value={food.taste ?? '待补充'} />
          </div>
        </div>

        <p className={`text-sm leading-6 text-slate-700 ${compact ? 'line-clamp-3' : ''}`}>
          {food.intro}
        </p>

        {!compact ? (
          <>
            <div>
              <h4 className="text-sm font-semibold text-slate-900">主要食材</h4>
              <TagList items={food.ingredients?.length ? food.ingredients : ['待补充']} tone="amber" />
            </div>

            <div>
              <h4 className="text-sm font-semibold text-slate-900">图片关键词</h4>
              <TagList items={food.imageKeywords} tone="slate" />
            </div>
          </>
        ) : null}

        <button
          type="button"
          onClick={() => toggleFoodFavorite(food.id)}
          className={`w-full rounded-xl border px-3 py-2 text-sm font-medium transition ${
            isFavorite
              ? 'border-red-600 bg-red-50 text-red-800'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-red-200 hover:bg-white hover:text-red-700'
          }`}
        >
          {isFavorite ? '已收藏' : '收藏美食'}
        </button>
      </div>
    </article>
  );
});
