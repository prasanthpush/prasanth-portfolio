import type { Metadata } from "next";
import { ContactForm } from "@/components/sections/contact-form";
import { ContactInfo } from "@/components/sections/contact-info";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Prasanth B — full-stack web developer available for full-time roles and freelance projects.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Tell me what you're"
        accent="building"
        description="Full-time roles, freelance builds, a store that needs rescuing or a design that needs coding — I read every message and reply within a day."
      />

      <Section className="pt-14 md:pt-20">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] [&>*]:min-w-0">
          <Reveal>
            <ContactForm />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactInfo />
          </Reveal>
        </div>
      </Section>
    </>
  );
}
