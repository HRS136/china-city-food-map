export function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <span className="neon-chip">
      {label}: <strong className="font-semibold text-white">{value}</strong>
    </span>
  )
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-orange-300/15 bg-slate-950/55 px-3 py-2 shadow-sm backdrop-blur">
      <dt className="text-xs text-orange-200/70">{label}</dt>
      <dd className="mt-1 font-medium text-orange-50">{value}</dd>
    </div>
  )
}

export function TextSection({ title, content }: { title: string; content: string }) {
  return (
    <section className="rounded-2xl border border-orange-300/12 bg-slate-950/28 p-4">
      <h2 className="text-lg font-semibold text-cyber-gold">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-orange-50/82">{content}</p>
    </section>
  )
}

export function TagList({
  items,
  tone,
}: {
  items: string[]
  tone: "amber" | "slate"
}) {
  const className =
    tone === "amber"
      ? "rounded-full border border-cyber-gold/35 bg-amber-400/12 px-2.5 py-1 text-xs font-medium text-amber-100"
      : "rounded-full border border-orange-300/20 bg-slate-950/45 px-2.5 py-1 text-xs text-orange-100/82"

  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className={className}>
          {item}
        </span>
      ))}
    </div>
  )
}

export function TagSection({
  items,
  title,
  tone,
}: {
  items: string[]
  title: string
  tone: "amber" | "slate"
}) {
  return (
    <section className="rounded-2xl border border-orange-300/12 bg-slate-950/28 p-4">
      <h2 className="text-lg font-semibold text-cyber-gold">{title}</h2>
      <TagList items={items} tone={tone} />
    </section>
  )
}
