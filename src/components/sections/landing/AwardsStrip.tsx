import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import { ArrowUpRight } from "lucide-react"
import { RECOGNITIONS } from "@/content/firm"
import { cn } from "@/lib/utils"

// Reconocimientos con el nombre del ranking y el año en texto (no solo el logo), como pidio el estudio.
// Solo Chambers, The Legal 500, Luxury Law Awards e INTA llevan link (src/content/firm.ts).
// `detailed`: muestra tambien la categoria (pagina Sobre nosotros). En la home va la version compacta.
const AwardsStrip = ({ detailed = false }: { detailed?: boolean }) => {
  const t = useTranslations("Awards")
  const locale = useLocale() === "en" ? "en" : "es"

  return (
    <section className="main-padding pt-12 lg:pt-16 pb-4">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{t("label")}</h2>
      <ul
        className={cn(
          "mt-6 border-t border-border-hairline grid gap-x-8",
          detailed ? "sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
        )}
      >
        {RECOGNITIONS.map((r) => {
          const body = (
            <>
              <div className="h-12 flex items-center">
                {/* Sin logo (Luxury Law Awards, Women's IP World) queda el espacio para alinear la grilla. */}
                {r.logo && <Image src={r.logo} alt="" aria-hidden="true" className="h-auto w-auto max-h-11" />}
              </div>
              <p className="mt-3 text-sm font-medium text-fg-primary leading-snug">
                {r.name}
                {r.href && (
                  <ArrowUpRight aria-hidden="true" className="inline h-3.5 w-3.5 ml-1 -mt-0.5 text-fg-muted" />
                )}
              </p>
              {detailed && <p className="mt-1 text-sm text-fg-muted leading-snug">{r.detail[locale]}</p>}
            </>
          )
          return (
            <li key={r.name} className="py-6 border-b border-border-hairline">
              {r.href ? (
                <a
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group hover:[&_p:first-of-type]:underline underline-offset-4"
                >
                  {body}
                </a>
              ) : (
                body
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default AwardsStrip
