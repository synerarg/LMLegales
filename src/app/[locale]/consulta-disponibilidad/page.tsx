import Nav from "@/components/Nav"
import { useTranslations } from "next-intl"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"
import AvailabilityForm from "./AvailabilityForm"

// Consulta gratuita de disponibilidad de marca. Fondo limpio, sin foto: solo el header y el formulario paso a paso.

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("availability", asLocale(locale))
}

const ConsultaDisponibilidad = ({ params }: LocalePageProps) => {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  const tNav = useTranslations("Nav")

  return (
    <>
      <Nav
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      <section className="main-padding min-h-screen pt-32 sm:pt-40 pb-16 flex flex-col">
        <AvailabilityForm locale={locale} />
      </section>
    </>
  )
}

export default ConsultaDisponibilidad
