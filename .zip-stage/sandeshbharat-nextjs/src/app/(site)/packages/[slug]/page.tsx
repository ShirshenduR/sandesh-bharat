import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { OfferingDetail } from "@/components/content/OfferingDetail";
import { getOfferings } from "@/lib/queries";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getOfferings("package")).map((offering) => ({ slug: offering.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const offering = (await getOfferings("package")).find((o) => o.slug === slug);
  return offering ? { title: offering.title, description: offering.summary } : { title: "Page not found" };
}

export default async function PackagePage({ params }: Props) {
  const { slug } = await params;
  const all = await getOfferings("package");
  const offering = all.find((o) => o.slug === slug);
  if (!offering) notFound();
  return <OfferingDetail kind="package" offering={offering} siblings={all} />;
}
