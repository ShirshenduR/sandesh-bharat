"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "@/components/brand/LogoMark";

/** Loading indicator for page-to-page navigation. */
export function RouteProgress() {
  const pathname = usePathname();
  const [from, setFrom] = useState<string | null>(null);

  if (from !== null && from !== pathname) setFrom(null);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest?.("a");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      setFrom(window.location.pathname);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (from === null) return;
    const timer = window.setTimeout(() => setFrom(null), 8000);
    return () => window.clearTimeout(timer);
  }, [from]);

  return (
    <AnimatePresence>
      {from !== null && (
        <motion.div
          key="route"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none fixed inset-0 z-[80]"
          role="status"
          aria-label="Loading page"
        >
          <motion.div
            className="absolute left-0 top-0 h-[3px] bg-orange"
            initial={{ width: "0%" }}
            animate={{ width: "85%" }}
            transition={{ duration: 3, ease: "easeOut" }}
          />
          <div className="route-badge">
            <LogoMark className="h-7 w-7" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
