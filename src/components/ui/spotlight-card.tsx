"use client";

import type { PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Card whose surface catches a soft light that follows the cursor.
 * Driven by CSS custom properties, so pointer movement never re-renders React.
 */
export function SpotlightCard({
  children,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "li";
}) {
  function handleMove(event: PointerEvent<HTMLElement>) {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    node.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <Tag
      onPointerMove={handleMove}
      className={cn(
        "group/spot relative overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300",
        "before:pointer-events-none before:absolute before:inset-0 before:opacity-0 before:transition-opacity before:duration-300",
        "before:bg-[radial-gradient(340px_circle_at_var(--mx)_var(--my),var(--glow-1),transparent_70%)]",
        "hover:border-line-strong hover:before:opacity-100",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
