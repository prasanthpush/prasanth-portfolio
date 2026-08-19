"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function TypeRotator({
  items,
  interval = 2800,
}: {
  items: readonly string[];
  interval?: number;
}) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % items.length), interval);
    return () => window.clearInterval(id);
  }, [items.length, interval, reduce]);

  // The longest item is rendered invisibly to reserve width, so the line
  // never reflows — and the two animating labels overlap rather than
  // leaving the slot empty mid-swap.
  const longest = items.reduce((a, b) => (b.length > a.length ? b : a), items[0]);

  return (
    <span className="relative inline-block h-[1.6em] overflow-hidden align-bottom">
      <span aria-hidden className="invisible whitespace-nowrap">
        {longest}
      </span>
      <AnimatePresence initial={false}>
        <motion.span
          key={items[index]}
          initial={{ y: "110%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-110%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-x-0 top-0 whitespace-nowrap"
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
