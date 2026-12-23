import { paginateProjects } from "@/lib/content";
import type { Enquiry, Project, ProjectInput, ProjectPage } from "@/lib/types";
import { getSession } from "./auth";
import { endpoints, IS_BACKEND } from "./config";
import { ApiError, request } from "./http";
import {
  createLocalProject,
  deleteLocalProject,
  getLocalProject,
  imageFileToLocalUrl,
  listLocalProjects,
  updateLocalProject,
} from "./local";

export type PublicProjectQuery = { q?: string; category?: string; page?: number; pageSize?: number };

const byPosition = (a: Project, b: Project) => a.position - b.position || a.id - b.id;

function tokenOrThrow(): string {
  const token = getSession()?.token;
  if (!token) throw new ApiError(401, "Please sign in to continue.");
  return token;
}

function asList<T>(data: T[] | { items?: T[] } | undefined): T[] {
  if (Array.isArray(data)) return data;
  return Array.isArray(data?.items) ? data.items : [];
}

/** Public catalogue used by the portfolio page. GET /api/portfolio?q=&category=&page=&pageSize= */
export async function listPublicProjects(query: PublicProjectQuery, signal?: AbortSignal): Promise<ProjectPage> {
  const page = Math.max(1, Math.floor(query.page ?? 1));
  const pageSize = Math.min(Math.max(Math.floor(query.pageSize ?? 12), 1), 100);

  if (!IS_BACKEND) {
    return paginateProjects(listLocalProjects(), { q: query.q, category: query.category, page, pageSize });
  }

  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (query.category) params.set("category", query.category);
  if (query.q?.trim()) params.set("q", query.q.trim());

  const data = await request<ProjectPage>(`${endpoints.publicPortfolio}?${params.toString()}`, { signal });
  const total = typeof data.total === "number" ? data.total : data.items?.length ?? 0;
  return {
    items: Array.isArray(data.items) ? data.items : [],
    total,
    page: data.page ?? page,
    pageSize: data.pageSize ?? pageSize,
    hasMore: typeof data.hasMore === "boolean" ? data.hasMore : (data.page ?? page) * pageSize < total,
  };
}

/** Admin: every project, ordered for the dashboard table. GET /api/admin/projects */
export async function listAdminProjects(signal?: AbortSignal): Promise<Project[]> {
  if (!IS_BACKEND) return listLocalProjects().sort(byPosition);
  const data = await request<Project[] | { items?: Project[] }>(endpoints.adminProjects, { token: tokenOrThrow(), signal });
  return asList(data).sort(byPosition);
}

/** Admin: one project. GET /api/admin/projects/{id} */
export async function getAdminProject(id: number): Promise<Project> {
  if (!IS_BACKEND) {
    const project = getLocalProject(id);
    if (!project) throw new ApiError(404, "Project not found.");
    return project;
  }
  return request<Project>(endpoints.adminProject(id), { token: tokenOrThrow() });
}

/** Admin: create. POST /api/admin/projects */
export async function createProject(input: ProjectInput): Promise<Project> {
  if (!IS_BACKEND) return createLocalProject(input);
  return request<Project>(endpoints.adminProjects, { method: "POST", body: input, token: tokenOrThrow() });
}

/** Admin: update. PUT /api/admin/projects/{id} */
export async function updateProject(id: number, input: ProjectInput): Promise<Project> {
  if (!IS_BACKEND) return updateLocalProject(id, input);
  return request<Project>(endpoints.adminProject(id), { method: "PUT", body: input, token: tokenOrThrow() });
}

/** Admin: delete. DELETE /api/admin/projects/{id} */
export async function deleteProject(id: number): Promise<void> {
  if (!IS_BACKEND) {
    deleteLocalProject(id);
    return;
  }
  await request<void>(endpoints.adminProject(id), { method: "DELETE", token: tokenOrThrow() });
}

/**
 * Admin: upload a portfolio screenshot.
 * Backend mode: POST /api/admin/uploads/image (multipart field "file") → { url }.
 * Preview mode: resized in the browser and stored as a data URL.
 */
export async function uploadProjectImage(file: File): Promise<string> {
  if (!IS_BACKEND) return imageFileToLocalUrl(file);
  const formData = new FormData();
  formData.append("file", file);
  const data = await request<{ url?: string }>(endpoints.adminImageUpload, { method: "POST", formData, token: tokenOrThrow() });
  if (!data?.url) throw new ApiError(500, "The backend did not return an image URL.");
  return data.url;
}

/** Admin: contact-form enquiries. GET /api/admin/enquiries (only available when the backend is connected). */
export async function listEnquiries(signal?: AbortSignal): Promise<Enquiry[]> {
  if (!IS_BACKEND) return [];
  const data = await request<Enquiry[] | { items?: Enquiry[] }>(endpoints.adminEnquiries, { token: tokenOrThrow(), signal });
  return asList(data);
}
