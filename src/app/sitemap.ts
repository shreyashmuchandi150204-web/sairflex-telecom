import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/mobile",
    "/broadband",
    "/business",
    "/coverage",
    "/about-us",
    "/contact-us",
    "/support",
    "/topup",
    "/login",
    "/register",
    "/privacy",
    "/terms",
  ];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/mobile" || route === "/broadband" || route === "/business" ? 0.9 : 0.7,
  }));
}
