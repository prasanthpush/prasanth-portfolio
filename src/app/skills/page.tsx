import type { Metadata } from "next";
import { SkillsGrid } from "@/components/sections/skills";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";

const workflow = [
  {
    step: "01",
    title: "Understand & scope",
    body: "Requirements, edge cases and the commercial goal behind the build — before a line of code exists.",
  },
  {
    step: "02",
    title: "Design to markup",
    body: "Figma, XD or PSD translated into semantic, responsive, accessible markup with a real component structure.",
  },
  {
    step: "03",
    title: "Build the system",
    body: "Database schema, REST APIs, auth, payments and admin tooling — Laravel, Node or a headless CMS as the job demands.",
  },
  {
    step: "04",
    title: "Ship & maintain",
    body: "Deployment, DNS, SSL, backups, performance passes, monitoring and the fixes that keep it running for years.",
  },
];

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Frontend, backend, CMS, mobile, design-to-code and deployment skills — React, Next.js, TypeScript, Laravel, PHP, WordPress, WooCommerce, Firebase and more.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Skills"
        title="The tools I reach for, and"
        accent="how well I know them"
        description="Five years of production work across two very different worlds: modern JavaScript applications and battle-tested PHP platforms."
      />

      <Section className="pt-14 md:pt-20">
        <SkillsGrid detailed />
      </Section>

      <TechMarquee />

      <Section>
        <SectionHeading
          eyebrow="Process"
          title="How a project actually"
          accent="gets built"
          description="The same four stages whether it's a WooCommerce storefront or a Next.js application."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {workflow.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.08}>
              <div className="h-full rounded-2xl border border-line bg-surface p-6">
                <span className="font-mono text-2xl text-gradient">{item.step}</span>
                <h3 className="mt-4 text-base font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10">
          <ArrowLink href="/projects">See the results</ArrowLink>
        </div>
      </Section>
    </>
  );
}
