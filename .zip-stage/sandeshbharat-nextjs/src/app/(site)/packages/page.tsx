import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight, Check } from "@/components/ui/icons";
import { getOfferings } from "@/lib/queries";


export const metadata: Metadata = {
  title: "Packages",
  description: "Affordable website development, web design, CMS and SEO packages.",
};

const features = [
  "HTML and CSS that pass W3C validation",
  "SEO-friendly structure for better ranking in search engines",
  "HTML and XML sitemaps for every site",
  "Table or table-less design",
  "Clear, clean coding",
];

export default async function PackagesPage() {
  const packages = await getOfferings("package");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Packages" }]}
        title="Packages that fit your budget."
        lead="Website packages tailored to local companies, small and medium enterprises, professionals and individuals."
      />

      <section className="container-x grid gap-12 border-t border-line py-14 lg:grid-cols-12">
        <Reveal className="space-y-5 text-lg leading-[1.8] text-ink-soft lg:col-span-6">
          <p>
            Our goal is to provide quality websites to our clients. We offer some of the most inexpensive and cost-effective
            website design packages and hosting services in India.
          </p>
          <p>
            Our packages include domain registration, hosting set up, logo design, custom layout design, landing page design,
            gallery integration and enquiry form set up. As a value addition, we submit every project to all the major search
            engines to provide more visibility.
          </p>
        </Reveal>
        <Reveal delay={0.1} className="rounded-[2rem] border border-line bg-white p-8 lg:col-span-6">
          <h2 className="display text-2xl">Every package includes</h2>
          <ul className="mt-4">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-4 border-t border-line py-3.5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange-soft text-orange-deep">
                  <Check className="h-3.5 w-3.5" />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="container-x grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {packages.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.08}>
            <Link href={`/packages/${item.slug}`} className="group flex h-full min-h-[20rem] flex-col rounded-[1.75rem] border border-line bg-white p-7 transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white">
              <span className="display text-xl text-orange">{`0${i + 1}`}</span>
              <h3 className="display mt-6 text-[1.8rem] leading-[1.08]">{item.title}</h3>
              <p className="mt-3 text-muted transition-colors group-hover:text-white/70">{item.summary}</p>
              <span className="mt-auto flex items-center gap-2 pt-6 font-semibold">
                View details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
              </span>
            </Link>
          </Reveal>
        ))}
      </section>

      <p className="container-x pt-6 text-ink-soft">
        All of our packages are reasonable and affordable. For more details,{" "}
        <Link href="/contact" className="font-semibold text-blue underline underline-offset-4">
          contact us
        </Link>
        .
      </p>
    </>
  );
}
