"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Pagination, totalPagesOf } from "@/components/ui/Pagination";
import { ArrowUpRight, Search } from "@/components/ui/icons";
import { IS_BACKEND, deleteProject, listAdminProjects } from "@/lib/api";
import { categories, categoryLabel, isCategory } from "@/lib/categories";
import type { Project } from "@/lib/types";

const PAGE_SIZE = 10;
const inputClass = "rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue";

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [page, setPage] = useState(1);
  const [deleting, setDeleting] = useState<number | null>(null);

  const refresh = useCallback(async () => {
    try {
      setProjects(await listAdminProjects());
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load projects.");
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    listAdminProjects(controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return;
        setProjects(items);
        setError("");
      })
      .catch((err) => {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : "Could not load projects.");
      });
    return () => controller.abort();
  }, []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return (projects ?? []).filter(
      (project) => (!category || project.category === category) && (!needle || project.name.toLowerCase().includes(needle) || (project.url ?? "").toLowerCase().includes(needle)),
    );
  }, [projects, q, category]);

  const totalPages = totalPagesOf(filtered.length, PAGE_SIZE);
  const safePage = Math.min(page, totalPages);
  const rows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  function changeFilter(setter: (value: string) => void, value: string) {
    setter(value);
    setPage(1);
    setNotice("");
  }

  async function remove(project: Project) {
    if (!window.confirm(`Delete “${project.name}”? This cannot be undone.`)) return;
    setDeleting(project.id);
    setNotice("");
    setError("");
    try {
      await deleteProject(project.id);
      setProjects((current) => (current ?? []).filter((item) => item.id !== project.id));
      setNotice(`“${project.name}” was deleted.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete the project.");
    } finally {
      setDeleting(null);
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="display mt-3 text-4xl md:text-5xl">Portfolio projects</h1>
          <p className="mt-3 max-w-2xl text-ink-soft">Add, edit, reorder or remove the websites shown on the public portfolio page.</p>
        </div>
        <Link href="/admin/projects/new" className="btn btn-primary self-start">
          <span className="btn-label">
            <span>Add project</span>
            <span aria-hidden="true">Add project</span>
          </span>
          <span className="btn-icon">
            <ArrowUpRight />
          </span>
        </Link>
      </header>

      {!IS_BACKEND && (
        <p className="mt-6 rounded-2xl border border-line bg-white px-5 py-3 text-sm text-ink-soft">
          Preview mode: projects are saved in this browser. Connect the ASP.NET Core API to store them on the server.
        </p>
      )}

      <div className="mt-8 rounded-[2rem] border border-line bg-white p-5 md:p-7">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <label className="flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 focus-within:border-blue md:w-72">
            <Search className="h-4 w-4 shrink-0 text-muted" />
            <span className="sr-only">Search projects</span>
            <input type="search" value={q} onChange={(e) => changeFilter(setQ, e.target.value)} placeholder="Search by name or URL" className="w-full bg-transparent text-sm outline-none" />
          </label>
          <select value={category} onChange={(e) => changeFilter(setCategory, e.target.value)} className={inputClass} aria-label="Filter by category">
            <option value="">All categories</option>
            {categories.map((item) => (
              <option key={item.key} value={item.key}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        {notice && (
          <p role="status" className="mt-4 rounded-xl bg-blue-soft px-4 py-3 text-sm font-medium text-blue-deep">
            {notice}
          </p>
        )}
        {error && (
          <p role="alert" className="mt-4 rounded-xl bg-orange-soft px-4 py-3 text-sm font-medium text-orange-deep">
            {error}{" "}
            <button type="button" onClick={() => void refresh()} className="link-line font-semibold">
              Try again
            </button>
          </p>
        )}

        {projects === null ? (
          <p className="py-16 text-center text-sm text-muted">Loading projects…</p>
        ) : rows.length === 0 ? (
          <div className="py-16 text-center">
            <p className="display text-2xl">{projects.length === 0 ? "No projects yet." : "No projects match those filters."}</p>
            {projects.length === 0 ? (
              <Link href="/admin/projects/new" className="link-line mt-4 inline-block font-semibold text-blue">
                Add the first project
              </Link>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setQ("");
                  setCategory("");
                  setPage(1);
                }}
                className="link-line mt-4 font-semibold text-blue"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <ul className="mt-4">
            {rows.map((project) => (
              <li key={project.id} className="flex flex-col gap-4 border-t border-line py-4 sm:flex-row sm:items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image} alt="" className="h-16 w-28 shrink-0 rounded-xl border border-line bg-sand object-cover object-top" />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold leading-snug">{project.name}</p>
                  <p className="mt-1 truncate text-sm text-muted">
                    {categoryLabel(project.category)} · position {project.position}
                    {project.url ? ` · ${project.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}` : ""}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {project.url && (
                    <a href={project.url} target="_blank" rel="noreferrer" className="rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-ink" aria-label={`Open ${project.name} in a new tab`}>
                      Visit ↗
                    </a>
                  )}
                  <Link href={`/admin/projects/edit/?id=${project.id}`} className="rounded-full border border-line px-4 py-2 text-sm font-semibold hover:border-ink">
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => void remove(project)}
                    disabled={deleting === project.id}
                    className="rounded-full border border-orange/40 px-4 py-2 text-sm font-semibold text-orange-deep hover:bg-orange-soft disabled:opacity-50"
                  >
                    {deleting === project.id ? "Deleting…" : "Delete"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {projects !== null && rows.length > 0 && (
          <div className="mt-6 flex flex-col items-center gap-3 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:justify-between">
            <p>
              Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(filtered.length, safePage * PAGE_SIZE)} of {filtered.length} projects
            </p>
            <Pagination page={safePage} pageSize={PAGE_SIZE} total={filtered.length} onChange={setPage} label="Project pages" />
          </div>
        )}
      </div>
    </div>
  );
}
