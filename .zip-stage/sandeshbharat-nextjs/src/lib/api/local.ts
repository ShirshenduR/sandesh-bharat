import { seedProjects } from "@/lib/content";
import type { Project, ProjectInput } from "@/lib/types";

/**
 * Local preview storage used when NEXT_PUBLIC_API_BASE_URL is not configured.
 * It lets the admin screens work against browser localStorage so the UI can be
 * demonstrated before the ASP.NET Core backend exists. Changes stay in this
 * browser only; once the API is connected these functions are never called.
 */
const STORAGE_KEY = "sandeshbharat.projects.v1";

const clone = (projects: Project[]) => projects.map((project) => ({ ...project }));

function hasWindow() {
  return typeof window !== "undefined";
}

function readStored(): Project[] | null {
  if (!hasWindow()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { projects?: Project[] };
    return Array.isArray(parsed.projects) ? parsed.projects : null;
  } catch {
    return null;
  }
}

function writeStored(projects: Project[]) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ projects, savedAt: new Date().toISOString() }));
}

export function listLocalProjects(): Project[] {
  return readStored() ?? clone(seedProjects);
}

export function getLocalProject(id: number): Project | undefined {
  return listLocalProjects().find((project) => project.id === id);
}

export function createLocalProject(input: ProjectInput): Project {
  const projects = listLocalProjects();
  const id = projects.reduce((max, project) => Math.max(max, project.id), 0) + 1;
  const project: Project = { id, ...input };
  writeStored([...projects, project]);
  return project;
}

export function updateLocalProject(id: number, input: ProjectInput): Project {
  const projects = listLocalProjects();
  const index = projects.findIndex((project) => project.id === id);
  if (index === -1) throw new Error("Project not found.");
  const project: Project = { ...projects[index], ...input, id };
  projects[index] = project;
  writeStored(projects);
  return project;
}

export function deleteLocalProject(id: number) {
  writeStored(listLocalProjects().filter((project) => project.id !== id));
}

export function resetLocalProjects() {
  if (hasWindow()) window.localStorage.removeItem(STORAGE_KEY);
}

export function isLocalStoreModified() {
  return hasWindow() && window.localStorage.getItem(STORAGE_KEY) !== null;
}

/** Resize an uploaded screenshot in the browser so it fits comfortably in localStorage. */
export function imageFileToLocalUrl(file: File, maxWidth = 960): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) {
      reject(new Error("Please choose an image file."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read that file."));
    reader.onload = () => {
      const image = new window.Image();
      image.onerror = () => reject(new Error("Could not read that image."));
      image.onload = () => {
        const scale = Math.min(1, maxWidth / image.naturalWidth);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.naturalWidth * scale);
        canvas.height = Math.round(image.naturalHeight * scale);
        const context = canvas.getContext("2d");
        if (!context) {
          reject(new Error("Your browser cannot process images."));
          return;
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.82));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
