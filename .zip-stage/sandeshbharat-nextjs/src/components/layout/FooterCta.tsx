"use client";

import { usePathname } from "next/navigation";
import { SplitWords } from "@/components/motion/SplitWords";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function FooterCta() {
  const pathname = usePathname();
  // The home and contact pages already end with the enquiry form.
  if (pathname === "/" || pathname === "/contact") return null;

  return (
    <div className="flex flex-col gap-8 border-b border-line pb-16 lg:flex-row lg:items-end lg:justify-between">
      <h2 className="display text-[clamp(2.6rem,6vw,5.4rem)]">
        <span className="block">
          <SplitWords key={pathname} text="Have a project in mind?" trigger="view" />
        </span>
        <span className="block text-blue">Let&rsquo;s talk.</span>
      </h2>
      <div className="flex flex-col items-start gap-4">
        <Button href="/contact">Start a project</Button>
        <a href={site.phoneHref} className="link-line font-medium text-ink-soft">
          or call {site.phone}
        </a>
      </div>
    </div>
  );
}
