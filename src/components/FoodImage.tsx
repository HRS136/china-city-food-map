import { useEffect, useState } from "react"
import type { Food } from "../data/types"
import { getFoodFallbackImage, getFoodImage } from "@/utils/foodImageResolver"

interface FoodImageProps {
  food: Food
  className?: string
  imageClassName?: string
  titleClassName?: string
}

export function FoodImage({
  food,
  className = "",
  imageClassName = "",
  titleClassName = "text-xl",
}: FoodImageProps) {
  const [fallbackFailed, setFallbackFailed] = useState(false)
  const [src, setSrc] = useState(() => getFoodImage(food))
  const fallbackImage = getFoodFallbackImage(food)

  useEffect(() => {
    setFallbackFailed(false)
    setSrc(getFoodImage(food))
  }, [food])

  return (
    <div
      className={`relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-red-950 via-orange-950 to-slate-950 shadow-glow-gold ${className}`}
    >
      <img
        src={src}
        alt={food.name}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          if (event.currentTarget.src.endsWith(fallbackImage)) {
            event.currentTarget.removeAttribute("src")
            setFallbackFailed(true)
            return
          }

          setSrc(fallbackImage)
        }}
        style={{ display: fallbackFailed ? "none" : undefined }}
        className={`h-full w-full object-cover saturate-[1.08] transition duration-500 ${imageClassName}`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,transparent_0,rgba(7,7,11,0.14)_42%,rgba(7,7,11,0.68)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-slate-950/78 via-slate-950/20 to-transparent" />
      {fallbackFailed ? (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-950/45 px-4 text-center">
          <span className={`font-semibold tracking-normal text-white drop-shadow-[0_0_18px_rgba(255,122,24,0.65)] ${titleClassName}`}>
            {food.name}
          </span>
        </div>
      ) : null}
    </div>
  )
}
