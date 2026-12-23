import { ArrowLeft, ArrowRight } from "@/components/ui/icons";

type Props = {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
  disabled?: boolean;
  label?: string;
};

export const totalPagesOf = (total: number, pageSize: number) => Math.max(1, Math.ceil(total / pageSize));

/** Numbered pages with ellipses, e.g. 1 … 4 5 6 … 12 */
export function pageItems(current: number, totalPages: number): (number | "gap")[] {
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const wanted = new Set<number>([1, totalPages, current, current - 1, current + 1]);
  if (current <= 3) [2, 3, 4].forEach((n) => wanted.add(n));
  if (current >= totalPages - 2) [totalPages - 3, totalPages - 2, totalPages - 1].forEach((n) => wanted.add(n));
  const sorted = [...wanted].filter((n) => n >= 1 && n <= totalPages).sort((a, b) => a - b);
  const result: (number | "gap")[] = [];
  sorted.forEach((n, i) => {
    if (i > 0 && n - sorted[i - 1] > 1) result.push("gap");
    result.push(n);
  });
  return result;
}

export function Pagination({ page, pageSize, total, onChange, disabled = false, label = "Pagination" }: Props) {
  const totalPages = totalPagesOf(total, pageSize);
  if (totalPages <= 1) return null;

  const buttonBase = "grid h-10 min-w-10 place-items-center rounded-full border px-3 text-sm font-semibold transition-colors";

  return (
    <nav aria-label={label} className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onChange(page - 1)}
        disabled={disabled || page <= 1}
        aria-label="Previous page"
        className={`${buttonBase} border-line bg-white text-ink hover:border-ink disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ArrowLeft />
      </button>

      {pageItems(page, totalPages).map((item, i) =>
        item === "gap" ? (
          <span key={`gap-${i}`} aria-hidden="true" className="px-1 text-muted">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => onChange(item)}
            disabled={disabled}
            aria-label={`Page ${item}`}
            aria-current={item === page ? "page" : undefined}
            className={`${buttonBase} ${item === page ? "border-ink bg-ink text-white" : "border-line bg-white text-ink hover:border-ink"}`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        onClick={() => onChange(page + 1)}
        disabled={disabled || page >= totalPages}
        aria-label="Next page"
        className={`${buttonBase} border-line bg-white text-ink hover:border-ink disabled:cursor-not-allowed disabled:opacity-40`}
      >
        <ArrowRight />
      </button>
    </nav>
  );
}
