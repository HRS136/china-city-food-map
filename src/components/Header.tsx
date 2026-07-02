import { memo } from 'react';
import { NavLink } from 'react-router-dom';

interface HeaderProps {
  cityCount: number;
  foodCount: number;
}

export const Header = memo(function Header({ cityCount, foodCount }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 pb-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-red-700">
            China Food Atlas
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
            中国城市美食地图
          </h1>
          <p className="mt-2 text-base text-slate-600">探索中国各地代表美食</p>
        </div>

        <div className="space-y-3 sm:min-w-72">
          <nav className="flex justify-start gap-2 sm:justify-end">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-md border px-3 py-2 text-sm font-medium shadow-sm transition ${
                  isActive
                    ? 'border-red-600 bg-red-50 text-red-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950'
                }`
              }
            >
              首页
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `rounded-md border px-3 py-2 text-sm font-medium shadow-sm transition ${
                  isActive
                    ? 'border-red-600 bg-red-50 text-red-800'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:text-slate-950'
                }`
              }
            >
              我的收藏
            </NavLink>
          </nav>

          <dl className="grid grid-cols-2 gap-3 text-right">
            <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <dt className="text-xs text-slate-500">已收录城市</dt>
              <dd className="mt-1 text-2xl font-semibold text-slate-950">{cityCount}</dd>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 shadow-sm">
              <dt className="text-xs text-slate-500">代表美食</dt>
              <dd className="mt-1 text-2xl font-semibold text-red-700">{foodCount}</dd>
            </div>
          </dl>
        </div>
      </div>
    </header>
  );
});
