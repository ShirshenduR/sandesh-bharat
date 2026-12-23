"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useSyncExternalStore, type ReactNode } from "react";
import { LogoMark } from "@/components/brand/LogoMark";
import { API_BASE_URL, IS_BACKEND, clearSession, getSessionRaw, parseSession, subscribeSession } from "@/lib/api";

const links = [
  { href: "/admin", label: "Dashboard", match: (p: string) => p === "/admin" },
  { href: "/admin/projects", label: "Portfolio projects", match: (p: string) => p.startsWith("/admin/projects") },
  { href: "/admin/enquiries", label: "Enquiries", match: (p: string) => p.startsWith("/admin/enquiries") },
  { href: "/admin/settings", label: "Settings", match: (p: string) => p.startsWith("/admin/settings") },
];

const normalize = (pathname: string) => pathname.replace(/\/+$/, "") || "/";
const serverSnapshot = () => null;
const clientSnapshot = () => true;

/** Client-side guard + chrome for the admin area (the exported site has no server runtime). */
export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = normalize(usePathname());
  const router = useRouter();
  const isLogin = pathname === "/admin/login";
  // During static prerender + hydration the session snapshot is unknown; only redirect once on the client.
  const hydrated = useSyncExternalStore(subscribeSession, clientSnapshot, () => false);
  const rawSession = useSyncExternalStore(subscribeSession, getSessionRaw, serverSnapshot);
  const session = useMemo(() => parseSession(rawSession), [rawSession]);

  useEffect(() => {
    if (!isLogin && hydrated && !session) router.replace("/admin/login/");
  }, [isLogin, hydrated, session, router]);

  if (isLogin) return <>{children}</>;

  if (!session) {
    return (
      <div className="grid min-h-screen place-items-center bg-paper text-sm text-muted" role="status">
        Redirecting to sign in…
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper lg:grid lg:grid-cols-[264px_1fr]">
      <aside className="border-b border-line bg-white lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <div className="flex h-full flex-col p-5">
          <Link href="/admin" className="flex items-center gap-3">
            <LogoMark className="h-9 w-auto" />
            <span>
              <span className="display block text-lg leading-none">Sandesh Tech Soft</span>
              <span className="mt-1 block text-xs text-muted">Admin</span>
            </span>
          </Link>

          <nav className="mt-8 flex flex-wrap gap-1 lg:flex-col" aria-label="Admin">
            {links.map((link) => {
              const active = link.match(pathname);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${active ? "bg-ink text-white" : "text-ink-soft hover:bg-sand hover:text-ink"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-line bg-paper p-3 text-xs leading-relaxed">
            <p className="font-semibold text-ink">{IS_BACKEND ? "Connected to backend" : "Preview mode"}</p>
            {IS_BACKEND ? (
              <p className="mt-1 break-all text-muted">{API_BASE_URL}</p>
            ) : (
              <p className="mt-1 text-muted">Changes are saved in this browser only. Set NEXT_PUBLIC_API_BASE_URL to publish to the ASP.NET Core API.</p>
            )}
          </div>

          <div className="mt-6 border-t border-line pt-4 text-sm lg:mt-auto">
            <p className="truncate px-3 font-semibold">{session.user.name}</p>
            <p className="truncate px-3 text-xs text-muted">
              {session.user.username}
              {session.user.email ? ` · ${session.user.email}` : ""}
            </p>
            <Link href="/" className="mt-3 block rounded-xl px-3 py-2 text-ink-soft hover:bg-sand hover:text-ink">
              View website ↗
            </Link>
            <button
              type="button"
              onClick={() => {
                clearSession();
                router.replace("/admin/login/");
              }}
              className="block w-full rounded-xl px-3 py-2 text-left font-medium text-orange-deep hover:bg-orange-soft"
            >
              Sign out
            </button>
          </div>
        </div>
      </aside>
      <main className="min-w-0 p-5 md:p-8 lg:p-10">{children}</main>
    </div>
  );
}
