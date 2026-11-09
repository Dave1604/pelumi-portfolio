"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { EASE_OUT, DUR } from "@/lib/utils";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  amount?: number;
};

// Headlines rise out of a mask, never fade. The outer div clips, the inner
// one travels from below the clip to rest. The wrapper is what gets observed:
// the clipped child has no visible area until it has already moved.
export function Rise({ children, delay = 0, className, amount = 0.4 }: Props) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount });
  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div
        initial={false}
        animate={{ y: reduced || inView ? 0 : "110%" }}
        transition={{ duration: DUR.slow, ease: EASE_OUT, delay }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// Body copy and rows: a short settle. Opacity is allowed here because it is
// never the headline.
export function Reveal({ children, delay = 0, className, amount = 0.25 }: Props) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduced ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: DUR.base, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
