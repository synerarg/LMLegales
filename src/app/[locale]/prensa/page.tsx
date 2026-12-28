import PageShell, { H2 } from "@/components/content/PageShell"
import { EVENTS, PRESS } from "@/content/press"
import { asLocale, buildMetadata, type LocalePageProps } from "@/lib/seo"
import { useTranslations } from "next-intl"
import { setRequestLocale } from "next-intl/server"
import { use } from "react"

export async function generateMetadata({ params }: LocalePageProps) {
  const { locale } = await params
  return buildMetadata("press", asLocale(locale))
}

const formatDate = (date: string, locale: string) => {
  if (/^\d{4}$/.test(date)) return date
  const [y, m, d] = date.split("-").map(Number)
  if (!m) return date
  const value = new Date(Date.UTC(y, m - 1, d || 1))
  return value.toLocaleDateString(locale === "es" ? "es-AR" : "en-US", {
    ...(d && { day: "numeric" }),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  })
}

// Prensa y eventos (src/content/press.ts). Las notas de Perfil marcadas como PNT van rotuladas como
// espacio publicitario, nunca como cobertura editorial.
export default function PressPage({ params }: LocalePageProps) {
  const locale = asLocale(use(params).locale)
  setRequestLocale(locale)
  const t = useTranslations("Pages")
  const tCrumbs = useTranslations("Breadcrumbs")

  return (
    <PageShell
      locale={locale}
      crumbs={[{ name: tCrumbs("press"), href: "/prensa" }]}
      eyebrow={t("pressTitle")}
      title={t("pressTitle")}
      intro={t("pressIntro")}
    >
      <section className="space-y-6">
        <H2 id="prensa">{t("pressMedia")}</H2>
        <ul className="border-t border-border-hairline">
          {PRESS.map((item) => (
            <li
              key={`${item.date}-${item.title}`}
              className="grid gap-2 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8 py-5 border-b border-border-hairline"
            >
              <div className="text-sm text-fg-muted">
                <p className="font-medium text-fg-secondary">{item.outlet}</p>
                <p>{formatDate(item.date, locale)}</p>
              </div>
              <div className="space-y-1">
                {item.url ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base sm:text-lg text-fg-primary underline-offset-4 hover:underline"
                  >
                    {item.title}
                  </a>
                ) : (
                  <p className="text-base sm:text-lg text-fg-primary">{item.title}</p>
                )}
                {item.sponsored && (
                  <p className="text-xs font-semibold uppercase tracking-wide text-fg-muted">{t("sponsored")}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="text-sm text-fg-muted">{t("sponsoredNote")}</p>
      </section>

      <section className="space-y-6">
        <H2 id="eventos">{t("pressEvents")}</H2>
        <ul className="border-t border-border-hairline">
          {EVENTS.map((e) => (
            <li
              key={e.title.es}
              className="grid gap-2 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-8 py-5 border-b border-border-hairline"
            >
              <p className="text-sm text-fg-muted">{/^\d/.test(e.date) ? formatDate(e.date, locale) : ""}</p>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg text-fg-primary">{e.title[locale]}</h3>
                <p className="text-base text-fg-secondary">{e.detail[locale]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  )
}
