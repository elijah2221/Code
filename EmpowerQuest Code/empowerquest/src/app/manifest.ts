import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EmpowerQuest",
    short_name: "EmpowerQuest",
    description: "A daily checklist for small, intentional habits.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#101b2a",
    theme_color: "#101b2a",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
