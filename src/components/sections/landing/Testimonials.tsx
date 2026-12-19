import SectionHeader from "@/components/text/SectionHeader"
import { TESTIMONIALS } from "@/content/firm"
import { useLocale, useTranslations } from "next-intl"

// Seis citas destacadas de los rankings (src/content/firm.ts). Van textuales, en su idioma original y
// con su fuente; en espanol se suma la traduccion del estudio, rotulada como tal.
const Testimonials = () => {
  const t = useTranslations("Pages")
  const locale = useLocale() === "en" ? "en" : "es"

  return (
    <section className="main-padding py-20 lg:py-28">
      <SectionHeader
        eyebrow={t("testimonialsEyebrow")}
        title={t("testimonialsTitle")}
        subtitle={t("testimonialsSubtitle")}
      />
      <ul className="mt-12 lg:mt-16 grid gap-x-10 gap-y-12 md:grid-cols-2 xl:grid-cols-3">
        {TESTIMONIALS.map((item) => (
          <li key={item.quote} className="border-t border-border-hairline pt-6">
            <figure className="space-y-4">
              <blockquote lang="en" className="font-dmSerif text-xl sm:text-2xl leading-snug text-fg-primary">
                “{item.quote}”
              </blockquote>
              {locale === "es" && (
                <p className="text-base text-fg-secondary">
                  <span className="sr-only">{t("translation")}: </span>
                  {item.es}
                </p>
              )}
              <figcaption className="text-sm text-fg-muted">— {item.source[locale]}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {locale === "es" && <p className="mt-10 text-xs text-fg-muted">{t("translation")}.</p>}
    </section>
  )
}

export default Testimonials
