import Nav from "@/components/Nav"
import ServiceBody from "@/components/sections/servicios/ServiceBody"
import ServiceHero from "@/components/sections/servicios/ServiceHero"
import JsonLd from "@/components/seo/JsonLd"
import { SERVICE_PAGES, type Locale } from "@/lib/seo"
import { serviceSchema } from "@/lib/structured-data"
import { useTranslations } from "next-intl"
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
        <ServiceHero title={t("title")} subtitle={t("subtitle")} />
        <ServiceBody data={data} />
      </div>
    </>
  )
}

export default ServicePage
