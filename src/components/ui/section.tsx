import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Section({
  id,
  children,
  className,
  tone = "base",
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: "base" | "soft";
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 py-16 md:py-24",
        tone === "soft" && "bg-bg-soft border-y border-line",
        className,
      )}
    >
      <div className="container-page">{children}</div>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  /** Rendered in serif italic + accent colour, appended to the title. */
  accent?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2.5 font-mono text-[0.7rem] uppercase tracking-[0.22em] text-accent-text">
        <span aria-hidden className="h-px w-8 bg-accent/60" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl md:text-[2.75rem]">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="font-serif font-normal italic text-gradient">{accent}</span>
          </>
        ) : null}
      </h2>
      {description ? (
        <p className={cn("mt-4 text-base leading-relaxed text-muted md:text-lg")}>{description}</p>
      ) : null}
    </Reveal>
  );
}
