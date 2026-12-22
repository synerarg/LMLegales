import { z } from "zod"

// Precio de la solicitud de marca. Lo usan el formulario (para mostrarlo) y el
// servidor (para cobrarlo), asi el importe del cobro nunca sale del navegador.
export const PRICE_PER_CLASS = 300000
export const IVA_RATE = 0.21

// Clases de Niza elegidas: numeros del 1 al 45, sin repetir, al menos una.
export const SelectedClassesSchema = z
  .array(z.number().int().min(1).max(45))
  .min(1)
  .refine((classes) => new Set(classes).size === classes.length)

export function calculateBasePrice(numberOfClasses: number) {
  return numberOfClasses * PRICE_PER_CLASS
}

// Base por clase + IVA. Redondeado para que coincida con lo que cobra Mercado Pago.
export function calculateBrandPrice(numberOfClasses: number) {
  const base = calculateBasePrice(numberOfClasses)
  return Math.round(base * (1 + IVA_RATE))
}
