"use client";

import { useLenis } from "lenis/react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { BrowserFrame } from "@/components/ui/BrowserFrame";
import { Pagination, totalPagesOf } from "@/components/ui/Pagination";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close, Search } from "@/components/ui/icons";
import { IS_BACKEND, isLocalStoreModified, listPublicProjects } from "@/lib/api";
import { categories, categoryLabel, isCategory } from "@/lib/categories";
import { ease } from "@/lib/ease";
import type { ProjectPage } from "@/lib/types";

const PAGE_SIZE = 12;
const PORTFOLIO_PATH = "/portfolio/";
const noop = () => () => {};

type Filters = { category: string; q: string; page: number };

type Props = {
  initial: ProjectPage;
  counts: Record<string, number>;
  total: number;
};

function readUrl(): Filters {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category") ?? "";
  const q = (params.get("q") ?? "").slice(0, 80);
  const pageNumber = Number.parseInt(params.get("page") ?? "", 10);
  return {
    category: isCategory(category) ? category : "",
    q,
    page: Number.isFinite(pageNumber) && pageNumber > 1 ? pageNumber : 1,
  };
}

function buildUrl(filters: Filters) {
  const params = new URLSearchParams();
  if (filters.category) params.set("category", filters.category);
  if (filters.q.trim()) params.set("q", filters.q.trim());
  if (filters.page > 1) params.set("page", String(filters.page));
  const search = params.toString();
  return search ? `${PORTFOLIO_PATH}?${search}` : PORTFOLIO_PATH;
}

/** Filterable, searchable, paginated portfolio. Data comes from /api/portfolio or the bundled catalogue. */
export function PortfolioExplorer({ initial, counts, total }: Props) {
  const [category, setCategory] = useState("");
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [active, setActive] = useState<number | null>(null);
  const request = useRef<AbortController | null>(null);
  const debounce = useRef<number | undefined>(undefined);
  const topRef = useRef<HTMLDivElement>(null);
  const isClient = useSyncExternalStore(noop, () => true, () => false);
  const lenis = useLenis();
  const isOpen = active !== null;
  const shown = result.items.length;
  const current = active === null ? undefined : result.items[active];
  const totalPages = totalPagesOf(result.total, result.pageSize);
  const start = result.total === 0 ? 0 : (result.page - 1) * result.pageSize + 1;
  const end = Math.min(result.total, (result.page - 1) * result.pageSize + shown);

  const load = useCallback(async (filters: Filters, mode: "push" | "replace" | "none") => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    setError("");
    if (mode !== "none") {
      window.history[mode === "push" ? "pushState" : "replaceState"](null, "", buildUrl(filters));
    }

    try {
      const data = await listPublicProjects(
        { q: filters.q, category: filters.category, page: filters.page, pageSize: PAGE_SIZE },
        controller.signal,
      );
      if (controller.signal.aborted) return;
      setResult(data);
      setActive(null);
      // Keep the address bar honest if the requested page was out of range.
      if (data.page !== filters.page) {
        window.history.replaceState(null, "", buildUrl({ ...filters, page: data.page }));
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      setError(err instanceof Error && err.message ? err.message : "Couldn't load projects. Please try again.");
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }, []);

  // Sync with ?category=, ?q= and ?page= in the address bar (deep links and back/forward).
  useEffect(() => {
    // Deferred one tick so the prerendered first page hydrates unchanged; then the URL (or the
    // connected API / local admin edits) takes over.
    const timer = window.setTimeout(() => {
      const fromUrl = readUrl();
      if (fromUrl.category !== "" || fromUrl.q !== "" || fromUrl.page !== 1 || IS_BACKEND || isLocalStoreModified()) {
        setCategory(fromUrl.category);
        setQuery(fromUrl.q);
        void load(fromUrl, "none");
      }
    }, 0);
    const onPop = () => {
      const next = readUrl();
      setCategory(next.category);
      setQuery(next.q);
      void load(next, "none");
    };
    window.addEventListener("popstate", onPop);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("popstate", onPop);
      window.clearTimeout(debounce.current);
      request.current?.abort();
    };
  }, [load]);

  function choose(next: string) {
    window.clearTimeout(debounce.current);
    setCategory(next);
    void load({ category: next, q: query, page: 1 }, "push");
  }

  function search(next: string) {
    setQuery(next);
    window.clearTimeout(debounce.current);
    debounce.current = window.setTimeout(() => {
      void load({ category, q: next, page: 1 }, "replace");
    }, 300);
  }

  function goToPage(next: number) {
    if (next === result.page || next < 1 || next > totalPages) return;
    setActive(null);
    void load({ category, q: query, page: next }, "push");
    const top = topRef.current;
    if (top) {
      if (lenis) lenis.scrollTo(top, { offset: -110 });
      else top.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function reset() {
    window.clearTimeout(debounce.current);
    setQuery("");
    setCategory("");
    void load({ category: "", q: "", page: 1 }, "push");
  }

  const step = (by: number) => setActive((i) => (i === null ? i : (i + by + shown) % shown));

  useEffect(() => {
    if (!isOpen) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
      if (event.key === "ArrowRight") setActive((i) => (i === null ? i : (i + 1) % shown));
      if (event.key === "ArrowLeft") setActive((i) => (i === null ? i : (i - 1 + shown) % shown));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, shown, lenis]);

  return (
    <section className="container-x pb-10">
      <div ref={topRef} className="flex scroll-mt-28 flex-col gap-5 border-y border-line py-5 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {[{ key: "", label: "All work" }, ...categories].map((item) => {
            const selected = category === item.key;
            return (
              <button
                key={item.key || "all"}
                type="button"
                aria-pressed={selected}
                onClick={() => choose(item.key)}
                className={`relative isolate rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${selected ? "border-ink text-white" : "border-line bg-white text-ink-soft hover:border-ink/40"}`}
              >
                {selected && <motion.span layoutId="work-chip" className="absolute inset-0 -z-10 rounded-full bg-ink" />}
                {item.label} <span className="opacity-60">{item.key ? (counts[item.key] ?? 0) : total}</span>
              </button>
            );
          })}
        </div>
        <label className="flex items-center gap-3 rounded-full border border-line bg-white px-5 py-2.5 focus-within:border-blue xl:w-52">
          <Search className="h-4 w-4 shrink-0 text-muted" />
          <span className="sr-only">Search projects by name</span>
          <input type="search" value={query} onChange={(event) => search(event.target.value)} placeholder="Search by name" className="w-full bg-transparent text-sm outline-none" />
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-muted" aria-live="polite">
        <p>{loading ? "Loading…" : result.total === 0 ? "No projects found" : `Showing ${start}–${end} of ${result.total} projects`}</p>
        {totalPages > 1 && !loading && (
          <p>
            Page {result.page} of {totalPages}
          </p>
        )}
      </div>
      {error && (
        <p role="alert" className="mt-2 text-orange-deep">
          {error}{" "}
          <button type="button" onClick={() => void load({ category, q: query, page: result.page }, "none")} className="link-line font-semibold">
            Try again
          </button>
        </p>
      )}

      <ul className={`relative mt-6 grid gap-x-6 gap-y-12 transition-opacity sm:grid-cols-2 lg:grid-cols-3 ${loading ? "opacity-60" : ""}`}>
        <AnimatePresence mode="popLayout">
          {result.items.map((project, i) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5, delay: Math.min((i % 12) * 0.045, 0.4), ease }}
              className="group"
            >
              <div className="relative transition-transform duration-500 group-hover:-translate-y-1.5">
                <BrowserFrame url={project.url}>
                  <div className="relative aspect-[16/10] overflow-hidden bg-sand">
                    <Image
                      src={project.image}
                      alt={`Website of ${project.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                    <span className="work-badge">Preview</span>
                  </div>
                </BrowserFrame>
                <button type="button" onClick={() => setActive(i)} className="absolute inset-0 rounded-[14px]" aria-label={`Preview ${project.name}`} />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-semibold leading-snug">{project.name}</h2>
                  <p className="mt-1 text-sm text-muted">{categoryLabel(project.category)}</p>
                </div>
                {project.url && (
                  <a href={project.url} target="_blank" rel="noreferrer" className="round-btn shrink-0" aria-label={`Visit the website of ${project.name}`}>
                    <ArrowUpRight />
                  </a>
                )}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {!loading && result.total === 0 && (
        <div className="py-20 text-center">
          <p className="display text-3xl">No projects match that search.</p>
          <button type="button" onClick={reset} className="link-line mt-5 font-semibold text-blue">
            Clear filters
          </button>
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-14">
          <Pagination page={result.page} pageSize={result.pageSize} total={result.total} onChange={goToPage} disabled={loading} label="Portfolio pages" />
        </div>
      )}

      {isClient &&
        createPortal(
          <AnimatePresence>
            {current && (
              <motion.div
                data-lenis-prevent
                role="dialog"
                aria-modal="true"
                aria-label={current.name}
                className="fixed inset-0 z-[70] flex items-center justify-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActive(null)}
              >
                <motion.div
                  className="w-full max-w-4xl"
                  initial={{ y: 40, scale: 0.95 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={{ y: 24, scale: 0.97 }}
                  transition={{ duration: 0.45, ease }}
                  onClick={(event) => event.stopPropagation()}
                >
                  <BrowserFrame url={current.url}>
                    <div className="flex justify-center bg-sand">
                      {/* Natural size, so older low-resolution captures are never stretched. */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={current.image} alt={`Website of ${current.name}`} className="max-h-[66vh] w-auto max-w-full object-contain" />
                    </div>
                  </BrowserFrame>
                  <div className="mt-4 flex flex-col gap-4 rounded-2xl bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="display text-xl leading-tight">{current.name}</p>
                      <p className="mt-1 text-sm text-muted">{categoryLabel(current.category)}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      {current.url && (
                        <a href={current.url} target="_blank" rel="noreferrer" className="link-line mr-3 flex items-center gap-1.5 font-semibold">
                          Visit website <ArrowUpRight />
                        </a>
                      )}
                      <button type="button" onClick={() => step(-1)} className="round-btn" aria-label="Previous project">
                        <ArrowLeft />
                      </button>
                      <button type="button" onClick={() => step(1)} className="round-btn" aria-label="Next project">
                        <ArrowRight />
                      </button>
                      <button type="button" onClick={() => setActive(null)} className="round-btn" aria-label="Close preview" autoFocus>
                        <Close />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </section>
  );
}
