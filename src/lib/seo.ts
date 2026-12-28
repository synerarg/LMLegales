import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { type AppPathname, routing } from "@/i18n/routing"

// Dominio canonico, sin www (en Vercel, www y lmlegales.vercel.app ya redirigen aca). Todas las URLs absolutas (canonical, hreflang, sitemap, JSON-LD, Open Graph)
// salen de aca. Se puede pisar con NEXT_PUBLIC_SITE_URL (por ejemplo en un preview de Vercel).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://lmlegales.com.ar"
).replace(/\/$/, "")

export const SITE_NAME = "Litvin Marzorati Legales"

export type Locale = (typeof routing.locales)[number]

// Cada pagina indexable y su ruta interna (carpeta en src/app/[locale]). El slug publico de cada
// idioma sale de routing.pathnames (src/i18n/routing.ts): hay una sola fuente de verdad.
export const PAGES = {
  home: "/",
  about: "/about",
  contact: "/contacto",
  availability: "/consulta-disponibilidad",
  brandRegister: "/brand-register",
  guide: "/como-registrar-una-marca",
  niceClasses: "/clases-de-niza",
  guideRenewal: "/renovacion-de-marca",
  guideOpposition: "/oposicion-de-marca",
  guidePatents: "/patentes",
  guideCopyright: "/derecho-de-autor-y-software",
  guideAbroad: "/marcas-en-el-exterior",
  fees: "/honorarios",
  faq: "/preguntas-frecuentes",
  press: "/prensa",
  serviceTrademark: "/servicios/registro-de-marca",
  serviceIP: "/servicios/propiedad-intelectual",
  serviceGeneral: "/servicios/asesoramiento-general",
  serviceInternet: "/servicios/internet",
  serviceStartups: "/servicios/emprendedores",
  serviceAI: "/servicios/metaverso-e-ia",
  privacy: "/politica-privacidad",
  disclaimer: "/descargo-de-responsabilidad",
  terms: "/condiciones-de-uso",
} as const satisfies Record<string, AppPathname>

/**
 * Ruta publica (con prefijo de idioma) de una ruta interna: localePath("es", "/about") -> "/es/sobre-nosotros".
 * Acepta tambien rutas que no estan en el mapa (las devuelve con el prefijo) y un ancla opcional.
 */
export const localePath = (
  locale: string,
  href: string,
  hash?: string,
  params?: Record<string, string>
) => {
  const map = routing.pathnames as Record<string, string | Record<string, string>>
  let key = href
  let values = { ...params }
  // Ruta interna con parametros ya completados (/equipo/melisa-litvin): buscar su plantilla.
  if (map[key] === undefined) {
    for (const template of Object.keys(map).filter((k) => k.includes("["))) {
      const names = [...template.matchAll(/\[(\w+)\]/g)].map((m) => m[1])
      const re = new RegExp(`^${template.replace(/\[\w+\]/g, "([^/]+)")}$`)
      const match = href.match(re)
      if (match) {
        key = template
        values = { ...Object.fromEntries(names.map((n, i) => [n, match[i + 1]])), ...params }
        break
      }
    }
  }
  const entry = map[key]
  let slug = entry === undefined ? href : typeof entry === "string" ? entry : entry[locale]
  for (const [name, value] of Object.entries(values)) slug = slug.replace(`[${name}]`, value)
  return `/${locale}${slug === "/" ? "" : slug}${hash ? `#${hash}` : ""}`
}

export type PageKey = keyof typeof PAGES

export const SERVICE_PAGES = [
  "serviceTrademark",
  "serviceIP",
  "serviceGeneral",
  "serviceInternet",
  "serviceStartups",
  "serviceAI",
] as const satisfies readonly PageKey[]

/** URL absoluta de una pagina en un idioma. */
export const pageUrl = (page: PageKey, locale: Locale) =>
  `${SITE_URL}${localePath(locale, PAGES[page])}`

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
  options: { noindex?: boolean; absoluteTitle?: boolean } = {}
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "Metadata" })
  const title = t(`${page}.title`)
  const description = t(`${page}.description`)
  const url = pageUrl(page, locale)
  const images = ogImages(locale)

  return {
    // La home (y los titulos largos de las guias) van completos, sin el sufijo de la plantilla.
    title: page === "home" || options.absoluteTitle ? { absolute: title } : title,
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

/** Precio formateado para mostrar ("$300.000" en espanol, "ARS 300,000" en ingles). */
export const formatArs = (value: number, locale: string) =>
  locale === "es"
    ? "$" + value.toLocaleString("es-AR", { maximumFractionDigits: 0 })
    : "ARS " + value.toLocaleString("en-US", { maximumFractionDigits: 0 })
