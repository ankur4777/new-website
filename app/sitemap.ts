import type { MetadataRoute } from "next";
import { services, projects } from "@/lib/studio-content";
import { siteOrigin } from "@/lib/site-origin";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  return ["/", "/services", "/about", "/work", "/process", "/faq", "/contact", ...services.map(s=>`/services/${s.slug}`), ...projects.map(p=>`/work/${p.slug}`)].map(path=>({url:new URL(path,origin).href}));
}
