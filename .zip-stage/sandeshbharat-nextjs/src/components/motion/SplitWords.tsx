"use client";

import { motion } from "motion/react";
import { Fragment } from "react";
import { ease } from "@/lib/ease";
import { useIntroDone } from "@/lib/intro";

/** Masked word-by-word reveal for headlines. */
export function SplitWords({ text, delay = 0, trigger = "intro" }: { text: string; delay?: number; trigger?: "intro" | "view" }) {
  const ready = useIntroDone();
  const words = text.split(" ");
  const state =
    trigger === "view"
      ? { whileInView: "show", viewport: { once: true, amount: 0.5 } }
      : { animate: ready ? "show" : "hidden" };

  return (
    <motion.span initial="hidden" {...state}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span aria-hidden="true" className="split-mask">
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: "115%" },
                show: { y: "0%", transition: { duration: 1, delay: delay + i * 0.07, ease } },
              }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </motion.span>
  );
}
