import type { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"
import { PAGES, type PageKey, SITE_URL, pageAlternates, pageUrl } from "@/lib/seo"

// Fecha del build: cada deploy actualiza lastmod. Si una pagina cambia sin deploy, no aplica.
const BUILD_DATE = new Date()

const PRIORITY: Record<PageKey, number> = {
  home: 1,
  serviceIP: 0.9,
  serviceStartups: 0.8,
  serviceInternet: 0.8,
  serviceAI: 0.8,
  serviceGeneral: 0.8,
  availability: 0.8,
  brandRegister: 0.8,
  guide: 0.9,
  niceClasses: 0.8,
  about: 0.7,
  contact: 0.7,
  privacy: 0.2,
  disclaimer: 0.2,
  terms: 0.2,
}

export default function sitemap(): MetadataRoute.Sitemap {
  return (Object.keys(PAGES) as PageKey[]).flatMap((page) =>
    routing.locales.map((locale) => ({
      url: pageUrl(page, locale),
      lastModified: BUILD_DATE,
      changeFrequency: page === "home" ? "weekly" : "monthly",
      priority: PRIORITY[page],
      alternates: { languages: pageAlternates(page) },
      ...(page === "home" && {
        images: [`${SITE_URL}/${locale}/opengraph-image`],
      }),
    }))
  )
}
