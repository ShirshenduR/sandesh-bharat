import type { ReactNode } from "react";

function hostOf(url?: string | null) {
  if (!url) return "client website";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "client website";
  }
}

export function BrowserFrame({ url, children, className = "" }: { url?: string | null; children: ReactNode; className?: string }) {
  return (
    <div className={`browser ${className}`}>
      <div className="browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>{hostOf(url)}</span>
      </div>
      {children}
    </div>
  );
}
