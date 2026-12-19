import InputLabel from "@/components/sections/contact/InputLabel"
import React, { useState } from "react"
import CheckboxGrid from "./CheckboxGrid"
import DialogBrand from "./DialogBrand"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { BrandFormSchema } from "@/lib/validations/Forms"
import { ZodError } from "zod"
import { toast } from "react-toastify"
import { useLocale, useTranslations } from "next-intl"
import Link from "next/link"
import { localePath } from "@/lib/seo"
import { calculateBasePrice, calculateBrandPrice, pricePerClass } from "@/lib/pricing"

type BrandFormProps = {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

const BrandForm = ({ setIsOpen }: BrandFormProps) => {
  // Each number of the grid is a class number (1 to 45), not an amount.
  // The quantity of classes is how many of them are checked.
  const [selectedClasses, setSelectedClasses] = useState<number[]>([])
  const tBrandRegister = useTranslations("brand-register")
  const tHelp = useTranslations("BrandHelp")
  const locale = useLocale()
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    quantity: 1,
  })

  const numberOfClasses = selectedClasses.length
  const basePrice = calculateBasePrice(numberOfClasses)

  // Precio por clase seleccionada + IVA (misma formula que usa el servidor al cobrar).
  // El informe de viabilidad es gratis, solo se cobra la solicitud de marca
  const price = calculateBrandPrice(numberOfClasses)

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const values = {
        ...formData,
        quantity: numberOfClasses,
        classes: selectedClasses,
        price: price,
      }

      BrandFormSchema.parse(values)
      localStorage.setItem("brand", JSON.stringify(values))

      return setIsOpen(true)
    } catch (error) {
      if (error instanceof ZodError) {
        console.log(error.issues)
        error.issues.map((err) => toast.warning(err.message))
      }
    }
  }

  return (
    <div className="w-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <article className="w-full lg:w-2/3 mx-auto">
          <form className="space-y-8 sm:space-y-12">
            <div className="space-y-4 sm:space-y-6">
              <InputLabel
                className="text-base"
                pos="01"
                text={tBrandRegister("label1")}
              />
              <input
                name="name"
                type="text"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="w-full bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring transition-colors duration-150"
              />
            </div>
            <div className="space-y-4 sm:space-y-6">
              <InputLabel
                className="text-base"
                pos="02"
                text={tBrandRegister("label2")}
              />
              <input
                name="type"
                type="text"
                onChange={(e) =>
                  setFormData({ ...formData, type: e.target.value })
                }
                className="w-full bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring transition-colors duration-150"
              />
            </div>
            <div className="space-y-4 sm:space-y-6">
              <InputLabel
                className="text-base"
                pos="03"
                text={tBrandRegister("label3")}
              />
              <p className="text-sm text-fg-secondary">
                {tBrandRegister("chatbot-help")}
              </p>
              <p className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                <Link
                  href={localePath(locale, "/clases-de-niza")}
                  target="_blank"
                  className="font-medium text-fg-primary underline underline-offset-4"
                >
                  {tHelp("nice")}
                </Link>
                <Link
                  href={localePath(locale, "/como-registrar-una-marca")}
                  target="_blank"
                  className="font-medium text-fg-primary underline underline-offset-4"
                >
                  {tHelp("guide")}
                </Link>
              </p>
              <CheckboxGrid
                selectedClasses={selectedClasses}
                setSelectedClasses={setSelectedClasses}
              />
              {numberOfClasses > 0 && (
                <p className="text-sm text-fg-secondary">
                  {tBrandRegister("selected-classes")}: {selectedClasses.join(", ")}
                </p>
              )}
            </div>
            <DialogBrand />
          </form>
        </article>
        <article className="w-full lg:w-3/4 mx-auto mt-8 lg:mt-0">
          <Card className="w-full shadow-none border-none">
            <CardContent className="px-4 sm:px-6 py-6">
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium mb-6">
                    {tBrandRegister("checkout-title")}
                  </h3>
                  <Separator className="bg-border-strong mb-6" />
                  <div className="space-y-4">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                      <div className="space-y-1 mb-2 sm:mb-0">
                        <p className="text-base font-medium">
                          {tBrandRegister("info1")}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {tBrandRegister("info2")}
                        </p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className="font-medium text-base">{tBrandRegister("free")}</p>
                        <p className="text-sm text-muted-foreground">
                          {tBrandRegister("info2")}
                        </p>
                      </div>
                    </div>
                    {numberOfClasses > 0 && (
                      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2">
                        <div className="space-y-1 mb-2 sm:mb-0">
                          <p className="text-base font-medium">
                            {tBrandRegister("brand-application")} ({numberOfClasses}{" "}
                            {numberOfClasses === 1
                              ? tBrandRegister("class")
                              : tBrandRegister("classes")}
                            )
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {tBrandRegister("base-price", {
                              price: `$${pricePerClass().toLocaleString(locale === "es" ? "es-AR" : "en-US")}`,
                            })}
                          </p>
                        </div>
                        <div className="text-left sm:text-right">
                          <p className="font-medium text-base">
                            ${basePrice}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {tBrandRegister("plus-official-fees")}
                          </p>
                        </div>
                      </div>
                    )}
                    <div className="flex justify-between items-center pt-2">
                      <p className="text-base">Subtotal:</p>
                      <p className="font-medium text-base">
                        ${basePrice}
                      </p>
                    </div>
                  </div>
                </div>
                <Separator className="bg-border-strong" />
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2">
                  <p className="text-xl font-medium mb-2 sm:mb-0">
                    {tBrandRegister("pay")}
                  </p>
                  <div className="text-left sm:text-right">
                    <p className="text-xl font-semibold">${price}</p>
                    <p className="text-sm text-muted-foreground">
                      {tBrandRegister("info3")}
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleNextStep}
                  className="w-full"
                >
                  {tBrandRegister("button")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </article>
      </div>
    </div>
  )
}

export default BrandForm
