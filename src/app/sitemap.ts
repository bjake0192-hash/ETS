import type { MetadataRoute } from "next";
import { services, sectors, projects } from "@/lib/content";

export const dynamic = "force-static";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ets-ltd.com";

type ChangeFrequency = MetadataRoute.Sitemap[number]["changeFrequency"];

interface RouteEntry {
  path: string;
  priority: number;
  changeFrequency: ChangeFrequency;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: RouteEntry[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "services", priority: 0.9, changeFrequency: "monthly" },
    { path: "sectors", priority: 0.8, changeFrequency: "monthly" },
    { path: "projects", priority: 0.7, changeFrequency: "monthly" },
    { path: "about", priority: 0.8, changeFrequency: "monthly" },
    { path: "contact", priority: 0.9, changeFrequency: "monthly" },
    { path: "privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  const detailRoutes: RouteEntry[] = [
    ...services.map((service) => ({
      path: `services/${service.slug}`,
      priority: 0.7,
      changeFrequency: "monthly" as ChangeFrequency,
    })),
    ...sectors.map((sector) => ({
      path: `sectors/${sector.slug}`,
      priority: 0.6,
      changeFrequency: "monthly" as ChangeFrequency,
    })),
    ...projects.map((project) => ({
      path: `projects/${project.slug}`,
      priority: 0.5,
      changeFrequency: "monthly" as ChangeFrequency,
    })),
  ];

  const lastModified = new Date();

  return [...staticRoutes, ...detailRoutes].map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}/${path ? `${path}/` : ""}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
