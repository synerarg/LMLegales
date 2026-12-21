import CtaButton from "@/components/inputs/Button"
import FaqList from "@/components/content/FaqList"
import FeeTable from "@/components/content/FeeTable"
import PageShell, { H2 } from "@/components/content/PageShell"
import JsonLd from "@/components/seo/JsonLd"
import { ALL_FAQ, faqAnswer } from "@/content/faq"
import { FEE_GROUPS } from "@/content/fees"
import type { Guide } from "@/content/guides"
import { currentFee } from "@/lib/pricing"
import { type Locale, localePath } from "@/lib/seo"
import { feesServiceSchema, howToSchema } from "@/lib/structured-data"
import { Check } from "lucide-react"
import { useTranslations } from "next-intl"
import Link from "next/link"

// Guia de tramite generica (src/content/guides.ts): resumen fijo con la respuesta corta, pasos,
// secciones, honorarios del tramite, preguntas frecuentes relacionadas y fuentes legales.
const GuideTemplate = ({ guide, locale }: { guide: Guide; locale: Locale }) => {
  const t = useTranslations("Pages")
  const tCrumbs = useTranslations("Breadcrumbs")
  const tMeta = useTranslations("Metadata")
  const faq = guide.faq
    .map((id) => ALL_FAQ.find((f) => f.id === id))
    .filter((f) => f !== undefined)
    .map((f) => ({ id: f.id, q: f.q[locale], a: faqAnswer(f, locale) }))
  const steps = guide.steps?.map((s) => ({ name: s.name[locale], text: s.text[locale] }))
  const feeGroup = FEE_GROUPS.find((g) => g.id === guide.feeGroup)
  const pricedFees = (feeGroup?.fees ?? []).filter((f) => f.ars !== undefined)

  return (
    <>
      {steps && (
        <JsonLd
          data={howToSchema(locale, guide.page, guide.title[locale], tMeta(`${guide.page}.description`), steps)}
        />
      )}
      {pricedFees.length > 0 && (
        <JsonLd
          data={feesServiceSchema(
            locale,
            guide.page,
            guide.title[locale],
            pricedFees.map((f) => ({ name: f.name[locale], price: currentFee(f.ars!) }))
          )}
        />
      )}
      <PageShell
        locale={locale}
        crumbs={[
          { name: tCrumbs("guides"), href: "/como-registrar-una-marca" },
          { name: guide.title[locale], href: guide.href },
        ]}
        eyebrow={guide.eyebrow[locale]}
        title={guide.title[locale]}
        intro={guide.intro[locale]}
        aside={
          <div className="bg-surface-raised border border-border-hairline rounded-md p-6 sm:p-8 space-y-5">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t("summary")}</h2>
            <ul className="space-y-3">
              {guide.summary.map((item, i) => (
                <li key={i} className="flex gap-3 text-base text-fg-secondary leading-relaxed">
                  <Check aria-hidden="true" className="h-5 w-5 shrink-0 mt-0.5 text-fg-muted" />
                  <span>{item[locale]}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-3 pt-2">
              <CtaButton url="/contacto" locale={locale} text={t("ctaPrimary")} />
              <CtaButton variant="outline" url="/consulta-disponibilidad" locale={locale} text={t("ctaSecondary")} />
            </div>
          </div>
        }
      >
        {steps && (
          <section>
            <H2 id="pasos">{guide.stepsTitle?.[locale]}</H2>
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
                    <h3 className="font-dmSerif font-normal text-fg-primary text-xl sm:text-2xl leading-snug">{step.name}</h3>
                    <p className="text-base text-fg-secondary leading-relaxed max-w-prose">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {guide.sections.map((s) => (
          <section key={s.id} className="space-y-4">
            <H2 id={s.id}>{s.title[locale]}</H2>
            {s.body?.map((p, i) => (
              <p key={i} className="text-fg-secondary text-lg leading-relaxed max-w-prose">{p[locale]}</p>
            ))}
            {s.bullets && (
              <ul className="list-disc pl-6 space-y-2 text-fg-secondary text-lg">
                {s.bullets.map((b, i) => <li key={i}>{b[locale]}</li>)}
              </ul>
            )}
          </section>
        ))}

        <section className="space-y-6">
          <H2 id="honorarios">{t("feesFor")}</H2>
          <FeeTable locale={locale} groups={[guide.feeGroup]} showTitles={false} />
          <p className="text-sm text-fg-muted max-w-prose">{t("feesNote")}</p>
          <Link
            href={localePath(locale, "/honorarios")}
            className="inline-block text-base font-medium text-fg-primary border-b border-border-control pb-1 hover:border-fg-primary"
          >
            {t("seeAllFees")} →
          </Link>
        </section>

        {faq.length > 0 && (
          <section className="space-y-6">
            <H2 id="preguntas">{t("relatedFaq")}</H2>
            <FaqList items={faq} />
          </section>
        )}

        <section className="space-y-3">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t("sources")}</h2>
          <ul className="space-y-2 text-sm text-fg-secondary">
            {guide.sources.map((s) => (
              <li key={s.label}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-fg-primary">
                    {s.label}
                  </a>
                ) : (
                  s.label
                )}
              </li>
            ))}
          </ul>
          <p className="text-sm text-fg-muted max-w-prose">{t("estimates")}</p>
        </section>

        <section className="bg-surface-sunken rounded-md p-8 sm:p-10 space-y-5">
          <H2>{t("ctaTitle")}</H2>
          <p className="text-fg-secondary text-lg">{t("ctaBody")}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <CtaButton url="/contacto" locale={locale} text={t("ctaPrimary")} />
            <CtaButton variant="outline" url="/consulta-disponibilidad" locale={locale} text={t("ctaSecondary")} />
          </div>
        </section>
      </PageShell>
    </>
  )
}

export default GuideTemplate
