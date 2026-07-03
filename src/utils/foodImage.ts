import { getStableFoodImage, type FoodImageInput } from "./foodImageStableMap";

type FoodImageSource = FoodImageInput | null | undefined;

const preloadedImages = new Set<string>();

export function getFoodImage(food: FoodImageSource) {
  return getStableFoodImage(food ?? {});
}

export function preloadFoodImages(foods: FoodImageSource[], limit = 20) {
  if (typeof document === "undefined") {
    return;
  }

  foods.slice(0, limit).forEach((food) => {
    const href = getFoodImage(food);

    if (preloadedImages.has(href)) {
      return;
    }

    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = href;
    document.head.appendChild(link);
    preloadedImages.add(href);
  });
}
