import HeroFact from "@/components/cards/HeroFact"
import CtaButton from "@/components/inputs/Button"

interface Props {
  title: string
  fact1: string
  fact2: string
  fact3: string
  cta1: string
  cta2: string
  description: string
  locale: string
}

// Componente de servidor: no necesita JS en el cliente. El titular es un unico <h1> con texto fijo
// (antes, en ingles, eran dos <h1> y una palabra que se escribia sola, invisible para buscadores).
const Hero = ({
  title,
  fact1,
  fact2,
  fact3,
  cta1,
  cta2,
  description,
  locale,
}: Props) => {
  return (
    // Estructura tomada del hero de tiwis.fr: pantalla completa, titular grande a la izquierda,
    // un parrafo descriptivo y los botones debajo. Los tres numeros van en una fila al pie.
    // El fondo es la imagen LCP: se precarga desde la pagina (ver page.tsx).
    <div
      id="inicio"
      className="min-h-screen flex flex-col bg-cover sm:bg-center bg-position-[center_right_-38rem] bg-[url('/assets/heroBg.webp')]"
    >
      {/* En celular y tablet el pie deja lugar a los botones flotantes (WhatsApp y chat) para que no tapen los numeros. */}
      <div className="main-padding pt-40 sm:pt-56 pb-28 lg:pb-10 flex-1 flex flex-col">
        <div className="flex flex-col items-start justify-start">
          <h1 className="font-meshedDisplay font-bold lg:text-[4rem] sm:text-[2.75rem] text-[2rem] leading-[1.1] text-left max-w-200">
            {title}
          </h1>
          <p className="mt-7 sm:mt-9 max-w-[46rem] text-lg sm:text-[1.3rem] leading-normal text-fg-secondary">
            {description}
          </p>
          <div className="mt-9 sm:mt-10 w-full h-max flex sm:flex-row flex-col justify-start items-start gap-5">
            <CtaButton
              url="/consulta-disponibilidad"
              locale={locale}
              text={cta2}
            />
            <CtaButton
              variant="outline"
              url="/brand-register"
              locale={locale}
              text={cta1}
            />
          </div>
        </div>
        <div className="mt-auto pt-16 grid grid-cols-3 gap-4 sm:flex sm:gap-20">
          <HeroFact num={"+21,500"} title={fact1}></HeroFact>
          <HeroFact num={"+3,700"} title={fact2}></HeroFact>
          <HeroFact
            num={locale === "es" ? "1.ª" : "1st"}
            title={fact3}
          ></HeroFact>
        </div>
      </div>
    </div>
  )
}

export default Hero
