import { z } from "zod"

// Honorarios del estudio (aprobados por Melisa Litvin el 18/12/2026): sin IVA y sin tasas oficiales,
// que se abonan aparte. Los honorarios 2026 rigen hasta el 31/12/2026; desde el 1/01/2027 suben 20 %.
// El cambio es automatico por fecha: lo usan el formulario (para mostrar), el servidor (para cobrar),
// la pagina de honorarios, las guias y los datos estructurados.
export const FEES_2027_FROM = new Date("2027-01-01T00:00:00-03:00")
export const FEE_INCREASE_2027 = 0.2

/** true mientras rigen los honorarios 2026 (promo "honorarios 2026 hasta el 31/12"). */
export const isFees2026 = (now: Date = new Date()) => now < FEES_2027_FROM

/** Honorario 2027 a partir del 2026 (+20 %), redondeado a miles. */
export const fee2027 = (fee2026: number) =>
  Math.round((fee2026 * (1 + FEE_INCREASE_2027)) / 1000) * 1000

/** Honorario vigente a una fecha. */
export const currentFee = (fee2026: number, now: Date = new Date()) =>
  isFees2026(now) ? fee2026 : fee2027(fee2026)

// Registro de marca, por clase.
export const BRAND_FEE_2026 = 300000
export const IVA_RATE = 0.21

export const pricePerClass = (now: Date = new Date()) => currentFee(BRAND_FEE_2026, now)

// Clases de Niza elegidas: numeros del 1 al 45, sin repetir, al menos una.
export const SelectedClassesSchema = z
  .array(z.number().int().min(1).max(45))
  .min(1)
  .refine((classes) => new Set(classes).size === classes.length)

export function calculateBasePrice(numberOfClasses: number, now: Date = new Date()) {
  return numberOfClasses * pricePerClass(now)
}

// Base por clase + IVA. Redondeado para que coincida con lo que cobra Mercado Pago.
export function calculateBrandPrice(numberOfClasses: number, now: Date = new Date()) {
  const base = calculateBasePrice(numberOfClasses, now)
  return Math.round(base * (1 + IVA_RATE))
}
