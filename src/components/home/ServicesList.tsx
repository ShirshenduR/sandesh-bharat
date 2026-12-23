"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight } from "@/components/ui/icons";
import type { Offering } from "@/lib/types";

/** Editorial list with a preview that trails the cursor. */
export function ServicesList({ items }: { items: Offering[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 28 });
  const springY = useSpring(y, { stiffness: 240, damping: 28 });

  // Keeps the preview beside the cursor and never up over the section heading.
  const follow = (event: PointerEvent, jump = false) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const nextX = event.clientX - rect.left;
    const nextY = Math.max(95, event.clientY - rect.top);
    x.set(nextX);
    y.set(nextY);
    if (jump) {
      springX.jump(nextX);
      springY.jump(nextY);
    }
  };

  return (
    <div
      ref={ref}
      className="relative border-t border-line"
      onPointerMove={(event) => follow(event)}
      onPointerLeave={() => setActive(null)}
    >
      {items.map((item, i) => (
        <Link key={item.id} href={`/services/${item.slug}`} onPointerEnter={(event) => {
            follow(event, active === null);
            setActive(i);
          }} className="service-row">
          <span className="text-sm font-semibold tabular-nums opacity-60">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="display text-[clamp(1.7rem,3.4vw,3rem)]">{item.title}</h3>
          <p className="service-summary">{item.summary}</p>
          <span className="service-arrow">
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </Link>
      ))}

      <motion.div
        aria-hidden="true"
        className="service-preview"
        style={{ x: springX, y: springY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.8 : 1, rotate: active === null ? -6 : -3 }}
        transition={{ duration: 0.3 }}
      >
        {items.map((item, i) =>
          item.image ? (
            <Image
              key={item.id}
              src={item.image}
              alt=""
              fill
              sizes="320px"
              className={`object-cover object-top transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}
            />
          ) : null,
        )}
      </motion.div>
    </div>
  );
}
