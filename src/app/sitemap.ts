import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ets-ltd.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "services", priority: 0.9, changeFrequency: "monthly" },
    { path: "sectors", priority: 0.8, changeFrequency: "monthly" },
    { path: "projects", priority: 0.7, changeFrequency: "monthly" },
    { path: "about", priority: 0.8, changeFrequency: "monthly" },
    { path: "contact", priority: 0.9, changeFrequency: "monthly" },
    { path: "privacy", priority: 0.3, changeFrequency: "yearly" },
    { path: "terms", priority: 0.3, changeFrequency: "yearly" },
  ];

  const lastModified = new Date();

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}/${path ? `${path}/` : ""}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
