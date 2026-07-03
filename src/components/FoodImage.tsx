import { useEffect, useState } from 'react';
import type { Food } from '../data';
import { getFoodImage } from '@/utils/foodImageResolver';

interface FoodImageProps {
  food: Food;
  className?: string;
  imageClassName?: string;
  titleClassName?: string;
}

export function FoodImage({
  food,
  className = '',
  imageClassName = '',
  titleClassName = 'text-xl',
}: FoodImageProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const img = getFoodImage(food);

  useEffect(() => {
    setImageFailed(false);
  }, [food.id]);

  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-red-700 via-amber-600 to-teal-700 shadow-sm ${className}`}
    >
      <img
        src={img}
        alt={food.name}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.removeAttribute('src');
          setImageFailed(true);
        }}
        style={{ display: imageFailed ? 'none' : undefined }}
        className={`h-full w-full object-cover ${imageClassName}`}
      />
      {imageFailed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 px-4 text-center">
          <span className={`font-semibold tracking-normal text-white drop-shadow-sm ${titleClassName}`}>
            {food.name}
          </span>
        </div>
      ) : null}
    </div>
  );
}
