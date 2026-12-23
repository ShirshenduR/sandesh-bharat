type IconProps = { className?: string };

const stroke = (className = "h-4 w-4") => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className,
  "aria-hidden": true,
});

const solid = (className = "h-4 w-4") => ({ viewBox: "0 0 24 24", fill: "currentColor", className, "aria-hidden": true });

export const ArrowUpRight = ({ className }: IconProps) => (
  <svg {...stroke(className)}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowRight = ({ className }: IconProps) => (
  <svg {...stroke(className)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowLeft = ({ className }: IconProps) => (
  <svg {...stroke(className)}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const Phone = ({ className }: IconProps) => (
  <svg {...stroke(className)}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
);
export const Mail = ({ className }: IconProps) => (
  <svg {...stroke(className)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const Pin = ({ className }: IconProps) => (
  <svg {...stroke(className)}><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
);
export const Search = ({ className }: IconProps) => (
  <svg {...stroke(className)}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);
export const Close = ({ className }: IconProps) => (
  <svg {...stroke(className)}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Check = ({ className }: IconProps) => (
  <svg {...stroke(className)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const ChevronDown = ({ className }: IconProps) => (
  <svg {...stroke(className)}><path d="m6 9 6 6 6-6" /></svg>
);
export const XLogo = ({ className }: IconProps) => (
  <svg {...solid(className)}><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23zM17.08 19.77h1.83L7.08 4.13H5.12z" /></svg>
);
export const Facebook = ({ className }: IconProps) => (
  <svg {...solid(className)}><path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.55-1.5h1.65V4.6c-.3-.04-1.27-.12-2.4-.12-2.4 0-4 1.45-4 4.1v2.3H7.6V14h2.7v8z" /></svg>
);
export const LinkedIn = ({ className }: IconProps) => (
  <svg {...solid(className)}><path d="M6.94 8.98H3.56V20h3.38zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92M20.44 13.7c0-3.06-1.63-4.94-4.24-4.94-1.7 0-2.7.93-3.1 1.6V8.98H9.86V20h3.38v-5.74c0-1.5.6-2.45 1.9-2.45 1.2 0 1.92.86 1.92 2.45V20h3.38z" /></svg>
);
