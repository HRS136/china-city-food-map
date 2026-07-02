import { memo } from 'react';

interface SearchFilterProps {
  categories: string[];
  provinces: string[];
  searchTerm: string;
  selectedCategory: string;
  selectedProvince: string;
  onCategoryChange: (category: string) => void;
  onProvinceChange: (province: string) => void;
  onSearchTermChange: (value: string) => void;
}

export const SearchFilter = memo(function SearchFilter({
  categories,
  provinces,
  searchTerm,
  selectedCategory,
  selectedProvince,
  onCategoryChange,
  onProvinceChange,
  onSearchTermChange,
}: SearchFilterProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-slate-800" htmlFor="food-search">
            搜索城市或美食
          </label>
          <input
            id="food-search"
            value={searchTerm}
            onChange={(event) => onSearchTermChange(event.target.value)}
            placeholder="例如：北京市、烤鸭、海鲜"
            className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-red-600 focus:ring-2 focus:ring-red-100"
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          <div>
            <label className="text-sm font-semibold text-slate-800" htmlFor="province-filter">
              省份筛选
            </label>
            <select
              id="province-filter"
              value={selectedProvince}
              onChange={(event) => onProvinceChange(event.target.value)}
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
            >
              {provinces.map((province) => (
                <option key={province} value={province}>
                  {province}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-800" htmlFor="category-filter">
              分类筛选
            </label>
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(event) => onCategoryChange(event.target.value)}
              className="mt-2 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-red-600 focus:ring-2 focus:ring-red-100"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </section>
  );
});
