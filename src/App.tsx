import { Navigate, Route, Routes } from 'react-router-dom';
import { CityPage } from './pages/CityPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { FoodPage } from './pages/FoodPage';
import { HomePage } from './pages/HomePage';
import { FavoritesProvider } from './hooks/useFavorites';

function App() {
  return (
    <FavoritesProvider>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/city/:cityId" element={<CityPage />} />
        <Route path="/food/:foodId" element={<FoodPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </FavoritesProvider>
  );
}

export default App;
