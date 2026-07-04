import { useEffect, useState } from 'react';
import type { Food } from '../data';
import { getFoodFallbackImage, getFoodImage } from '@/utils/foodImageResolver';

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
  const [fallbackFailed, setFallbackFailed] = useState(false);
  const [src, setSrc] = useState(() => getFoodImage(food));
  const fallbackImage = getFoodFallbackImage(food);

  useEffect(() => {
    setFallbackFailed(false);
    setSrc(getFoodImage(food));
  }, [food]);

  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-red-700 via-amber-600 to-teal-700 shadow-sm ${className}`}
    >
      <img
        src={src}
        alt={food.name}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          if (event.currentTarget.src.endsWith(fallbackImage)) {
            event.currentTarget.removeAttribute('src');
            setFallbackFailed(true);
            return;
          }

          setSrc(fallbackImage);
        }}
        style={{ display: fallbackFailed ? 'none' : undefined }}
        className={`h-full w-full object-cover ${imageClassName}`}
      />
      {fallbackFailed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 px-4 text-center">
          <span className={`font-semibold tracking-normal text-white drop-shadow-sm ${titleClassName}`}>
            {food.name}
          </span>
        </div>
      ) : null}
    </div>
  );
}
