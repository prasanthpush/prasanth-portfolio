import { ArrowLink } from "@/components/ui/arrow-link";
import { Section, SectionHeading } from "@/components/ui/section";
import { AboutIntro } from "@/components/sections/about";
import { ExperienceTimeline } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/projects";
import { SkillsGrid } from "@/components/sections/skills";
import { Stats } from "@/components/sections/stats";
import { TechMarquee } from "@/components/sections/tech-marquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <Stats />

      <Section id="about" tone="soft">
        <SectionHeading
          eyebrow="About"
          title="Six years of turning designs into"
          accent="working software"
          description="I work across the whole stack — the interface people touch and the systems behind it — with a bias toward code that stays readable long after launch."
        />
        <div className="mt-12">
          <AboutIntro />
        </div>
        <div className="mt-10">
          <ArrowLink href="/about">More about how I work</ArrowLink>
        </div>
      </Section>

      <Section id="skills">
        <SectionHeading
          eyebrow="Skills"
          title="A stack I can take"
          accent="end to end"
          description="From Figma handoff to a deployed, indexed, fast production site — with the database, API and admin panel in between."
        />
        <div className="mt-12">
          <SkillsGrid />
        </div>
        <div className="mt-10">
          <ArrowLink href="/skills">See proficiency breakdown</ArrowLink>
        </div>
      </Section>

      <Section id="projects" tone="soft">
        <SectionHeading
          eyebrow="Selected work"
          title="Products, stores and platforms"
          accent="in production"
          description="A slice of the 30+ sites and applications I've built — most of them still live and maintained today."
        />
        <FeaturedProjects />
        <div className="mt-10">
          <ArrowLink href="/projects">Browse the full archive</ArrowLink>
        </div>
      </Section>

      <Section id="experience">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've been"
          accent="building"
          description="Three product companies, one consistent thread: shipping client work end to end and keeping it healthy afterwards."
        />
        <ExperienceTimeline compact />
        <div className="mt-10">
          <ArrowLink href="/experience">Full experience & education</ArrowLink>
        </div>
      </Section>
    </>
  );
}
