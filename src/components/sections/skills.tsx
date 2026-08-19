"use client";

import { LayoutGrid, Palette, Rocket, Server, ShoppingCart, Smartphone } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { skillGroups, type SkillGroup } from "@/data/skills";

const icons = {
  layout: LayoutGrid,
  server: Server,
  shopping: ShoppingCart,
  smartphone: Smartphone,
  palette: Palette,
  rocket: Rocket,
} as const;

export function SkillsGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <StaggerGroup className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {skillGroups.map((group) => (
        <StaggerItem key={group.title}>
          <SkillCard group={group} detailed={detailed} />
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}

function SkillCard({ group, detailed }: { group: SkillGroup; detailed: boolean }) {
  const Icon = icons[group.icon];

  return (
    <SpotlightCard className="h-full p-6">
      <div className="relative flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-xl border border-accent/20 bg-accent/10 text-accent-text">
          <Icon className="size-[18px]" />
        </span>
        <h3 className="text-base font-semibold tracking-tight">{group.title}</h3>
      </div>

      <p className="relative mt-3 text-sm leading-relaxed text-muted">{group.blurb}</p>

      {detailed ? (
        <ul className="relative mt-5 space-y-3">
          {group.skills.map((skill, index) => (
            <li key={skill.name}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm">{skill.name}</span>
                <span className="font-mono text-[0.68rem] text-muted tabular-nums">
                  {skill.level}%
                </span>
              </div>
              <SkillBar level={skill.level} delay={index * 0.06} />
            </li>
          ))}
        </ul>
      ) : (
        <ul className="relative mt-5 flex flex-wrap gap-1.5">
          {group.skills.map((skill) => (
            <li
              key={skill.name}
              className="rounded-full border border-line bg-surface-2 px-2.5 py-1 text-xs text-muted"
            >
              {skill.name}
            </li>
          ))}
        </ul>
      )}
    </SpotlightCard>
  );
}

function SkillBar({ level, delay }: { level: number; delay: number }) {
  const reduce = useReducedMotion();

  return (
    <div
      className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-surface-2 ring-1 ring-line"
      role="presentation"
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-accent to-accent-2"
        initial={{ width: reduce ? `${level}%` : 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: reduce ? 0 : 1, delay, ease: [0.22, 1, 0.36, 1] }}
      />
    </div>
  );
}
