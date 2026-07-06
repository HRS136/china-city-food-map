import { memo } from "react"
import { Link, NavLink } from "react-router-dom"

interface HeaderProps {
  provinceCount: number
  cityCount: number
  foodCount: number
}

const HERO_CHIPS = ["川粤鲁苏", "城市风味网络", "菜品关联图谱", "本地收藏", "多图百科"]

export const Header = memo(function Header({ cityCount, foodCount, provinceCount }: HeaderProps) {
  return (
    <header className="neon-panel animate-slide-up px-5 py-6 sm:px-6 lg:px-8">
      <div className="guochao-corner guochao-corner-left" />
      <div className="relative z-10 grid gap-8 lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.82fr)] lg:items-center">
        <div>
          <div className="flex items-center gap-3">
            <span className="seal-mark">味</span>
            <div className="ornament-line max-w-48" />
          </div>
          <p className="cyber-kicker mt-5">China Food Knowledge Graph</p>
          <h1 className="section-title-cyber mt-3 text-4xl sm:text-5xl lg:text-6xl">中国城市美食图谱</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-orange-50/78">
            {cityCount} 城市 · {foodCount} 道风味 · 一张会发光的中国味觉地图。沿着省份、城市、菜系与关联菜品，探索中国地方饮食的结构化知识网络。
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#atlas-stage" className="neon-button neon-button-active">浏览地图</a>
            <a href="#knowledge-graph-showcase" className="neon-button">探索知识图谱</a>
            <Link to="/favorites" className="neon-button">查看收藏</Link>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <MetricCard label="省级区域" value={provinceCount} />
            <MetricCard label="城市节点" value={cityCount} />
            <MetricCard label="美食条目" value={foodCount} accent />
          </div>
        </div>

        <div className="rounded-3xl border border-orange-300/20 bg-slate-950/52 p-4 shadow-glow-gold backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <p className="cyber-kicker">Taste Constellation</p>
            <nav className="flex flex-wrap gap-2">
              <NavLink to="/" className={({ isActive }) => (isActive ? "neon-button neon-button-active px-3 py-1.5" : "neon-button px-3 py-1.5")}>
                地图
              </NavLink>
              <NavLink
                to="/favorites"
                className={({ isActive }) => (isActive ? "neon-button neon-button-active px-3 py-1.5" : "neon-button px-3 py-1.5")}
              >
                收藏
              </NavLink>
            </nav>
          </div>

          <div className="mt-5 grid gap-3">
            <div className="relative h-44 overflow-hidden rounded-2xl border border-orange-300/20 bg-[radial-gradient(circle_at_35%_28%,rgba(255,209,102,0.26),transparent_22%),radial-gradient(circle_at_72%_62%,rgba(255,45,45,0.24),transparent_25%),linear-gradient(135deg,rgba(7,7,11,0.96),rgba(69,10,10,0.62))]">
              <div className="absolute inset-6 rounded-full border border-cyber-gold/20" />
              <div className="absolute left-[18%] top-[26%] h-4 w-4 rounded-full bg-cyber-gold shadow-glow-gold" />
              <div className="absolute right-[22%] top-[34%] h-3 w-3 rounded-full bg-cyber-orange shadow-glow" />
              <div className="absolute bottom-[24%] left-[44%] h-5 w-5 rounded-full bg-red-500 shadow-glow" />
              <div className="absolute inset-x-8 top-1/2 h-px rotate-12 bg-gradient-to-r from-transparent via-cyber-gold/50 to-transparent" />
              <div className="absolute inset-x-10 top-[35%] h-px -rotate-12 bg-gradient-to-r from-transparent via-orange-400/45 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-sm leading-6 text-orange-50/72">
                从省份进入城市，再沿着菜品别名、食材和分类关系扩展出风味网络。
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {HERO_CHIPS.map((chip) => (
                <span key={chip} className="neon-chip">{chip}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
})

function MetricCard({ label, value, accent = false }: { label: string; value: number; accent?: boolean }) {
  return (
    <div className={`stat-card min-w-28 ${accent ? "bg-gradient-to-br from-red-600/45 to-orange-500/25" : ""}`}>
      <dt className="relative z-10 text-xs text-orange-100/68">{label}</dt>
      <dd className="relative z-10 mt-1 text-3xl font-semibold tabular-nums text-white">{value}</dd>
    </div>
  )
}
