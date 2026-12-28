import Nav from "@/components/Nav"
import ContactHero from "@/components/sections/contact/ContactHero"
import MapSection from "@/components/sections/contact/MapSection"
import { useTranslations } from "next-intl"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"

import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"


export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("contact", asLocale(locale))
}

const Contacto = ({ params }: LocalePageProps) => {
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
      <ContactHero />
      <MapSection />
      <ToastContainer
        position="bottom-right"

      />
    </>
  )
}

export default Contacto
