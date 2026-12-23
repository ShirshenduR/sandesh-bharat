/**
 * Backend connection settings.
 *
 * Set NEXT_PUBLIC_API_BASE_URL at build time to the ASP.NET Core origin, for
 * example https://api.sandeshbharat.com (or http://localhost:5000 while
 * developing). When it is empty the site runs in local preview mode: content
 * comes from the bundled JSON and admin edits are kept in this browser only.
 */
export const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "").replace(/\/+$/, "");

export const IS_BACKEND = API_BASE_URL.length > 0;

/** Endpoint paths expected from the ASP.NET Core backend. */
export const endpoints = {
  publicPortfolio: "/api/portfolio",
  login: "/api/admin/auth/login",
  adminProjects: "/api/admin/projects",
  adminProject: (id: number) => `/api/admin/projects/${id}`,
  adminImageUpload: "/api/admin/uploads/image",
  adminEnquiries: "/api/admin/enquiries",
} as const;
