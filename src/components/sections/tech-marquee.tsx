import { techMarquee } from "@/data/skills";

function Row({ reverse }: { reverse?: boolean }) {
  const items = [...techMarquee, ...techMarquee];
  return (
    <div className="group flex overflow-hidden">
      <div
        className={`flex shrink-0 items-center gap-3 pr-3 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-3 rounded-full border border-line bg-surface px-5 py-2.5 font-mono text-sm whitespace-nowrap text-muted transition-colors hover:border-accent/40 hover:text-accent-text"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-accent/50" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Infinite tech strip. Duplicated content is aria-hidden for screen readers. */
export function TechMarquee() {
  return (
    <section id="stack" className="border-y border-line bg-bg-soft py-10">
      <h2 className="sr-only">Technologies I work with</h2>
      <div aria-hidden className="mask-fade-x space-y-3">
        <Row />
        <Row reverse />
      </div>
    </section>
  );
}
