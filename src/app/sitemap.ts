import type { MetadataRoute } from "next";
import { treatments } from "@/data/treatments";

export const dynamic = "force-static";

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aurea-dental.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/tratamientos/",
    "/especialistas/",
    "/nosotros/",
    "/contacto/",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const treatmentRoutes = treatments.map((treatment) => ({
    url: `${BASE_URL}/tratamientos/${treatment.slug}/`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...treatmentRoutes];
}
