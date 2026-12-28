import es from "../../../messages/es.json"
import en from "../../../messages/en.json"
import { teamData } from "@/utils/team-data"
import { NICE_CLASSES } from "@/utils/nice-classes"
import { BIOS } from "@/content/bios"
import { FAQ_GROUPS, faqAnswer } from "@/content/faq"
import { FEE_GROUPS, brandFeeText, feeLabel } from "@/content/fees"
import {
  CASES,
  CLIENTS,
  CORRESPONDENT_COUNTRIES,
  FOUNDING_YEAR,
  HOURS,
  OFFICES,
  PARTNERS,
  POSITIONING,
  RECOGNITIONS,
  STATS,
  TESTIMONIALS,
} from "@/content/firm"
import { GUIDES } from "@/content/guides"
import { CONTACT, SOCIAL } from "@/lib/structured-data"
import { type Locale, type PageKey, SERVICE_PAGES, SITE_NAME, SITE_URL, localePath, pageUrl } from "@/lib/seo"

// llms.txt (https://llmstxt.org): resumen en Markdown para asistentes y buscadores con IA.
// Se arma con los mismos datos del sitio (messages/*.json y src/content), asi no queda desactualizado.
// Se regenera cada hora porque los honorarios cambian el 1/01/2027.
export const revalidate = 3600

const messages = { es, en }
type Meta = { title: string; description: string }

const SERVICE_NAMESPACE: Record<(typeof SERVICE_PAGES)[number], keyof typeof es> = {
  serviceTrademark: "Marca",
  serviceIP: "Intelectual",
  serviceGeneral: "ServiceGeneral",
  serviceInternet: "Internet",
  serviceStartups: "Emprendedores",
  serviceAI: "Metaverse",
}

const link = (page: PageKey, locale: Locale) => {
  const meta = (messages[locale].Metadata as unknown as Record<string, Meta>)[page]
  return `- [${meta.title}](${pageUrl(page, locale)}): ${meta.description}`
}

function section(locale: Locale) {
  const m = messages[locale]
  const isEs = locale === "es"
  const positions = m.Team.positions as Record<string, string>

  return [
    isEs ? "## Datos clave" : "## Key facts",
    "",
    isEs
      ? `- Litvin Marzorati Legales es un ${POSITIONING.es} con sede en Buenos Aires, fundado en ${FOUNDING_YEAR} por Melisa Litvin y Osvaldo J. Marzorati.`
      : `- Litvin Marzorati Legales is an ${POSITIONING.en} based in Buenos Aires, founded in ${FOUNDING_YEAR} by Melisa Litvin and Osvaldo J. Marzorati.`,
    isEs
      ? `- Oficinas en Buenos Aires (sede), Posadas (Misiones) y Los Ángeles (California), y una red de corresponsales en ${CORRESPONDENT_COUNTRIES} países.`
      : `- Offices in Buenos Aires (head office), Posadas (Misiones) and Los Angeles (California), and a network of correspondents in ${CORRESPONDENT_COUNTRIES} countries.`,
    isEs
      ? `- ${PARTNERS.total} socios, ${PARTNERS.women} de ellas mujeres. Más de ${STATS.caseFiles} expedientes y más de ${STATS.clients} clientes.`
      : `- ${PARTNERS.total} partners, ${PARTNERS.women} of them women. More than ${STATS.caseFiles.replace(".", ",")} case files and more than ${STATS.clients.replace(".", ",")} clients.`,
    isEs
      ? `- Honorario de registro de marca: ${brandFeeText(locale)} + IVA por clase, más la tasa oficial del INPI, que se paga aparte. La búsqueda de disponibilidad es gratuita: ${pageUrl("availability", locale)}`
      : `- Trademark registration fee: ${brandFeeText(locale)} + VAT per class, plus the official INPI fee, paid separately. The availability search is free: ${pageUrl("availability", locale)}`,
    isEs ? "- Atiende en español e inglés." : "- Services in Spanish and English.",
    "",
    isEs ? "## Reconocimientos" : "## Recognition",
    "",
    ...RECOGNITIONS.map((r) => `- ${r.name}: ${r.detail[locale]}`),
    "",
    isEs ? "## Qué dicen los rankings (citas textuales)" : "## What the rankings say (verbatim quotes)",
    "",
    ...TESTIMONIALS.map((q) => `- "${q.quote}" — ${q.source[locale]}`),
    "",
    isEs ? "## Casos destacados" : "## Selected matters",
    "",
    ...CASES.map((c) => `- ${c.title[locale]}: ${c.text[locale]}`),
    "",
    isEs ? "## Clientes" : "## Clients",
    "",
    `- ${isEs ? "Argentina" : "Argentina"}: ${CLIENTS.argentina.join(", ")}.`,
    `- ${isEs ? "Exterior" : "International"}: ${CLIENTS.abroad.join(", ")}.`,
    "",
    isEs ? "## Servicios" : "## Services",
    "",
    ...SERVICE_PAGES.map((page) => {
      const ns = m[SERVICE_NAMESPACE[page]] as { title: string; subtitle: string }
      return `- [${ns.title}](${pageUrl(page, locale)}): ${ns.subtitle}`
    }),
    "",
    isEs ? "## Guías de trámites" : "## Procedure guides",
    "",
    link("guide", locale),
    ...GUIDES.map((g) => link(g.page, locale)),
    link("niceClasses", locale),
    "",
    isEs ? "## Honorarios (sin IVA ni tasas oficiales)" : "## Fees (excluding VAT and official fees)",
    "",
    ...FEE_GROUPS.flatMap((g) => g.fees.map((f) => `- ${g.title[locale]} – ${f.name[locale]}: ${feeLabel(f, locale)}`)),
    `- ${pageUrl("fees", locale)}`,
    "",
    isEs ? "## Páginas principales" : "## Main pages",
    "",
    link("home", locale),
    link("about", locale),
    link("faq", locale),
    link("press", locale),
    link("contact", locale),
    link("brandRegister", locale),
    "",
    isEs ? "## Equipo" : "## Team",
    "",
    ...teamData.map((p) => {
      const bio = BIOS.find((b) => b.slug === p.profile)
      const url = bio ? ` (${SITE_URL}${localePath(locale, "/equipo/[slug]", undefined, { slug: bio.slug })})` : ""
      return `- ${p.name}: ${positions[p.positionKey]}${url}`
    }),
    "",
    ...BIOS.flatMap((b) => [`### ${b.name}`, "", ...b.bio[locale], ""]),
    isEs ? "## Preguntas frecuentes" : "## Frequently asked questions",
    "",
    ...FAQ_GROUPS.flatMap((g) => g.items).flatMap((item) => [`### ${item.q[locale]}`, "", faqAnswer(item, locale), ""]),
    isEs ? "## Clases de Niza" : "## Nice classes",
    "",
    ...NICE_CLASSES.map((c) => `- ${isEs ? "Clase" : "Class"} ${c.n}: ${c[locale]}`),
    "",
  ].join("\n")
}

export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${es.Metadata.home.description}`,
    `> ${en.Metadata.home.description}`,
    "",
    "## Contacto / Contact",
    "",
    `- Web: ${SITE_URL}`,
    `- Email: ${CONTACT.email}`,
    `- Teléfono / Phone: ${CONTACT.phone}`,
    `- WhatsApp: ${CONTACT.whatsapp}`,
    `- Horario / Hours: ${HOURS.label.es} / ${HOURS.label.en}`,
    ...OFFICES.map(
      (o) => `- ${o.name.es}: ${o.street}, ${o.locality}${o.postalCode ? ` (${o.postalCode})` : ""}, ${o.countryName.es}`
    ),
    ...SOCIAL.map((s) => `- ${s}`),
    "",
    "# Español",
    "",
    section("es"),
    "# English",
    "",
    section("en"),
  ].join("\n")

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
}
