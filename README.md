# Sandesh Tech Soft — Next.js frontend (static export)

The public website and admin panel for **sandeshbharat.com**, rebuilt as a Next.js 16 App Router frontend.
It is fully static (`output: "export"`, HTML/CSS/JS emitted into `out/`) and has **no database or server runtime**.
Content ships as JSON with the bundle; an ASP.NET Core backend (MSSQL planned) can be plugged in later through one environment variable.

## Requirements

- Node.js **20.9+** (developed on Node 26)
- npm

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at http://localhost:3000 |
| `npm run build` | Static export into `out/` + post-build steps (see below) |
| `npm run lint` | ESLint (`eslint-config-next`) |
| `npm run typecheck` | `tsc --noEmit` |

`npm run build` runs three steps:

1. `next build` → writes the static site to `out/` (trailing-slash URLs, unoptimized images).
2. `scripts/fix-rsc-paths.mjs` → works around Next.js 16 issue [#85374](https://github.com/vercel/next.js/issues/85374): the client requests RSC prefetch payloads with dot-joined names (`__next.<id>.<segment>.__PAGE__.txt`) while the exporter writes nested folders. The script copies each payload next to the flat name.
3. `scripts/generate-redirects.mjs` → creates static redirect pages for the old extensionless ASP.NET URLs (`out/Development/index.html`, etc.) and `out/web.config` with IIS rewrite rules for the old `*.aspx` URLs (78 rules, from `scripts/legacy-redirects.mjs`).

There is no `npm start` — `out/` is plain static files. Serve it with any web server.

## Backend connection

`NEXT_PUBLIC_API_BASE_URL` is read **at build time** (see `.env.example`).

| Value | Behaviour |
| --- | --- |
| empty (default) | **Preview mode** — portfolio reads the bundled catalogue; admin edits are stored in the browser (`localStorage`) and show on the portfolio page in that same browser; sign-in accepts any username with a 4+ character password. |
| `https://api.example.com` | **Backend mode** — the portfolio page, admin tables and forms call the REST endpoints below. Admin requests send `Authorization: Bearer <token>`. |

After changing the value, rebuild with `npm run build`.
If the API is on a different origin, enable CORS on the ASP.NET Core app for the site origin (`AllowAnyHeader`, `AllowAnyMethod`, `Authorization` header).

### REST contract expected from ASP.NET Core

JSON in / JSON out, camelCase. Project categories: `higher`, `school`, `health`, `public`, `org`, `business`.

| Method | Path | Auth | Body → Response |
| --- | --- | --- | --- |
| GET | `/api/portfolio?category=&q=&page=1&pageSize=12` | public | → `{ items: Project[], total, page, pageSize, hasMore }` |
| POST | `/api/admin/auth/login` | public | `{ username, password }` → `{ token, user: { name, username } }` |
| GET | `/api/admin/projects` | Bearer | → `Project[]` (or `{ items: Project[] }`) |
| GET | `/api/admin/projects/{id}` | Bearer | → `Project` |
| POST | `/api/admin/projects` | Bearer | `ProjectInput` → `Project` |
| PUT | `/api/admin/projects/{id}` | Bearer | `ProjectInput` → `Project` |
| DELETE | `/api/admin/projects/{id}` | Bearer | → `204` |
| POST | `/api/admin/uploads/image` | Bearer | `multipart/form-data`, field `file` → `{ url }` |
| GET | `/api/admin/enquiries` | Bearer | → `Enquiry[]` (or `{ items: Enquiry[] }`) — optional; the contact form currently sends email |

`401` on any admin route clears the session and asks the user to sign in again.

```jsonc
// Project
{ "id": 1, "position": 1, "name": "Mahayogi Gorakhnath University", "url": "https://mgug.ac.in/",
  "image": "/images/work/004.webp", "category": "higher", "description": "optional" }

// ProjectInput (create/update payload)
{ "name": "...", "url": "https://... or null", "image": "/images/... or https://...", "category": "higher", "position": 1, "description": "optional" }

// Enquiry
{ "id": 1, "name": "...", "email": "...", "phone": "... or null", "interest": "... or null", "message": "...", "createdAt": "2026-01-01T10:00:00Z" }
```

Endpoint paths live in `src/lib/api/config.ts`; the typed client is `src/lib/api/projects.ts` + `auth.ts` (`src/lib/api/index.ts` re-exports everything).

## What the frontend does without a backend

- **Content**: services, products, packages, featured clients, stats and the 83 portfolio projects come from `src/data/*.json` via `src/lib/content.ts` (server pages) and the API facade (browser).
- **Portfolio page** (`/portfolio/`): filter by category, search by name, **numbered pagination** (12 per page). State is kept in the URL (`?category=higher&page=2`), so pages are shareable and back/forward works. First page is prerendered into HTML for SEO; the rest loads client-side. In backend mode it calls `GET /api/portfolio` with the same query parameters.
- **Contact form**: validates on the client and opens the visitor's email app with a prefilled message to `support@sandeshbharat.com` (`mailto:`). No server or API is involved.
- **Admin** (`/admin/`, not linked from the public site): sign in with **username + password** → dashboard, portfolio project list (search, category filter, pagination, delete), add/edit project (category, position, URL, screenshot URL or upload with live preview), enquiries (backend only), settings (connection status, API contract table, social links, reset local preview data). `robots.txt` disallows `/admin/` and admin pages carry `noindex`.

## Deploying the static build with ASP.NET Core / IIS

1. Run `npm run build` → `out/`.
2. Copy the contents of `out/` into the ASP.NET Core app's `wwwroot/`.
3. In `Program.cs`, before `MapControllers()` / `MapFallback…`:

   ```csharp
   app.UseDefaultFiles();   // serves index.html for "/", "/portfolio/", "/about/" …
   app.UseStaticFiles();
   ```

4. `wwwroot/web.config` ships IIS URL-Rewrite rules that 301-redirect the old `*.aspx` addresses to the new routes (requires the IIS URL Rewrite module). For hosts without IIS, the extensionless old URLs redirect through the generated `out/<OldName>/index.html` pages.
5. Unknown URLs serve `out/404.html` automatically on IIS; on other hosts configure `404.html` as the 404 document.
6. Rebuild the frontend with `NEXT_PUBLIC_API_BASE_URL` set if the API is on another origin.

IIS's default documents include `index.html`, so trailing-slash URLs (`/portfolio/`) work out of the box.

## Project structure

```
src/
  app/
    layout.tsx              root html/body + self-hosted fonts + metadata
    globals.css             Tailwind v4 theme + component classes
    robots.ts, sitemap.ts   force-static metadata routes
    not-found.tsx           404 page
    (site)/                 public site (layout adds header, footer, preloader, smooth scroll)
      page.tsx              home
      about/, mission/, quality-policy/, contact/
      portfolio/            portfolio page (shell + <PortfolioExplorer/>)
      services/, products/, packages/   listing pages + [slug] detail pages (generateStaticParams)
    admin/                  admin area (AdminShell guard + login, dashboard, projects, enquiries, settings)
  components/
    home/, layout/, content/, motion/, ui/, work/, forms/, admin/, brand/
  data/                     projects.json (83), featured.json (20), offerings.json (35), — edit here to change bundled content
  fonts/                    self-hosted woff2 (Anek Latin, Anek Devanagari, Instrument Sans)
  lib/
    content.ts              pure data helpers (seed catalog, paginateProjects)
    queries.ts              server-side cached accessors used by pages
    api/                    backend client: config.ts, http.ts, auth.ts, local.ts (preview store), projects.ts
    site.ts                 business info + social links + nav definitions
    categories.ts, types.ts, validation.ts, ease.ts, intro.ts
scripts/                    post-build steps: fix-rsc-paths.mjs, generate-redirects.mjs, legacy-redirects.mjs
public/
  images/work/001–083.webp, images/showcase/01–20.webp, images/products/*.webp,
  images/about/banyan.webp, images/brand/logo.png, og.jpg
```

Images and fonts were rebuilt from the company's legacy site assets (`sts/` snapshot, kept locally for reference and ignored by git); 001–009 portfolio screenshots and the OG image come from the live sandeshbharat.com portfolio.

## Social links

Taken from the live sandeshbharat.com site (the old template's other social icons were `#` placeholders and are intentionally not rendered):

- Facebook — https://www.facebook.com/SandeshBharat
- X (Twitter) — https://twitter.com/SandeshTechSoft
- LinkedIn — https://in.linkedin.com/company/sandesh-tech-soft-p-ltd

Defined in `src/lib/site.ts` (`site.socials`), rendered in the footer and home-page JSON-LD `sameAs`.

## Notes

- `next.config.ts` uses `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`. Next's `redirects()` is not available in export mode — that is why redirects are generated post-build.
- The app starts with no PostgreSQL/Drizzle/pg code and no `src/app/api` route handlers.
- Old admin credentials do not exist in the frontend; authentication is whatever `/api/admin/auth/login` returns. Preview mode auth is intentionally open and never meant for production.
#   s a n d e s h - b h a r a t  
 