import Image, { StaticImageData } from "next/image"
import linkedInIcon from "../../../public/icons/about/linkedin.svg"
import Link from "next/link"

interface Props {
  name: string
  position: string
  image?: StaticImageData
  linkedIn?: string
  /** Ruta de la pagina de perfil, si la tiene. Tiene prioridad sobre LinkedIn. */
  profileHref?: string
}

const initials = (name: string) =>
  name
    .split(" ")
    .filter((w) => /^[A-ZÁÉÍÓÚÑ]/.test(w) && w.length > 2)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")

// Estructura tomada de la grilla de equipo de imk.ca: retrato vertical 4:5 sin textos encima,
// y debajo el nombre y el cargo en un tono mas suave. La tarjeta lleva al perfil (si existe) o al
// LinkedIn de la persona; sin foto se muestran las iniciales con el mismo formato.
const TeamCard = ({ name, position, image, linkedIn, profileHref }: Props) => {
  const href = profileHref ?? linkedIn
  const external = !profileHref && !!linkedIn

  const content = (
    <>
      <div className="relative aspect-4/5 overflow-hidden bg-surface-sunken">
        {image ? (
          // Las fotos vienen con fondos y encuadres distintos: en blanco y negro se leen como un conjunto.
          // Al pasar el mouse vuelve el color.
          <Image
            src={image}
            alt={name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover object-top grayscale group-hover:grayscale-0 motion-safe:transition-[filter] duration-300"
          />
        ) : (
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center font-dmSerif text-5xl text-fg-muted"
          >
            {initials(name)}
          </span>
        )}
      </div>
      <div className="mt-2 flex items-start justify-between gap-3">
        <h3 className="text-[1.05rem] leading-snug text-fg-primary group-hover:underline underline-offset-4">
          {name}
        </h3>
        {linkedIn && !profileHref && (
          <Image
            src={linkedInIcon}
            alt="LinkedIn"
            className="w-5 h-5 shrink-0 mt-0.5 motion-safe:transition-transform duration-200 group-hover:scale-110"
          />
        )}
      </div>
      <p className="text-[0.95rem] leading-snug text-fg-muted">{position}</p>
    </>
  )

  if (!href) return <div className="font-poppins">{content}</div>

  return (
    <Link
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer", title: `${name} · LinkedIn` })}
      className="group block font-poppins focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-ring"
    >
      {content}
    </Link>
  )
}

export default TeamCard
