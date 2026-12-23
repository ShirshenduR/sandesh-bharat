import type { ProjectCategory } from "@/lib/types";

export const categories: { key: ProjectCategory; label: string }[] = [
  { key: "higher", label: "Higher education" },
  { key: "school", label: "Schools" },
  { key: "health", label: "Healthcare" },
  { key: "public", label: "Temples & public life" },
  { key: "org", label: "Organisations" },
  { key: "business", label: "Business" },
];

export const categoryKeys = categories.map((c) => c.key);

export const categoryLabel = (key: string) => categories.find((c) => c.key === key)?.label ?? "Website";

export const isCategory = (value: string): value is ProjectCategory => categories.some((c) => c.key === value);
