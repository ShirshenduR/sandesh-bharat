"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ease } from "@/lib/ease";

const reel = Array.from({ length: 20 }, (_, n) => n % 10);

/** Rolling-digit counter. */
export function Odometer({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const formatted = value.toLocaleString("en-IN");

  return (
    <span ref={ref} className="inline-flex leading-none tabular-nums">
      <span className="sr-only">{formatted}</span>
      {formatted.split("").map((char, i) =>
        /\d/.test(char) ? (
          <span key={i} aria-hidden="true" className="inline-block h-[1em] overflow-hidden">
            <motion.span
              className="flex flex-col"
              initial={{ y: "0em" }}
              animate={{ y: inView ? `-${10 + Number(char)}em` : "0em" }}
              transition={{ duration: 1.6 + i * 0.18, ease }}
            >
              {reel.map((n, index) => (
                <span key={index} className="block h-[1em] leading-none">
                  {n}
                </span>
              ))}
            </motion.span>
          </span>
        ) : (
          <span key={i} aria-hidden="true">
            {char}
          </span>
        ),
      )}
    </span>
  );
}
