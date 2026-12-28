import Nav from "@/components/Nav"
import CtaButton from "@/components/inputs/Button"
import { useLocale, useTranslations } from "next-intl"

// 404 dentro del sitio: mantiene header, footer y ofrece caminos utiles en vez de un callejon sin salida.
export default function NotFound() {
  const locale = useLocale()
  const tNav = useTranslations("Nav")
  const t = useTranslations("Metadata.notFound")

  return (
    <>
      <title>{`${t("title")} | Litvin Marzorati Legales`}</title>
      <Nav
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      <section className="main-padding min-h-[70vh] pt-44 pb-24 flex flex-col items-start gap-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-fg-muted">404</p>
        <h1 className="font-dmSerif font-normal text-fg-primary text-[2.25rem] sm:text-5xl leading-[1.1]">
          {t("heading")}
        </h1>
        <p className="text-fg-secondary text-lg max-w-xl">{t("body")}</p>
        <div className="flex flex-col sm:flex-row gap-4 pt-2">
          <CtaButton url="/" locale={locale} text={t("home")} />
          <CtaButton variant="outline" url="/contacto" locale={locale} text={t("contact")} />
        </div>
      </section>
    </>
  )
}
