import clsx, { type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

// One curve for every entrance; power3.inOut only for wipes.
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

// The duration set. Nothing on the page uses a fifth value.
export const DUR = { fast: 0.5, base: 0.9, slow: 1.2, wipe: 1.1 } as const;
