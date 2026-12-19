import type { StaticImageData } from "next/image"
import meli from "../../public/team/meli.png"
import osvaldo from "../../public/team/osvaldo.png"
import constanza from "../../public/team/constanza.png"
import antonio from "../../public/team/antonio.png"
import federico from "../../public/team/federico.jpeg"
import nicole from "../../public/team/nicole.jpeg"
import paula from "../../public/team/paula.png"

// Equipo con el cargo actual de cada integrante (validado por Melisa Litvin el 18/12/2026).
// El cargo sale de messages/*.json -> Team.positions.<positionKey>.
// `profile`: slug de su pagina de perfil (/equipo/<slug>). Sin foto se muestran las iniciales.
type Member = {
  name: string
  positionKey: string
  image?: StaticImageData
  linkedIn?: string
  profile?: string
}

const teamData: Member[] = [
  {
    name: "Melisa Litvin",
    positionKey: "melisa",
    image: meli,
    linkedIn: "https://www.linkedin.com/in/melisa-litvin-1243419/",
    profile: "melisa-litvin",
  },
  {
    name: "Osvaldo J. Marzorati",
    positionKey: "osvaldo",
    image: osvaldo,
    linkedIn: "https://www.linkedin.com/in/osvaldo-j-marzorati-6734565a/",
    profile: "osvaldo-marzorati",
  },
  {
    name: "Antonio López Forastier",
    positionKey: "antonio",
    image: antonio,
    linkedIn: "https://www.linkedin.com/in/antonio-lopez-forastier-5a949814b/",
  },
  {
    name: "Paula Vallejo Staghezza",
    positionKey: "paula",
    image: paula,
    linkedIn: "https://www.linkedin.com/in/paula-vallejo-staghezza-407823188/",
  },
  {
    name: "Constanza Capici",
    positionKey: "constanza",
    image: constanza,
    linkedIn: "https://www.linkedin.com/in/constanza-capici-b81b9554/",
  },
  {
    name: "Nicole Pessaj",
    positionKey: "nicole",
    image: nicole,
    linkedIn: "https://www.linkedin.com/in/nicole-pessaj-457931268/",
  },
  {
    name: "Federico Ostrovsky",
    positionKey: "federico",
    image: federico,
    linkedIn: "https://www.linkedin.com/in/federico-ostrovsky-944a87300/",
  },
  { name: "Jonathan Herscovich", positionKey: "jonathan" },
  { name: "Manuela Iraolagoitia", positionKey: "manuela" },
  { name: "Soledad Errea", positionKey: "soledad" },
  { name: "Helena Andino", positionKey: "helena" },
]

export { teamData }
export type { Member }
