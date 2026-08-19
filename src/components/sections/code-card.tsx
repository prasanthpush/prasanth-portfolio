"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent } from "react";

/**
 * The "about me" object rendered as a source file — a small, honest way to
 * show the stack instead of describing it.
 */
export function CodeCard() {
  const reduce = useReducedMotion();
  const rotateX = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 180, damping: 20 });
  const transform = useMotionTemplate`perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 12);
    rotateX.set(-py * 12);
  }

  function reset() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={reset}
      style={reduce ? undefined : { transform }}
      className="relative w-full max-w-md min-w-0 rounded-2xl border border-line bg-surface shadow-card"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-accent/25 via-transparent to-accent-2/20 opacity-60"
      />
      <div className="relative flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="size-3 rounded-full bg-[#ff5f57]" />
        <span className="size-3 rounded-full bg-[#febc2e]" />
        <span className="size-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 font-mono text-[0.7rem] text-muted">prasanth.ts</span>
      </div>
      <pre className="relative overflow-x-auto p-5 font-mono text-[0.78rem] leading-relaxed sm:text-[0.82rem]">
        <code>
          <Line n={1}>
            <K>const</K> <V>prasanth</V>: <T>Developer</T> = {"{"}
          </Line>
          <Line n={2} indent>
            <P>role</P>: <S>&quot;Full-Stack Web Developer&quot;</S>,
          </Line>
          <Line n={3} indent>
            <P>experience</P>: <N>5</N>, <C>{"// years"}</C>
          </Line>
          <Line n={4} indent>
            <P>stack</P>: [<S>&quot;React&quot;</S>, <S>&quot;Next.js&quot;</S>, <S>&quot;Laravel&quot;</S>],
          </Line>
          <Line n={5} indent>
            <P>alsoFluentIn</P>: [<S>&quot;WordPress&quot;</S>, <S>&quot;WooCommerce&quot;</S>],
          </Line>
          <Line n={6} indent>
            <P>designToCode</P>: <K>true</K>, <C>{"// Figma, XD, PSD"}</C>
          </Line>
          <Line n={7} indent>
            <P>basedIn</P>: <S>&quot;Tirunelveli, India&quot;</S>,
          </Line>
          <Line n={8} indent>
            <P>availableForWork</P>: <K>true</K>,
          </Line>
          <Line n={9}>{"};"}</Line>
        </code>
      </pre>
    </motion.div>
  );
}

function Line({ n, indent, children }: { n: number; indent?: boolean; children: React.ReactNode }) {
  return (
    <span className="grid grid-cols-[1.6rem_1fr] gap-3">
      <span className="select-none text-right text-muted/45">{n}</span>
      <span className={indent ? "pl-4" : undefined}>{children}</span>
    </span>
  );
}

const K = ({ children }: { children: React.ReactNode }) => (
  <span className="text-violet-500 dark:text-violet-400">{children}</span>
);
const V = ({ children }: { children: React.ReactNode }) => (
  <span className="text-sky-600 dark:text-sky-400">{children}</span>
);
const T = ({ children }: { children: React.ReactNode }) => (
  <span className="text-emerald-600 dark:text-emerald-400">{children}</span>
);
const P = ({ children }: { children: React.ReactNode }) => (
  <span className="text-ink/80">{children}</span>
);
const S = ({ children }: { children: React.ReactNode }) => (
  <span className="text-accent-text">{children}</span>
);
const N = ({ children }: { children: React.ReactNode }) => (
  <span className="text-amber-600 dark:text-amber-400">{children}</span>
);
const C = ({ children }: { children: React.ReactNode }) => (
  <span className="text-muted/60 italic">{children}</span>
);
