import type { ReactNode } from "react"

interface SectionHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function SectionHeader({ action, className = "", description, eyebrow, title }: SectionHeaderProps) {
  return (
    <div className={`section-header-cyber ${className}`}>
      <div>
        {eyebrow ? <p className="cyber-kicker">{eyebrow}</p> : null}
        <h2 className="section-title-cyber mt-2 text-2xl sm:text-3xl">{title}</h2>
        {description ? <p className="section-subtitle-cyber mt-2 max-w-3xl">{description}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

interface ExploreCardProps {
  eyebrow?: string
  title: string
  description: string
  action: ReactNode
  meta?: string
}

export function ExploreCard({ action, description, eyebrow, meta, title }: ExploreCardProps) {
  return (
    <article className="explore-card">
      <div>
        {eyebrow ? <p className="cyber-kicker">{eyebrow}</p> : null}
        <h3 className="mt-3 text-xl font-semibold text-orange-50">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-orange-50/66">{description}</p>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        {meta ? <span className="neon-chip">{meta}</span> : <span />}
        {action}
      </div>
    </article>
  )
}

interface EmptyStatePanelProps {
  title: string
  description: string
  action?: ReactNode
  className?: string
}

export function EmptyStatePanel({ action, className = "", description, title }: EmptyStatePanelProps) {
  return (
    <div className={`empty-state-panel ${className}`}>
      <p className="cyber-kicker">Empty State</p>
      <h3 className="mt-2 text-lg font-semibold text-orange-50">{title}</h3>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-orange-50/62">{description}</p>
      {action ? <div className="mt-5 flex justify-center gap-2">{action}</div> : null}
    </div>
  )
}

export function MiniStat({ label, value, accent = false }: { label: string; value: number | string; accent?: boolean }) {
  return (
    <div className={`stat-card ${accent ? "bg-gradient-to-br from-red-600/45 to-orange-500/25" : ""}`}>
      <p className="relative z-10 text-xs text-orange-100/62">{label}</p>
      <p className="relative z-10 mt-1 text-2xl font-semibold tabular-nums text-white">{value}</p>
    </div>
  )
}
