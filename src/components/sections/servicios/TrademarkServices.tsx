import CtaButton from "@/components/inputs/Button"
import {
  Eye,
  Globe,
  RotateCw,
  Scale,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react"
import { useLocale, useTranslations } from "next-intl"
import Link from "next/link"
import { localePath } from "@/lib/seo"

const icons: Record<string, LucideIcon> = {
  search: Search,
  register: ShieldCheck,
  watch: Eye,
  renewal: RotateCw,
  defense: Scale,
  international: Globe,
}

interface Props {
  data: { icon: string; title: string; p: string; fee: string }[]
}

// Bloque tomado del PDF que envio el cliente: titulo centrado, seis servicios con su honorario
// (tres columnas en escritorio, una en celular), boton de contacto y aclaracion sobre los honorarios.
const TrademarkServices = ({ data }: Props) => {
  const t = useTranslations("Marca")
  const tCrumbs = useTranslations("Breadcrumbs")
  const tFooter = useTranslations("Footer")
  const locale = useLocale()
  // Enlazado interno hacia las paginas que responden en detalle (guia, clases, honorarios, FAQ).
  const links = [
    { href: "/como-registrar-una-marca", label: tCrumbs("guide") },
    { href: "/clases-de-niza", label: tCrumbs("nice") },
    { href: "/renovacion-de-marca", label: locale === "es" ? "Renovación de marca" : "Trademark renewal" },
    { href: "/oposicion-de-marca", label: locale === "es" ? "Oposición de marca" : "Trademark opposition" },
    { href: "/honorarios", label: tFooter("fees") },
    { href: "/preguntas-frecuentes", label: tFooter("faq") },
  ]

  return (
    <section className="relative bg-surface-page main-padding pt-4 pb-20 lg:pb-28">
      {/* Mismo recurso que ServiceBody: el fundido evita que el texto quede sobre la foto del hero. */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-32 h-32 bg-linear-to-t from-surface-page pointer-events-none"
      ></div>

      <div className="relative text-center pb-10 border-b border-border-hairline">
        <p className="text-sm font-semibold uppercase tracking-wide text-fg-muted">
          {t("eyebrow")}
        </p>
        <h2 className="mt-4 font-dmSerif font-normal text-fg-primary text-[2rem] sm:text-[2.5rem] lg:text-5xl leading-[1.15] text-balance">
          {t("heading")}
        </h2>
      </div>

      <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {data.map((service) => {
          const Icon = icons[service.icon]
          return (
            <li
              key={service.icon}
              className="flex flex-col rounded-md border border-border-hairline bg-surface-raised p-6"
            >
              <div className="flex items-start gap-3">
                <Icon
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="w-7 h-7 shrink-0 text-fg-secondary"
                />
                <h3 className="font-dmSerif font-normal text-fg-primary text-xl sm:text-2xl leading-snug">
                  {service.title}
                </h3>
              </div>
              <p className="mt-3 mb-8 text-base text-fg-secondary leading-relaxed">
                {service.p}
              </p>
              <p className="mt-auto text-base font-semibold text-fg-secondary">
                {service.fee}
              </p>
            </li>
          )
        })}
      </ul>

      <div className="mt-10 flex justify-center">
        <CtaButton
          url="/contacto"
          locale={locale}
          text={t("cta")}
          className="w-full sm:w-auto"
        />
      </div>
      <p className="mt-6 mx-auto max-w-4xl text-center text-sm text-fg-muted text-balance">
        {t("note")}
      </p>
      <nav aria-label={t("linksTitle")} className="mt-12 pt-8 border-t border-border-hairline">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-fg-muted text-center">
          {t("linksTitle")}
        </h2>
        <ul className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-3 text-base">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={localePath(locale, l.href)}
                className="text-fg-primary border-b border-border-control pb-0.5 hover:border-fg-primary"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}

export default TrademarkServices
