interface Props {
  num: string
  title: string
}

// Cifra destacada del hero. Son datos, no titulos: van en <p> para no ensuciar el esquema de encabezados.
const HeroFact = ({ num, title }: Props) => {
  return (
    <div className="flex flex-col items-start">
      <p className="text-2xl sm:text-[2rem] font-semibold text-fg-primary">{num}</p>
      <p className="text-left text-sm sm:text-[1rem] font-medium text-fg-secondary">{title}</p>
    </div>
  )
}

export default HeroFact
