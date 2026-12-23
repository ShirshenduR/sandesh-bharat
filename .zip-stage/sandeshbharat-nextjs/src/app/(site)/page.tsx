import { ClientMarquee } from "@/components/home/ClientMarquee";
import { ContactSection } from "@/components/home/ContactSection";
import { Hero } from "@/components/home/Hero";
import { Pledge } from "@/components/home/Pledge";
import { ProductsRail } from "@/components/home/ProductsRail";
import { SelectedWork } from "@/components/home/SelectedWork";
import { ServicesSection } from "@/components/home/ServicesSection";
import { Stats } from "@/components/home/Stats";
import { Welcome } from "@/components/home/Welcome";
import {
  getCategoryCounts,
  getFeatured,
  getHomeServices,
  getOfferings,
  getProjectsByPositions,
  getStats,
} from "@/lib/queries";
import { site } from "@/lib/site";


const selectedPositions = [4, 5, 21, 10, 2, 13];
const marqueePositions = [5, 4, 6, 7, 2, 21, 39, 11, 12, 9, 13, 14, 69, 34, 31, 24, 29, 36, 44, 1];

const tidy = (name: string) =>
  name === name.toUpperCase() ? name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()) : name;

export default async function HomePage() {
  const [featured, stats, services, products, selected, named, counts] = await Promise.all([
    getFeatured(),
    getStats(),
    getHomeServices(),
    getOfferings("product"),
    getProjectsByPositions(selectedPositions),
    getProjectsByPositions(marqueePositions),
    getCategoryCounts(),
  ]);
  const totalProjects = Object.values(counts).reduce((sum, n) => sum + n, 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    logo: `${site.url}/images/brand/logo.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.addressLines[0],
      addressLocality: "Gorakhpur",
      addressRegion: "Uttar Pradesh",
      postalCode: "273014",
      addressCountry: "IN",
    },
    sameAs: site.socials.map((s) => s.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero featured={featured} />
      <ClientMarquee names={named.map((p) => tidy(p.name))} />
      <Stats stats={stats} />
      <Welcome />
      <ServicesSection items={services} />
      <ProductsRail items={products} />
      <SelectedWork projects={selected} total={totalProjects} />
      <Pledge />
      <ContactSection />
    </>
  );
}
