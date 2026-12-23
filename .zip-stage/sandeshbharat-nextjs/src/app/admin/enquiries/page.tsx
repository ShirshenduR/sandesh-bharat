"use client";

import { useEffect, useState } from "react";
import { IS_BACKEND, listEnquiries } from "@/lib/api";
import { site } from "@/lib/site";
import type { Enquiry } from "@/lib/types";

const dateFormat = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" });

export default function AdminEnquiriesPage() {
  const [items, setItems] = useState<Enquiry[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!IS_BACKEND) return;
    const controller = new AbortController();
    listEnquiries(controller.signal)
      .then(setItems)
      .catch((err) => {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : "Could not load enquiries.");
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="mx-auto max-w-5xl">
      <header>
        <p className="eyebrow">Admin</p>
        <h1 className="display mt-3 text-4xl md:text-5xl">Enquiries</h1>
        <p className="mt-3 max-w-2xl text-ink-soft">Messages sent from the website contact form.</p>
      </header>

      {!IS_BACKEND ? (
        <div className="mt-8 rounded-[2rem] border border-line bg-white p-6 md:p-8">
          <p className="display text-2xl">Enquiries arrive by email.</p>
          <p className="mt-3 max-w-2xl text-ink-soft">
            The contact form opens the visitor&rsquo;s email app with a message addressed to the support inbox, so this frontend does not store enquiries.
            When the ASP.NET Core backend is connected, <code className="rounded bg-sand px-1.5 py-0.5 text-xs">GET /api/admin/enquiries</code> will list stored enquiries here.
          </p>
          <a href={`mailto:${site.email}`} className="btn btn-primary mt-6">
            <span className="btn-label">
              <span>Email {site.email}</span>
              <span aria-hidden="true">Email {site.email}</span>
            </span>
          </a>
        </div>
      ) : error ? (
        <p role="alert" className="mt-8 rounded-2xl bg-orange-soft px-5 py-4 text-sm font-medium text-orange-deep">
          {error}
        </p>
      ) : items === null ? (
        <p className="py-16 text-center text-sm text-muted">Loading enquiries…</p>
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-[2rem] border border-line bg-white p-6 text-center md:p-10">
          <p className="display text-2xl">No enquiries yet.</p>
          <p className="mt-2 text-sm text-muted">New messages from the contact form will appear here.</p>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {items.map((item) => (
            <li key={item.id} className="rounded-[1.75rem] border border-line bg-white p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-muted">{item.createdAt ? dateFormat.format(new Date(item.createdAt)) : ""}</p>
              </div>
              <p className="mt-1 text-sm text-ink-soft">
                <a href={`mailto:${item.email}`} className="link-line font-medium">
                  {item.email}
                </a>
                {item.phone ? (
                  <>
                    {" · "}
                    <a href={`tel:${item.phone.replace(/[^+\d]/g, "")}`} className="link-line font-medium">
                      {item.phone}
                    </a>
                  </>
                ) : null}
                {item.interest ? ` · ${item.interest}` : ""}
              </p>
              <p className="mt-4 whitespace-pre-line leading-relaxed text-ink-soft">{item.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
