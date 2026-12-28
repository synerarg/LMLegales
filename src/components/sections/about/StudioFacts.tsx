import { CORRESPONDENT_COUNTRIES, FOUNDING_YEAR, PARTNERS, STATS } from "@/content/firm"
import { useLocale, useTranslations } from "next-intl"

// Cifras confirmadas por el estudio (src/content/firm.ts).
const StudioFacts = () => {
  const t = useTranslations("Pages")
  const en = useLocale() === "en"
  const num = (v: string) => (en ? v.replace(".", ",") : v)
  const facts = [
    { value: String(FOUNDING_YEAR), label: t("factFounded") },
    { value: String(PARTNERS.total), label: t("factPartners") },
    { value: String(CORRESPONDENT_COUNTRIES), label: t("factCountries") },
    { value: `+${num(STATS.caseFiles)}`, label: t("factFiles") },
    { value: `+${num(STATS.clients)}`, label: t("factClients") },
  ]
  return (
    <section aria-label={t("studioFacts")}>
      <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 gap-x-6 border-y border-border-hairline py-8">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col-reverse">
            <dt className="text-sm text-fg-muted">{f.label}</dt>
            <dd className="font-dmSerif text-4xl text-fg-primary">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default StudioFacts
