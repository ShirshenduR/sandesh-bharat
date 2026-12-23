import { LOGO } from "./logo-paths";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox={LOGO.viewBox} className={className} aria-hidden="true">
      <path fill={LOGO.blue} d={LOGO.blueLeft} />
      <path fill={LOGO.blue} d={LOGO.blueRight} />
      <path fill={LOGO.orange} d={LOGO.orangeArc} />
    </svg>
  );
}
