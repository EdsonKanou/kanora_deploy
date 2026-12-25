import { SHOW_STATS, STATS } from "@/data/content";

export default function StatsSection() {
  if (!SHOW_STATS) return null;

  return (
    <section aria-label="KANORA en chiffres" className="border-b border-line">
      <dl className="wrap grid grid-cols-2 gap-8 py-14 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="flex flex-col-reverse">
            <dt className="text-muted">{s.label}</dt>
            <dd className="font-display text-5xl font-bold tracking-tight md:text-6xl">{s.value}{s.suffix}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
