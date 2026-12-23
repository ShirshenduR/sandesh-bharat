import type { MetadataRoute } from "next";
import { companyLinks, packageLinks, productLinks, serviceGroups, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/portfolio",
    "/services",
    "/products",
    "/packages",
    "/contact",
    ...companyLinks.map((l) => l.href),
    ...serviceGroups.flatMap((g) => g.links.map((l) => l.href)),
    ...productLinks.map((l) => l.href),
    ...packageLinks.map((l) => l.href),
  ];
  // trailingSlash is enabled, so canonical URLs end with "/".
  return paths.map((path) => ({ url: `${site.url}${path === "/" ? "/" : `${path}/`}` }));
}
