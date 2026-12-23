"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type ChangeEvent, type FormEvent } from "react";
import { ApiError, createProject, updateProject, uploadProjectImage } from "@/lib/api";
import { categories, isCategory } from "@/lib/categories";
import type { Project, ProjectCategory, ProjectInput } from "@/lib/types";

const inputClass =
  "mt-1.5 block w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-blue";

type Values = { name: string; url: string; image: string; category: ProjectCategory; position: string; description: string };

const fromProject = (project: Project | undefined, nextPosition: number): Values => ({
  name: project?.name ?? "",
  url: project?.url ?? "",
  image: project?.image ?? "",
  category: project?.category ?? "higher",
  position: String(project?.position ?? nextPosition),
  description: project?.description ?? "",
});

const looksLikeImage = (value: string) => /^(https?:\/\/|\/|data:image\/)/i.test(value.trim());

export function ProjectForm({ project, nextPosition }: { project?: Project; nextPosition: number }) {
  const router = useRouter();
  const [values, setValues] = useState<Values>(() => fromProject(project, nextPosition));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failure, setFailure] = useState("");
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(false);
  const preview = useMemo(() => (looksLikeImage(values.image) ? values.image.trim() : ""), [values.image]);

  const set =
    (key: keyof Values) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [key]: value }));
      setErrors((current) => ({ ...current, [key]: "" }));
    };

  function validate() {
    const next: Record<string, string> = {};
    const name = values.name.trim();
    if (name.length < 2) next.name = "Enter the project name.";
    else if (name.length > 160) next.name = "Keep the name under 160 characters.";
    const url = values.url.trim();
    if (url && !/^https?:\/\/[^\s]+\.[^\s]+/i.test(url)) next.url = "Enter a full URL starting with http:// or https://, or leave it empty.";
    const image = values.image.trim();
    if (!image) next.image = "Add a screenshot URL or upload an image.";
    else if (!looksLikeImage(image)) next.image = "Use a URL, an /images/... path or upload an image.";
    const position = Number.parseInt(values.position, 10);
    if (!Number.isFinite(position) || position < 1) next.position = "Position must be a whole number of 1 or more.";
    if (!isCategory(values.category)) next.category = "Choose a category.";
    return next;
  }

  async function onFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setUploading(true);
    setFailure("");
    setErrors((current) => ({ ...current, image: "" }));
    try {
      const url = await uploadProjectImage(file);
      setValues((current) => ({ ...current, image: url }));
    } catch (err) {
      setFailure(err instanceof ApiError || err instanceof Error ? err.message : "Could not upload that image.");
    } finally {
      setUploading(false);
    }
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setFailure("");
    const found = validate();
    if (Object.keys(found).length) {
      setErrors(found);
      return;
    }
    const input: ProjectInput = {
      name: values.name.trim(),
      url: values.url.trim() || null,
      image: values.image.trim(),
      category: values.category,
      position: Number.parseInt(values.position, 10),
      ...(values.description.trim() ? { description: values.description.trim() } : {}),
    };
    setBusy(true);
    try {
      if (project) await updateProject(project.id, input);
      else await createProject(input);
      router.push("/admin/projects/");
    } catch (err) {
      setFailure(err instanceof ApiError || err instanceof Error ? err.message : "Could not save the project.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-8 xl:grid-cols-[1fr_360px]">
      <div className="rounded-[2rem] border border-line bg-white p-6 md:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block text-sm font-semibold sm:col-span-2">
            Project name
            <input value={values.name} onChange={set("name")} className={inputClass} placeholder="e.g. Mahayogi Gorakhnath University" aria-invalid={Boolean(errors.name)} />
            {errors.name && <span className="mt-1 block text-sm font-normal text-orange-deep">{errors.name}</span>}
          </label>

          <label className="block text-sm font-semibold sm:col-span-2">
            Website URL <span className="font-normal text-muted">(optional)</span>
            <input value={values.url} onChange={set("url")} className={inputClass} placeholder="https://example.edu.in/" aria-invalid={Boolean(errors.url)} />
            {errors.url && <span className="mt-1 block text-sm font-normal text-orange-deep">{errors.url}</span>}
          </label>

          <label className="block text-sm font-semibold">
            Category
            <select value={values.category} onChange={set("category")} className={inputClass}>
              {categories.map((category) => (
                <option key={category.key} value={category.key}>
                  {category.label}
                </option>
              ))}
            </select>
            {errors.category && <span className="mt-1 block text-sm font-normal text-orange-deep">{errors.category}</span>}
          </label>

          <label className="block text-sm font-semibold">
            Display position
            <input type="number" min={1} step={1} value={values.position} onChange={set("position")} className={inputClass} aria-invalid={Boolean(errors.position)} />
            <span className="mt-1 block text-xs font-normal text-muted">Lower numbers appear first on the portfolio page.</span>
            {errors.position && <span className="mt-1 block text-sm font-normal text-orange-deep">{errors.position}</span>}
          </label>

          <label className="block text-sm font-semibold sm:col-span-2">
            Short description <span className="font-normal text-muted">(optional)</span>
            <textarea rows={4} value={values.description} onChange={set("description")} className={inputClass} placeholder="One or two lines about the project." />
          </label>
        </div>

        <div className="mt-8 border-t border-line pt-6">
          <p className="text-sm font-semibold">Screenshot</p>
          <div className="mt-3 grid gap-4 md:grid-cols-[1fr_auto] md:items-end">
            <label className="block text-sm font-medium">
              Image URL or path
              <input value={values.image.startsWith("data:") ? "(uploaded image)" : values.image} onChange={set("image")} className={inputClass} placeholder="/images/work/001.webp or https://..." aria-invalid={Boolean(errors.image)} />
              {values.image.startsWith("data:") && <span className="mt-1 block text-xs font-normal text-muted">Using the image you uploaded. Paste a URL here to replace it.</span>}
              {errors.image && <span className="mt-1 block text-sm font-normal text-orange-deep">{errors.image}</span>}
            </label>
            <label className={`btn btn-outline cursor-pointer justify-center ${uploading ? "opacity-60" : ""}`}>
              <span className="btn-label">
                <span>{uploading ? "Uploading…" : "Upload image"}</span>
                <span aria-hidden="true">{uploading ? "Uploading…" : "Upload image"}</span>
              </span>
              <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={onFile} disabled={uploading} />
            </label>
          </div>
        </div>

        <p role="alert" className="mt-6 min-h-5 text-sm font-medium text-orange-deep">
          {failure}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-line pt-6">
          <button type="submit" disabled={busy || uploading} className="btn btn-primary disabled:opacity-60">
            <span className="btn-label">
              <span>{busy ? "Saving…" : project ? "Save changes" : "Add project"}</span>
              <span aria-hidden="true">{busy ? "Saving…" : project ? "Save changes" : "Add project"}</span>
            </span>
          </button>
          <Link href="/admin/projects" className="link-line font-semibold">
            Cancel
          </Link>
        </div>
      </div>

      <aside className="h-fit rounded-[2rem] border border-line bg-white p-5 xl:sticky xl:top-8">
        <p className="text-sm font-semibold">Preview</p>
        <div className="mt-3 overflow-hidden rounded-2xl border border-line bg-sand">
          <div className="flex items-center gap-1.5 border-b border-line bg-white px-3 py-2" aria-hidden="true">
            <i className="h-2 w-2 rounded-full bg-line" />
            <i className="h-2 w-2 rounded-full bg-line" />
            <i className="h-2 w-2 rounded-full bg-line" />
          </div>
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="" className="aspect-[16/10] w-full object-cover object-top" />
          ) : (
            <div className="grid aspect-[16/10] place-items-center text-sm text-muted">Image preview appears here</div>
          )}
        </div>
        <p className="mt-3 text-sm font-semibold">{values.name.trim() || "Project name"}</p>
        <p className="text-sm text-muted">{isCategory(values.category) ? categories.find((c) => c.key === values.category)?.label : ""}</p>
      </aside>
    </form>
  );
}
