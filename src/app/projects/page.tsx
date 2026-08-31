import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { ProjectArchive } from "@/components/sections/projects";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { additionalWork, projects } from "@/data/projects";
import { prettyUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "eCommerce platforms, custom WooCommerce stores, Laravel applications and React/Next.js builds by Prasanth B.",
};

export default function ProjectsPage() {
  const liveCount =
    projects.filter((p) => p.status === "Live").length +
    additionalWork.filter((w) => w.url).length;

  return (
    <>
      <PageHeader
        eyebrow="Projects"
        title="Things I've built and"
        accent="still maintain"
        description={`${projects.length} detailed builds below, plus ${additionalWork.length} more sites I've developed, fixed or maintained — ${liveCount} of them live right now.`}
      />

      <Section className="pt-12 md:pt-16">
        <ProjectArchive />
      </Section>

      <Section tone="soft">
        <SectionHeading
          eyebrow="Also shipped"
          title="Smaller builds, fixes and"
          accent="ongoing maintenance"
          description="Sites I developed, rebuilt or keep running — mostly WordPress, with theme and plugin customisation, PHP fixes, compressed images for faster loads and on-page SEO passes. The unglamorous work that keeps businesses online."
        />
        <StaggerGroup className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {additionalWork.map((item) => {
            const body = (
              <>
                <span>
                  <span className="block text-sm font-medium">{item.name}</span>
                  <span className="mt-0.5 block font-mono text-[0.68rem] text-muted">
                    {item.url ? prettyUrl(item.url) : "No longer online"}
                  </span>
                  {item.note ? (
                    <span className="mt-2 block text-xs leading-relaxed text-muted">
                      {item.note}
                    </span>
                  ) : null}
                </span>
                {item.url ? (
                  <ArrowUpRight className="size-4 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-text" />
                ) : null}
              </>
            );
            return (
              <StaggerItem key={item.name} className="bg-surface">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-surface-2"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="flex items-center justify-between gap-3 px-5 py-4">{body}</div>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        <Reveal className="mt-8">
          <p className="text-sm text-muted">
            Client sites change hands over time — if a link looks different from what&apos;s
            described, it has likely been redesigned by another team since.
          </p>
        </Reveal>
      </Section>
    </>
  );
}
