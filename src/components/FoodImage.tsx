import { useEffect, useState } from 'react';

const PLACEHOLDER_IMAGE = '/images/placeholder.webp';

interface FoodImageProps {
  imageUrl?: string;
  name: string;
  className?: string;
  imageClassName?: string;
  titleClassName?: string;
}

export function FoodImage({
  imageUrl,
  name,
  className = '',
  imageClassName = '',
  titleClassName = 'text-xl',
}: FoodImageProps) {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [imageUrl]);

  const imageSrc = !imageFailed && imageUrl ? imageUrl : PLACEHOLDER_IMAGE;
  const showPlaceholderTitle = !imageUrl || imageFailed;

  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-lg bg-gradient-to-br from-red-700 via-amber-600 to-teal-700 shadow-sm ${className}`}
    >
      <img
        src={imageSrc}
        alt={name}
        loading="lazy"
        decoding="async"
        onError={() => setImageFailed(true)}
        className={`h-full w-full object-cover ${imageClassName}`}
      />
      {showPlaceholderTitle ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20 px-4 text-center">
          <span className={`font-semibold tracking-normal text-white drop-shadow-sm ${titleClassName}`}>
            {name}
          </span>
        </div>
      ) : null}
    </div>
  );
}
