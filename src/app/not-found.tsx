import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-noise relative isolate flex min-h-[70vh] items-center overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000,transparent)]" />
        <div className="absolute top-1/4 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-[var(--glow-1)] blur-[110px]" />
      </div>
      <div className="container-page text-center">
        <p className="font-mono text-[0.7rem] tracking-[0.22em] text-accent-text uppercase">
          Error 404
        </p>
        <h1 className="mt-4 text-6xl font-semibold tracking-tight md:text-8xl">
          Page <span className="font-serif font-normal italic text-gradient">not found</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-muted">
          That link doesn&apos;t point anywhere. It may have moved, or never existed.
        </p>
        <Link
          href="/"
          className="mt-9 inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 font-medium text-white transition-[filter] hover:brightness-110"
        >
          <ArrowLeft className="size-4" />
          Back home
        </Link>
      </div>
    </section>
  );
}
