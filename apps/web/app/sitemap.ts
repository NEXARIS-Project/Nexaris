import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000"
  ).replace(/\/$/u, "");
  return [
    "",
    "/servicios",
    "/proyectos",
    "/nosotros",
    "/contacto",
    "/privacidad",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.65,
  }));
}
