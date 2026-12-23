// Old ASP.NET WebForms addresses mapped to the new Next.js routes.
// Used by scripts/generate-redirects.mjs to create static redirect pages and an IIS web.config.
export const moved = {
  Development: "/services/software-development",
  DOT_NET_Development: "/services/dotnet-development",
  DotNET_Application: "/services/dotnet-application",
  DotNet_Web_Portal: "/services/dotnet-web-portal",
  ASP_NET_Development: "/services/asp-net-development",
  Windows_Application: "/services/windows-application",
  C_SharpDevelopment: "/services/c-sharp-development",
  AJAX_Development: "/services/ajax-development",
  Web_Development: "/services/web-development",
  Web_Application: "/services/web-application",
  Web_Design: "/services/web-design",
  Website_Design: "/services/website-design",
  Website_Redesign: "/services/website-redesign",
  Website_Maintenance: "/services/website-maintenance",
  Internet_Marketing: "/services/internet-marketing",
  SEO: "/services/seo",
  SEM: "/services/sem",
  SMM: "/services/social-media-marketing",
  Content_Writing: "/services/content-writing",
  Logo_Design: "/services/logo-design",
  Brochure_Design: "/services/brochure-design",
  Edu_CRM: "/services/educational-crm",
  Package: "/packages",
  Package_WebsiteDevlop: "/packages/web-development",
  Package_WebDesigning: "/packages/web-design",
  Package_CMS: "/packages/cms",
  Package_SEO: "/packages/seo",
  "Product-E-Library": "/products/e-library",
  "Product-AlumniModule": "/products/alumni",
  "Product-OnlineGrievance": "/products/grievance",
  "Product-OnlineApplication": "/products/online-application",
  "Product-OnlineCounselling": "/products/online-counselling",
  "Product-OnlineHospita": "/products/hospital-management",
  "Product-CollegeManagement": "/products/college-management",
  "Product-SchoolManagement": "/products/school-management",
  Portfolio1: "/portfolio",
  Quality_Policy: "/quality-policy",
};

// Pages that keep the same name; only the old .aspx address needs redirecting.
export const sameName = {
  Index: "/",
  About: "/about",
  Mission: "/mission",
  Contact: "/contact",
};

export const siteOrigin = "https://www.sandeshbharat.com";
