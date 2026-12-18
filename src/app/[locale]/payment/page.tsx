"use client"

import { ArrowLeft, Check } from "lucide-react"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useLocale, useTranslations } from "next-intl"
import { Button } from "@/components/ui/button"
import { createPayment } from "@/controller/payment-controller"
import { toast, ToastContainer } from "react-toastify"
import * as React from "react"
import { CheckoutData, readCheckout } from "@/lib/checkout"
import { calculateBrandPrice, SelectedClassesSchema } from "@/lib/pricing"
import { localePath } from "@/lib/seo"

const formatPrice = (value: number) =>
  `$${value.toLocaleString("es-AR", { maximumFractionDigits: 0 })}`

export default function CheckoutSummary() {
  const tPayment = useTranslations("confirm-purchase")
  const locale = useLocale()
  const router = useRouter()
  const [checkout, setCheckout] = React.useState<CheckoutData | null>(null)
  const [isCreating, setIsCreating] = React.useState(false)

  React.useEffect(() => {
    // sessionStorage solo existe en el cliente: se lee tras el montaje para no
    // desajustar la hidratacion.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCheckout(readCheckout())
  }, [])

  const hasValidClasses =
    !!checkout && SelectedClassesSchema.safeParse(checkout.classes).success
  // Solo para mostrar: el importe que se cobra lo calcula el servidor con la misma formula.
  const price = hasValidClasses ? calculateBrandPrice(checkout.classes.length) : null
  const priceLabel = price ? formatPrice(price) : "—"
  const { name, email, registration, enterprisePhone } = checkout ?? {}

  const handleCreatePayment = async () => {
    if (!checkout || !hasValidClasses) {
      return toast.warning("Volvé a elegir las clases y tocá Continuar")
    }

    setIsCreating(true)
    try {
      const result = await createPayment({
        classes: checkout.classes,
        locale,
      })

      if (!("init_point" in result)) {
        setIsCreating(false)
        return toast.error(result.userMessage)
      }

      router.push(result.init_point)
    } catch (error) {
      console.log(error)
      setIsCreating(false)
      return toast.error("Hubo un error al crear el pago")
    }
  }

  return (
    <div className="min-h-screen bg-surface-page flex items-center justify-center p-4">
      <ToastContainer autoClose={3000} />
      <div className="absolute top-3 left-3 z-10">
        <Button asChild variant="default" size="sm">
          <Link href={localePath(locale, "/brand-register")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            {tPayment("link")}
          </Link>
        </Button>
      </div>
      <Card className="w-full max-w-xl bg-surface-raised shadow-lg">
        <CardHeader className="text-center space-y-4 pb-6">
          <CardTitle className="font-meshedDisplay text-3xl sm:text-4xl font-bold text-fg-primary">
            {tPayment("title")}
          </CardTitle>
          <p className="text-fg-muted text-sm sm:text-base">
            {tPayment("subtitle")}
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Client Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-fg-primary">
              {tPayment("client-info-title")}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {[
                { label: "client-name", value: name },
                { label: "client-email", value: email },
                { label: "client-id", value: registration },
                { label: "client-phone", value: enterprisePhone },
              ].map((item, index) => (
                <div key={index} className="space-y-1">
                  <p className="text-fg-muted">{tPayment(item.label)}</p>
                  <p className="font-medium">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Service Details */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg text-fg-primary">
              {tPayment("service-details-title")}
            </h3>
            <div className="bg-surface-page p-4 rounded-lg">
              <div className="flex flex-col sm:flex-row items-start justify-between">
                <div className="mb-4 sm:mb-0">
                  <ul className="space-y-2">
                    {["service-item1", "service-item2", "service-item3"].map(
                      (item, index) => (
                        <li
                          key={index}
                          className="flex items-center text-sm text-fg-secondary"
                        >
                          <Check className="h-4 w-4 mr-2 text-fg-secondary shrink-0" />
                          <span>{tPayment(item)}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
                <div className="text-left sm:text-right mt-4 sm:mt-0">
                  <p className="text-sm text-fg-muted">
                    {tPayment("price-label")}
                  </p>
                  <p className="text-2xl font-semibold text-fg-primary">
                    {priceLabel}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Total */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-4 gap-4 sm:gap-0">
            <div>
              <p className="text-fg-muted">{tPayment("total-label")}</p>
              <p className="text-2xl sm:text-3xl font-semibold text-fg-primary">
                {priceLabel}
              </p>
            </div>
            <div className="text-left sm:text-right text-sm text-fg-muted">
              <p>{tPayment("total-note")}</p>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-6 bg-surface-page">
          <Button
            className="w-full"
            onClick={handleCreatePayment}
            disabled={!hasValidClasses || isCreating}
          >
            {tPayment("confirm-purchase")}
          </Button>
        </CardFooter>
      </Card>
    </div>
  )
}
