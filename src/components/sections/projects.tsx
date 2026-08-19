"use client";

import { ArrowUpRight, Globe } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { categories, featuredProjects, projects, type Project } from "@/data/projects";
import { cn, prettyUrl } from "@/lib/utils";
import { ProjectCover } from "./project-cover";

/* ---------------------------------- cards --------------------------------- */

function StatusBadge({ project }: { project: Project }) {
  if (!project.status) return null;
  const live = project.status === "Live";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.62rem] tracking-wider uppercase",
        live
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
          : "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
      )}
    >
      <span
        className={cn("size-1.5 rounded-full", live ? "bg-emerald-500" : "bg-amber-500")}
      />
      {project.status}
    </span>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  return (
    <div className="relative mt-5 flex flex-wrap items-center gap-2">
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent-text"
        >
          <Globe className="size-3.5" />
          {prettyUrl(project.live)}
          <ArrowUpRight className="size-3" />
        </a>
      ) : null}
      {project.repo ? (
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-accent hover:text-accent-text"
        >
          <GithubIcon className="size-3.5" />
          Source
          <ArrowUpRight className="size-3" />
        </a>
      ) : null}
    </div>
  );
}

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <SpotlightCard as="article" className="p-6 md:p-8">
      <div className="relative grid gap-7 md:grid-cols-2 md:items-center [&>*]:min-w-0">
        <ProjectCover project={project} large className="aspect-[4/3] w-full" />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-[0.62rem] tracking-wider text-accent-text uppercase">
              Featured
            </span>
            <StatusBadge project={project} />
            <span className="font-mono text-[0.68rem] text-muted">{project.year}</span>
          </div>
          <h3 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-1 text-sm text-accent-text">{project.subtitle}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>
          {project.highlights ? (
            <ul className="mt-4 space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-muted">
                  <span aria-hidden className="mt-[0.5rem] size-1.5 shrink-0 rounded-full bg-accent/60" />
                  {item}
                </li>
              ))}
            </ul>
          ) : null}
          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.68rem] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>
      </div>
    </SpotlightCard>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard as="article" className="flex h-full flex-col p-5">
      <ProjectCover project={project} className="aspect-[16/10] w-full" />
      <div className="relative mt-5 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge project={project} />
          <span className="font-mono text-[0.68rem] text-muted">{project.year}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-1 text-sm text-accent-text">{project.subtitle}</p>
        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-surface-2 px-2.5 py-1 font-mono text-[0.66rem] text-muted"
            >
              {tech}
            </li>
          ))}
        </ul>
        <ProjectLinks project={project} />
      </div>
    </SpotlightCard>
  );
}

/* --------------------------------- layouts -------------------------------- */

/** Home page: the single strongest project plus a short grid. */
export function FeaturedProjects({ limit = 3 }: { limit?: number }) {
  const [hero, ...rest] = featuredProjects;
  return (
    <div className="mt-12 space-y-4">
      <Reveal>
        <FeaturedProject project={hero} />
      </Reveal>
      <StaggerGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {rest.slice(0, limit).map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <ProjectCard project={project} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </div>
  );
}

/** Projects page: filterable archive of everything. */
export function ProjectArchive() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const visible = useMemo(
    () => (active === "All" ? projects : projects.filter((p) => p.category === active)),
    [active],
  );

  return (
    <div className="mt-10">
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:px-0">
        {categories.map((category) => {
          const isActive = category === active;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((p) => p.category === category).length;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              aria-pressed={isActive}
              className={cn(
                "relative shrink-0 rounded-full border px-4 py-2 text-sm transition-colors duration-200",
                isActive
                  ? "border-transparent text-white"
                  : "border-line bg-surface text-muted hover:border-line-strong hover:text-ink",
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative z-10">
                {category}
                <span className="ml-1.5 font-mono text-[0.7rem] opacity-70">{count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
