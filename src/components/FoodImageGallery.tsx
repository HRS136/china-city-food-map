import { useEffect, useMemo, useState } from "react"
import type { Food, FoodImageAsset } from "../data/types"
import { getFoodFallbackImage, getFoodImages } from "@/utils/foodImageResolver"

interface FoodImageGalleryProps {
  food: Food
}

const IMAGE_TYPE_LABEL: Record<FoodImageAsset["type"], string> = {
  direct: "精确图片",
  semantic: "语义图片",
  category: "分类图片",
  placeholder: "占位图片",
}

export function FoodImageGallery({ food }: FoodImageGalleryProps) {
  const images = useMemo(() => getFoodImages(food), [food])
  const fallbackImage = getFoodFallbackImage(food)
  const [activeIndex, setActiveIndex] = useState(0)
  const [failedUrls, setFailedUrls] = useState<Set<string>>(() => new Set())

  useEffect(() => {
    setActiveIndex(0)
    setFailedUrls(new Set())
  }, [food])

  const visibleImages = images.length
    ? images
    : [{ url: fallbackImage, type: "placeholder", confidence: 0, source: "ui:fallback" } satisfies FoodImageAsset]
  const activeImage = visibleImages[activeIndex] ?? visibleImages[0]
  const activeSrc = failedUrls.has(activeImage.url) ? fallbackImage : activeImage.url

  return (
    <section className="space-y-3">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-orange-300/20 bg-gradient-to-br from-red-950 via-orange-950 to-slate-950 shadow-glow">
        <img
          src={activeSrc}
          alt={food.name}
          loading="lazy"
          decoding="async"
          onError={() => {
            setFailedUrls((current) => new Set(current).add(activeImage.url))
          }}
          className="h-full w-full object-cover saturate-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
        <div className="absolute left-3 top-3 rounded-full border border-orange-300/25 bg-slate-950/70 px-3 py-1 text-xs font-medium text-cyber-gold backdrop-blur">
          {IMAGE_TYPE_LABEL[activeImage.type]} · {Math.round(activeImage.confidence * 100)}%
        </div>
        <h2 className="absolute bottom-4 left-4 right-4 text-2xl font-semibold text-white drop-shadow-[0_0_20px_rgba(255,122,24,0.6)]">
          {food.name}
        </h2>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {visibleImages.map((image, index) => (
          <button
            key={`${image.url}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`overflow-hidden rounded-xl border bg-slate-950/55 p-1 text-left transition hover:-translate-y-0.5 ${
              index === activeIndex ? "border-cyber-gold shadow-glow-gold" : "border-orange-300/15 hover:border-orange-300/60"
            }`}
          >
            <img
              src={failedUrls.has(image.url) ? fallbackImage : image.url}
              alt={`${food.name} ${index + 1}`}
              loading="lazy"
              decoding="async"
              onError={() => {
                setFailedUrls((current) => new Set(current).add(image.url))
              }}
              className="aspect-video w-full rounded-lg object-cover"
            />
            <span className="mt-1 block truncate px-1 text-[11px] text-orange-100/70">
              {IMAGE_TYPE_LABEL[image.type]}
              {image.cuisine ? ` / ${image.cuisine}` : ""}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
