import Link from "next/link";
import { Reveal } from "./reveal";

/** Shared hero band for the sub-pages. */
export function PageHeader({
  eyebrow,
  title,
  accent,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="bg-noise relative isolate overflow-hidden border-b border-line pt-32 pb-14 md:pt-40 md:pb-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_0%,#000,transparent)]" />
        <div className="animate-drift absolute -top-32 left-1/3 size-[30rem] rounded-full bg-[var(--glow-1)] blur-[110px]" />
      </div>
      <div className="container-page">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-2 font-mono text-[0.7rem] tracking-[0.16em] text-muted uppercase">
              <li>
                <Link href="/" className="transition-colors hover:text-accent-text">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-accent-text">{eyebrow}</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-4xl leading-[1.05] font-semibold tracking-[-0.03em] sm:text-5xl md:text-6xl">
            {title}
            {accent ? (
              <>
                {" "}
                <span className="font-serif font-normal italic text-gradient">{accent}</span>
              </>
            ) : null}
          </h1>
          {description ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              {description}
            </p>
          ) : null}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
