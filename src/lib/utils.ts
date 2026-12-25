export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
export function cn(...args: ClassValue[]) {
  return twMerge(clsx(args));
}
