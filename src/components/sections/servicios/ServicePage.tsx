import Nav from "@/components/Nav"
import ServiceBody from "@/components/sections/servicios/ServiceBody"
import ServiceHero from "@/components/sections/servicios/ServiceHero"
import JsonLd from "@/components/seo/JsonLd"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import { SERVICE_PAGES, type Locale } from "@/lib/seo"
import { serviceSchema } from "@/lib/structured-data"
import { useTranslations } from "next-intl"
import { PAGES } from "@/lib/seo"
import { preload } from "react-dom"

interface Props {
  locale: Locale
  page: (typeof SERVICE_PAGES)[number]
  /** Namespace de messages con title y subtitle del hero. */
  namespace: string
  /** Foto de fondo del hero, en /public/assets. */
  background: string
  data: { title: string; p: string }[]
}

// Las cinco paginas de servicio comparten estructura: foto de fondo, hero, cuerpo y datos estructurados.
const ServicePage = ({ locale, page, namespace, background, data }: Props) => {
  const tNav = useTranslations("Nav")
  const tCrumbs = useTranslations("Breadcrumbs")
  const t = useTranslations(namespace)
  // La foto de fondo es la imagen mas grande de la pagina: se pide temprano.
  preload(background, { as: "image", fetchPriority: "high" })

  return (
    <>
      <JsonLd data={serviceSchema(locale, page, t("title"))} />
      <div
        className="absolute -top-16 bg-no-repeat bg-center w-full h-[124vh] -z-50"
        style={{ backgroundImage: `url('${background}')` }}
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
        <ServiceHero
          title={t("title")}
          subtitle={t("subtitle")}
          breadcrumbs={
            <Breadcrumbs
              locale={locale}
              onDark
              items={[
                { name: tCrumbs("services"), href: "/", hash: "servicios" },
                { name: t("title"), href: PAGES[page] },
              ]}
            />
          }
        />
        <ServiceBody data={data} locale={locale} current={PAGES[page]} />
      </div>
    </>
  )
}

export default ServicePage
