import Nav from "@/components/Nav"
import AboutCards from "@/components/sections/about/AboutCards"
import Cases from "@/components/sections/about/Cases"
import OfficesList from "@/components/sections/about/OfficesList"
import StudioFacts from "@/components/sections/about/StudioFacts"
import Team from "@/components/sections/about/Team"
import AwardsStrip from "@/components/sections/landing/AwardsStrip"
import FinalCTA from "@/components/sections/landing/FinalCTA"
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
  const tTeam = useTranslations("Team")
  return (
    <>
      <Nav
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      {/* Quienes somos: posicionamiento aprobado ("estudio internacional de propiedad intelectual y
          tecnologia"), cifras, oficinas y red de corresponsales. */}
      <header className="main-padding pt-36 sm:pt-44 space-y-6 max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{tTeam("eyebrow")}</p>
        <h1 className="font-dmSerif font-normal text-fg-primary text-[2.5rem] sm:text-[3.5rem] leading-[1.1]">
          {tTeam("title")}
        </h1>
        <p className="text-fg-secondary text-lg sm:text-xl leading-relaxed max-w-3xl">{tTeam("subtitle")}</p>
      </header>
      <div className="main-padding mt-12 space-y-14">
        <StudioFacts />
        <OfficesList />
      </div>
      <AboutCards />
      <div className="main-padding">
        <Team showHeader={false} />
      </div>
      <div className="main-padding pb-8">
        <Cases />
      </div>
      <AwardsStrip detailed />
      <div className="pb-16" />
      <FinalCTA />
    </>
  )
}
