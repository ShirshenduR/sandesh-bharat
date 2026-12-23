import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitWords } from "@/components/motion/SplitWords";

type Props = {
  crumbs: { label: string; href?: string }[];
  title: string;
  lead?: string;
  children?: ReactNode;
};

export function PageHero({ crumbs, title, lead, children }: Props) {
  return (
    <header className="container-x pb-14 pt-[122px] md:pt-[156px]">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm text-muted">
          <li>
            <Link href="/" className="link-line">Home</Link>
          </li>
          {crumbs.map((crumb) => (
            <li key={crumb.label} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {crumb.href ? (
                <Link href={crumb.href} className="link-line">{crumb.label}</Link>
              ) : (
                <span aria-current="page" className="text-ink">{crumb.label}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className={children ? "lg:col-span-7" : "lg:col-span-11"}>
          <h1 className="display text-[clamp(2.7rem,6.4vw,5.8rem)] font-bold">
            <SplitWords key={title} text={title} />
          </h1>
          {lead && (
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft md:text-xl">{lead}</p>
            </Reveal>
          )}
        </div>
        {children && <div className="lg:col-span-5">{children}</div>}
      </div>
    </header>
  );
}
