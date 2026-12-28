// Bios de los socios fundadores (documento LML v5, seccion 3; datos verificados).
// Regla del estudio: las bios no llevan anos de egreso ni de ingreso; las universidades si.

import type { StaticImageData } from "next/image"
import meli from "../../public/team/meli.png"
import osvaldo from "../../public/team/osvaldo.png"

type L = { es: string; en: string }

export type Bio = {
  slug: string
  name: string
  positionKey: string
  image: StaticImageData
  description: L
  bio: { es: string[]; en: string[] }
  alumniOf: string[]
  credentials: L[]
  memberOf: L[]
  awards: L[]
  knowsLanguage: string[]
  languages: L
  sameAs: string[]
  publications?: string[]
}

export const BIOS: Bio[] = [
  {
    slug: "melisa-litvin",
    name: "Melisa Litvin",
    positionKey: "melisa",
    image: meli,
    description: {
      es: "Socia fundadora y Directora General de Litvin Marzorati Legales. Abogada y agente de la propiedad industrial (N.° 1810), reconocida por Chambers, The Legal 500, IP Stars y WTR 1000.",
      en: "Founding partner and CEO of Litvin Marzorati Legales. Lawyer and registered industrial property agent (No. 1810), recognised by Chambers, The Legal 500, IP Stars and WTR 1000.",
    },
    bio: {
      es: [
        "Melisa Litvin es abogada y agente de la propiedad industrial (matrícula N.° 1810), socia fundadora y Directora General de Litvin Marzorati Legales, un estudio internacional de propiedad intelectual y tecnología con sede en Buenos Aires. Empezó a trabajar a los 19 años, mientras estudiaba Derecho en la Universidad Torcuato Di Tella, donde se recibió y obtuvo el premio del Colegio Público de la Abogacía de la Capital Federal a la excelencia académica. Completó el posgrado en Derecho de Alta Tecnología de la Universidad Católica Argentina. Se formó como asociada senior y agente de PI en uno de los estudios full-service más tradicionales del país y, con menos de 30 años, fundó junto a Osvaldo J. Marzorati el estudio que hoy dirige, sin clientes heredados.",
        "Con más de 20 años de experiencia, asesora a empresas de tecnología, moda y lujo, entretenimiento, deporte, consumo masivo y economía digital en la gestión de carteras de marcas en múltiples jurisdicciones, oposiciones, litigios, acuerdos de coexistencia, derecho de autor, software, nombres de dominio, franquicias, e-commerce y los nuevos desafíos legales de la inteligencia artificial. Chambers and Partners la reconoció primero como Up and Coming y luego en Band 4 en Propiedad Intelectual en Argentina, donde los clientes destacan su \"excelente atención personalizada\"; The Legal 500 la distingue como Leading Partner; IP Stars, como Trade mark star; y WTR 1000 recoge que muchos clientes la consideran \"the first option in the country for IP work\".",
        "Es miembro activo de INTA, donde integra el Unreal Campaign Committee (subcomité América Latina y el Caribe) y participó de comités anteriores (Public and Media Relations, Internet y Emerging Issues); en 2026 fue mentora del Desafío América Latina Original de INTA, Mercado Libre y Junior Achievement. Es socia de AAAPI, docente del programa ejecutivo \"Doing Business in China\" de la Universidad Austral y oradora internacional (World Law Alliance, Dubái; Congreso Internacional de Franquicias, Buenos Aires). World IP Review la incluyó en Influential Women in IP en 2020 y 2026, y Women's IP World la ubicó segunda a nivel mundial en la categoría \"Pioneering IP Work in Sector-Specific Tech & Innovation\" de su Top 100 2026. Bajo su dirección, el estudio ganó el Luxury Law Award 2025 en Londres y ella fue finalista a Partner of the Year. Habla español e inglés.",
      ],
      en: [
        "Melisa Litvin is a lawyer and registered industrial property agent (No. 1810), and the founding partner and CEO of Litvin Marzorati Legales, an international intellectual property and technology firm based in Buenos Aires. She started working at 19 while studying law at Universidad Torcuato Di Tella, where she graduated and received the Buenos Aires Bar Association award for academic excellence. She completed a postgraduate programme in High Technology Law at the Pontificia Universidad Católica Argentina. She trained as a senior associate and IP agent at one of the country's most traditional full-service firms and, before turning 30, co-founded with Osvaldo J. Marzorati the firm she now leads, with no inherited clients.",
        "With more than 20 years of experience, she advises technology, fashion and luxury, entertainment, sports, consumer goods and digital economy companies on multi-jurisdictional trademark portfolio management, oppositions, litigation, coexistence agreements, copyright, software, domain names, franchising, e-commerce and the new legal challenges of artificial intelligence. Chambers and Partners first recognised her as Up and Coming and then in Band 4 for Intellectual Property in Argentina, where clients highlight her \"excellent personalised attention\"; The Legal 500 names her a Leading Partner; IP Stars, a Trade mark star; and WTR 1000 reports that many clients consider her \"the first option in the country for IP work\".",
        "She is an active INTA member, sitting on the Unreal Campaign Committee (Latin America & Caribbean Subcommittee) after serving on the Public and Media Relations, Internet and Emerging Issues committees; in 2026 she mentored teams in the Desafío América Latina Original run by INTA, Mercado Libre and Junior Achievement. She is a member of AAAPI, teaches on Universidad Austral's executive programme \"Doing Business in China\" and speaks internationally (World Law Alliance, Dubai; International Franchise Congress, Buenos Aires). World IP Review included her among its Influential Women in IP in 2020 and 2026, and Women's IP World ranked her second worldwide in the \"Pioneering IP Work in Sector-Specific Tech & Innovation\" category of its 2026 Top 100. Under her leadership the firm won the 2025 Luxury Law Award in London, and she was a finalist for Partner of the Year. She speaks Spanish and English.",
      ],
    },
    alumniOf: ["Universidad Torcuato Di Tella", "Pontificia Universidad Católica Argentina"],
    credentials: [
      { es: "Abogada (CPACF)", en: "Lawyer (Buenos Aires Bar, CPACF)" },
      { es: "Agente de la Propiedad Industrial N.° 1810 (INPI)", en: "Registered Industrial Property Agent No. 1810 (INPI)" },
    ],
    memberOf: [
      { es: "INTA – Unreal Campaign Committee (América Latina y el Caribe)", en: "INTA – Unreal Campaign Committee (Latin America & Caribbean)" },
      { es: "AAAPI – Asociación Argentina de Agentes de la Propiedad Industrial", en: "AAAPI – Argentine Association of Industrial Property Agents" },
    ],
    awards: [
      { es: "Chambers Latin America 2026 – Band 4, Propiedad Intelectual (Argentina)", en: "Chambers Latin America 2026 – Band 4, Intellectual Property (Argentina)" },
      { es: "The Legal 500 Latin America 2027 – Leading Partner, Propiedad Intelectual", en: "The Legal 500 Latin America 2027 – Leading Partner, Intellectual Property" },
      { es: "IP Stars – Trade mark star", en: "IP Stars – Trade mark star" },
      { es: "WIPR – Influential Women in IP (2020 y 2026)", en: "WIPR – Influential Women in IP (2020 and 2026)" },
      { es: "Women's IP World Top 100 2026 – puesto 2, Pioneering IP Work in Sector-Specific Tech & Innovation", en: "Women's IP World Top 100 2026 – No. 2, Pioneering IP Work in Sector-Specific Tech & Innovation" },
      { es: "Luxury Law Awards 2025 – finalista, Partner of the Year", en: "Luxury Law Awards 2025 – finalist, Partner of the Year" },
    ],
    knowsLanguage: ["es", "en"],
    languages: { es: "Español e inglés", en: "Spanish and English" },
    sameAs: [
      "https://www.linkedin.com/in/melisa-litvin-1243419/",
      "https://chambers.com/lawyer/melisa-litvin-latin-america-9:1198650",
      "https://www.managingip.com/ipstars/practitioners/melisa-litvin",
      "https://www.worldipreview.com/influential-women-in-ip-2026/melisa-litvin",
      "https://www.leadersleague.com/en/people/melisa-litvin",
    ],
  },
  {
    slug: "osvaldo-marzorati",
    name: "Osvaldo J. Marzorati",
    positionKey: "osvaldo",
    image: osvaldo,
    description: {
      es: "Socio cofundador de Litvin Marzorati Legales. Abogado, PhD y Master of Comparative Law por Columbia, árbitro internacional y referente del franchising en Argentina.",
      en: "Co-founding partner of Litvin Marzorati Legales. Lawyer, PhD and Master of Comparative Law from Columbia, international arbitrator and a leading authority on franchising in Argentina.",
    },
    bio: {
      es: [
        "Osvaldo J. Marzorati es abogado, PhD y Master of Comparative Law por la Universidad de Columbia, que lo distinguió en el 50.° aniversario de su maestría. Fue socio administrador y presidente de Allende & Brea, donde desarrolló su carrera durante más de cuatro décadas, antes de cofundar Litvin Marzorati Legales. Es árbitro en arbitrajes locales e internacionales (ICC, UNCITRAL; inscripto en ICC, CEMARC y CEMA) y Chambers Latin America lo reconoció entre los \"Most in Demand Arbitrators\" de Argentina (\"well known\" y \"very active\" en arbitraje). The Best Lawyers in Argentina lo reconoce en Franchise Law.",
        "Pionero del franchising en Argentina, participó de la fundación de la Asociación Argentina de Franquicias y es fundador y presidente honorario de la Asociación Argentina de Marcas y Franquicias (AAMF); a su instancia, el art. 1512 del Código Civil y Comercial define el contrato de franquicia. Es autor de obras de referencia: \"Derecho de los negocios internacionales\" (Astrea, 3.ª ed., 2 tomos), \"Franchising\" (Astrea, 2001), \"Alianzas estratégicas y joint ventures\" (Astrea), \"Sistemas de distribución comercial\" (Astrea, 3.ª ed., 2008) y \"Contratos de distribución\" (Heliasta, 2010, codirector), entre otros trabajos para la Academia Nacional de Derecho y Ciencias Sociales de Buenos Aires (Instituto de Derecho Empresarial), La Ley, Transnational Dispute Management e IDI. Fue profesor en la Universidad Torcuato Di Tella y dicta cursos de posgrado en el país y el exterior. Habla español, inglés, francés, italiano y portugués.",
      ],
      en: [
        "Osvaldo J. Marzorati is a lawyer with a PhD and a Master of Comparative Law from Columbia University, which honoured him on the 50th anniversary of his master's degree. He was managing partner and chairman of Allende & Brea, where he built his career over more than four decades, before co-founding Litvin Marzorati Legales. He sits as an arbitrator in domestic and international arbitrations (ICC, UNCITRAL; listed with ICC, CEMARC and CEMA), and Chambers Latin America has named him among Argentina's \"Most in Demand Arbitrators\" (\"well known\" and \"very active\" in arbitration). The Best Lawyers in Argentina recognises him in Franchise Law.",
        "A pioneer of franchising in Argentina, he took part in founding the Argentine Franchise Association and is the founder and honorary president of the Argentine Trademark and Franchise Association (AAMF); at his initiative, section 1512 of the Civil and Commercial Code defines the franchise agreement. He is the author of reference works including \"Derecho de los negocios internacionales\" (Astrea, 3rd ed., 2 vols.), \"Franchising\" (Astrea, 2001), \"Alianzas estratégicas y joint ventures\" (Astrea), \"Sistemas de distribución comercial\" (Astrea, 3rd ed., 2008) and \"Contratos de distribución\" (Heliasta, 2010, co-director), among other work for the National Academy of Law and Social Sciences of Buenos Aires (Institute of Business Law), La Ley, Transnational Dispute Management and IDI. He taught at Universidad Torcuato Di Tella and teaches postgraduate courses in Argentina and abroad. He speaks Spanish, English, French, Italian and Portuguese.",
      ],
    },
    alumniOf: ["Columbia University"],
    credentials: [{ es: "Abogado; PhD y Master of Comparative Law (Columbia University)", en: "Lawyer; PhD and Master of Comparative Law (Columbia University)" }],
    memberOf: [
      { es: "AAMF – fundador, presidente honorario y árbitro de su Tribunal Arbitral", en: "AAMF – founder, honorary president and arbitrator of its Arbitral Tribunal" },
      { es: "Academia Nacional de Derecho y Ciencias Sociales de Buenos Aires – Instituto de Derecho Empresarial", en: "National Academy of Law and Social Sciences of Buenos Aires – Institute of Business Law" },
      { es: "Árbitro inscripto en ICC, CEMARC y CEMA", en: "Arbitrator listed with ICC, CEMARC and CEMA" },
      { es: "IDI Project – country expert de Argentina", en: "IDI Project – country expert for Argentina" },
    ],
    awards: [
      { es: "Chambers Latin America 2020 – Dispute Resolution: Most in Demand Arbitrators", en: "Chambers Latin America 2020 – Dispute Resolution: Most in Demand Arbitrators" },
      { es: "The Best Lawyers in Argentina – Franchise Law (desde 2008)", en: "The Best Lawyers in Argentina – Franchise Law (since 2008)" },
    ],
    knowsLanguage: ["es", "en", "fr", "it", "pt"],
    languages: { es: "Español, inglés, francés, italiano y portugués", en: "Spanish, English, French, Italian and Portuguese" },
    sameAs: [
      "https://www.linkedin.com/in/osvaldo-j-marzorati-6734565a/",
      "https://www.bestlawyers.com/lawyers/osvaldo-j-marzorati/97080",
      "https://astrea.com.ar/author/30200",
      "https://www.transnational-dispute-management.com/about-author-a-z-profile.asp?key=791",
    ],
    publications: [
      "Derecho de los negocios internacionales (Astrea, 3.ª ed., 2 tomos)",
      "Franchising (Astrea, 2001)",
      "Alianzas estratégicas y joint ventures (Astrea)",
      "Sistemas de distribución comercial (Astrea, 3.ª ed., 2008)",
      "Contratos de distribución (Heliasta, 2010, codirector)",
    ],
  },
]
