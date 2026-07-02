export function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
      {label}：<strong className="font-semibold text-slate-900">{value}</strong>
    </span>
  );
}

export function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white px-3 py-2">
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="mt-1 font-medium text-slate-900">{value}</dd>
    </div>
  );
}

export function TextSection({ title, content }: { title: string; content: string }) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm leading-7 text-slate-700">{content}</p>
    </section>
  );
}

export function TagList({
  items,
  tone,
}: {
  items: string[];
  tone: 'amber' | 'slate';
}) {
  const className =
    tone === 'amber'
      ? 'rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-800'
      : 'rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600';

  return (
    <div className="mt-2 flex flex-wrap gap-2">
      {items.map((item, index) => (
        <span key={`${item}-${index}`} className={className}>
          {item}
        </span>
      ))}
    </div>
  );
}

export function TagSection({
  items,
  title,
  tone,
}: {
  items: string[];
  title: string;
  tone: 'amber' | 'slate';
}) {
  return (
    <section>
      <h2 className="text-lg font-semibold text-slate-950">{title}</h2>
      <TagList items={items} tone={tone} />
    </section>
  );
}
