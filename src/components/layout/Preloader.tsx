"use client";

import { useEffect, useState } from "react";
import { LOGO } from "@/components/brand/logo-paths";
import { markIntroDone } from "@/lib/intro";

/**
 * First-load screen. The drawing, counter and bar are pure CSS so they start
 * on first paint; JavaScript only decides when to lift the curtain.
 */
export function Preloader() {
  const [phase, setPhase] = useState<"loading" | "leaving" | "gone">("loading");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const painted = performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? performance.now();
    const wait = Math.max(0, painted + (reduced ? 200 : 1900) - performance.now());
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      root.style.overflow = "";
      setPhase("leaving");
      markIntroDone();
    }, wait);
    return () => {
      window.clearTimeout(timer);
      root.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = window.setTimeout(() => setPhase("gone"), 1100);
    return () => window.clearTimeout(timer);
  }, [phase]);

  if (phase === "gone") return null;

  return (
    <div className={`preloader${phase === "leaving" ? " is-leaving" : ""}`} aria-hidden="true">
      <div className="flex flex-col items-center">
        <svg viewBox={LOGO.viewBox} className="preloader-mark">
          <path className="pre-blue" d={LOGO.blueLeft} pathLength={1} />
          <path className="pre-blue pre-second" d={LOGO.blueRight} pathLength={1} />
          <path className="pre-orange" d={LOGO.orangeArc} pathLength={1} />
        </svg>
        <p className="preloader-word display">
          {"Sandesh Tech Soft".split("").map((char, i) => (
            <span key={i} style={{ animationDelay: `${0.45 + i * 0.035}s` }}>
              {char === " " ? "\u00a0" : char}
            </span>
          ))}
        </p>
        <div className="preloader-bar">
          <span />
        </div>
      </div>
      <div className="preloader-count display" />
    </div>
  );
}
