import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { routing } from "@/i18n/routing"

// Dominio canonico. Todas las URLs absolutas (canonical, hreflang, sitemap, JSON-LD, Open Graph)
// salen de aca. Se puede pisar con NEXT_PUBLIC_SITE_URL (por ejemplo en un preview de Vercel).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.lmlegales.com.ar"
).replace(/\/$/, "")

export const SITE_NAME = "Litvin Marzorati Legales"

export type Locale = (typeof routing.locales)[number]

// Cada pagina indexable con su ruta en cada idioma. Las legales tienen slug propio por idioma;
// la version cruzada (/en/politica-privacidad, /es/terms-of-use) redirige en next.config.js.
export const PAGES = {
  home: { es: "", en: "" },
  about: { es: "/about", en: "/about" },
  contact: { es: "/contacto", en: "/contacto" },
  availability: {
    es: "/consulta-disponibilidad",
    en: "/consulta-disponibilidad",
  },
  brandRegister: { es: "/brand-register", en: "/brand-register" },
  serviceIP: {
    es: "/servicios/propiedad-intelectual",
    en: "/servicios/propiedad-intelectual",
  },
  serviceGeneral: {
    es: "/servicios/asesoramiento-general",
    en: "/servicios/asesoramiento-general",
  },
  serviceInternet: { es: "/servicios/internet", en: "/servicios/internet" },
  serviceStartups: {
    es: "/servicios/emprendedores",
    en: "/servicios/emprendedores",
  },
  serviceAI: { es: "/servicios/metaverso-e-ia", en: "/servicios/metaverso-e-ia" },
  privacy: { es: "/politica-privacidad", en: "/privacy-policy" },
  disclaimer: { es: "/descargo-de-responsabilidad", en: "/disclaimer" },
  terms: { es: "/condiciones-de-uso", en: "/terms-of-use" },
} as const satisfies Record<string, Record<Locale, string>>

export type PageKey = keyof typeof PAGES

export const SERVICE_PAGES = [
  "serviceIP",
  "serviceGeneral",
  "serviceInternet",
  "serviceStartups",
  "serviceAI",
] as const satisfies readonly PageKey[]

/** URL absoluta de una pagina en un idioma. */
export const pageUrl = (page: PageKey, locale: Locale) =>
  `${SITE_URL}/${locale}${PAGES[page][locale]}`

/** hreflang de una pagina: un enlace por idioma mas x-default (espanol, el idioma por defecto). */
export const pageAlternates = (page: PageKey) => ({
  ...Object.fromEntries(
    routing.locales.map((l) => [l, pageUrl(page, l)] as const)
  ),
  "x-default": pageUrl(page, routing.defaultLocale),
})

export const OG_LOCALE: Record<Locale, string> = { es: "es_AR", en: "en_US" }

/**
 * Imagen para compartir (app/[locale]/opengraph-image.tsx). Se declara a mano porque, cuando una
 * pagina define su propio openGraph, Next no le agrega la imagen del segmento padre.
 */
export const ogImages = (locale: Locale) => [
  {
    url: `${SITE_URL}/${locale}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: SITE_NAME,
  },
]

/**
 * Metadata completa de una pagina: title, description, canonical, hreflang, Open Graph y Twitter.
 * Los textos viven en messages/{locale}.json bajo Metadata.{page}.
 */
export async function buildMetadata(
  page: PageKey,
  locale: Locale,
  options: { noindex?: boolean } = {}
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" })
  const title = t(`${page}.title`)
  const description = t(`${page}.description`)
  const url = pageUrl(page, locale)
  const images = ogImages(locale)

  return {
    // La home lleva el titulo completo, sin el sufijo de la plantilla.
    title: page === "home" ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: pageAlternates(page),
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      locale: OG_LOCALE[locale],
      alternateLocale: routing.locales
        .filter((l) => l !== locale)
        .map((l) => OG_LOCALE[l]),
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images,
    },
    ...(options.noindex && { robots: { index: false, follow: true } }),
  }
}

/** Serializa JSON-LD para un <script>, escapando "<" para que no se pueda cerrar la etiqueta. */
export const jsonLd = (data: unknown) =>
  JSON.stringify(data).replace(/</g, "\\u003c")

/** Props de una pagina bajo [locale]. Next tipa el segmento como string. */
export type LocalePageProps = { params: Promise<{ locale: string }> }

/** El layout ya devolvio 404 para cualquier otro valor: aca el locale siempre es valido. */
export const asLocale = (locale: string) => locale as Locale
