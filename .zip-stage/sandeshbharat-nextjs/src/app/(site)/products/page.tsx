import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/content/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowRight } from "@/components/ui/icons";
import { getOfferings } from "@/lib/queries";


export const metadata: Metadata = {
  title: "Products",
  description: "College, school, hospital, library, alumni, grievance and admission software by Sandesh Tech Soft.",
};

export default async function ProductsPage() {
  const products = await getOfferings("product");

  return (
    <>
      <PageHero
        crumbs={[{ label: "Products" }]}
        title="Software for institutions."
        lead="Ready-to-adapt modules for admissions, libraries, alumni, grievances, hospitals, colleges and schools."
      />
      <div className="container-x space-y-5 pb-8">
        {products.map((product, i) => (
          <Reveal key={product.id}>
            <Link href={`/products/${product.slug}`} className="group grid items-center gap-6 rounded-[2rem] border border-line bg-white p-4 transition-shadow duration-500 hover:shadow-[0_40px_70px_-45px_rgba(16,26,44,0.5)] md:grid-cols-2 md:gap-10">
              <div className={`overflow-hidden rounded-[1.4rem] bg-paper ${i % 2 ? "md:order-2" : ""}`}>
                {product.image && (
                  <Image src={product.image} alt="" width={1024} height={300} sizes="(max-width: 768px) 100vw, 600px" className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.06]" />
                )}
              </div>
              <div className="px-3 pb-3 md:p-4">
                <p className="text-sm font-semibold text-orange-deep">{product.groupName}</p>
                <h2 className="display mt-2 text-[clamp(1.7rem,2.8vw,2.4rem)] leading-[1.08]">{product.title}</h2>
                <p className="mt-3 text-ink-soft">{product.summary}</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-blue">
                  Explore the module <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
