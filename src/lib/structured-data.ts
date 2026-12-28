import { getTranslations } from "next-intl/server"
import { teamData } from "@/utils/team-data"
import { NICE_CLASSES } from "@/utils/nice-classes"
import { isFees2026, pricePerClass } from "./pricing"
import {
  CORRESPONDENT_COUNTRIES,
  FIRM_PROFILES,
  FOUNDING_YEAR,
  HOURS,
  OFFICES,
  RECOGNITIONS,
} from "@/content/firm"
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
// Solo se declaran datos que ya figuran en el sitio o en src/content/firm.ts (validados por el estudio).

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`
export const personId = (slug: string) => `${SITE_URL}/#${slug}`

const HQ = OFFICES[0]

export const CONTACT = {
  phone: "+54 11 4782-9952",
  whatsapp: "+54 9 11 6360-6526",
  email: "info@lmlegales.com.ar",
  street: HQ.street,
  locality: HQ.locality,
  region: HQ.region,
  postalCode: HQ.postalCode,
  country: HQ.country,
} as const

export const SOCIAL = [
  "https://www.instagram.com/lmlegales/",
  "https://www.linkedin.com/company/litvin-marzorati-legales/",
  "https://www.facebook.com/Lmlegales",
] as const

const KNOWS_ABOUT: Record<Locale, string[]> = {
  es: [
    "Registro de marcas",
    "Oposiciones de marcas",
    "Vigilancia de marcas",
    "Patentes",
    "Modelos de utilidad",
    "Derecho de autor",
    "Software",
    "Propiedad intelectual e inteligencia artificial",
    "Franquicias",
    "Enforcement digital y anticopia",
    "Nombres de dominio",
    "Comercio electrónico",
    "Litigios y arbitraje",
  ],
  en: [
    "Trademark registration",
    "Trademark oppositions",
    "Trademark watch",
    "Patents",
    "Utility models",
    "Copyright",
    "Software",
    "Intellectual property and artificial intelligence",
    "Franchising",
    "Digital enforcement and anti-counterfeiting",
    "Domain names",
    "E-commerce",
    "Litigation and arbitration",
  ],
}

const postalAddress = (o: (typeof OFFICES)[number]) => ({
  "@type": "PostalAddress",
  streetAddress: o.street,
  addressLocality: o.locality,
  addressRegion: o.region,
  ...(o.postalCode && { postalCode: o.postalCode }),
  addressCountry: o.country,
})

/** Estudio juridico + sitio web. Va en todas las paginas (layout). */
export async function siteSchema(locale: Locale) {
  const tMeta = await getTranslations({ locale, namespace: "Metadata" })
  const tTeam = await getTranslations({ locale, namespace: "Team" })

  const employees = teamData.map((person) => ({
    "@type": "Person",
    ...(person.profile && { "@id": personId(person.profile) }),
    name: person.name,
    jobTitle: tTeam(`positions.${person.positionKey}`),
    ...(person.linkedIn && { sameAs: [person.linkedIn] }),
  }))

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LegalService", "Organization"],
        "@id": ORG_ID,
        name: SITE_NAME,
        alternateName: ["LML", "LM Legales", "LMLegales"],
        url: `${SITE_URL}/${locale}`,
        logo: `${SITE_URL}/logo-new.png`,
        image: `${SITE_URL}/${locale}/opengraph-image`,
        description: tMeta("home.description"),
        slogan:
          locale === "es"
            ? `Estudio internacional de propiedad intelectual y tecnología con red de corresponsales en ${CORRESPONDENT_COUNTRIES} países`
            : `International intellectual property and technology firm with a network of correspondents in ${CORRESPONDENT_COUNTRIES} countries`,
        foundingDate: String(FOUNDING_YEAR),
        email: CONTACT.email,
        telephone: CONTACT.phone,
        address: postalAddress(HQ),
        openingHours: HOURS.schema,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: HOURS.opens,
            closes: HOURS.closes,
          },
        ],
        // Oficinas de Posadas y Los Angeles (validadas por el estudio).
        location: OFFICES.map((o) => ({
          "@type": "Place",
          name: `${SITE_NAME} – ${o.name[locale]}`,
          address: postalAddress(o),
        })),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            telephone: CONTACT.phone,
            email: CONTACT.email,
            availableLanguage: ["Spanish", "English"],
            hoursAvailable: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
              opens: HOURS.opens,
              closes: HOURS.closes,
            },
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
          { "@type": "Place", name: locale === "es" ? "América Latina" : "Latin America" },
          { "@type": "Country", name: "United States" },
          { "@type": "Place", name: locale === "es" ? "Todo el mundo" : "Worldwide" },
        ],
        knowsAbout: KNOWS_ABOUT[locale],
        knowsLanguage: ["es", "en"],
        numberOfEmployees: { "@type": "QuantitativeValue", value: teamData.length },
        award: RECOGNITIONS.flatMap((r) => (r.award ? [r.award] : [])),
        memberOf: [
          { "@type": "Organization", name: "International Trademark Association (INTA)", url: "https://www.inta.org/" },
        ],
        founder: [
          { "@id": personId("melisa-litvin") },
          { "@id": personId("osvaldo-marzorati") },
        ],
        employee: employees,
        sameAs: [...SOCIAL, ...FIRM_PROFILES],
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
      price: pricePerClass(),
      // Promo aprobada: honorarios 2026 hasta el 31/12; desde el 1/01/2027 suben 20 %.
      ...(isFees2026() && { priceValidUntil: "2026-12-31" }),
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: pricePerClass(),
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
      value: pricePerClass(),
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

/** HowTo generico para las guias de tramites. */
export function howToSchema(
  locale: Locale,
  page: PageKey,
  name: string,
  description: string,
  steps: { name: string; text: string }[]
) {
  const url = pageUrl(page, locale)
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name,
    description,
    inLanguage: locale,
    url,
    publisher: { "@id": ORG_ID },
    step: steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
      url: `${url}#paso-${i + 1}`,
    })),
  }
}

/** FAQPage a partir de pares pregunta/respuesta ya resueltos. */
export function faqPageSchema(locale: Locale, items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  }
}

/** Servicio con sus honorarios en ARS (OfferCatalog). */
export function feesServiceSchema(
  locale: Locale,
  page: PageKey,
  name: string,
  offers: { name: string; price: number; plusOfficialFee?: boolean }[]
) {
  const url = pageUrl(page, locale)
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    url,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "Argentina" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name,
      itemListElement: offers.map((o) => ({
        "@type": "Offer",
        name: o.name,
        priceCurrency: "ARS",
        price: o.price,
        priceSpecification: {
          "@type": "PriceSpecification",
          price: o.price,
          priceCurrency: "ARS",
          valueAddedTaxIncluded: false,
        },
        ...(isFees2026() && { priceValidUntil: "2026-12-31" }),
        seller: { "@id": ORG_ID },
      })),
    },
  }
}
