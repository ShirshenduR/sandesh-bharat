"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { listAdminProjects } from "@/lib/api";

export default function AdminNewProjectPage() {
  const [nextPosition, setNextPosition] = useState<number | null>(null);
  const [failure, setFailure] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    listAdminProjects(controller.signal)
      .then((projects) => setNextPosition(projects.reduce((max, project) => Math.max(max, project.position), 0) + 1))
      .catch((err) => {
        if (!controller.signal.aborted) setFailure(err instanceof Error ? err.message : "Could not load projects.");
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="mx-auto max-w-6xl">
      <header>
        <p className="eyebrow">Portfolio</p>
        <h1 className="display mt-3 text-4xl md:text-5xl">Add a project</h1>
        <p className="mt-3 max-w-2xl text-ink-soft">The new project appears on the portfolio page as soon as it is saved.</p>
      </header>

      <div className="mt-8">
        {failure ? (
          <p role="alert" className="rounded-2xl bg-orange-soft px-5 py-4 text-sm font-medium text-orange-deep">
            {failure}{" "}
            <Link href="/admin/projects" className="link-line font-semibold">
              Back to projects
            </Link>
          </p>
        ) : nextPosition === null ? (
          <p className="py-16 text-center text-sm text-muted">Loading…</p>
        ) : (
          <ProjectForm nextPosition={nextPosition} />
        )}
      </div>
    </div>
  );
}
