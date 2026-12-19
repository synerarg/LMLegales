import SectionHeader from "@/components/text/SectionHeader"
import { CASES } from "@/content/firm"
import { useLocale, useTranslations } from "next-intl"

// Casos publicables: solo los que tienen autorizacion registrada o ya son publicos (src/content/firm.ts).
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
    </section>
  )
}

export default Cases
