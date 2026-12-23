"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SplitWords } from "@/components/motion/SplitWords";
import { Button } from "@/components/ui/Button";
import { ease } from "@/lib/ease";
import { useIntroDone } from "@/lib/intro";
import type { Featured } from "@/lib/types";
import { Showcase } from "./Showcase";

export function Hero({ featured }: { featured: Featured[] }) {
  const ready = useIntroDone();
  const fade = (delay: number) => ({
    initial: { opacity: 0, y: 22 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section className="relative overflow-hidden pt-[118px] md:pt-[150px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_30%,transparent_75%)]">
        <div className="container-x grid h-full grid-cols-4">
          <span className="border-l border-ink/[0.06]" />
          <span className="border-l border-ink/[0.06]" />
          <span className="border-l border-ink/[0.06]" />
          <span className="border-x border-ink/[0.06]" />
        </div>
      </div>

      <div className="container-x relative">
        <motion.p className="eyebrow" {...fade(0)}>
          Web &amp; software company in Gorakhpur · 18+ years
        </motion.p>

        <h1 className="display mt-6 text-[clamp(2.65rem,10.2vw,9.4rem)] font-bold leading-[0.93]">
          <span className="block">
            <SplitWords text="Where great" /> <InlinePeek images={featured.slice(0, 8).map((f) => f.image)} />
          </span>
          <span className="block">
            <SplitWords text="brands begin." delay={0.18} />
          </span>
        </h1>

        <div className="mt-9 grid gap-8 md:grid-cols-12 md:items-end">
          <motion.p className="max-w-[35rem] text-lg leading-relaxed text-ink-soft md:col-span-7" {...fade(0.35)}>
            Better digital experiences from a team that builds websites and software for universities, temples, hospitals,
            schools and businesses across Uttar Pradesh.
          </motion.p>
          <motion.div className="flex flex-wrap items-center gap-x-7 gap-y-4 md:col-span-5 md:justify-end" {...fade(0.45)}>
            <Button href="/contact">Start a project</Button>
            <Link href="/portfolio" className="link-line font-semibold">
              See our work
            </Link>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1.2, delay: 0.5, ease }}
      >
        <Showcase items={featured} />
      </motion.div>
    </section>
  );
}

/** A small window into client work, set inside the headline. */
function InlinePeek({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % images.length), 2400);
    return () => window.clearInterval(timer);
  }, [images.length]);

  if (!images.length) return null;

  return (
    <span aria-hidden="true" className="inline-peek">
      <AnimatePresence initial={false}>
        <motion.img
          key={images[index]}
          src={images[index]}
          alt=""
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        />
      </AnimatePresence>
    </span>
  );
}
