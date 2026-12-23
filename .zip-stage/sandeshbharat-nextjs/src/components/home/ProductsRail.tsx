"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/ui/icons";
import type { Offering } from "@/lib/types";

/** Vertical scroll drives a horizontal product rail on larger screens. */
export function ProductsRail({ items }: { items: Offering[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 900px) and (min-height: 680px) and (prefers-reduced-motion: no-preference)");
    const measure = () => {
      setPinned(query.matches);
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (track && viewport) setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
    };
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    if (viewportRef.current) observer.observe(viewportRef.current);
    query.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      query.removeEventListener("change", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section ref={sectionRef} className="relative border-y border-line bg-sand" style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-20"}>
        <div className="container-x flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow">Products &amp; specialities</p>
            <h2 className="display mt-4 text-[clamp(2.2rem,4.4vw,3.9rem)]">Software for institutions.</h2>
          </div>
          <p className="max-w-md text-ink-soft">
            Market leaders adopt a continuous, improvement-based quality policy. A never-ending pursuit of superior quality is
            one of the key elements of our success.
          </p>
        </div>

        <div ref={viewportRef} className={`mt-10 ${pinned ? "overflow-hidden" : "snap-x overflow-x-auto pb-4"}`}>
          <motion.div
            ref={trackRef}
            className="flex w-max gap-5 px-[max(1.25rem,calc((100vw-1240px)/2))] md:px-[max(2rem,calc((100vw-1240px)/2))]"
            style={{ x: pinned ? x : 0 }}
          >
            {items.map((item, i) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group flex w-[min(440px,82vw)] shrink-0 snap-start flex-col rounded-[1.75rem] border border-line bg-white p-3 transition-shadow duration-500 hover:shadow-[0_30px_60px_-35px_rgba(16,26,44,0.45)]"
              >
                <div className="overflow-hidden rounded-[1.2rem] bg-paper">
                  {item.image && (
                    <Image src={item.image} alt="" width={1024} height={300} sizes="440px" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.07]" />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-4 pt-5">
                  <p className="text-sm font-medium text-muted">
                    {String(i + 1).padStart(2, "0")} &middot; {item.groupName}
                  </p>
                  <h3 className="display mt-3 text-[1.75rem]">{item.title}</h3>
                  <p className="mt-3 text-ink-soft">{item.summary}</p>
                  <span className="mt-auto flex items-center gap-2 pt-5 font-semibold text-blue">
                    Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>
        </div>

        {pinned && (
          <div className="container-x mt-8">
            <div className="h-0.5 bg-line">
              <motion.div className="h-full origin-left bg-orange" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
