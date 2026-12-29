// Honorarios publicados (documento LML v5, seccion 7; aprobados por Melisa Litvin el 18/12/2026).
// Montos 2026 en pesos, sin IVA y sin tasas oficiales. Desde el 1/01/2027 suben 20 %, salvo los que
// tienen ars2027 propio (ver lib/pricing).
// Residentes en Argentina: en pesos. Clientes del exterior: en USD.

import { BRAND_FEE_2026, BRAND_FEE_2027, currentFee, fee2027, isFees2026 } from "@/lib/pricing"
import { formatArs } from "@/lib/seo"

type L = { es: string; en: string }

export type Fee = {
  id: string
  name: L
  /** Honorario 2026 en ARS. */
  ars?: number
  /** Honorario 2027 en ARS cuando no es el 2026 + 20 %. */
  ars2027?: number
  /** Alcance del servicio (que incluye y que no), debajo del nombre. */
  note?: L
  /** Texto en lugar de un monto (por ejemplo "a cotizar"). */
  quote?: L
  /** Se suma la tasa oficial del organismo. */
  plusOfficialFee?: boolean
  /** Unidad ("por clase", "por acta"...). */
  unit?: L
}

export const FEE_GROUPS: { id: string; title: L; guide?: string; fees: Fee[] }[] = [
  {
    id: "marcas",
    title: { es: "Marcas", en: "Trademarks" },
    guide: "/como-registrar-una-marca",
    fees: [
      {
        id: "busqueda",
        name: { es: "Búsqueda previa de antecedentes / consulta de disponibilidad", en: "Prior search / availability check" },
        quote: { es: "Gratis", en: "Free" },
      },
      {
        id: "registro",
        name: { es: "Registro de marca", en: "Trademark registration" },
        ars: BRAND_FEE_2026,
        ars2027: BRAND_FEE_2027,
        note: {
          es: "Nueva solicitud en Argentina. Incluye presentación, procuración ordinaria, título, avisos y custodia durante 10 años. No incluye contestación de vistas u observaciones ni negociación de oposiciones.",
          en: "New application in Argentina. Includes filing, ordinary prosecution, certificate, notices and safekeeping for 10 years. Does not include responses to office actions or objections, or negotiation of oppositions.",
        },
        plusOfficialFee: true,
        unit: { es: "por clase", en: "per class" },
      },
      {
        id: "renovacion",
        name: { es: "Renovación de marca", en: "Trademark renewal" },
        ars: 600000,
        plusOfficialFee: true,
        unit: { es: "por clase", en: "per class" },
      },
      {
        id: "vigilancia",
        name: { es: "Vigilancia de marca", en: "Trademark watch" },
        ars: 300000,
      },
    ],
  },
  {
    id: "oposiciones",
    title: { es: "Oposiciones", en: "Oppositions" },
    guide: "/oposicion-de-marca",
    fees: [
      {
        id: "oposicion",
        name: { es: "Oposición y negociación", en: "Opposition and negotiation" },
        ars: 400000,
      },
      {
        id: "mantenimiento",
        name: { es: "Mantenimiento de oposición", en: "Maintaining an opposition" },
        ars: 500000,
        plusOfficialFee: true,
      },
      {
        id: "vista",
        name: { es: "Contestación de vista", en: "Response to an office action" },
        ars: 300000,
        plusOfficialFee: true,
      },
    ],
  },
  {
    id: "derecho-de-autor",
    title: { es: "Derecho de autor y software (DNDA)", en: "Copyright and software (DNDA)" },
    guide: "/derecho-de-autor-y-software",
    fees: [
      {
        id: "inscripcion",
        name: { es: "Inscripción DNDA / CESSI", en: "DNDA / CESSI registration" },
        ars: 330000,
      },
      {
        id: "renovacion-dnda",
        name: { es: "Renovación de depósito", en: "Deposit renewal" },
        ars: 380000,
      },
      {
        id: "obra",
        name: { es: "Registro de obra o letra", en: "Registration of a work or lyrics" },
        ars: 420000,
      },
      {
        id: "libro",
        name: { es: "Registro de libro", en: "Book registration" },
        ars: 560000,
      },
    ],
  },
  {
    id: "patentes",
    title: { es: "Patentes", en: "Patents" },
    guide: "/patentes",
    fees: [
      {
        id: "patente-exterior",
        name: { es: "Patente, clientes del exterior", en: "Patent, foreign clients" },
        quote: { es: "USD 1.800 por patente, todo incluido", en: "USD 1,800 per patent, all inclusive" },
      },
      {
        id: "patente-local",
        name: { es: "Patente o modelo de utilidad, residentes en Argentina", en: "Patent or utility model, residents of Argentina" },
        quote: { es: "En pesos, a cotizar", en: "In pesos, quoted per case" },
      },
    ],
  },
  {
    id: "exterior",
    title: { es: "Marcas en el exterior", en: "Trademarks abroad" },
    guide: "/marcas-en-el-exterior",
    fees: [
      {
        id: "exterior",
        name: { es: "Registro en otros países (red de corresponsales en 120 países)", en: "Filing in other countries (correspondents in 120 countries)" },
        quote: { es: "A cotizar por país y por clase", en: "Quoted per country and per class" },
      },
    ],
  },
]

/** Honorario vigente de un servicio a una fecha (undefined si se cotiza). */
export function feeAmount(fee: Fee, now: Date = new Date()) {
  return fee.ars === undefined ? undefined : currentFee(fee.ars, now, fee.ars2027)
}

/** "$300.000 + IVA por clase + tasa" listo para mostrar, con el honorario vigente a la fecha. */
export function feeLabel(fee: Fee, locale: "es" | "en", now: Date = new Date()) {
  if (fee.quote) return fee.quote[locale]
  const amount = feeAmount(fee, now)
  if (amount === undefined) return ""
  const parts = [`${formatArs(amount, locale)} + ${locale === "es" ? "IVA" : "VAT"}`]
  if (fee.plusOfficialFee) parts.push(locale === "es" ? "tasa oficial" : "official fee")
  return parts.join(" + ") + (fee.unit ? ` ${fee.unit[locale]}` : "")
}

/** Monto 2027 (solo mientras rige la promo 2026), para mostrar "desde el 1/01/2027". */
export function fee2027Label(fee: Fee, locale: "es" | "en", now: Date = new Date()) {
  if (!isFees2026(now) || fee.ars === undefined) return undefined
  return formatArs(fee2027(fee.ars, fee.ars2027), locale)
}

/**
 * Honorario de registro por clase para textos: durante 2026 incluye el aviso de la suba
 * ("$300.000 (desde el 1/01/2027, $450.000)"); desde 2027, solo el monto vigente.
 */
export function brandFeeText(locale: "es" | "en", now: Date = new Date()) {
  const current = formatArs(currentFee(BRAND_FEE_2026, now, BRAND_FEE_2027), locale)
  if (!isFees2026(now)) return current
  const next = formatArs(BRAND_FEE_2027, locale)
  return locale === "es" ? `${current} (desde el 1/01/2027, ${next})` : `${current} (from 1/01/2027, ${next})`
}
