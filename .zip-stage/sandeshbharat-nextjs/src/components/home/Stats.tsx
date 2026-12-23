import { Odometer } from "@/components/motion/Odometer";
import { Reveal } from "@/components/motion/Reveal";
import type { Stat } from "@/lib/types";

export function Stats({ stats }: { stats: Stat[] }) {
  return (
    <section className="container-x py-24 md:py-32">
      <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <h2 className="display max-w-xl text-[clamp(2.1rem,4.2vw,3.6rem)]">Years of work, counted.</h2>
        <p className="max-w-sm text-ink-soft">The clients we serve, the projects we have delivered and the hours we have stood behind them.</p>
      </div>
      <dl className="grid grid-cols-2 border-t border-line lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.id} delay={i * 0.08} className="flex flex-col-reverse border-b border-line py-8 pr-4 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
            <dt className="mt-3 text-sm font-medium text-muted">{stat.label}</dt>
            <dd className={`display text-[clamp(2.7rem,6vw,5.2rem)] ${i === 2 ? "text-blue" : ""}`}>
              <Odometer value={stat.value} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
