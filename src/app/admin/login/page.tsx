"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { LogoMark } from "@/components/brand/LogoMark";
import { ApiError, IS_BACKEND, getSession, login } from "@/lib/api";

const inputClass =
  "mt-1.5 block w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (getSession()) router.replace("/admin/");
  }, [router]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await login(username, password);
      router.replace("/admin/");
    } catch (err) {
      setError(err instanceof ApiError || err instanceof Error ? err.message : "Could not sign in.");
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-paper px-5 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="flex items-center justify-center gap-3">
          <LogoMark className="h-11 w-auto" />
          <span className="display text-2xl">Sandesh Tech Soft</span>
        </Link>

        <form onSubmit={submit} noValidate className="mt-8 rounded-[2rem] border border-line bg-white p-7 shadow-[0_40px_80px_-55px_rgba(16,26,44,0.5)] md:p-9">
          <h1 className="display text-3xl">Admin sign in</h1>
          <p className="mt-2 text-sm text-ink-soft">Manage portfolio projects and enquiries.</p>

          {!IS_BACKEND && (
            <p className="mt-5 rounded-xl bg-orange-soft px-4 py-3 text-sm text-orange-deep">
              Preview mode: the backend is not connected yet, so any username and password will open the admin screens.
            </p>
          )}

          <label className="mt-6 block text-sm font-semibold">
            Username
            <input type="text" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} className={inputClass} placeholder="admin" />
          </label>
          <label className="mt-4 block text-sm font-semibold">
            Password
            <input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} placeholder="••••••••" />
          </label>

          <p role="alert" className="mt-4 min-h-5 text-sm font-medium text-orange-deep">
            {error}
          </p>

          <button type="submit" disabled={busy} className="btn btn-primary mt-2 w-full justify-center disabled:opacity-60">
            <span className="btn-label">
              <span>{busy ? "Signing in…" : "Sign in"}</span>
              <span aria-hidden="true">{busy ? "Signing in…" : "Sign in"}</span>
            </span>
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          <Link href="/" className="link-line font-semibold">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}
