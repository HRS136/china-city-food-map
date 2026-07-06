import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { FavoritesProvider } from './hooks/useFavorites';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const CityPage = lazy(() => import('./pages/CityPage').then((module) => ({ default: module.CityPage })));
const FoodPage = lazy(() => import('./pages/FoodPage').then((module) => ({ default: module.FoodPage })));
const FavoritesPage = lazy(() =>
  import('./pages/FavoritesPage').then((module) => ({ default: module.FavoritesPage })),
);

function App() {
  return (
    <FavoritesProvider>
      <Suspense fallback={<AppLoading />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/city/:cityId" element={<CityPage />} />
          <Route path="/food/:foodId" element={<FoodPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </FavoritesProvider>
  );
}

export default App;

function AppLoading() {
  return (
    <main className="cyber-page px-4 py-6">
      <div className="mx-auto max-w-7xl">
        <div className="h-24 animate-pulse rounded-2xl border border-orange-300/18 bg-orange-100/10 shadow-glow-gold" />
        <div className="mt-5 grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)_320px]">
          <div className="h-96 animate-pulse rounded-2xl border border-orange-300/18 bg-orange-100/10 shadow-glow-gold" />
          <div className="h-96 animate-pulse rounded-2xl border border-orange-300/18 bg-orange-100/10 shadow-glow-gold" />
          <div className="h-96 animate-pulse rounded-2xl border border-orange-300/18 bg-orange-100/10 shadow-glow-gold" />
        </div>
      </div>
    </main>
  );
}
