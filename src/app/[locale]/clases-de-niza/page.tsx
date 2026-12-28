import Nav from "@/components/Nav"
import CtaButton from "@/components/inputs/Button"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import JsonLd from "@/components/seo/JsonLd"
import {
  asLocale,
  buildMetadata,
  localePath,
  type LocalePageProps,
} from "@/lib/seo"
import { niceSchema } from "@/lib/structured-data"
import { NICE_CLASSES } from "@/utils/nice-classes"
import { useTranslations } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import Link from "next/link"
import { use } from "react"

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("niceClasses", asLocale(locale))
}

// Las 45 clases de Niza. Cada clase tiene ancla propia (#clase-25) para enlazarla desde el registro
// online, el chatbot o una respuesta de un buscador con IA.
export default function NiceClassesPage({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  const tNav = useTranslations("Nav")
  const tCrumbs = useTranslations("Breadcrumbs")
  const t = useTranslations("Nice")
  const how = t.raw("how") as string[]

  const groups = [
    { title: t("products"), items: NICE_CLASSES.filter((c) => c.n <= 34) },
    { title: t("services"), items: NICE_CLASSES.filter((c) => c.n >= 35) },
  ]

  return (
    <>
      <JsonLd data={niceSchema(locale)} />
      <Nav
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      <article className="main-padding pt-32 sm:pt-40 pb-20 lg:pb-28">
        <Breadcrumbs
          locale={locale}
          items={[
            { name: tCrumbs("guide"), href: "/como-registrar-una-marca" },
            { name: tCrumbs("nice"), href: "/clases-de-niza" },
          ]}
        />
        <header className="mt-8 max-w-3xl space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t("eyebrow")}</p>
          <h1 className="font-dmSerif font-normal text-fg-primary text-[2.5rem] sm:text-[3.5rem] leading-[1.1]">
            {t("title")}
          </h1>
          <p className="text-fg-secondary text-lg sm:text-xl leading-relaxed">{t("intro")}</p>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          <aside className="lg:sticky lg:top-28 lg:self-start space-y-6">
            <div className="bg-surface-raised border border-border-hairline rounded-md p-6 sm:p-8 space-y-4">
              <h2 className="font-dmSerif font-normal text-fg-primary text-2xl">{t("howTitle")}</h2>
              {how.map((p, i) => (
                <p key={i} className="text-base text-fg-secondary leading-relaxed">
                  {p}
                </p>
              ))}
              <div className="flex flex-col gap-3 pt-2">
                <CtaButton url="/consulta-disponibilidad" locale={locale} text={t("ctaPrimary")} />
                <CtaButton variant="outline" url="/brand-register" locale={locale} text={t("ctaSecondary")} />
              </div>
            </div>
            <Link
              href={localePath(locale, "/como-registrar-una-marca")}
              className="inline-block text-base font-medium text-fg-primary border-b border-border-control pb-1 hover:border-fg-primary"
            >
              {t("guideLink")} →
            </Link>
          </aside>

          <div className="space-y-14">
            {groups.map((group) => (
              <section key={group.title}>
                <h2 className="font-dmSerif font-normal text-fg-primary text-[1.75rem] sm:text-[2.25rem] leading-[1.15]">
                  {group.title}
                </h2>
                <dl className="mt-6 border-t border-border-hairline">
                  {group.items.map((c) => (
                    <div
                      key={c.n}
                      id={`clase-${c.n}`}
                      className="scroll-mt-28 grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 sm:gap-x-6 py-5 border-b border-border-hairline"
                    >
                      <dt className="font-dmSerif text-xl text-fg-primary tabular-nums">
                        {t("classLabel", { n: c.n })}
                      </dt>
                      <dd className="text-base text-fg-secondary leading-relaxed">{c[locale]}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ))}
            <p className="text-sm text-fg-muted">{t("source")}</p>

            <section className="bg-surface-sunken rounded-md p-8 sm:p-10 space-y-5">
              <h2 className="font-dmSerif font-normal text-fg-primary text-[1.75rem] sm:text-[2.25rem] leading-[1.15]">
                {t("ctaTitle")}
              </h2>
              <p className="text-fg-secondary text-lg">{t("ctaBody")}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <CtaButton url="/consulta-disponibilidad" locale={locale} text={t("ctaPrimary")} />
                <CtaButton variant="outline" url="/brand-register" locale={locale} text={t("ctaSecondary")} />
              </div>
            </section>
          </div>
        </div>
      </article>
    </>
  )
}
