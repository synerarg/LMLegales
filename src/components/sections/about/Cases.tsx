import SectionHeader from "@/components/text/SectionHeader"
import { CASES, CLIENTS } from "@/content/firm"
import { useLocale, useTranslations } from "next-intl"

const EN_COUNTRIES: Record<string, string> = {
  "EE. UU.": "USA",
  Francia: "France",
  "Reino Unido": "UK",
  Luxemburgo: "Luxembourg",
  Brasil: "Brazil",
}
const clientName = (name: string, locale: "es" | "en") =>
  locale === "es" ? name : name.replace(/\(([^)]+)\)$/, (_, c) => `(${EN_COUNTRIES[c] ?? c})`)

// Casos y clientes publicables, todos con autorizacion del cliente o ya publicos (src/content/firm.ts).
const Cases = () => {
  const t = useTranslations("Pages")
  const locale = useLocale() === "en" ? "en" : "es"
  return (
    <section className="space-y-10">
      <SectionHeader eyebrow={t("casesEyebrow")} title={t("casesTitle")} />
      <ul className="grid gap-x-10 md:grid-cols-2">
        {CASES.map((c) => (
          <li key={c.title.es} className="border-t border-border-hairline py-6">
            <h3 className="font-dmSerif text-xl sm:text-2xl text-fg-primary">{c.title[locale]}</h3>
            <p className="mt-2 text-base text-fg-secondary leading-relaxed max-w-prose">{c.text[locale]}</p>
          </li>
        ))}
      </ul>
      <div className="space-y-6 pt-4">
        <h2 className="font-dmSerif font-normal text-fg-primary text-[1.75rem] sm:text-[2.25rem] leading-[1.15]">
          {t("clientsTitle")}
        </h2>
        <div className="grid gap-10 md:grid-cols-2">
          {([
            ["clientsArgentina", CLIENTS.argentina],
            ["clientsAbroad", CLIENTS.abroad],
          ] as const).map(([label, list]) => (
            <div key={label}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t(label)}</h3>
              <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2 text-base text-fg-secondary">
                {list.map((name) => (
                  <li key={name}>{clientName(name, locale)}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Cases
