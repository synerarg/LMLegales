import Nav from "@/components/Nav"
import { useTranslations } from "next-intl"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"
import JsonLd from "@/components/seo/JsonLd"
import { trademarkOfferSchema } from "@/lib/structured-data"
import React from "react"
import SectionContainer from "./SectionContainer"
import { ToastContainer } from "react-toastify"


export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("brandRegister", asLocale(locale))
}

const BrandRegister = ({ params }: LocalePageProps) => {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  const tNav = useTranslations("Nav")
  return (
    <>
      <JsonLd data={trademarkOfferSchema(locale)} />
      <ToastContainer

        autoClose={3000}
      />
      <Nav
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      <SectionContainer />
    </>
  )
}

export default BrandRegister
