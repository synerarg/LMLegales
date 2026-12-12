"use server"

import { PaymentService } from "@/services/payment-service"
import { calculateBrandPrice, SelectedClassesSchema } from "@/lib/pricing"
import { routing } from "@/i18n/routing"

const paymentService = new PaymentService()

type CreateBrandPaymentInput = {
  classes: number[]
  locale: string
}

// El importe se calcula aca a partir de las clases elegidas: el navegador
// nunca manda el precio, asi no se puede cambiar a mano.
export async function createPayment({ classes, locale }: CreateBrandPaymentInput) {
  const parsedClasses = SelectedClassesSchema.safeParse(classes)
  const safeLocale = (routing.locales as readonly string[]).includes(locale)
    ? locale
    : routing.defaultLocale

  if (!parsedClasses.success) {
    return {
      status: 400,
      message: "Clases inválidas",
      userMessage: "Volvé a elegir las clases y tocá Continuar",
    }
  }

  try {
    const result = await paymentService.createPreference({
      title: "Registro de marca",
      quantity: 1,
      price: calculateBrandPrice(parsedClasses.data.length),
      locale: safeLocale,
    })

    return result
  } catch (error) {
    return {
      status: 500,
      message:
        error instanceof Error ? error.message : "Error al crear el pago",
      userMessage: "Hubo un error al crear el pago",
    }
  }
}
