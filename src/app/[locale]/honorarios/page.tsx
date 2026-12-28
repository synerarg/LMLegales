import CtaButton from "@/components/inputs/Button"
import FeeTable from "@/components/content/FeeTable"
import PageShell from "@/components/content/PageShell"
import JsonLd from "@/components/seo/JsonLd"
import { FEE_GROUPS } from "@/content/fees"
import { currentFee, isFees2026 } from "@/lib/pricing"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { feesServiceSchema } from "@/lib/structured-data"
import { useTranslations } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"

// Los honorarios cambian el 1/01/2027 (src/lib/pricing.ts): se regenera cada hora.
export const revalidate = 3600

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("fees", asLocale(locale))
}

// Honorarios aprobados para publicar (src/content/fees.ts). Sin IVA y sin tasas oficiales.
export default function FeesPage({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  const t = useTranslations("Pages")
  const tCrumbs = useTranslations("Breadcrumbs")
  const priced = FEE_GROUPS.flatMap((g) => g.fees).filter((f) => f.ars !== undefined)

  return (
    <>
      <JsonLd
        data={feesServiceSchema(
          locale,
          "fees",
          t("feesTitle"),
          priced.map((f) => ({ name: f.name[locale], price: currentFee(f.ars!) }))
        )}
      />
      <PageShell
        locale={locale}
        crumbs={[{ name: tCrumbs("fees"), href: "/honorarios" }]}
        eyebrow={t("feesTitle")}
        title={t("feesTitle")}
        intro={t("feesIntro")}
        aside={
          <div className="bg-surface-raised border border-border-hairline rounded-md p-6 sm:p-8 space-y-5">
            {isFees2026() && (
              <p className="text-base font-medium text-fg-primary">{t("feesPromo")}</p>
            )}
            <p className="text-sm text-fg-muted">{t("feesNote")}</p>
            <div className="flex flex-col gap-3 pt-2">
              <CtaButton url="/contacto" locale={locale} text={t("ctaPrimary")} />
              <CtaButton variant="outline" url="/consulta-disponibilidad" locale={locale} text={t("ctaSecondary")} />
            </div>
          </div>
        }
      >
        <FeeTable locale={locale} groups={FEE_GROUPS.map((g) => g.id)} linkGuides headingLevel="h2" />
      </PageShell>
    </>
  )
}
