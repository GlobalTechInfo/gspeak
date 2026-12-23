import type { MetadataRoute } from "next";
import { siteDescription, siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} - Text to Speech`,
    short_name: "gspeak",
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0d1110",
    theme_color: "#0d1110",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
