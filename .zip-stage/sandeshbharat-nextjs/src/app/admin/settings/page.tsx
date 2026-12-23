"use client";

import { useState } from "react";
import { API_BASE_URL, IS_BACKEND, isLocalStoreModified, resetLocalProjects } from "@/lib/api";
import { site } from "@/lib/site";

const apiRows = [
  ["GET", "/api/portfolio?category=&q=&page=&pageSize=", "Public project list (paginated)"],
  ["POST", "/api/admin/auth/login", "Sign in with { username, password } → { token, user: { name, username } }"],
  ["GET", "/api/admin/projects", "All projects for the admin table"],
  ["POST", "/api/admin/projects", "Create a project"],
  ["GET", "/api/admin/projects/{id}", "Load one project"],
  ["PUT", "/api/admin/projects/{id}", "Update a project"],
  ["DELETE", "/api/admin/projects/{id}", "Delete a project"],
  ["POST", "/api/admin/uploads/image", "Multipart “file” upload → { url }"],
  ["GET", "/api/admin/enquiries", "Contact-form enquiries (optional)"],
];

export default function AdminSettingsPage() {
  const [message, setMessage] = useState("");

  function resetLocal() {
    if (!window.confirm("Discard the projects saved in this browser and return to the bundled catalogue?")) return;
    resetLocalProjects();
    setMessage("Local preview data was reset to the bundled catalogue.");
  }

  return (
    <div className="mx-auto max-w-5xl">
      <header>
        <p className="eyebrow">Admin</p>
        <h1 className="display mt-3 text-4xl md:text-5xl">Settings</h1>
        <p className="mt-3 max-w-2xl text-ink-soft">Connection details for the ASP.NET Core backend and the public site information.</p>
      </header>

      <section className="mt-8 rounded-[2rem] border border-line bg-white p-6 md:p-8">
        <h2 className="display text-2xl">Backend connection</h2>
        <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
          <div className="rounded-2xl bg-paper p-4">
            <dt className="text-muted">Status</dt>
            <dd className="mt-1 font-semibold">{IS_BACKEND ? "Connected" : "Preview mode (browser only)"}</dd>
          </div>
          <div className="rounded-2xl bg-paper p-4">
            <dt className="text-muted">NEXT_PUBLIC_API_BASE_URL</dt>
            <dd className="mt-1 break-all font-semibold">{IS_BACKEND ? API_BASE_URL : "not set"}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-ink-soft">
          The API base URL is read at build time. Rebuild the static export with the environment variable set to your ASP.NET Core origin. Requests use JSON and a{" "}
          <code className="rounded bg-sand px-1.5 py-0.5 text-xs">Authorization: Bearer &lt;token&gt;</code> header for admin routes. Enable CORS on the backend for the site origin if it is served from a different domain.
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-muted">
                <th className="py-2 pr-4 font-medium">Method</th>
                <th className="py-2 pr-4 font-medium">Path</th>
                <th className="py-2 font-medium">Purpose</th>
              </tr>
            </thead>
            <tbody>
              {apiRows.map(([method, path, purpose]) => (
                <tr key={`${method}-${path}`} className="border-b border-line last:border-0">
                  <td className="py-2.5 pr-4 font-semibold">{method}</td>
                  <td className="py-2.5 pr-4 font-mono text-xs">{path}</td>
                  <td className="py-2.5 text-ink-soft">{purpose}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-6 rounded-[2rem] border border-line bg-white p-6 md:p-8">
        <h2 className="display text-2xl">Site information</h2>
        <p className="mt-2 text-sm text-muted">These values live in <code className="rounded bg-sand px-1.5 py-0.5 text-xs">src/lib/site.ts</code>.</p>
        <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted">Business name</dt>
            <dd className="mt-1 font-semibold">{site.name}</dd>
          </div>
          <div>
            <dt className="text-muted">Phone</dt>
            <dd className="mt-1 font-semibold">
              <a href={site.phoneHref} className="link-line">
                {site.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">Email</dt>
            <dd className="mt-1 font-semibold">
              <a href={`mailto:${site.email}`} className="link-line">
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-muted">Address</dt>
            <dd className="mt-1 font-semibold">{site.addressLines.join(", ")}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted">Social links</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <a key={social.href} href={social.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-3.5 py-1.5 font-semibold hover:border-ink">
                  {social.label} ↗
                </a>
              ))}
            </dd>
          </div>
        </dl>
      </section>

      {!IS_BACKEND && (
        <section className="mt-6 rounded-[2rem] border border-line bg-white p-6 md:p-8">
          <h2 className="display text-2xl">Preview data</h2>
          <p className="mt-2 text-sm text-ink-soft">
            {isLocalStoreModified()
              ? "Projects edited in preview mode are stored in this browser."
              : "No local edits yet — the portfolio uses the bundled catalogue."}
          </p>
          <button type="button" onClick={resetLocal} className="mt-4 rounded-full border border-orange/40 px-4 py-2 text-sm font-semibold text-orange-deep hover:bg-orange-soft">
            Reset local preview data
          </button>
          {message && (
            <p role="status" className="mt-3 text-sm font-medium text-blue-deep">
              {message}
            </p>
          )}
        </section>
      )}
    </div>
  );
}
