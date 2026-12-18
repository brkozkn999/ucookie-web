import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "UCookie",
    short_name: "UCookie",
    start_url: "/",
    display: "browser",
    background_color: "#ffbc58",
    theme_color: "#ffbc58",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
