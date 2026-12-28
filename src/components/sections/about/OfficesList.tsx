import { HOURS, OFFICES } from "@/content/firm"
import { useLocale, useTranslations } from "next-intl"

// Oficinas (src/content/firm.ts) con horario y red de corresponsales. La usan Sobre nosotros y Contacto.
const OfficesList = ({ headingLevel = "h2" }: { headingLevel?: "h2" | "h3" }) => {
  const t = useTranslations("Pages")
  const locale = useLocale() === "en" ? "en" : "es"
  const Heading = headingLevel
  return (
    <div className="space-y-6">
      <Heading className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t("offices")}</Heading>
      <ul className="grid gap-6 sm:grid-cols-3">
        {OFFICES.map((o) => (
          <li key={o.id}>
            <address className="not-italic text-base leading-relaxed">
              <span className="block font-medium text-fg-primary">{o.name[locale]}</span>
              <span className="block text-fg-secondary">{o.street}</span>
              <span className="block text-fg-secondary">
                {o.postalCode ? `${o.postalCode} ` : ""}
                {o.locality}, {o.countryName[locale]}
              </span>
            </address>
          </li>
        ))}
      </ul>
      <p className="text-base text-fg-secondary">
        <span className="font-medium text-fg-primary">{t("hours")}:</span> {HOURS.label[locale]}
      </p>
      <p className="text-base text-fg-secondary">{t("network")}</p>
    </div>
  )
}

export default OfficesList
