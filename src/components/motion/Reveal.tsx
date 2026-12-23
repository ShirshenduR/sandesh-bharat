"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { ease } from "@/lib/ease";

type Props = { children: ReactNode; className?: string; delay?: number; y?: number; as?: "div" | "li" };

export function Reveal({ children, className, delay = 0, y = 32, as = "div" }: Props) {
  const props = {
    className,
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: 0.85, delay, ease },
  };
  return as === "li" ? <motion.li {...props}>{children}</motion.li> : <motion.div {...props}>{children}</motion.div>;
}
