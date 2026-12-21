import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Litvin Marzorati Legales",
    short_name: "LM Legales",
    description:
      "Estudio jurídico de propiedad intelectual y tecnología en Buenos Aires.",
    start_url: "/es",
    display: "browser",
    background_color: "#f0e9d9",
    theme_color: "#f0e9d9",
    lang: "es",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  }
}
