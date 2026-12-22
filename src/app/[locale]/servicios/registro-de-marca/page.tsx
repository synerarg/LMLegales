import Nav from "@/components/Nav"
import CtaButton from "@/components/inputs/Button"
import FinalCTA from "@/components/sections/landing/FinalCTA"
import ServiceHero from "@/components/sections/servicios/ServiceHero"
import TrademarkServices from "@/components/sections/servicios/TrademarkServices"
import { marcaData, marcaDataEng } from "@/utils/servicePages-data"
import { useLocale, useTranslations } from "next-intl"

export default function RegistroDeMarca() {
  const t = useTranslations("Marca")
  const tHero = useTranslations("Hero")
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
        {/* Los mismos dos botones de la home, con los colores invertidos porque van sobre foto oscura. */}
        <ServiceHero
          title={t("title")}
          subtitle={t("subtitle")}
          actions={
            <>
              <CtaButton
                url="/consulta-disponibilidad"
                locale={locale}
                text={tHero("cta2")}
                variant="inverse"
                className="focus-visible:outline-focus-ring-on-dark"
              />
              <CtaButton
                url="/brand-register"
                locale={locale}
                text={tHero("cta1")}
                variant="outline"
                className="inset-ring-fg-on-dark text-fg-on-dark hover:bg-action-inverse-bg hover:text-action-inverse-fg active:bg-action-inverse-bg-active active:text-action-inverse-fg focus-visible:outline-focus-ring-on-dark"
              />
            </>
          }
        />
        <TrademarkServices data={locale === "es" ? marcaData : marcaDataEng} />
        <FinalCTA />
      </div>
    </>
  )
}
