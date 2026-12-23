# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Next.js dev server (http://localhost:3000)
- `npm run build` — static export to `out/`, then `scripts/fix-rsc-paths.mjs` and `scripts/generate-redirects.mjs`
- `npm run lint` — ESLint (flat config, `eslint-config-next` core-web-vitals)
- `npm run typecheck` — `tsc --noEmit`
- No test suite exists.

## Architecture

- **Static export only.** `next.config.ts` sets `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`. There are no API route handlers, middleware, server actions or runtime env vars; everything under `src/app` must prerender. Dynamic routes use `generateStaticParams` + `dynamicParams = false`. `robots.ts`/`sitemap.ts` need `export const dynamic = "force-static"`.
- **Route groups.** `src/app/layout.tsx` only renders `<html>/<body>`, fonts and metadata. `src/app/(site)/layout.tsx` adds the public chrome (Preloader, SmoothScroll/lenis, RouteProgress, Header, Footer). `src/app/admin/` has its own client-side shell/guard (`AdminShell`). `not-found.tsx` renders Header/Footer itself.
- **Content is bundled JSON.** `src/data/{projects,featured,offerings}.json` → `src/lib/content.ts` (pure helpers, safe for client bundles) → `src/lib/queries.ts` (React `cache` wrappers used by server pages). Types live in `src/lib/types.ts`. Do not reintroduce a database layer; a future ASP.NET Core + MSSQL backend sits behind the API client.
- **Backend facade** in `src/lib/api/`:
  - `config.ts` — `NEXT_PUBLIC_API_BASE_URL` (build-time), `IS_BACKEND`, endpoint paths, category keys.
  - `http.ts` — `request<T>()` fetch wrapper, `ApiError`, Bearer token.
  - `auth.ts` — username + password login (`POST /api/admin/auth/login` → `{ token, user }`), session stored in `localStorage`, `useSyncExternalStore` helpers (`subscribeSession`, `getSessionRaw`, `parseSession`).
  - `local.ts` — preview-mode store (`localStorage` key `sandeshbharat.projects.v1`, seeded from `seedProjects`) and client-side canvas resize for uploaded screenshots.
  - `projects.ts` — `listPublicProjects`, admin CRUD, `uploadProjectImage`, `listEnquiries`. Each function branches: backend when `IS_BACKEND`, otherwise the local preview store. Keep both paths in sync with the contract documented in `README.md` and on `/admin/settings`.
- **Portfolio page** (`src/components/work/PortfolioExplorer.tsx`): client component with category chips, debounced search, numbered pagination (`src/components/ui/Pagination.tsx`), lightbox, URL state (`/portfolio/?category=…&q=…&page=N` via `history.pushState` + `popstate`). First page is prerendered from static data; a deferred effect re-syncs from the URL / API / local edits. `useSearchParams` is only used in admin edit and the enquiry form, both wrapped in `<Suspense>`.
- **Contact form** (`src/components/forms/EnquiryForm.tsx`): validates with `src/lib/validation.ts`, then opens `mailto:support@sandeshbharat.com` with a prefilled subject/body. No backend call. `?interest=` is read via `useSearchParams`.
- **Admin** (`src/lib/api` + `src/app/admin/*`): static routes `/admin/login/`, `/admin/`, `/admin/projects/`, `/admin/projects/new/`, `/admin/projects/edit/?id=N`, `/admin/enquiries/`, `/admin/settings/`. Edit uses a query param (not `[id]`) because exported sites cannot prerender unknown IDs. Guard must not redirect during hydration (`hydrated` snapshot in `AdminShell`).
- **Lint gotcha:** `react-hooks/set-state-in-effect` is enforced. Async loads must set state inside promise callbacks, initial sync work must be deferred (e.g. `setTimeout(…, 0)`), and admin auth state is read through `useSyncExternalStore` rather than set in an effect.
- **Post-build scripts:** `scripts/fix-rsc-paths.mjs` copies Next 16 nested `__next.<id>/…` RSC payloads to the dot-joined names the client requests (vercel/next.js#85374); `scripts/generate-redirects.mjs` writes legacy redirect HTML pages and `out/web.config` from `scripts/legacy-redirects.mjs`. Next's own `redirects()` cannot be used with `output: "export"`.
- **Assets:** fonts are self-hosted in `src/fonts/` via `next/font/local`; images are in `public/images/**` (generated from the legacy `sts/` folder and the live site). The `sts/` folder is the old ASP.NET snapshot — ignored by git/ESLint and not needed to build.
- **Site constants** (address, phone, email, socials, nav): `src/lib/site.ts`. Social links are the three real ones from sandeshbharat.com (Facebook, X, LinkedIn); the legacy placeholders (`#`) were intentionally dropped.
