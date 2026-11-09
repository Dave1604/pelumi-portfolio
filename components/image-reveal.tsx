"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { DUR, EASE_IN_OUT, EASE_OUT } from "@/lib/utils";

// Clip-path wipe from the left with the image settling from a slight zoom.
export function ImageReveal({ src, alt }: { src: string; alt: string }) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const shown = reduced || inView;
  return (
    <div ref={ref}>
      <motion.div
        initial={false}
        animate={{ clipPath: shown ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
        transition={{ duration: DUR.wipe, ease: EASE_IN_OUT }}
        className="overflow-hidden border border-rule"
      >
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          initial={false}
          animate={{ scale: shown ? 1 : 1.2 }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
          className="block w-full"
        />
      </motion.div>
    </div>
  );
}
