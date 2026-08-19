import type { Metadata } from "next";
import { AboutIntro, Principles } from "@/components/sections/about";
import { Education } from "@/components/sections/education";
import { ArrowLink } from "@/components/ui/arrow-link";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Prasanth B — full-stack web developer with 5+ years across Laravel, React, Next.js, WordPress and WooCommerce, based in Tirunelveli, India.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="A developer who ships the whole thing —"
        accent="design to deploy"
        description="I don't hand off at the browser. Interface, API, database, payment flow, server and the maintenance that follows all sit inside the job."
      />

      <Section className="pt-14 md:pt-20">
        <AboutIntro />
      </Section>

      <Section tone="soft">
        <SectionHeading
          eyebrow="How I work"
          title="Four things I don't"
          accent="compromise on"
        />
        <div className="mt-12">
          <Principles />
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Education" title="Where I" accent="studied" />
        <div className="mt-12">
          <Education />
        </div>
        <div className="mt-10">
          <ArrowLink href="/experience">See professional experience</ArrowLink>
        </div>
      </Section>
    </>
  );
}
