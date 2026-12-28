interface Props {
  title: string
  subtitle?: string
  notCentered?: boolean
  poppins?: boolean
  /** Nivel del titulo. h1 cuando es el titulo principal de la pagina (legales, sobre nosotros). */
  as?: "h1" | "h2"
}

const Heading = ({ title, subtitle, notCentered, poppins, as: Tag = "h2" }: Props) => {
  return (
    <div
      className={`flex flex-col gap-5 max-w-xl ${
        notCentered ? "lg:text-left text-center" : "text-center"
      }`}
    >
      <Tag
        className={`sm:text-[42px] text-[2rem] ${
          !poppins ? "font-dmSerif font-normal" : "font-poppins font-medium"
        }`}
      >
        {title}
      </Tag>
      {/* Antes era `subtitle ?? <h2>`: sin subtitulo dejaba un <h2> vacio y con subtitulo lo mostraba sin estilo. */}
      {subtitle && (
        <p className="sm:text-[1.25rem] text-[1rem] font-medium">{subtitle}</p>
      )}
    </div>
  )
}

export default Heading
