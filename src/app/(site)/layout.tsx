import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Preloader } from "@/components/layout/Preloader";
import { RouteProgress } from "@/components/layout/RouteProgress";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only z-[120] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Preloader />
      <SmoothScroll>
        <RouteProgress />
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </SmoothScroll>
    </>
  );
}
