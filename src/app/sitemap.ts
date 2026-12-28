import type { MetadataRoute } from "next";
import { getAllPublicRoutes } from "@/lib/routes";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = getAllPublicRoutes();
  const now = new Date();

  return routes.map((route) => ({
    url: `${SITE.url}${route.path === "/" ? "" : route.path}`,
    lastModified: now,
    changeFrequency: route.section === "work" ? "weekly" : "monthly",
    priority: route.priority,
  }));
}
