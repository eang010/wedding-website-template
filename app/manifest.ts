import type { MetadataRoute } from "next"
import { wedding } from "@/lib/wedding"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${wedding.displayName} Wedding`,
    short_name: wedding.shortName,
    description: `Wedding website for ${wedding.partner1} and ${wedding.partner2}`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#89CFF0",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  }
}
