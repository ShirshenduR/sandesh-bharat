import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Button } from "@/components/ui/Button";
import { ArrowRight, Mail, Phone } from "@/components/ui/icons";
import { getFeatured } from "@/lib/queries";
import { site } from "@/lib/site";
import type { Kind, Offering } from "@/lib/types";
import { Blocks } from "./Blocks";
import { PageHero } from "./PageHero";

const sections = {
  service: { label: "Services", href: "/services", action: "Start a project" },
  product: { label: "Products", href: "/products", action: "Request a demo" },
  package: { label: "Packages", href: "/packages", action: "Get a free quote" },
};

export async function OfferingDetail({ kind, offering, siblings }: { kind: Kind; offering: Offering; siblings: Offering[] }) {
  const section = sections[kind];
  const shot = (await getFeatured()).find((client) => client.image === offering.image);
  const index = siblings.findIndex((s) => s.id === offering.id);
  const next = siblings[(index + 1) % siblings.length];
  const related = siblings
    .filter((s) => s.id !== offering.id && (kind !== "service" || s.groupName === offering.groupName))
    .slice(0, 8);

  return (
    <>
      <PageHero
        crumbs={[{ label: section.label, href: section.href }, { label: offering.title }]}
        title={offering.title}
        lead={offering.summary}
      >
        {kind !== "product" && offering.image ? (
          <Reveal delay={0.2}>
            <BrowserFrame url={shot?.url}>
              <div className="relative aspect-[16/9]">
                <Image src={offering.image} alt={shot ? `Website of ${shot.name}` : "A website built by Sandesh Tech Soft"} fill sizes="(max-width: 1024px) 100vw, 500px" className="object-cover object-top" loading="eager" />
              </div>
            </BrowserFrame>
            <p className="mt-3 text-sm text-muted">From our portfolio of client work.</p>
          </Reveal>
        ) : undefined}
      </PageHero>

      {kind === "product" && offering.image && (
        <div className="container-x">
          <Reveal>
            <div className="overflow-hidden rounded-[2rem] border border-line bg-white">
              <Image src={offering.image} alt={`${offering.title} illustration`} width={1024} height={300} sizes="(max-width: 1240px) 100vw, 1240px" className="h-auto w-full" loading="eager" />
            </div>
          </Reveal>
        </div>
      )}

      <div className="container-x grid gap-14 py-16 lg:grid-cols-12">
        <article className="lg:col-span-8">
          <Blocks blocks={offering.blocks} />
        </article>
        <aside className="lg:col-span-4">
          <div className="rounded-[1.75rem] bg-blue-deep p-7 text-white lg:sticky lg:top-28">
            <p className="display text-[1.7rem] leading-tight">{kind === "product" ? "See it working for your institution." : "Talk to our team."}</p>
            <p className="mt-3 text-white/75">Tell us about your requirements and we will suggest the right approach.</p>
            <Button href={`/contact?interest=${encodeURIComponent(offering.title)}`} variant="light" className="mt-6">
              {section.action}
            </Button>
            <div className="mt-7 space-y-3 border-t border-white/15 pt-5 text-sm">
              <a href={site.phoneHref} className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-orange" /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-orange" /> {site.email}
              </a>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="container-x pt-6">
          <p className="eyebrow">More {kind === "service" ? `in ${offering.groupName}` : section.label.toLowerCase()}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.id}>
                <Link href={`${section.href}/${item.slug}`} className="group flex h-full items-center justify-between gap-3 rounded-2xl border border-line bg-white px-5 py-4 font-medium transition-colors hover:border-ink">
                  {item.title}
                  <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="container-x pt-16">
        <Link href={`${section.href}/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-line py-10">
          <span>
            <span className="block text-sm text-muted">Next</span>
            <span className="display mt-2 block text-[clamp(1.9rem,5vw,4rem)] transition-colors group-hover:text-blue">{next.title}</span>
          </span>
          <span className="round-btn shrink-0 group-hover:bg-ink group-hover:text-white">
            <ArrowRight />
          </span>
        </Link>
      </section>
    </>
  );
}
