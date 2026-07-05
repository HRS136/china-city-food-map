import { useEffect, useMemo, useState } from "react"
import type { Food, FoodImageAsset } from "../data"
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
      <div className="relative aspect-video overflow-hidden rounded-xl bg-gradient-to-br from-red-700 via-amber-600 to-teal-700 shadow-sm">
        <img
          src={activeSrc}
          alt={food.name}
          loading="lazy"
          decoding="async"
          onError={() => {
            setFailedUrls((current) => new Set(current).add(activeImage.url))
          }}
          className="h-full w-full object-cover"
        />
        <div className="absolute left-3 top-3 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {IMAGE_TYPE_LABEL[activeImage.type]} · {Math.round(activeImage.confidence * 100)}%
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {visibleImages.map((image, index) => (
          <button
            key={`${image.url}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`overflow-hidden rounded-lg border bg-white p-1 text-left transition ${
              index === activeIndex ? "border-red-500 shadow-sm" : "border-slate-200 hover:border-orange-200"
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
              className="aspect-video w-full rounded-md object-cover"
            />
            <span className="mt-1 block truncate px-1 text-[11px] text-slate-500">
              {IMAGE_TYPE_LABEL[image.type]}
              {image.cuisine ? ` / ${image.cuisine}` : ""}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
