import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { getActiveUpdates } from "@/lib/updates";
import { getAllCourses } from "@/lib/courses";
import { SITE_URL } from "@/lib/packages";
import { TOOLS } from "@/lib/tools";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, priority: 1 },
    { url: `${SITE_URL}/tools`, priority: 0.9 },
    ...TOOLS.filter((t) => t.live).map((t) => ({ url: `${SITE_URL}/tools/${t.slug}`, priority: 0.8 })),
    { url: `${SITE_URL}/courses`, priority: 0.9 },
    ...getAllCourses().map((c) => ({ url: `${SITE_URL}/courses/${c.slug}`, priority: 0.8 })),
    { url: `${SITE_URL}/youtube-updates`, changeFrequency: "daily", priority: 0.8 },
    ...getActiveUpdates().map((n) => ({ url: `${SITE_URL}/youtube-updates/${n.slug}`, lastModified: n.date, priority: 0.6 })),
    { url: `${SITE_URL}/hall-of-fame`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/blog`, priority: 0.8 },
    ...getAllPosts().map((p) => ({ url: `${SITE_URL}/blog/${p.slug}`, lastModified: p.date, priority: 0.7 })),
    { url: `${SITE_URL}/partners`, priority: 0.4 },
    { url: `${SITE_URL}/privacy`, priority: 0.2 },
  ];
}
