import {
  Suspense,
  lazy,
  useCallback,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { CityDetail } from '../components/CityDetail';
import { CityList } from '../components/CityList';
import { Header } from '../components/Header';
import { SearchFilter } from '../components/SearchFilter';
import {
  DEFAULT_FILTER,
  categories,
  cityCount,
  citySearchRecords,
  foodCount,
  provinces,
} from '../data/catalog';

const ChinaMap = lazy(() =>
  import('../components/ChinaMap').then((module) => ({ default: module.ChinaMap })),
);

export function HomePage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const deferredSearchTerm = useDeferredValue(searchTerm);
  const [selectedProvince, setSelectedProvince] = useState(DEFAULT_FILTER);
  const [selectedCategory, setSelectedCategory] = useState(DEFAULT_FILTER);
  const [selectedCityId, setSelectedCityId] = useState(citySearchRecords[0]?.city.id ?? '');

  const filteredCities = useMemo(() => {
    const keyword = deferredSearchTerm.trim().toLowerCase();

    return citySearchRecords
      .filter((record) => {
        const { city } = record;
        const matchesProvince =
          selectedProvince === DEFAULT_FILTER || city.province === selectedProvince;
        const matchesCategory =
          selectedCategory === DEFAULT_FILTER || record.categories.has(selectedCategory);
        const matchesSearch = keyword.length === 0 || record.searchText.includes(keyword);

        return matchesProvince && matchesCategory && matchesSearch;
      })
      .map((record) => record.city);
  }, [deferredSearchTerm, selectedCategory, selectedProvince]);

  const activeCity = useMemo(
    () =>
      filteredCities.find((city) => city.id === selectedCityId) ??
      filteredCities[0] ??
      citySearchRecords[0]?.city,
    [filteredCities, selectedCityId],
  );

  useEffect(() => {
    if (activeCity && selectedCityId !== activeCity.id) {
      setSelectedCityId(activeCity.id);
    }
  }, [activeCity, selectedCityId]);

  const handleSelectCity = useCallback(
    (cityId: string) => {
      setSelectedCityId(cityId);
      navigate(`/city/${cityId}`);
    },
    [navigate],
  );

  return (
    <main className="min-h-screen bg-[#f7f2ea] text-slate-950">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <Header cityCount={cityCount} foodCount={foodCount} />

        <div className="mt-5">
          <Suspense fallback={<MapFallback />}>
            <ChinaMap selectedProvince={selectedProvince} onProvinceChange={setSelectedProvince} />
          </Suspense>
        </div>

        <section className="mt-5 grid flex-1 gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="space-y-4 lg:sticky lg:top-5 lg:self-start">
            <SearchFilter
              categories={categories}
              provinces={provinces}
              searchTerm={searchTerm}
              selectedCategory={selectedCategory}
              selectedProvince={selectedProvince}
              onCategoryChange={setSelectedCategory}
              onProvinceChange={setSelectedProvince}
              onSearchTermChange={setSearchTerm}
            />

            <CityList
              activeCityId={activeCity?.id ?? ''}
              cities={filteredCities}
              onSelectCity={handleSelectCity}
            />
          </aside>

          <CityDetail city={activeCity} />
        </section>
      </div>
    </main>
  );
}

function MapFallback() {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex h-64 items-center justify-center rounded-lg border border-slate-200 bg-[#f8f4ec] text-sm text-slate-500">
        地图模块加载中
      </div>
    </section>
  );
}
