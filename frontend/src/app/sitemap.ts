import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { SITE_URL } from "@/lib/seo";

const staticPaths = [
  "/",
  "/about",
  "/skills",
  "/projects",
  "/contact",
  "/journal",
  "/resume",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...staticPaths.map((path) => ({
      url: new URL(path, SITE_URL).toString(),
    })),
    ...projects.map((project) => ({
      url: new URL(`/projects/${project.slug}`, SITE_URL).toString(),
    })),
  ];
}
