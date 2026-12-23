import { cache } from "react";
import { featured, getCategoryCounts as countCategories, getHomeServices, getProjectsByPositions, offerings, paginateProjects, seedProjects, stats } from "@/lib/content";
import type { Kind } from "@/lib/types";

export { getHomeServices, getProjectsByPositions };

export const getFeatured = cache(async () => featured);

export const getStats = cache(async () => stats);

export const getOfferings = cache(async (kind: Kind) => offerings.filter((item) => item.kind === kind));

export async function getProjectsPage(options: { q?: string; category?: string; page: number; pageSize: number }) {
  return paginateProjects(seedProjects, options);
}

export const getCategoryCounts = cache(async () => countCategories());
