import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/seo"

// Rastreo abierto para buscadores y para los crawlers de IA (GPTBot, OAI-SearchBot, PerplexityBot,
// ClaudeBot, Google-Extended...): todos entran por "*". Si algun dia se quiere excluir uno, va en
// su propio grupo y hay que repetir ahi los disallow, porque un grupo propio ignora el de "*".
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/es/payment", "/en/payment"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
