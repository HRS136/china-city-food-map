import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type PropsWithChildren,
} from 'react';

interface FavoriteState {
  cityIds: string[];
  foodIds: string[];
}

interface FavoritesContextValue {
  favoriteCityIds: string[];
  favoriteFoodIds: string[];
  isCityFavorite: (cityId: string) => boolean;
  isFoodFavorite: (foodId: string) => boolean;
  toggleCityFavorite: (cityId: string) => void;
  toggleFoodFavorite: (foodId: string) => void;
}

const FAVORITES_KEY = 'china-food-map:favorites';
const FAVORITES_EVENT = 'china-food-map:favorites-change';
const EMPTY_FAVORITES: FavoriteState = {
  cityIds: [],
  foodIds: [],
};

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function readFavorites(): FavoriteState {
  if (typeof window === 'undefined') {
    return EMPTY_FAVORITES;
  }

  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) {
      return EMPTY_FAVORITES;
    }

    const parsed = JSON.parse(raw) as Partial<FavoriteState>;

    return {
      cityIds: Array.isArray(parsed.cityIds) ? parsed.cityIds : [],
      foodIds: Array.isArray(parsed.foodIds) ? parsed.foodIds : [],
    };
  } catch {
    return EMPTY_FAVORITES;
  }
}

function writeFavorites(nextFavorites: FavoriteState) {
  window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
  window.dispatchEvent(new Event(FAVORITES_EVENT));
}

function toggleValue(values: string[], value: string) {
  return values.includes(value)
    ? values.filter((item) => item !== value)
    : [...values, value];
}

function areFavoritesEqual(left: FavoriteState, right: FavoriteState) {
  return (
    left.cityIds.length === right.cityIds.length &&
    left.foodIds.length === right.foodIds.length &&
    left.cityIds.every((id, index) => id === right.cityIds[index]) &&
    left.foodIds.every((id, index) => id === right.foodIds[index])
  );
}

export function FavoritesProvider({ children }: PropsWithChildren) {
  const [favorites, setFavorites] = useState<FavoriteState>(() => readFavorites());

  useEffect(() => {
    const syncFavorites = () => {
      const nextFavorites = readFavorites();
      setFavorites((currentFavorites) =>
        areFavoritesEqual(currentFavorites, nextFavorites) ? currentFavorites : nextFavorites,
      );
    };

    window.addEventListener('storage', syncFavorites);
    window.addEventListener(FAVORITES_EVENT, syncFavorites);

    return () => {
      window.removeEventListener('storage', syncFavorites);
      window.removeEventListener(FAVORITES_EVENT, syncFavorites);
    };
  }, []);

  const cityIdSet = useMemo(() => new Set(favorites.cityIds), [favorites.cityIds]);
  const foodIdSet = useMemo(() => new Set(favorites.foodIds), [favorites.foodIds]);

  const updateFavorites = useCallback((updater: (current: FavoriteState) => FavoriteState) => {
    setFavorites((currentFavorites) => {
      const nextFavorites = updater(currentFavorites);
      writeFavorites(nextFavorites);
      return nextFavorites;
    });
  }, []);

  const isCityFavorite = useCallback((cityId: string) => cityIdSet.has(cityId), [cityIdSet]);
  const isFoodFavorite = useCallback((foodId: string) => foodIdSet.has(foodId), [foodIdSet]);

  const toggleCityFavorite = useCallback(
    (cityId: string) => {
      updateFavorites((currentFavorites) => ({
        ...currentFavorites,
        cityIds: toggleValue(currentFavorites.cityIds, cityId),
      }));
    },
    [updateFavorites],
  );

  const toggleFoodFavorite = useCallback(
    (foodId: string) => {
      updateFavorites((currentFavorites) => ({
        ...currentFavorites,
        foodIds: toggleValue(currentFavorites.foodIds, foodId),
      }));
    },
    [updateFavorites],
  );

  const value = useMemo(
    () => ({
      favoriteCityIds: favorites.cityIds,
      favoriteFoodIds: favorites.foodIds,
      isCityFavorite,
      isFoodFavorite,
      toggleCityFavorite,
      toggleFoodFavorite,
    }),
    [favorites.cityIds, favorites.foodIds, isCityFavorite, isFoodFavorite, toggleCityFavorite, toggleFoodFavorite],
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }

  return context;
}
