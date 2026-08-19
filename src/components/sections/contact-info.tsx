"use client";

import { Check, Copy, Mail, MapPin, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { useState } from "react";
import { site } from "@/data/site";

export function ContactInfo() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard blocked — the mailto link below still works. */
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-line bg-surface p-6">
        <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">Email</p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="text-lg font-medium tracking-tight transition-colors hover:text-accent-text"
          >
            {site.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email address"
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3 py-1 text-xs text-muted transition-colors hover:border-accent hover:text-accent-text"
          >
            {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <InfoTile icon={<Phone className="size-4" />} label="Phone" value={site.phone} href={`tel:${site.phoneHref}`} />
        <InfoTile icon={<MapPin className="size-4" />} label="Location" value={site.location} />
      </div>

      <div className="rounded-2xl border border-line bg-surface p-6">
        <p className="font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">Elsewhere</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <SocialLink href={site.socials.github} icon={<GithubIcon className="size-[15px]" />} label="GitHub" />
          {site.socials.linkedin ? (
            <SocialLink
              href={site.socials.linkedin}
              icon={<LinkedinIcon className="size-[15px]" />}
              label="LinkedIn"
            />
          ) : null}
          <SocialLink href={`mailto:${site.email}`} icon={<Mail className="size-4" />} label="Email" />
        </div>
      </div>

      <div className="rounded-2xl border border-accent/25 bg-accent/[0.06] p-6">
        <p className="text-sm font-medium">Typical response time</p>
        <p className="mt-1.5 text-sm text-muted">
          Within 24 hours, Monday to Saturday. For anything urgent, a call or WhatsApp on the
          number above is fastest.
        </p>
      </div>
    </div>
  );
}

function InfoTile({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <span className="text-accent-text">{icon}</span>
      <p className="mt-3 font-mono text-[0.68rem] tracking-[0.16em] text-muted uppercase">
        {label}
      </p>
      <p className="mt-1 text-sm font-medium">{value}</p>
    </>
  );

  const className =
    "block h-full rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-strong";

  return href ? (
    <a href={href} className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  );
}

function SocialLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer noopener" : undefined}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-2 px-4 py-2 text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-text"
    >
      {icon}
      {label}
    </a>
  );
}
