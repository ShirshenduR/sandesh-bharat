import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferingDetail } from "@/components/content/OfferingDetail";
import { getOfferings } from "@/lib/queries";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getOfferings("product")).map((offering) => ({ slug: offering.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const offering = (await getOfferings("product")).find((o) => o.slug === slug);
  return offering ? { title: offering.title, description: offering.summary } : { title: "Page not found" };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const all = await getOfferings("product");
  const offering = all.find((o) => o.slug === slug);
  if (!offering) notFound();
  return <OfferingDetail kind="product" offering={offering} siblings={all} />;
}
