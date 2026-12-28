import type { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"
import { PAGES, type PageKey, SITE_URL, localePath, pageAlternates, pageUrl } from "@/lib/seo"
import { BIOS } from "@/content/bios"

// Fecha del build: cada deploy actualiza lastmod. Si una pagina cambia sin deploy, no aplica.
const BUILD_DATE = new Date()

const PRIORITY: Record<PageKey, number> = {
  home: 1,
  serviceTrademark: 0.9,
  serviceIP: 0.9,
  serviceStartups: 0.8,
  serviceInternet: 0.8,
  serviceAI: 0.8,
  serviceGeneral: 0.8,
  availability: 0.8,
  brandRegister: 0.8,
  guide: 0.9,
  niceClasses: 0.8,
  guideRenewal: 0.8,
  guideOpposition: 0.8,
  guidePatents: 0.8,
  guideCopyright: 0.8,
  guideAbroad: 0.8,
  fees: 0.8,
  faq: 0.8,
  press: 0.6,
  about: 0.7,
  contact: 0.7,
  privacy: 0.2,
  disclaimer: 0.2,
  terms: 0.2,
}

// Perfiles de los socios (/equipo/<slug>), con su par en el otro idioma.
const profiles = (): MetadataRoute.Sitemap =>
  BIOS.flatMap((bio) => {
    const url = (l: string) => `${SITE_URL}${localePath(l, "/equipo/[slug]", undefined, { slug: bio.slug })}`
    const languages = { ...Object.fromEntries(routing.locales.map((l) => [l, url(l)])), "x-default": url("es") }
    return routing.locales.map((locale) => ({
      url: url(locale),
      lastModified: BUILD_DATE,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: { languages },
    }))
  })

export default function sitemap(): MetadataRoute.Sitemap {
  return [...pagesMap(), ...profiles()]
}

const pagesMap = (): MetadataRoute.Sitemap =>
  (Object.keys(PAGES) as PageKey[]).flatMap((page) =>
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
