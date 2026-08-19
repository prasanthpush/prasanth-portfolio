"use client";

import { Briefcase, MapPin } from "lucide-react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/ui/reveal";
import { experience } from "@/data/experience";
import { cn } from "@/lib/utils";

export function ExperienceTimeline({ compact = false }: { compact?: boolean }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 120,
    damping: 30,
  });

  return (
    <ol ref={ref} className="relative mt-12 space-y-10 pl-8 md:pl-12">
      {/* Rail: a static track with an accent line that draws in as you scroll. */}
      <div aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line md:left-[11px]">
        <motion.div
          style={{ scaleY }}
          className="h-full w-full origin-top bg-gradient-to-b from-accent via-accent-2 to-transparent"
        />
      </div>

      {experience.map((role, index) => (
        <li key={role.company} className="relative">
          <span
            aria-hidden
            className={cn(
              "absolute top-2 -left-8 grid size-4 place-items-center rounded-full border-2 bg-bg md:-left-12 md:size-6",
              role.current ? "border-accent" : "border-line-strong",
            )}
          >
            <span
              className={cn(
                "size-1.5 rounded-full md:size-2",
                role.current ? "bg-accent" : "bg-line-strong",
              )}
            />
            {role.current ? (
              <span className="animate-pulse-ring absolute size-2 rounded-full bg-accent md:size-2.5" />
            ) : null}
          </span>

          <Reveal delay={index * 0.06}>
            <div className="group rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-line-strong md:p-7">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                <div>
                  <h3 className="text-lg font-semibold tracking-tight md:text-xl">{role.title}</h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5 font-medium text-accent-text">
                      <Briefcase className="size-3.5" />
                      {role.company}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="size-3.5" />
                      {role.location}
                    </span>
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-full border px-3 py-1 font-mono text-[0.68rem] tracking-wide whitespace-nowrap",
                    role.current
                      ? "border-accent/30 bg-accent/10 text-accent-text"
                      : "border-line bg-surface-2 text-muted",
                  )}
                >
                  {role.start} — {role.end}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">{role.summary}</p>

              {!compact ? (
                <ul className="mt-5 space-y-2.5">
                  {role.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span
                        aria-hidden
                        className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-accent/60"
                      />
                      {highlight}
                    </li>
                  ))}
                </ul>
              ) : null}

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {role.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.68rem] text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
