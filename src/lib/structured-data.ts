import { getTranslations } from "next-intl/server"
import { teamData } from "@/utils/team-data"
import {
  type Locale,
  type PageKey,
  SERVICE_PAGES,
  SITE_NAME,
  SITE_URL,
  pageUrl,
} from "./seo"

// Datos estructurados (schema.org / JSON-LD). Le dicen a Google y a los buscadores con IA
// (ChatGPT, Perplexity, Gemini, Claude) quien es el estudio, donde esta, que hace y quien lo integra.
// Solo se declaran datos que ya figuran en el sitio: no inventar horarios, coordenadas ni resenas.

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

export const CONTACT = {
  phone: "+54 11 4782-9952",
  whatsapp: "+54 9 11 6360-6526",
  email: "info@lmlegales.com.ar",
  street: "Av. del Libertador 5990, piso 3, oficina 308",
  locality: "Ciudad Autónoma de Buenos Aires",
  region: "CABA",
  postalCode: "C1428",
  country: "AR",
} as const

export const SOCIAL = [
  "https://www.instagram.com/lmlegales/",
  "https://www.linkedin.com/company/litvin-marzorati-legales/",
  "https://www.facebook.com/Lmlegales",
] as const

// Rankings que aparecen como logos en la franja de reconocimientos de la home.
// INTA, Latin Lawyer y WIPR no van aca: el logo no dice si es premio, mencion o membresia.
const AWARDS = [
  "Chambers and Partners Latin America 2023 – Top Ranked",
  "The Legal 500 Latin America – Leading Firm",
  "WTR 1000 (World Trademark Review)",
  "IP Stars – Managing IP",
  "Leaders League – Ranked Firm 2022",
  "Best Lawyers",
]

const KNOWS_ABOUT: Record<Locale, string[]> = {
  es: [
    "Propiedad intelectual",
    "Registro de marcas",
    "Patentes",
    "Modelos de utilidad",
    "Derecho de autor",
    "Software",
    "Derecho de internet",
    "Comercio electrónico",
    "Inteligencia artificial",
    "Metaverso",
    "Contratos comerciales",
    "Startups y emprendedores",
  ],
  en: [
    "Intellectual property",
    "Trademark registration",
    "Patents",
    "Utility models",
    "Copyright",
    "Software",
    "Internet law",
    "E-commerce",
    "Artificial intelligence",
    "Metaverse",
    "Commercial contracts",
    "Startups and entrepreneurs",
  ],
}

/** Estudio juridico + sitio web. Va en todas las paginas (layout). */
export async function siteSchema(locale: Locale) {
  const tMeta = await getTranslations({ locale, namespace: "Metadata" })
  const tTeam = await getTranslations({ locale, namespace: "Team" })

  const employees = teamData.map((person) => ({
    "@type": "Person",
    name: person.name,
    jobTitle: tTeam(`positions.${person.positionKey}`),
    sameAs: [person.linkedIn],
    worksFor: { "@id": ORG_ID },
  }))

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: ["LM Legales", "LMLegales", "Litvin Legales"],
        url: `${SITE_URL}/${locale}`,
        logo: `${SITE_URL}/logo-new.png`,
        image: `${SITE_URL}/${locale}/opengraph-image`,
        description: tMeta("home.description"),
        email: CONTACT.email,
        telephone: CONTACT.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: CONTACT.street,
          addressLocality: CONTACT.locality,
          addressRegion: CONTACT.region,
          postalCode: CONTACT.postalCode,
          addressCountry: CONTACT.country,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: CONTACT.phone,
            email: CONTACT.email,
            availableLanguage: ["Spanish", "English"],
          },
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: CONTACT.whatsapp,
            description: "WhatsApp",
            availableLanguage: ["Spanish", "English"],
          },
        ],
        areaServed: [
          { "@type": "Country", name: "Argentina" },
          { "@type": "Place", name: locale === "es" ? "Latinoamérica" : "Latin America" },
          { "@type": "Place", name: locale === "es" ? "Todo el mundo" : "Worldwide" },
        ],
        knowsAbout: KNOWS_ABOUT[locale],
        knowsLanguage: ["es", "en"],
        award: AWARDS,
        founder: employees
          .filter((e) => ["Melisa Litvin", "Osvaldo Marzorati"].includes(e.name))
          .map((p) => ({ "@type": p["@type"], name: p.name, jobTitle: p.jobTitle, sameAs: p.sameAs })),
        employee: employees,
        sameAs: SOCIAL,
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: ["es", "en"],
        publisher: { "@id": ORG_ID },
      },
    ],
  }
}

/** Migas de pan: Inicio > [intermedias] > pagina actual. */
export async function breadcrumbSchema(
  locale: Locale,
  trail: { page: PageKey; name: string }[]
) {
  const tNav = await getTranslations({ locale, namespace: "Nav" })
  const items = [{ name: tNav("inicio"), url: pageUrl("home", locale) }].concat(
    trail.map((t) => ({ name: t.name, url: pageUrl(t.page, locale) }))
  )
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

/** Pagina de servicio: el Service, quien lo presta y sus migas de pan. */
export async function serviceSchema(
  locale: Locale,
  page: (typeof SERVICE_PAGES)[number],
  name: string
) {
  const tMeta = await getTranslations({ locale, namespace: "Metadata" })
  const tNav = await getTranslations({ locale, namespace: "Nav" })
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl(page, locale)}#service`,
      name,
      serviceType: name,
      description: tMeta(`${page}.description`),
      url: pageUrl(page, locale),
      inLanguage: locale,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "Country", name: "Argentina" },
    },
    await breadcrumbSchema(locale, [
      { page: "home", name: tNav("servicios") },
      { page, name },
    ]).then((b) => ({
      // "Servicios" no tiene pagina propia: la miga intermedia apunta a la seccion de la home.
      ...b,
      itemListElement: b.itemListElement.map((i) =>
        i.position === 2 ? { ...i, item: `${pageUrl("home", locale)}#servicios` } : i
      ),
    })),
  ]
}

/** FAQPage a partir de las preguntas frecuentes de messages/{locale}.json. */
export async function faqSchema(locale: Locale) {
  const t = await getTranslations({ locale, namespace: "FAQ" })
  const raw = t.raw("questions") as Record<string, { q: string; a: string }>
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: Object.values(raw).map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }
}
