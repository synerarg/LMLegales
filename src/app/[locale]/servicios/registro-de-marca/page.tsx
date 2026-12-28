import Nav from "@/components/Nav"
import CtaButton from "@/components/inputs/Button"
import FinalCTA from "@/components/sections/landing/FinalCTA"
import ServiceHero from "@/components/sections/servicios/ServiceHero"
import TrademarkServices from "@/components/sections/servicios/TrademarkServices"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import JsonLd from "@/components/seo/JsonLd"
import { pricePerClass } from "@/lib/pricing"
import { asLocale, buildMetadata, formatArs, type LocalePageProps } from "@/lib/seo"
import { serviceSchema } from "@/lib/structured-data"
import { marcaData, marcaDataEng } from "@/utils/servicePages-data"
import { useTranslations } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { preload } from "react-dom"
import { use } from "react"

// El honorario de registro cambia el 1/01/2027 (src/lib/pricing.ts): la pagina se regenera cada hora.
export const revalidate = 3600

const BACKGROUND = "/assets/registroMarcaBg.webp"

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("serviceTrademark", asLocale(locale))
}

export default function RegistroDeMarca({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  const t = useTranslations("Marca")
  const tHero = useTranslations("Hero")
  const tNav = useTranslations("Nav")
  const tCrumbs = useTranslations("Breadcrumbs")
  // La foto de fondo es la imagen mas grande de la pagina: se pide temprano.
  preload(BACKGROUND, { as: "image", fetchPriority: "high" })

  const fee = formatArs(pricePerClass(), locale)
  const data = (locale === "es" ? marcaData : marcaDataEng).map((s) => ({
    ...s,
    fee: s.fee.replace("{fee}", fee),
  }))

  return (
    <>
      <JsonLd data={serviceSchema(locale, "serviceTrademark", t("title"))} />
      <div
        className="absolute -top-16 bg-no-repeat bg-center w-full h-[124vh] -z-50"
        style={{ backgroundImage: `url('${BACKGROUND}')` }}
      >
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
          breadcrumbs={
            <Breadcrumbs
              locale={locale}
              onDark
              items={[
                { name: tCrumbs("services"), href: "/", hash: "servicios" },
                { name: t("title"), href: "/servicios/registro-de-marca" },
              ]}
            />
          }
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
        <TrademarkServices data={data} />
        <FinalCTA />
      </div>
    </>
  )
}
