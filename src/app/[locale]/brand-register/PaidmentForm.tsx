"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Collapsible, CollapsibleContent } from "@/components/ui/collapsible"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import InputLabel from "@/components/sections/contact/InputLabel"
import { Separator } from "@/components/ui/separator"
import { PaidmentFormSchema } from "@/lib/validations/Forms"
import { z, ZodError } from "zod"
import { useRouter } from "next/navigation"
import { useLocale, useTranslations } from "next-intl"
import axios from "axios"
import { toast } from "react-toastify"
import { SelectedClassesSchema } from "@/lib/pricing"
import { readStoredBrandClasses, saveCheckout } from "@/lib/checkout"

type PaidmentFormProps = {
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export default function PaidmentForm({ isOpen, setIsOpen }: PaidmentFormProps) {
  const [personType, setPersonType] = React.useState("fisica")
  const router = useRouter()
  const tBrandRegister = useTranslations("client-form")
  const locale = useLocale()
  const [isChecked, setIsChecked] = React.useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    enterprisePhone: "",
    registration: "",
    rent: "",
    address: "",
    postalCode: "",
    locality: "",
    website: "",
    instutionalEmail: "",
    enterpriseName: "",
  })

  // Devuelve true solo si /api/billing confirmo el guardado.
  const sendBillingData = async (
    result: z.infer<typeof PaidmentFormSchema>
  ): Promise<boolean> => {
    try {
      await axios.post("/api/billing", result)
      return true
    } catch (error) {
      console.error(error)
      return false
    }
  }

  const handleNextStep = async (e: React.FormEvent) => {
    e.preventDefault()
    if (isSubmitting) return

    try {
      const values = {
        ...formData,
        client: personType,
      }

      const result = PaidmentFormSchema.parse(values)

      if (!isChecked) {
        return toast.warning("Por favor acepte los términos y condiciones")
      }

      // Se lee al enviar (no al montar): este formulario existe desde que carga
      // la pagina, antes de que el paso de clases guarde "brand".
      const classes = readStoredBrandClasses()
      if (!classes || !SelectedClassesSchema.safeParse(classes).success) {
        return toast.warning("Volvé a elegir las clases y tocá Continuar")
      }

      setIsSubmitting(true)
      const saved = await sendBillingData(result)
      if (!saved) {
        setIsSubmitting(false)
        return toast.error("Error al enviar los datos")
      }

      saveCheckout({
        name: result.name,
        email: result.email,
        registration: result.registration,
        enterprisePhone: result.enterprisePhone,
        classes,
      })

      toast.success("Datos guardados correctamente")
      // Navegacion interna sin datos en la URL (la medicion de Tag Manager depende de esto).
      router.push(`/${locale}/payment`)
    } catch (error) {
      setIsSubmitting(false)
      if (error instanceof ZodError) {
        error.issues.map((err) => toast.warning(err.message))
      }
    }
  }

  return (
    <Card className="w-full max-w-7xl border-none shadow-none bg-transparent">
      <CardContent className="p-4 sm:p-6">
        <Collapsible
          open={isOpen}
          onOpenChange={setIsOpen}
          className="space-y-6 sm:space-y-8"
        >
          <CollapsibleContent className="space-y-8 sm:space-y-12">
            <div className="space-y-4">
              <InputLabel
                className="text-base font-medium"
                pos="01"
                text={tBrandRegister("section1-title")}
              />
              <Separator className="bg-border-strong mb-4 sm:mb-6" />
              <RadioGroup
                defaultValue="fisica"
                onValueChange={setPersonType}
                className="flex flex-col gap-2 sm:gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    className="size-4 sm:size-5 border-border-control"
                    value="fisica"
                    id="fisica"
                  />
                  <Label className="text-sm" htmlFor="fisica">
                    {tBrandRegister("option1")}
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem
                    className="size-4 sm:size-5 border-border-control"
                    value="juridica"
                    id="juridica"
                  />
                  <Label className="text-sm" htmlFor="juridica">
                    {tBrandRegister("option2")}
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-4">
              <InputLabel
                className="text-base font-medium"
                pos="02"
                text={tBrandRegister("section2-title")}
              />
              <Separator className="bg-border-strong" />
              <div className="grid gap-4">
                {["name", "email", "phone"].map((field, index) => (
                  <div key={field} className="space-y-2">
                    <Label htmlFor={field}>
                      {tBrandRegister(`label${index + 1}`)}
                    </Label>
                    <input
                      name={field}
                      type={
                        field === "email"
                          ? "email"
                          : field === "phone"
                          ? "tel"
                          : "text"
                      }
                      onChange={(e) =>
                        setFormData({ ...formData, [field]: e.target.value })
                      }
                      className="w-full bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring transition-colors duration-150"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <InputLabel
                className="text-base font-medium"
                pos="03"
                text={tBrandRegister("section3-title")}
              />
              <Separator className="bg-border-strong" />
              <div className="grid gap-6">
                {[
                  ["enterprisePhone", "registration", "rent"],
                  ["address", "locality", "postalCode"],
                  ["enterpriseName", "website", "institutionalEmail"],
                ].map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                  >
                    {row.map((field, index) => (
                      <div key={field} className="space-y-2">
                        <Label htmlFor={field}>
                          {tBrandRegister(`label${rowIndex * 3 + index + 4}`)}
                        </Label>
                        <input
                          name={field}
                          type={
                            field.includes("email")
                              ? "email"
                              : field === "website"
                              ? "url"
                              : field === "enterprisePhone"
                              ? "tel"
                              : "text"
                          }
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              [field]: e.target.value,
                            })
                          }
                          className="w-full bg-transparent border-b border-border-control text-fg-primary focus-visible:border-focus-ring transition-colors duration-150"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:gap-6">
              <div className="flex flex-row space-x-2 items-start">
                <Checkbox
                  id="accept-terms"
                  className="border-border-control mt-1"
                  onCheckedChange={() => setIsChecked(!isChecked)}
                />
                <div className="grid gap-1.5 leading-none">
                  <Label
                    htmlFor="accept-terms"
                    className="text-sm text-muted-foreground"
                  >
                    {tBrandRegister("terms")}
                  </Label>
                </div>
              </div>
              <Button
                onClick={handleNextStep}
                className="w-full"
                type="submit"
                disabled={isSubmitting}
              >
                {tBrandRegister("button")}
              </Button>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </CardContent>
    </Card>
  )
}
