export interface FoodImageResolverInput {
  name: string
  id: string
  category?: string
  imageUrl?: string
  imageKeywords?: string[]
}

export function normalizeSlug(name: string) {
  const normalized = name.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  const parts: string[] = []
  let dash = false

  for (const char of normalized) {
    if (/[a-z0-9]/.test(char)) {
      parts.push(char)
      dash = false
    } else if (/\s|[-_./()（）·,，、]/.test(char)) {
      if (!dash && parts.length) {
        parts.push("-")
        dash = true
      }
    } else {
      if (!dash && parts.length) {
        parts.push("-")
      }

      parts.push(`u${char.codePointAt(0)?.toString(16) ?? "0"}`)
      dash = true
    }
  }

  return parts.join("").replace(/-+/g, "-").replace(/^-|-$/g, "")
}

export function hash(value: string) {
  let result = 2166136261

  for (let index = 0; index < value.length; index += 1) {
    result ^= value.charCodeAt(index)
    result = Math.imul(result, 16777619)
  }

  return Math.abs(result >>> 0)
}

export function safeEncode(value: string) {
  return encodeURIComponent(value.trim())
}

function uniqueTerms(terms: string[]) {
  const seen = new Set<string>()

  return terms
    .map((term) => term.trim())
    .filter(Boolean)
    .filter((term) => {
      const key = term.toLowerCase()

      if (seen.has(key)) {
        return false
      }

      seen.add(key)
      return true
    })
}

export function getFoodImage(food: FoodImageResolverInput) {
  const directImage = food.imageUrl?.trim()

  if (directImage) {
    return directImage
  }

  const queryTerms = uniqueTerms([
    food.name,
    food.category ?? "",
    ...(food.imageKeywords ?? []),
    "chinese food",
    "dish",
  ])
  const query = queryTerms.map(safeEncode).join(",")

  if (query) {
    return `https://source.unsplash.com/800x600/?${query}`
  }

  return `https://source.unsplash.com/800x600/?chinese%20food,dish`
}

export function getFoodFallbackImage(food: FoodImageResolverInput) {
  const slug = normalizeSlug(food.name)

  if (slug) {
    return `/images/foods/${slug}.jpg`
  }

  return `/images/foods/food-${hash(food.id)}.jpg`
}

const preloadedImages = new Set<string>()

export function preloadFoodImages(foods: FoodImageResolverInput[], limit = 20) {
  if (typeof document === "undefined") {
    return
  }

  foods.slice(0, limit).forEach((food) => {
    const href = getFoodImage(food)

    if (preloadedImages.has(href)) {
      return
    }

    const link = document.createElement("link")
    link.rel = "preload"
    link.as = "image"
    link.href = href
    document.head.appendChild(link)
    preloadedImages.add(href)
  })
}
