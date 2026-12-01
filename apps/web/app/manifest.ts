import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "NEXARIS",
    short_name: "NEXARIS",
    description: "NEXARIS — WE ARE NEXT.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#000000",
    icons: [
      {
        src: "/brand/icons/app/nexaris-app-icon-dark-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/brand/icons/app/nexaris-app-icon-dark-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
