"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { IS_BACKEND, isLocalStoreModified, listAdminProjects } from "@/lib/api";
import { categoryLabel } from "@/lib/categories";
import type { Project } from "@/lib/types";

export default function AdminDashboardPage() {
  const [projects, setProjects] = useState<Project[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    listAdminProjects(controller.signal)
      .then(setProjects)
      .catch((err) => {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : "Could not load projects.");
      });
    return () => controller.abort();
  }, []);

  const total = projects?.length ?? 0;
  const categoriesUsed = new Set((projects ?? []).map((p) => p.category)).size;
  const latest = [...(projects ?? [])].sort((a, b) => b.id - a.id).slice(0, 5);
  const localEdits = !IS_BACKEND && typeof window !== "undefined" && isLocalStoreModified();

  return (
    <div className="mx-auto max-w-5xl">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="display mt-3 text-4xl md:text-5xl">Dashboard</h1>
        </div>
        <Link href="/admin/projects/new" className="btn btn-primary self-start">
          <span className="btn-label">
            <span>Add portfolio project</span>
            <span aria-hidden="true">Add portfolio project</span>
          </span>
          <span className="btn-icon">
            <ArrowUpRight />
          </span>
        </Link>
      </header>

      {error && (
        <p role="alert" className="mt-6 rounded-2xl border border-orange/40 bg-orange-soft px-5 py-4 text-sm font-medium text-orange-deep">
          {error}
        </p>
      )}

      {!IS_BACKEND && (
        <p className="mt-6 rounded-2xl border border-line bg-white px-5 py-4 text-sm text-ink-soft">
          <strong className="font-semibold text-ink">Preview mode.</strong> The ASP.NET Core backend is not connected yet. Projects you add or edit here are stored in this browser
          {localEdits ? " (local changes are active)" : ""} and show on the portfolio page in this browser. Set <code className="rounded bg-sand px-1.5 py-0.5 text-xs">NEXT_PUBLIC_API_BASE_URL</code> and rebuild to publish for everyone.
        </p>
      )}

      <dl className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          { label: "Portfolio projects", value: projects ? total : "…" },
          { label: "Categories in use", value: projects ? `${categoriesUsed} of 6` : "…" },
          { label: "Data source", value: IS_BACKEND ? "ASP.NET Core API" : "Local preview" },
        ].map((card) => (
          <div key={card.label} className="rounded-[1.75rem] border border-line bg-white p-6">
            <dt className="text-sm text-muted">{card.label}</dt>
            <dd className="display mt-3 text-3xl">{card.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-8 rounded-[2rem] border border-line bg-white p-6 md:p-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="display text-2xl">Recently added</h2>
          <Link href="/admin/projects" className="link-line inline-flex items-center gap-1.5 text-sm font-semibold">
            All projects <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {projects === null ? (
          <p className="mt-6 text-sm text-muted">Loading…</p>
        ) : latest.length === 0 ? (
          <p className="mt-6 text-sm text-muted">No projects yet. Use “Add portfolio project” to create the first one.</p>
        ) : (
          <ul className="mt-4">
            {latest.map((project) => (
              <li key={project.id} className="flex items-center gap-4 border-t border-line py-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={project.image} alt="" className="h-12 w-20 shrink-0 rounded-lg border border-line bg-sand object-cover object-top" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{project.name}</p>
                  <p className="text-sm text-muted">
                    {categoryLabel(project.category)} · position {project.position}
                  </p>
                </div>
                <Link href={`/admin/projects/edit/?id=${project.id}`} className="link-line shrink-0 text-sm font-semibold">
                  Edit
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
