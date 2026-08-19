import { Counter } from "@/components/ui/counter";
import { StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { stats } from "@/data/site";

export function Stats() {
  return (
    <section className="container-page py-16 md:py-20">
      <StaggerGroup className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
        {stats.map((stat) => (
          <StaggerItem key={stat.label} className="bg-surface">
            <div className="px-6 py-8 transition-colors duration-300 hover:bg-surface-2">
              <div className="text-4xl font-semibold tracking-tight md:text-5xl">
                <span className="text-gradient">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </span>
              </div>
              <p className="mt-2 text-sm leading-snug text-muted">{stat.label}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
