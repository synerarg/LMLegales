import Link from "next/link"
import { useTranslations } from "next-intl"
import { FEE_GROUPS, fee2027Label, feeLabel } from "@/content/fees"
import { localePath } from "@/lib/seo"

// Tabla de honorarios de uno o varios grupos (src/content/fees.ts). Muestra el honorario vigente y,
// mientras rige la promo 2026, el valor desde el 1/01/2027.
const FeeTable = ({
  locale,
  groups,
  showTitles = true,
  linkGuides = false,
  headingLevel = "h3",
}: {
  locale: "es" | "en"
  groups: string[]
  showTitles?: boolean
  linkGuides?: boolean
  headingLevel?: "h2" | "h3"
}) => {
  const Heading = headingLevel
  const t = useTranslations("Pages")
  const selected = FEE_GROUPS.filter((g) => groups.includes(g.id))
  const anyPromo = selected.some((g) => g.fees.some((f) => fee2027Label(f, locale)))

  return (
    <div className="space-y-10">
      {selected.map((group) => (
        <section key={group.id} className="space-y-4">
          {showTitles && (
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <Heading className="font-dmSerif font-normal text-fg-primary text-2xl">{group.title[locale]}</Heading>
              {linkGuides && group.guide && (
                <Link
                  href={localePath(locale, group.guide)}
                  className="text-sm font-medium text-fg-primary border-b border-border-control pb-0.5 hover:border-fg-primary"
                >
                  {t("feesGuide")} →
                </Link>
              )}
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-base">
              <thead>
                <tr className="border-b border-border-hairline text-sm text-fg-muted">
                  <th scope="col" className="py-3 pr-4 font-medium">{t("feesService")}</th>
                  <th scope="col" className="py-3 pr-4 font-medium">{t("feesAmount")}</th>
                  {anyPromo && <th scope="col" className="py-3 font-medium">{t("fees2027")}</th>}
                </tr>
              </thead>
              <tbody>
                {group.fees.map((fee) => (
                  <tr key={fee.id} className="border-b border-border-hairline align-top">
                    <th scope="row" className="py-4 pr-4 font-normal text-fg-primary">
                      {fee.name[locale]}
                      {fee.note && (
                        <span className="block mt-1 text-sm text-fg-muted max-w-md">{fee.note[locale]}</span>
                      )}
                    </th>
                    <td className="py-4 pr-4 text-fg-secondary">{feeLabel(fee, locale)}</td>
                    {anyPromo && <td className="py-4 text-fg-secondary tabular-nums">{fee2027Label(fee, locale) ?? "—"}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
    </div>
  )
}

export default FeeTable
