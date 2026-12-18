import Nav from "@/components/Nav"
import AboutCards from "@/components/sections/about/AboutCards"
import Team from "@/components/sections/about/Team"
import AwardsStrip from "@/components/sections/landing/AwardsStrip"
import { useTranslations } from "next-intl"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"


export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("about", asLocale(locale))
}

export default function About({ params }: LocalePageProps) {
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
      <AboutCards as="h1" />
      <div className="main-padding">
        <Team />
      </div>
      <AwardsStrip />
      <div className="pb-16" />
    </>
  )
}
