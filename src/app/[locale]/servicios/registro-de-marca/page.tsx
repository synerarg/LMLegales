import Nav from "@/components/Nav"
import FinalCTA from "@/components/sections/landing/FinalCTA"
import ServiceHero from "@/components/sections/servicios/ServiceHero"
import TrademarkServices from "@/components/sections/servicios/TrademarkServices"
import { marcaData, marcaDataEng } from "@/utils/servicePages-data"
import { useLocale, useTranslations } from "next-intl"

export default function RegistroDeMarca() {
  const t = useTranslations("Marca")
  const tNav = useTranslations("Nav")
  const locale = useLocale()

  return (
    <>
      <div className="absolute -top-16 bg-no-repeat bg-center bg-[url('/assets/registroMarcaBg.png')] w-full h-[124vh] -z-50">
        <div className="w-full absolute bottom-0 h-12 bg-linear-to-t from-surface-page"></div>
      </div>
      <Nav
        white={true}
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      <div className="z-10">
        <ServiceHero title={t("title")} subtitle={t("subtitle")} />
        <TrademarkServices data={locale === "es" ? marcaData : marcaDataEng} />
        <FinalCTA />
      </div>
    </>
  )
}
