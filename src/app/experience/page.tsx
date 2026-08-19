import type { Metadata } from "next";
import { Education } from "@/components/sections/education";
import { ExperienceTimeline } from "@/components/sections/experience";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { site } from "@/data/site";
import { Download } from "lucide-react";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Prasanth B — Triumph Solutions, Trixmedia Technologies and Zewia Software Solutions, 2019 to present.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience"
        title="Six years, three companies,"
        accent="one craft"
        description="From implementing layouts in 2019 to owning full-stack client products today — here's the whole path."
      >
        <a
          href={site.resumePath}
          download
          className="mt-8 inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-surface px-7 font-medium transition-colors hover:border-accent hover:text-accent-text"
        >
          <Download className="size-4" />
          Download résumé (PDF)
        </a>
      </PageHeader>

      <Section className="pt-14 md:pt-20">
        <SectionHeading eyebrow="Career" title="Professional" accent="timeline" />
        <ExperienceTimeline />
      </Section>

      <Section tone="soft">
        <SectionHeading eyebrow="Education" title="Academic" accent="background" />
        <div className="mt-12">
          <Education />
        </div>
        <div className="mt-10">
          <ArrowLink href="/contact">Let&apos;s talk about your project</ArrowLink>
        </div>
      </Section>
    </>
  );
}
