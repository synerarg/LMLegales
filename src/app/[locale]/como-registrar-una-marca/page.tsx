import Nav from "@/components/Nav"
import CtaButton from "@/components/inputs/Button"
import Breadcrumbs from "@/components/seo/Breadcrumbs"
import JsonLd from "@/components/seo/JsonLd"
import { brandFeeText } from "@/content/fees"
import {
  asLocale,
  buildMetadata,
  localePath,
  type LocalePageProps,
} from "@/lib/seo"
import { guideSchema } from "@/lib/structured-data"
import { Check } from "lucide-react"
import { useTranslations } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import Link from "next/link"
import { use } from "react"

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("guide", asLocale(locale), { absoluteTitle: true })
}

type Section = { id: string; title: string; body: string[] }

// El honorario cambia el 1/01/2027 (src/lib/pricing.ts): la pagina se regenera cada hora.
export const revalidate = 3600

const SectionBlock = ({ s }: { s: Section }) => (
  <section id={s.id} className="scroll-mt-28 space-y-4">
    <h2 className="font-dmSerif font-normal text-fg-primary text-[1.75rem] sm:text-[2.25rem] leading-[1.15]">
      {s.title}
    </h2>
    {s.body.map((p, i) => (
      <p key={i} className="text-fg-secondary text-lg leading-relaxed max-w-prose">
        {p}
      </p>
    ))}
  </section>
)

// Guia de registro de marca. Todos los datos (plazos, vigencia, oposiciones, clases, precio, que incluye)
// son los que el estudio ya publica en el FAQ y en el registro online: si cambian alla, cambiar aca
// (messages/*.json -> Guide). El precio sale de src/lib/pricing.ts, el mismo que cobra el checkout.
export default function GuidePage({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  const tNav = useTranslations("Nav")
  const tCrumbs = useTranslations("Breadcrumbs")
  const t = useTranslations("Guide")
  const tPages = useTranslations("Pages")
  const price = brandFeeText(locale)

  const summary = t.raw("summary") as string[]
  const sections = t.raw("sections") as Section[]
  const sections2 = t.raw("sections2") as Section[]
  const steps = t.raw("steps") as { name: string; text: string }[]
  const includes = t.raw("includes") as string[]


  return (
    <>
      <JsonLd data={guideSchema(locale)} />
      <Nav
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      <article className="main-padding pt-32 sm:pt-40 pb-20 lg:pb-28">
        <Breadcrumbs locale={locale} items={[{ name: tCrumbs("guide"), href: "/como-registrar-una-marca" }]} />
        <header className="mt-8 max-w-3xl space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t("eyebrow")}</p>
          <h1 className="font-dmSerif font-normal text-fg-primary text-[2.5rem] sm:text-[3.5rem] leading-[1.1]">
            {t("title")}
          </h1>
          <p className="text-fg-secondary text-lg sm:text-xl leading-relaxed">{t("intro")}</p>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
          {/* Resumen fijo: la respuesta corta que buscan Google y los asistentes con IA. */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="bg-surface-raised border border-border-hairline rounded-md p-6 sm:p-8 space-y-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t("summaryTitle")}</h2>
              <ul className="space-y-3">
                {summary.map((item, i) => (
                  <li key={i} className="flex gap-3 text-base text-fg-secondary leading-relaxed">
                    <Check aria-hidden="true" className="h-5 w-5 shrink-0 mt-0.5 text-fg-muted" />
                    <span>{item.replace("{price}", price)}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 pt-2">
                <CtaButton url="/consulta-disponibilidad" locale={locale} text={t("ctaPrimary")} />
                <CtaButton variant="outline" url="/brand-register" locale={locale} text={t("ctaSecondary")} />
              </div>
            </div>
          </aside>

          <div className="space-y-14">
            {sections.map((s) => (
              <SectionBlock key={s.id} s={s} />
            ))}

            <section id="pasos" className="scroll-mt-28">
              <h2 className="font-dmSerif font-normal text-fg-primary text-[1.75rem] sm:text-[2.25rem] leading-[1.15]">
                {t("stepsTitle")}
              </h2>
              <ol className="mt-6 border-t border-border-hairline">
                {steps.map((step, i) => (
                  <li
                    key={i}
                    id={`paso-${i + 1}`}
                    className="scroll-mt-28 grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 sm:gap-x-6 py-7 border-b border-border-hairline"
                  >
                    <span aria-hidden="true" className="text-sm font-medium text-fg-muted tabular-nums pt-1.5">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="space-y-2">
                      <h3 className="font-dmSerif font-normal text-fg-primary text-xl sm:text-2xl leading-snug">
                        {step.name}
                      </h3>
                      <p className="text-base text-fg-secondary leading-relaxed max-w-prose">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            {sections2.map((s) => (
              <SectionBlock key={s.id} s={s} />
            ))}
            <p>
              <Link
                href={localePath(locale, "/clases-de-niza")}
                className="text-base font-medium text-fg-primary border-b border-border-control pb-1 hover:border-fg-primary"
              >
                {t("ctaNice")} →
              </Link>
            </p>

            <section id="costos" className="scroll-mt-28 space-y-5">
              <h2 className="font-dmSerif font-normal text-fg-primary text-[1.75rem] sm:text-[2.25rem] leading-[1.15]">
                {t("costTitle")}
              </h2>
              <p className="text-fg-secondary text-lg leading-relaxed max-w-prose">
                {t("costBody").replace("{price}", price)}
              </p>
              <p>
                <Link
                  href={localePath(locale, "/honorarios")}
                  className="text-base font-medium text-fg-primary border-b border-border-control pb-1 hover:border-fg-primary"
                >
                  {tPages("seeAllFees")} →
                </Link>
              </p>
              <h3 className="text-base font-semibold text-fg-primary pt-2">{t("includesTitle")}</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {includes.map((item, i) => (
                  <li key={i} className="flex gap-3 text-base text-fg-secondary">
                    <Check aria-hidden="true" className="h-5 w-5 shrink-0 mt-0.5 text-fg-muted" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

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

            <p className="text-sm text-fg-muted">{t("disclaimer")}</p>
          </div>
        </div>
      </article>
    </>
  )
}
