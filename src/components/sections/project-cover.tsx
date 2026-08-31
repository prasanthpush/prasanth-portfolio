import Image from "next/image";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/* Full class strings so Tailwind can see them at build time. */
const accents: Record<Project["accent"], { glow: string; from: string; ring: string }> = {
  orange: { glow: "bg-orange-500/25", from: "from-orange-500/70", ring: "text-orange-500" },
  amber: { glow: "bg-amber-500/25", from: "from-amber-500/70", ring: "text-amber-500" },
  rose: { glow: "bg-rose-500/25", from: "from-rose-500/70", ring: "text-rose-500" },
  violet: { glow: "bg-violet-500/25", from: "from-violet-500/70", ring: "text-violet-500" },
  teal: { glow: "bg-teal-500/25", from: "from-teal-500/70", ring: "text-teal-500" },
  blue: { glow: "bg-blue-500/25", from: "from-blue-500/70", ring: "text-blue-500" },
};

/**
 * Project cover. Uses a real screenshot when the project has one; otherwise
 * falls back to a deterministic abstract composition built from the project's
 * accent, initials and primary stack — most client work has no shareable shot.
 */
export function ProjectCover({
  project,
  className,
  large = false,
}: {
  project: Project;
  className?: string;
  large?: boolean;
}) {
  const tone = accents[project.accent];

  if (project.cover) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-line bg-surface-2",
          className,
        )}
      >
        <Image
          src={project.cover}
          alt={`${project.title} — homepage screenshot`}
          fill
          priority={large}
          sizes={
            large
              ? "(min-width: 768px) 44vw, 92vw"
              : "(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 92vw"
          }
          className="object-cover object-top"
        />
      </div>
    );
  }

  const initials = project.title
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div
      aria-hidden
      className={cn(
        "bg-noise relative overflow-hidden rounded-xl border border-line bg-surface-2",
        className,
      )}
    >
      <div className="bg-grid absolute inset-0 opacity-70" />
      <div className={cn("absolute -top-12 -left-10 size-48 rounded-full blur-[60px]", tone.glow)} />
      <div
        className={cn(
          "absolute -right-14 -bottom-16 size-56 rounded-full blur-[70px]",
          tone.glow,
        )}
      />
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br via-transparent to-transparent opacity-30",
          tone.from,
        )}
      />

      {/* Concentric arcs — a quiet reference to the stack layers */}
      <svg
        className={cn("absolute -right-8 -bottom-8 opacity-[0.18]", tone.ring)}
        width={large ? 260 : 180}
        height={large ? 260 : 180}
        viewBox="0 0 200 200"
        fill="none"
      >
        {[40, 62, 84].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} stroke="currentColor" strokeWidth="1.5" />
        ))}
      </svg>

      <div className="relative flex h-full flex-col justify-between p-5">
        <span className="font-mono text-[0.62rem] tracking-[0.2em] text-muted uppercase">
          {project.stack[0]}
        </span>
        <span
          className={cn(
            "font-serif leading-none text-ink/85",
            large ? "text-7xl md:text-8xl" : "text-5xl",
          )}
        >
          {initials}
        </span>
      </div>
    </div>
  );
}
