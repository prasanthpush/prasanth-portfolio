import { GraduationCap, MapPin, Sparkles, Timer } from "lucide-react";
import Image from "next/image";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/reveal";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { site } from "@/data/site";

const facts = [
  { icon: Timer, label: "Experience", value: `${site.yearsOfExperience}+ years` },
  { icon: MapPin, label: "Based in", value: "Tirunelveli, India" },
  { icon: GraduationCap, label: "Education", value: "BCA — Alagappa University" },
  { icon: Sparkles, label: "Focus", value: "eCommerce & web apps" },
];

const principles = [
  {
    title: "Design fidelity is non-negotiable",
    body: "Figma, XD or a rough PSD — the build matches the intent down to spacing, weights and states, on every breakpoint.",
  },
  {
    title: "Full-stack, not front-of-stack",
    body: "I own the database schema, the API, the auth and the checkout logic as readily as the interface sitting on top of them.",
  },
  {
    title: "Built to be maintained",
    body: "Custom themes over bloated templates, readable code over cleverness, and deployments that the next developer can follow.",
  },
  {
    title: "Shipped means live",
    body: "cPanel, DNS, SSL, migrations, backups and performance passes are part of the job, not somebody else's problem.",
  },
];

export function AboutIntro() {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] [&>*]:min-w-0">
      <Reveal direction="right">
        <div className="relative">
          <div className="bg-noise relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-surface-2">
            {site.photo ? (
              <Image
                src={site.photo}
                alt={`Portrait of ${site.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover"
                priority={false}
              />
            ) : (
              <>
                <div className="bg-grid absolute inset-0 opacity-80" />
                <div className="absolute -right-16 -bottom-16 size-64 rounded-full bg-[var(--glow-1)] blur-[70px]" />
                <div className="absolute inset-0 grid place-items-center">
                  <span className="font-serif text-[9rem] leading-none text-gradient select-none">
                    {site.initials}
                  </span>
                </div>
              </>
            )}
          </div>
          <div className="absolute -right-4 -bottom-5 rounded-2xl border border-line bg-surface px-5 py-3 shadow-card">
            <p className="font-mono text-[0.68rem] tracking-[0.18em] text-muted uppercase">
              Since 2019
            </p>
            <p className="mt-0.5 text-sm font-medium">Designing & shipping the web</p>
          </div>
        </div>
      </Reveal>

      <div>
        <Reveal delay={0.1}>
          <div className="space-y-4 text-base leading-relaxed text-muted md:text-lg">
            <p>
              I&apos;m <span className="font-medium text-ink">Prasanth</span>, a full-stack web
              developer based in Tamil Nadu. I started out converting PSDs into responsive layouts
              in 2019, and spent the six years since going deeper on both ends of the stack —
              Laravel and PHP behind the scenes, React, Next.js and TypeScript in front.
            </p>
            <p>
              Most of my work has been client-facing product work: eCommerce platforms with real
              checkout, payment, shipping and tax logic; custom WordPress and WooCommerce builds
              where a stock theme wouldn&apos;t do; and business sites built from nothing but a
              rough set of images. I handle the deployment and the maintenance too — cPanel, DNS,
              SSL, migrations and the performance passes that keep them fast.
            </p>
            <p>
              Right now I&apos;m building{" "}
              <span className="font-medium text-ink">Masked Fitness</span>, a React and React
              Native product on Firebase, and sharpening my Next.js and TypeScript work — this site
              being one of the results.
            </p>
          </div>
        </Reveal>

        <StaggerGroup className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {facts.map((fact) => (
            <StaggerItem key={fact.label}>
              <div className="h-full rounded-xl border border-line bg-surface p-4">
                <fact.icon className="size-4 text-accent-text" />
                <p className="mt-3 font-mono text-[0.62rem] tracking-[0.16em] text-muted uppercase">
                  {fact.label}
                </p>
                <p className="mt-1 text-sm font-medium">{fact.value}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </div>
  );
}

export function Principles() {
  return (
    <StaggerGroup className="grid gap-4 md:grid-cols-2">
      {principles.map((principle, index) => (
        <StaggerItem key={principle.title}>
          <SpotlightCard className="h-full p-6 md:p-7">
            <span className="font-mono text-[0.7rem] text-accent-text">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="relative mt-3 text-lg font-semibold tracking-tight">
              {principle.title}
            </h3>
            <p className="relative mt-2.5 text-sm leading-relaxed text-muted">{principle.body}</p>
          </SpotlightCard>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
