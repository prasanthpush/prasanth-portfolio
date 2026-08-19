import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import Link from "next/link";
import { Magnetic } from "@/components/ui/magnetic";
import { Reveal } from "@/components/ui/reveal";
import { navLinks, site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-soft">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[var(--glow-1)] blur-[100px]"
      />

      <div className="container-page relative">
        <div className="border-b border-line py-20 text-center md:py-28">
          <Reveal>
            <span className="font-mono text-[0.7rem] uppercase tracking-[0.22em] text-accent-text">
              {site.availability}
            </span>
            <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
              Let&apos;s build something{" "}
              <span className="font-serif font-normal italic text-gradient">worth shipping</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted">
              Have a product, a store or a redesign in mind? I reply to every message.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <Link
                  href="/contact"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 font-medium text-white shadow-[0_14px_40px_-14px_var(--accent)] transition-[filter,transform] duration-300 hover:brightness-110 active:scale-95"
                >
                  Start a conversation
                  <ArrowUpRight className="size-4" />
                </Link>
              </Magnetic>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-surface px-7 font-medium transition-colors hover:border-accent hover:text-accent-text"
              >
                <Mail className="size-4" />
                {site.email}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-accent font-mono text-[0.8rem] font-bold text-white">
                {site.initials}
              </span>
              <span className="text-sm font-semibold tracking-tight">{site.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {site.role} building eCommerce platforms, custom CMS products and marketing sites
              with Laravel, React and Next.js.
            </p>
            <div className="mt-5 flex gap-2">
              <SocialIcon href={site.socials.github} label="GitHub">
                <GithubIcon className="size-[17px]" />
              </SocialIcon>
              {site.socials.linkedin ? (
                <SocialIcon href={site.socials.linkedin} label="LinkedIn">
                  <LinkedinIcon className="size-[17px]" />
                </SocialIcon>
              ) : null}
              <SocialIcon href={`mailto:${site.email}`} label="Email">
                <Mail className="size-[18px]" />
              </SocialIcon>
            </div>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-accent-text"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-mono text-[0.7rem] uppercase tracking-[0.2em] text-muted">
              Reach me
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-accent-text" />
                {site.location}
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-text" />
                <a href={`tel:${site.phoneHref}`} className="transition-colors hover:text-accent-text">
                  {site.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-text" />
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-accent-text">
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-6 text-xs text-muted sm:flex-row">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with Next.js · TypeScript · Tailwind CSS · deployed on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      className="grid size-10 place-items-center rounded-full border border-line bg-surface text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-text"
    >
      {children}
    </a>
  );
}
