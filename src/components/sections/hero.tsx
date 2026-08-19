"use client";

import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import { GithubIcon } from "@/components/ui/brand-icons";
import { motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { Magnetic } from "@/components/ui/magnetic";
import { site } from "@/data/site";
import { CodeCard } from "./code-card";
import { TypeRotator } from "./type-rotator";

const headline = ["I", "build", "fast,", "pixel-perfect"];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-noise relative isolate overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
      {/* Ambient background: blueprint grid + two slow-drifting glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000,transparent)]" />
        <div className="animate-drift absolute -top-24 -left-24 size-[34rem] rounded-full bg-[var(--glow-1)] blur-[110px]" />
        <div className="animate-drift absolute -top-10 right-0 size-[28rem] rounded-full bg-[var(--glow-2)] blur-[110px] [animation-delay:-8s]" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="min-w-0">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pr-4 pl-2 backdrop-blur"
            >
              <span className="relative grid size-5 place-items-center">
                <span className="absolute size-2 rounded-full bg-emerald-500" />
                <span className="animate-pulse-ring absolute size-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-muted">{site.availability}</span>
            </motion.div>

            <h1 className="mt-6 text-[2.65rem] leading-[1.03] font-semibold tracking-[-0.03em] sm:text-6xl lg:text-[4.2rem]">
              {headline.map((word, index) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: reduce ? 0 : 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * index, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="mr-[0.24em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
              <motion.span
                initial={{ opacity: 0, y: reduce ? 0 : 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.36, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif font-normal italic text-gradient"
              >
                web products
              </motion.span>
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-accent"
              >
                .
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="mt-4 font-mono text-sm text-muted sm:text-base"
            >
              <span className="text-accent-text">{"> "}</span>
              <TypeRotator items={site.rotatingRoles} />
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.58, duration: 0.7 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
            >
              {site.summary}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.68, duration: 0.7 }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <Link
                  href="/projects"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-7 font-medium text-white shadow-[0_14px_40px_-14px_var(--accent)] transition-[filter,transform] duration-300 hover:brightness-110 active:scale-95"
                >
                  View my work
                  <ArrowUpRight className="size-4" />
                </Link>
              </Magnetic>
              <a
                href={site.resumePath}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-surface px-7 font-medium transition-colors hover:border-accent hover:text-accent-text"
              >
                <Download className="size-4" />
                Download résumé
              </a>
              <a
                href={site.socials.github}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="GitHub profile"
                className="grid size-12 place-items-center rounded-full border border-line-strong bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent-text"
              >
                <GithubIcon className="size-[17px]" />
              </a>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85, duration: 0.7 }}
              className="mt-7 flex items-center gap-2 text-sm text-muted"
            >
              <MapPin className="size-4 text-accent-text" />
              {site.location}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex min-w-0 justify-center lg:justify-end"
          >
            <div className="animate-float w-full max-w-md min-w-0">
              <CodeCard />
            </div>
          </motion.div>
        </div>

        <motion.a
          href="#stack"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 hidden items-center gap-2 font-mono text-[0.7rem] tracking-[0.2em] text-muted uppercase transition-colors hover:text-accent-text md:inline-flex"
        >
          <ArrowDown className="size-3.5 animate-bounce" />
          Scroll
        </motion.a>
      </div>
    </section>
  );
}
