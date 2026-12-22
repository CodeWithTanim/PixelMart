import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3000").replace(/\/+$/, "");
  const routes = ["", "/explore", "/become-seller", "/about", "/contact", "/privacy-policy", "/terms"];
  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/explore" ? "daily" : "monthly",
    priority: route === "" ? 1 : route === "/explore" ? 0.9 : 0.7,
  }));
}
