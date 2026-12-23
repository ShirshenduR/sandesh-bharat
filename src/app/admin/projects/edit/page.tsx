"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { getAdminProject } from "@/lib/api";
import type { Project } from "@/lib/types";

function EditProject() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get("id") ?? "";
  const id = Number.parseInt(idParam, 10);
  const validId = Number.isFinite(id) && id > 0;
  const [project, setProject] = useState<Project | null>(null);
  const [failure, setFailure] = useState("");

  useEffect(() => {
    if (!validId) return;
    const controller = new AbortController();
    getAdminProject(id)
      .then((data) => {
        if (!controller.signal.aborted) setProject(data);
      })
      .catch((err) => {
        if (!controller.signal.aborted) setFailure(err instanceof Error ? err.message : "Could not load that project.");
      });
    return () => controller.abort();
  }, [id, validId]);

  const problem = validId ? failure : "No project was selected.";

  return (
    <div className="mx-auto max-w-6xl">
      <header>
        <p className="eyebrow">Portfolio</p>
        <h1 className="display mt-3 text-4xl md:text-5xl">Edit project</h1>
      </header>

      <div className="mt-8">
        {problem ? (
          <div role="alert" className="rounded-2xl bg-orange-soft px-5 py-4 text-sm font-medium text-orange-deep">
            {problem}{" "}
            <Link href="/admin/projects" className="link-line font-semibold">
              Back to projects
            </Link>
          </div>
        ) : project ? (
          <ProjectForm key={project.id} project={project} nextPosition={project.position} />
        ) : (
          <p className="py-16 text-center text-sm text-muted">Loading project…</p>
        )}
      </div>
    </div>
  );
}

export default function AdminEditProjectPage() {
  return (
    <Suspense fallback={<p className="py-16 text-center text-sm text-muted">Loading project…</p>}>
      <EditProject />
    </Suspense>
  );
}
