import featuredData from "@/data/featured.json";
import offeringData from "@/data/offerings.json";
import projectData from "@/data/projects.json";
import type { Featured, Offering, Project, ProjectPage, Stat } from "@/lib/types";

/**
 * Static site content bundled with the frontend. The exported site has no
 * server-side database dependency; the ASP.NET Core backend can override the
 * project catalogue at runtime through NEXT_PUBLIC_API_BASE_URL.
 */
export const featured: Featured[] = (featuredData as Featured[]).map((item, i) => ({ ...item, id: i + 1 }));

export const seedProjects: Project[] = (projectData as Project[]).map((item, i) => ({ ...item, id: i + 1 }));

export const offerings: Offering[] = (offeringData as unknown as Omit<Offering, "id">[]).map((item, i) => ({ ...item, id: i + 1 }));

export const stats: Stat[] = [
  { id: 1, position: 1, label: "Clients", value: 261 },
  { id: 2, position: 2, label: "Projects", value: 524 },
  { id: 3, position: 3, label: "Hours of support", value: 41463 },
  { id: 4, position: 4, label: "Hard workers", value: 15 },
];

export const getCategoryCounts = (projects: Project[] = seedProjects) =>
  projects.reduce<Record<string, number>>((result, project) => {
    result[project.category] = (result[project.category] ?? 0) + 1;
    return result;
  }, {});

/** Filter + paginate a project list with the same semantics as GET /api/portfolio. */
export function paginateProjects(
  projects: Project[],
  { q = "", category = "", page = 1, pageSize = 12 }: { q?: string; category?: string; page?: number; pageSize?: number },
): ProjectPage {
  const needle = q.trim().toLowerCase();
  const filtered = [...projects]
    .filter((project) => (!category || project.category === category) && (!needle || project.name.toLowerCase().includes(needle)))
    .sort((a, b) => a.position - b.position || a.id - b.id);
  const safePageSize = Math.min(Math.max(pageSize, 1), 100);
  const lastPage = Math.max(1, Math.ceil(filtered.length / safePageSize));
  const safePage = Math.min(Math.max(page, 1), lastPage);
  const items = filtered.slice((safePage - 1) * safePageSize, safePage * safePageSize);
  return { items, total: filtered.length, page: safePage, pageSize: safePageSize, hasMore: safePage * safePageSize < filtered.length };
}

export const getHomeServices = () =>
  offerings
    .filter((item) => item.kind === "service" && item.homePosition != null)
    .sort((a, b) => (a.homePosition ?? 0) - (b.homePosition ?? 0));

export const getProjectsByPositions = (positions: number[]) =>
  positions
    .map((position) => seedProjects.find((project) => project.position === position))
    .filter((project): project is Project => Boolean(project));
