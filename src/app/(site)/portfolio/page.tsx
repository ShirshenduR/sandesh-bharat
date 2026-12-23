import type { Metadata } from "next";
import { PageHero } from "@/components/content/PageHero";
import { PortfolioExplorer } from "@/components/work/PortfolioExplorer";
import { getCategoryCounts, getProjectsPage } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Websites designed and built by Sandesh Tech Soft for universities, colleges, schools, hospitals, temples and businesses.",
};

export default async function PortfolioPage() {
  const [initial, counts] = await Promise.all([getProjectsPage({ page: 1, pageSize: 12 }), getCategoryCounts()]);
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Portfolio" }]}
        title="Work we have delivered."
        lead={`${total} websites from our portfolio, for universities, colleges, schools, hospitals, temples, organisations and businesses.`}
      />
      <PortfolioExplorer initial={initial} counts={counts} total={total} />
    </>
  );
}
