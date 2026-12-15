import { site } from "@/constants/site";

export type Project = (typeof site.projects)[number] & {
  slug: string;
};

export function slugifyProjectName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getAllProjects(): Project[] {
  return site.projects.map((project) => ({
    ...project,
    slug: slugifyProjectName(project.name),
  }));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}
