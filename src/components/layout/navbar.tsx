"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the drawer when the route changes — adjusting state during render
  // rather than in an effect avoids a second paint with the menu still open.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  // Lock the page behind the drawer while it is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "py-2.5" : "py-4",
        )}
      >
        <div className="container-page">
          <nav
            className={cn(
              "flex items-center justify-between rounded-full border px-3 py-2 transition-all duration-500",
              scrolled
                ? "glass border-line shadow-card"
                : "border-transparent bg-transparent",
            )}
          >
            <Link href="/" className="group flex items-center gap-2.5 pl-1.5" aria-label="Home">
              <span className="relative grid size-9 place-items-center rounded-xl bg-accent font-mono text-[0.8rem] font-bold text-white">
                {site.initials}
                <span className="absolute inset-0 rounded-xl bg-accent opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-70" />
              </span>
              <span className="hidden text-sm font-semibold tracking-tight lg:block">
                {site.name}
              </span>
            </Link>

            <ul className="hidden items-center gap-0.5 md:flex">
              {navLinks.map((link) => {
                const active =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <li key={link.href} className="relative">
                    <Link
                      href={link.href}
                      className={cn(
                        "relative z-10 block rounded-full px-3 py-1.5 text-sm transition-colors duration-200 lg:px-3.5",
                        active ? "text-ink" : "text-muted hover:text-ink",
                      )}
                    >
                      {link.label}
                    </Link>
                    {active ? (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-surface-2 ring-1 ring-line"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href={site.resumePath}
                download
                className="hidden h-10 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-medium text-white transition-transform duration-200 hover:brightness-110 active:scale-95 sm:inline-flex"
              >
                Resume
                <ArrowUpRight className="size-4" />
              </a>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="grid size-10 place-items-center rounded-full border border-line bg-surface md:hidden"
              >
                {open ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="container-page flex h-full flex-col justify-center gap-1 pb-16">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * index + 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={link.href}
                    className="flex items-baseline gap-4 border-b border-line py-4 text-3xl font-semibold tracking-tight"
                  >
                    <span className="font-mono text-xs text-accent-text">
                      0{index + 1}
                    </span>
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.a
                href={site.resumePath}
                download
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.44, duration: 0.45 }}
                className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent text-base font-medium text-white"
              >
                Download résumé
                <ArrowUpRight className="size-4" />
              </motion.a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
