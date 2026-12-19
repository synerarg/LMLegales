import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { useTranslations } from "next-intl"
import JsonLd from "@/components/seo/JsonLd"
import { SITE_URL, localePath } from "@/lib/seo"
import { cn } from "@/lib/utils"

export type Crumb = { name: string; href: string; hash?: string; params?: Record<string, string> }

// Migas de pan visibles + su BreadcrumbList en JSON-LD, siempre iguales entre si.
// `items` no incluye "Inicio": se agrega solo. El ultimo item es la pagina actual (sin enlace).
const Breadcrumbs = ({
  locale,
  items,
  className,
  onDark,
}: {
  locale: string
  items: Crumb[]
  className?: string
  onDark?: boolean
}) => {
  const t = useTranslations("Breadcrumbs")
  const all: Crumb[] = [{ name: t("home"), href: "/" }, ...items]
  const url = (c: Crumb) => localePath(locale, c.href, c.hash, c.params)

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: `${SITE_URL}${url(c)}`,
          })),
        }}
      />
      <nav aria-label={t("label")} className={cn("text-sm", className)}>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          {all.map((c, i) => {
            const last = i === all.length - 1
            return (
              <li key={i} className="flex items-center gap-1.5">
                {last ? (
                  <span
                    aria-current="page"
                    className={onDark ? "text-fg-on-dark" : "text-fg-primary"}
                  >
                    {c.name}
                  </span>
                ) : (
                  <>
                    <Link
                      href={url(c)}
                      className={cn(
                        "underline-offset-4 hover:underline",
                        onDark ? "text-fg-on-dark-2" : "text-fg-muted"
                      )}
                    >
                      {c.name}
                    </Link>
                    <ChevronRight
                      aria-hidden="true"
                      className={cn(
                        "h-3.5 w-3.5",
                        onDark ? "text-fg-on-dark-2" : "text-fg-muted"
                      )}
                    />
                  </>
                )}
              </li>
            )
          })}
        </ol>
      </nav>
    </>
  )
}

export default Breadcrumbs
