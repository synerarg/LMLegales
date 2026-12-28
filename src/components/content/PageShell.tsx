import Nav from "@/components/Nav"
import Breadcrumbs, { type Crumb } from "@/components/seo/Breadcrumbs"
import { useTranslations } from "next-intl"

interface Props {
  locale: string
  crumbs: Crumb[]
  eyebrow: string
  title: string
  intro?: string
  /** Columna fija a la izquierda (resumen, CTA). Sin ella el contenido va a ancho completo. */
  aside?: React.ReactNode
  children: React.ReactNode
}

// Estructura comun de las paginas de contenido (guias, FAQ, prensa, honorarios): mismo header,
// migas de pan, H1 y la grilla de dos columnas de las paginas de servicio.
const PageShell = ({ locale, crumbs, eyebrow, title, intro, aside, children }: Props) => {
  const tNav = useTranslations("Nav")
  return (
    <>
      <Nav
        locale={locale}
        tInicio={tNav("inicio")}
        tAbout={tNav("sobreNos")}
        tContacto={tNav("contacto")}
        tServicios={tNav("servicios")}
      />
      <article className="main-padding pt-32 sm:pt-40 pb-20 lg:pb-28">
        <Breadcrumbs locale={locale} items={crumbs} />
        <header className="mt-8 max-w-3xl space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-fg-muted">{eyebrow}</p>
          <h1 className="font-dmSerif font-normal text-fg-primary text-[2.5rem] sm:text-[3.5rem] leading-[1.1]">
            {title}
          </h1>
          {intro && <p className="text-fg-secondary text-lg sm:text-xl leading-relaxed">{intro}</p>}
        </header>
        {aside ? (
          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-20">
            <aside className="lg:sticky lg:top-28 lg:self-start space-y-6">{aside}</aside>
            <div className="space-y-14 min-w-0">{children}</div>
          </div>
        ) : (
          <div className="mt-14 space-y-14">{children}</div>
        )}
      </article>
    </>
  )
}

export const H2 = ({ children, id }: { children: React.ReactNode; id?: string }) => (
  <h2
    id={id}
    className="scroll-mt-28 font-dmSerif font-normal text-fg-primary text-[1.75rem] sm:text-[2.25rem] leading-[1.15]"
  >
    {children}
  </h2>
)

export default PageShell
