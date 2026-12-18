import { getTranslations } from "next-intl/server"
import { teamData } from "@/utils/team-data"
import { NICE_CLASSES } from "@/utils/nice-classes"
import { PRICE_PER_CLASS } from "./pricing"
import {
  type Locale,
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

/** Pagina de servicio: el Service y quien lo presta. Las migas de pan las pone <Breadcrumbs>. */
export async function serviceSchema(
  locale: Locale,
  page: (typeof SERVICE_PAGES)[number],
  name: string
) {
  const tMeta = await getTranslations({ locale, namespace: "Metadata" })
  return {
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
  }
}

/** Registro de marca online: el servicio con su precio por clase (el mismo que cobra el checkout). */
export async function trademarkOfferSchema(locale: Locale) {
  const tMeta = await getTranslations({ locale, namespace: "Metadata" })
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl("brandRegister", locale)}#service`,
    name: tMeta("brandRegister.title"),
    serviceType: locale === "es" ? "Registro de marca" : "Trademark registration",
    description: tMeta("brandRegister.description"),
    url: pageUrl("brandRegister", locale),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Argentina" },
    offers: {
      "@type": "Offer",
      url: pageUrl("brandRegister", locale),
      priceCurrency: "ARS",
      price: PRICE_PER_CLASS,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: PRICE_PER_CLASS,
        priceCurrency: "ARS",
        valueAddedTaxIncluded: false,
        unitText: locale === "es" ? "por clase de Niza, más IVA y tasas oficiales" : "per Nice class, plus VAT and official fees",
      },
      seller: { "@id": ORG_ID },
    },
  }
}

/** Guia de registro: HowTo con los pasos (los mismos que se ven en la pagina). */
export async function guideSchema(locale: Locale) {
  const t = await getTranslations({ locale, namespace: "Guide" })
  const tMeta = await getTranslations({ locale, namespace: "Metadata" })
  const steps = t.raw("steps") as { name: string; text: string }[]
  const url = pageUrl("guide", locale)
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: t("title"),
    description: tMeta("guide.description"),
    inLanguage: locale,
    url,
    publisher: { "@id": ORG_ID },
    estimatedCost: {
      "@type": "MonetaryAmount",
      currency: "ARS",
      value: PRICE_PER_CLASS,
    },
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
      url: `${url}#paso-${i + 1}`,
    })),
  }
}

/** Clases de Niza como conjunto de terminos definidos: facil de citar para buscadores con IA. */
export async function niceSchema(locale: Locale) {
  const t = await getTranslations({ locale, namespace: "Nice" })
  const url = pageUrl("niceClasses", locale)
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${url}#classes`,
    name: t("title"),
    description: t("intro"),
    inLanguage: locale,
    url,
    publisher: { "@id": ORG_ID },
    hasDefinedTerm: NICE_CLASSES.map((c) => ({
      "@type": "DefinedTerm",
      termCode: String(c.n),
      name: t("classLabel", { n: c.n }),
      description: c[locale],
      url: `${url}#clase-${c.n}`,
    })),
  }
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
