"use client";

import { AnimatePresence, motion, useScroll, useTransform, type PanInfo } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import type { Featured } from "@/lib/types";

/** Featured client websites: swipeable, auto-advancing carousel. */
export function Showcase({ items }: { items: Featured[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  const total = items.length;
  if (!total) return null;
  const current = items[index % total];
  const go = (step: number) => setIndex((i) => (i + step + total) % total);
  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    if (info.offset.x < -50) go(1);
    else if (info.offset.x > 50) go(-1);
  };

  return (
    <div
      ref={ref}
      className="relative mt-14 pb-16 md:mt-20"
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured client websites"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <motion.div style={{ scale }} className="showcase-stage" onPanEnd={onPanEnd}>
        {items.map((item, i) => {
          let offset = i - index;
          if (offset > total / 2) offset -= total;
          if (offset < -total / 2) offset += total;
          if (Math.abs(offset) > 2) return null;
          const isActive = offset === 0;
          return (
            <motion.div
              key={item.id}
              className="showcase-card"
              initial={false}
              animate={{
                x: `${offset * 64}%`,
                scale: 1 - Math.abs(offset) * 0.17,
                opacity: Math.abs(offset) === 2 ? 0 : isActive ? 1 : 0.5,
              }}
              transition={{ type: "spring", stiffness: 110, damping: 21 }}
              style={{ zIndex: 5 - Math.abs(offset), cursor: isActive ? "grab" : "pointer" }}
              onClick={() => !isActive && setIndex(i)}
              aria-hidden={!isActive}
            >
              <BrowserFrame url={item.url}>
                <div className="relative aspect-[16/9]">
                  <Image
                    src={item.image}
                    alt={`Website of ${item.name}`}
                    fill
                    sizes="(max-width: 1240px) 82vw, 960px"
                    className="pointer-events-none object-cover object-top"
                    loading={i < 2 || i === total - 1 ? "eager" : "lazy"}
                    draggable={false}
                  />
                </div>
              </BrowserFrame>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="container-x mt-7 grid gap-5 md:grid-cols-[9rem_1fr_auto] md:items-center">
        <p className="display hidden text-5xl tabular-nums md:block">
          {String(index + 1).padStart(2, "0")}
          <span className="ml-1 text-base font-medium text-muted">/ {total}</span>
        </p>
        <div className="min-h-[4.75rem] md:border-l md:border-line md:pl-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <p className="display text-[1.7rem] leading-tight">{current.name}</p>
              <p className="mt-1 max-w-2xl text-sm text-muted">{current.subtitle}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex items-center gap-2">
          {current.url && (
            <a href={current.url} target="_blank" rel="noreferrer" className="link-line mr-auto flex items-center gap-1.5 font-semibold md:mr-4">
              Visit website <ArrowUpRight />
            </a>
          )}
          <button type="button" onClick={() => go(-1)} className="round-btn" aria-label="Previous website">
            <ArrowLeft />
          </button>
          <button type="button" onClick={() => go(1)} className="round-btn" aria-label="Next website">
            <ArrowRight />
          </button>
        </div>
      </div>

      <div className="container-x mt-6">
        <div className="h-px bg-line">
          <span
            key={index}
            className="showcase-progress"
            style={{ animationPlayState: paused ? "paused" : "running" }}
            onAnimationEnd={() => go(1)}
          />
        </div>
      </div>
    </div>
  );
}
