import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  const site = process.env.NEXT_PUBLIC_SITE_URL;
  const publicSite = process.env.NODE_ENV === "production" && Boolean(site);
  return {
    rules: {
      userAgent: "*",
      allow: publicSite ? "/" : undefined,
      disallow: publicSite ? undefined : "/",
    },
    ...(publicSite && site
      ? { sitemap: `${site}/sitemap.xml`, host: site }
      : {}),
  };
}
