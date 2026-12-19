import CtaButton from "@/components/inputs/Button"
import FaqList from "@/components/content/FaqList"
import PageShell, { H2 } from "@/components/content/PageShell"
import JsonLd from "@/components/seo/JsonLd"
import { FAQ_GROUPS, faqAnswer } from "@/content/faq"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { faqPageSchema } from "@/lib/structured-data"
import { useTranslations } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"

// Algunas respuestas mencionan honorarios que cambian el 1/01/2027: se regenera cada hora.
export const revalidate = 3600

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("faq", asLocale(locale), { absoluteTitle: true })
}

export default function FaqPage({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  const t = useTranslations("Pages")
  const tCrumbs = useTranslations("Breadcrumbs")

  const groups = FAQ_GROUPS.map((g) => ({
    id: g.id,
    title: g.title[locale],
    items: g.items.map((item) => ({ id: item.id, q: item.q[locale], a: faqAnswer(item, locale) })),
  }))

  return (
    <>
      <JsonLd data={faqPageSchema(locale, groups.flatMap((g) => g.items))} />
      <PageShell
        locale={locale}
        crumbs={[{ name: tCrumbs("faq"), href: "/preguntas-frecuentes" }]}
        eyebrow={t("faqTitle")}
        title={t("faqTitle")}
        intro={t("faqIntro")}
        aside={
          <nav aria-label={t("faqTitle")} className="space-y-3">
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`} className="block text-base text-fg-secondary hover:text-fg-primary">
                {g.title}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-6">
              <CtaButton url="/contacto" locale={locale} text={t("ctaPrimary")} />
              <CtaButton variant="outline" url="/consulta-disponibilidad" locale={locale} text={t("ctaSecondary")} />
            </div>
          </nav>
        }
      >
        {groups.map((g) => (
          <section key={g.id} className="space-y-6">
            <H2 id={g.id}>{g.title}</H2>
            <FaqList items={g.items} />
          </section>
        ))}
      </PageShell>
    </>
  )
}
