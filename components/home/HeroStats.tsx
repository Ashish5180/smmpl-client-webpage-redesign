import type { HeroStat } from "@/lib/hero-slides";

export function HeroStats({ stats }: { stats: HeroStat[] }) {
  return (
    <dl className="hero-stats" aria-label="Manufacturing specifications">
      {stats.map(({ id, value, label }) => (
        <div key={id}>
          <dt>{label}</dt>
          <dd className="tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
