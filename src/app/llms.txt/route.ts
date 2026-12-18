import es from "../../../messages/es.json"
import en from "../../../messages/en.json"
import { teamData } from "@/utils/team-data"
import { NICE_CLASSES } from "@/utils/nice-classes"
import { PRICE_PER_CLASS } from "@/lib/pricing"
import { CONTACT, SOCIAL } from "@/lib/structured-data"
import { type Locale, type PageKey, SERVICE_PAGES, SITE_NAME, SITE_URL, formatArs, pageUrl } from "@/lib/seo"

// llms.txt (https://llmstxt.org): resumen en Markdown para asistentes y buscadores con IA.
// Se arma con los mismos textos del sitio (messages/*.json), asi no queda desactualizado.
export const dynamic = "force-static"

const messages = { es, en }

type Meta = { title: string; description: string }

const SERVICE_NAMESPACE: Record<(typeof SERVICE_PAGES)[number], keyof typeof es> = {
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
  const services = SERVICE_PAGES.map((page) => {
    const ns = m[SERVICE_NAMESPACE[page]] as { title: string; subtitle: string }
    return `- [${ns.title}](${pageUrl(page, locale)}): ${ns.subtitle}`
  })
  const team = teamData.map(
    (p) =>
      `- ${p.name}: ${(m.Team.positions as Record<string, string>)[p.positionKey]} (${p.linkedIn})`
  )
  const faq = Object.values(
    m.FAQ.questions as Record<string, { q: string; a: string }>
  ).map(({ q, a }) => `### ${q}\n\n${a}`)

  return [
    isEs ? "## Datos clave" : "## Key facts",
    "",
    isEs
      ? `- Estudio jurídico boutique especializado en propiedad intelectual, derecho digital y nuevas tecnologías, con sede en Buenos Aires (Argentina) y alcance internacional.`
      : `- Boutique law firm specialized in intellectual property, digital law and new technologies, based in Buenos Aires (Argentina) with international reach.`,
    isEs
      ? `- Más de 21.500 expedientes gestionados y más de 3.700 clientes.`
      : `- More than 21,500 case files handled and more than 3,700 clients.`,
    isEs
      ? `- La primera consulta es sin cargo. La consulta de disponibilidad de marca es gratuita: ${pageUrl("availability", locale)}`
      : `- The first consultation is free of charge. Trademark availability checks are free: ${pageUrl("availability", locale)}`,
    isEs
      ? `- Reconocimientos: Chambers and Partners Latin America, The Legal 500 Latin America, WTR 1000, IP Stars (Managing IP), Leaders League, Best Lawyers, Latin Lawyer, WIPR, INTA.`
      : `- Recognition: Chambers and Partners Latin America, The Legal 500 Latin America, WTR 1000, IP Stars (Managing IP), Leaders League, Best Lawyers, Latin Lawyer, WIPR, INTA.`,
    isEs
      ? `- Atiende en español e inglés.`
      : `- Services provided in Spanish and English.`,
    "",
    isEs ? "## Servicios" : "## Services",
    "",
    ...services,
    "",
    isEs ? "## Páginas principales" : "## Main pages",
    "",
    link("home", locale),
    link("guide", locale),
    link("niceClasses", locale),
    link("availability", locale),
    link("brandRegister", locale),
    link("about", locale),
    link("contact", locale),
    "",
    isEs ? "## Registro de marca en Argentina" : "## Trademark registration in Argentina",
    "",
    ...(m.Guide.summary as string[]).map((line) => `- ${line.replace("{price}", formatArs(PRICE_PER_CLASS, locale))}`),
    "",
    ...(m.Guide.steps as { name: string; text: string }[]).map(
      (step, i) => `${i + 1}. ${step.name}: ${step.text}`
    ),
    "",
    isEs ? "## Clases de Niza" : "## Nice classes",
    "",
    ...NICE_CLASSES.map((c) => `- ${isEs ? "Clase" : "Class"} ${c.n}: ${c[locale]}`),
    "",
    isEs ? "## Equipo" : "## Team",
    "",
    ...team,
    "",
    isEs ? "## Preguntas frecuentes" : "## Frequently asked questions",
    "",
    ...faq.flatMap((f) => [f, ""]),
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
    `- Dirección / Address: ${CONTACT.street}, ${CONTACT.locality}, Argentina`,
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
