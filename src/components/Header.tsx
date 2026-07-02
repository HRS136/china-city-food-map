import { memo } from 'react';
import { NavLink } from 'react-router-dom';

interface HeaderProps {
  cityCount: number;
  foodCount: number;
}

export const Header = memo(function Header({ cityCount, foodCount }: HeaderProps) {
  return (
    <header className="rounded-xl border border-white/70 bg-white/85 px-5 py-5 shadow-sm backdrop-blur sm:px-6">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-red-700">
            China Food Atlas
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-slate-950 sm:text-4xl">
            中国城市美食地图
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            用一张互动地图探索中国各地代表美食、城市风味与地方饮食文化。
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end lg:items-center">
          <nav className="flex gap-2">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-slate-950 text-white shadow-sm'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-950 hover:ring-red-200'
                }`
              }
            >
              地图
            </NavLink>
            <NavLink
              to="/favorites"
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition ${
                  isActive
                    ? 'bg-red-700 text-white shadow-sm'
                    : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:text-slate-950 hover:ring-red-200'
                }`
              }
            >
              我的收藏
            </NavLink>
          </nav>

          <dl className="grid grid-cols-2 gap-3">
            <MetricCard label="城市" value={cityCount} />
            <MetricCard label="美食" value={foodCount} tone="accent" />
          </dl>
        </div>
      </div>
    </header>
  );
});

function MetricCard({
  label,
  value,
  tone = 'default',
}: {
  label: string;
  value: number;
  tone?: 'default' | 'accent';
}) {
  return (
    <div
      className={`min-w-28 rounded-xl px-4 py-3 text-right shadow-sm ring-1 ${
        tone === 'accent'
          ? 'bg-gradient-to-br from-red-700 to-orange-600 text-white ring-red-500/20'
          : 'bg-white text-slate-950 ring-slate-200'
      }`}
    >
      <dt className={tone === 'accent' ? 'text-xs text-red-50' : 'text-xs text-slate-500'}>
        已收录{label}
      </dt>
      <dd className="mt-1 text-2xl font-semibold">{value}</dd>
    </div>
  );
}
