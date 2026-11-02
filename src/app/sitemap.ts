import { MetadataRoute } from "next";
import { SERVICES_DATA } from "@/lib/services";
import { DESTINATIONS_DATA } from "@/lib/destinations";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.mishkatint.com";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/destinations",
    "/group",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const serviceRoutes = Object.keys(SERVICES_DATA).map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const destinationRoutes = Object.keys(DESTINATIONS_DATA).map((slug) => ({
    url: `${baseUrl}/destinations/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...serviceRoutes, ...destinationRoutes];
}

