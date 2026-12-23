import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowUpRight } from "@/components/ui/icons";
import { getOfferings } from "@/lib/queries";


export const metadata: Metadata = {
  title: "Services",
  description: "Web development, .NET applications, web design and online marketing services in Gorakhpur.",
};

export default async function ServicesPage() {
  const services = await getOfferings("service");
  const groups = [...new Set(services.map((s) => s.groupName))].map((name) => ({
    name,
    items: services.filter((s) => s.groupName === name),
  }));

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services" }]}
        title="Services"
        lead="Development, .NET, design and marketing: everything it takes to build an online presence and keep it working."
      />
      {groups.map((group) => (
        <section key={group.name} className="container-x grid gap-8 border-t border-line py-14 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <h2 className="display text-4xl lg:sticky lg:top-28">{group.name}</h2>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-9">
            {group.items.map((item, i) => (
              <Reveal as="li" key={item.id} delay={(i % 2) * 0.08}>
                <Link href={`/services/${item.slug}`} className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-white p-7 transition-colors duration-300 hover:border-blue-deep hover:bg-blue-deep hover:text-white">
                  <span className="flex items-start justify-between gap-4">
                    <h3 className="display text-[1.6rem] leading-tight">{item.title}</h3>
                    <span className="round-btn shrink-0 text-ink group-hover:rotate-45">
                      <ArrowUpRight />
                    </span>
                  </span>
                  <p className="mt-3 text-muted transition-colors group-hover:text-white/75">{item.summary}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
