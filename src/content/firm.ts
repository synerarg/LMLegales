// Datos del estudio validados por Melisa Litvin (documento "LML datos SEO/GEO v5", 18/12/2026).
// Una sola fuente para la web, los datos estructurados (JSON-LD) y /llms.txt.
// Regla del estudio: "estudio internacional de propiedad intelectual y tecnología", nunca "boutique".
// No se nombran clientes sin autorización registrada ni nada vinculado a Garmin.

import type { StaticImageData } from "next/image"
import award1 from "../../public/awards/award1.png"
import award2 from "../../public/awards/award2.png"
import award3 from "../../public/awards/award3.png"
import award4 from "../../public/awards/award4.png"
import award5 from "../../public/awards/award5.png"
import award6 from "../../public/awards/award6.png"
import award7 from "../../public/awards/award7.png"
import award8 from "../../public/awards/award8.png"
import award9 from "../../public/awards/award9.png"

type L = { es: string; en: string }

export const FOUNDING_YEAR = 2010
export const CORRESPONDENT_COUNTRIES = 120
export const PARTNERS = { total: 7, women: 4 }
export const STATS = { caseFiles: "21.500", clients: "3.700" }

export const POSITIONING: L = {
  es: "estudio internacional de propiedad intelectual y tecnología",
  en: "international intellectual property and technology firm",
}

export const HOURS = {
  schema: "Mo-Fr 09:00-18:00",
  opens: "09:00",
  closes: "18:00",
  label: {
    es: "Lunes a viernes de 9 a 18 h (hora de Argentina, GMT-3)",
    en: "Monday to Friday, 9 am to 6 pm (Argentina time, GMT-3)",
  } as L,
}

export const OFFICES = [
  {
    id: "buenos-aires",
    name: { es: "Buenos Aires (sede)", en: "Buenos Aires (head office)" } as L,
    street: "Av. del Libertador 5990, piso 3, of. 308",
    locality: "Ciudad Autónoma de Buenos Aires",
    region: "CABA",
    postalCode: "C1428ARP",
    country: "AR",
    countryName: { es: "Argentina", en: "Argentina" } as L,
    mapQuery: "Libertador 5990, Ciudad Autónoma de Buenos Aires",
  },
  {
    id: "posadas",
    name: { es: "Posadas, Misiones", en: "Posadas, Misiones" } as L,
    street: "San Luis 2198, 1.er piso",
    locality: "Posadas",
    region: "Misiones",
    postalCode: undefined,
    country: "AR",
    countryName: { es: "Argentina", en: "Argentina" } as L,
    mapQuery: "San Luis 2198, Posadas, Misiones",
  },
  {
    id: "los-angeles",
    name: { es: "Los Ángeles, California", en: "Los Angeles, California" } as L,
    street: "833 Edinburgh Ave PH 10",
    locality: "Los Angeles",
    region: "CA",
    postalCode: undefined,
    country: "US",
    countryName: { es: "Estados Unidos", en: "United States" } as L,
    mapQuery: "833 Edinburgh Ave, Los Angeles, CA",
  },
] as const

// Reconocimientos: nombre del ranking y año. Solo Chambers, The Legal 500, Luxury Law Awards e INTA
// llevan link (regla de Melisa, 18/12/2026). Chambers se cita siempre con la edición.
export type Recognition = {
  name: string
  detail: L
  logo?: StaticImageData
  href?: string
  /** Texto corto para el atributo award del schema. */
  award?: string
}

export const RECOGNITIONS: Recognition[] = [
  {
    name: "Chambers and Partners – Latin America 2026",
    detail: {
      es: "Melisa Litvin, Band 4 en Propiedad Intelectual (Argentina). Rankeada desde 2020.",
      en: "Melisa Litvin, Band 4 in Intellectual Property (Argentina). Ranked since 2020.",
    },
    logo: award6,
    href: "https://chambers.com/law-firm/litvin-marzorati-legales-latin-america-9:22399227",
    award: "Chambers Latin America 2026 – Intellectual Property, Argentina (Melisa Litvin, Band 4)",
  },
  {
    name: "The Legal 500 – Latin America 2027",
    detail: {
      es: "Estudio Tier 4 en Propiedad Intelectual; Melisa Litvin, Leading Partner; Firm to Watch en litigios y arbitraje.",
      en: "Firm ranked Tier 4 in Intellectual Property; Melisa Litvin, Leading Partner; Firm to Watch in litigation and arbitration.",
    },
    logo: award4,
    href: "https://www.legal500.com/rankings/ranking/c-argentina/intellectual-property/53807-litvin-marzorati-legales",
    award: "The Legal 500 Latin America 2027 – Intellectual Property, Argentina (Tier 4)",
  },
  {
    name: "Luxury Law Awards 2025 (Londres)",
    detail: {
      es: "Ganador: Luxury Law Firm of the Year – Independent Law Firm. Finalista en IP Team of the Year.",
      en: "Winner: Luxury Law Firm of the Year – Independent Law Firm. Finalist, IP Team of the Year.",
    },
    href: "https://luxurylawsummit.com/london/en/page/winners-2025",
    award: "Luxury Law Firm of the Year – Independent Law Firm, Luxury Law Awards 2025",
  },
  {
    name: "WTR 1000 – 2024",
    detail: { es: "Silver, Argentina.", en: "Silver, Argentina." },
    logo: award5,
    award: "WTR 1000 2024 – Silver (Argentina)",
  },
  {
    name: "IP Stars (Managing IP) – 2026",
    detail: {
      es: "Trade mark, Argentina, Tier 3; Melisa Litvin, Trade mark star.",
      en: "Trade mark, Argentina, Tier 3; Melisa Litvin, Trade mark star.",
    },
    logo: award3,
    award: "IP Stars 2026 – Trade mark, Argentina, Tier 3",
  },
  {
    name: "Leaders League – Argentina 2026",
    detail: {
      es: "Recommended en marcas, litigios de PI y acciones anticopia.",
      en: "Recommended in trademark prosecution, IP litigation and anti-counterfeiting.",
    },
    logo: award1,
    award: "Leaders League Argentina 2026 – Recommended",
  },
  {
    name: "Latin Lawyer 250 – 2027",
    detail: {
      es: "Estudio reconocido (ediciones 2022, 2024, 2026 y 2027).",
      en: "Recognised firm (2022, 2024, 2026 and 2027 editions).",
    },
    logo: award2,
    award: "Latin Lawyer 250 2027",
  },
  {
    name: "Women's IP World – Top 100 2026",
    detail: {
      es: "Melisa Litvin, puesto 2 a nivel mundial en Pioneering IP Work in Sector-Specific Tech & Innovation.",
      en: "Melisa Litvin, No. 2 worldwide in Pioneering IP Work in Sector-Specific Tech & Innovation.",
    },
    award: "Women's IP World Top 100 2026 – No. 2, Pioneering IP Work in Sector-Specific Tech & Innovation (Melisa Litvin)",
  },
  {
    name: "WIPR – Influential Women in IP 2026",
    detail: {
      es: "Melisa Litvin (también en 2020).",
      en: "Melisa Litvin (also in 2020).",
    },
    logo: award7,
    award: "WIPR Influential Women in IP 2020 and 2026 (Melisa Litvin)",
  },
  {
    name: "Best Lawyers – The Best Lawyers in Argentina",
    detail: {
      es: "Osvaldo J. Marzorati, Franchise Law, reconocido desde 2008.",
      en: "Osvaldo J. Marzorati, Franchise Law, recognised since 2008.",
    },
    logo: award9,
    award: "The Best Lawyers in Argentina – Franchise Law (Osvaldo J. Marzorati)",
  },
  {
    name: "INTA – International Trademark Association",
    detail: {
      es: "Estudio miembro; Melisa Litvin integra el Unreal Campaign Committee (América Latina y el Caribe).",
      en: "Member firm; Melisa Litvin sits on the Unreal Campaign Committee (Latin America & Caribbean).",
    },
    logo: award8,
    href: "https://www.inta.org/",
  },
]

// Seis destacados para la home (seccion 8 bis). Citas textuales en su idioma original; la traduccion
// al espanol es propia del estudio. Ninguna contiene "boutique".
export const TESTIMONIALS = [
  {
    quote:
      "Top notch IP firm in Argentina. The perfect combination of knowledge and practicality. They do a great job, at great prices, are timely and responsive.",
    es: "Un estudio de PI de primer nivel en Argentina. La combinación perfecta de conocimiento y practicidad. Hacen un gran trabajo, a muy buenos precios, a tiempo y con rapidez de respuesta.",
    source: { es: "The Legal 500 Latin America (testimonio de cliente, 2022)", en: "The Legal 500 Latin America (client testimonial, 2022)" } as L,
  },
  {
    quote: "The first option in the country for IP work",
    es: "La primera opción del país para trabajos de propiedad intelectual",
    source: { es: "WTR 1000 (Argentina, 2021), sobre Melisa Litvin", en: "WTR 1000 (Argentina, 2021), on Melisa Litvin" } as L,
  },
  {
    quote: "Melisa Litvin stands out for her excellent personalised attention.",
    es: "Melisa Litvin se destaca por su excelente atención personalizada.",
    source: { es: "Chambers Latin America 2026", en: "Chambers Latin America 2026" } as L,
  },
  {
    quote:
      "I love working with Litvin Marzorati Legales. They are a breath of fresh air as far as reliable, excellent foreign counsel is concerned. They are prompt, efficient, reasonably priced, and know what they are doing.",
    es: "Me encanta trabajar con Litvin Marzorati Legales. Son un soplo de aire fresco en materia de corresponsales extranjeros confiables y excelentes. Son rápidos, eficientes, de precios razonables y saben lo que hacen.",
    source: { es: "The Legal 500 Latin America 2027", en: "The Legal 500 Latin America 2027" } as L,
  },
  {
    quote: "…their work is as good as any counsel I use around the world for similar matters.",
    es: "…su trabajo está a la altura de cualquier estudio con el que trabajo en el mundo para asuntos similares.",
    source: { es: "The Legal 500 Latin America 2025 (cliente del exterior)", en: "The Legal 500 Latin America 2025 (foreign client)" } as L,
  },
  {
    quote: "It is a premier choice for intellectual property and particularly trademark work in Argentina.",
    es: "Es una opción de primer nivel para propiedad intelectual y, en particular, para marcas en Argentina.",
    source: { es: "WTR 1000 (Argentina, 2023)", en: "WTR 1000 (Argentina, 2023)" } as L,
  },
]

// Casos publicables: todos con autorizacion del cliente o ya publicos (seccion 8 del documento v5,
// OK de los clientes confirmado por el estudio). Nada vinculado a Garmin.
export const CASES = [
  {
    title: { es: "AFA – COPA PAÍS", en: "AFA – COPA PAÍS" } as L,
    text: {
      es: "El INPI concedió la marca COPA PAÍS (escudo y trofeo) de la Asociación del Fútbol Argentino en 40 clases (DI-2026-384-APN-DNM#INPI, 30/10/2026), vigente hasta 2036. Equipo: Melisa Litvin y Paula Vallejo Staghezza.",
      en: "INPI granted the COPA PAÍS trademark (crest and trophy) of the Argentine Football Association in 40 classes (DI-2026-384-APN-DNM#INPI, 30/10/2026), valid until 2036. Team: Melisa Litvin and Paula Vallejo Staghezza.",
    } as L,
  },
  {
    title: { es: "Luxury Law Awards 2025", en: "Luxury Law Awards 2025" } as L,
    text: {
      es: "Según el jurado, el estudio asesora a marcas de lujo, diseñadores y personas de alto patrimonio en protección de marca, franquicias, estructura societaria y enforcement digital, incorporó herramientas de IA y lanzó un programa interno de liderazgo para mujeres.",
      en: "According to the judging panel, the firm advises luxury brands, designers and high-net-worth individuals on brand protection, franchising, corporate structuring and digital enforcement, has integrated AI tools and launched an internal women's leadership programme.",
    } as L,
  },
  {
    title: { es: "AADESA S.A.", en: "AADESA S.A." } as L,
    text: {
      es: "Negociación de un acuerdo de coexistencia, gestión de la cartera y nuevas presentaciones de marcas (destacado publicado por The Legal 500 Latin America 2025).",
      en: "Negotiation of a coexistence agreement, portfolio management and new trademark filings (highlight published by The Legal 500 Latin America 2025).",
    } as L,
  },
  {
    title: { es: "Tropea S.A.", en: "Tropea S.A." } as L,
    text: {
      es: "Defensa de Tropea frente a una empresa estadounidense que inició una acción en Argentina por un supuesto conflicto con sus derechos de PI (destacado publicado por The Legal 500 Latin America 2025).",
      en: "Defence of Tropea against a US company that brought an action in Argentina over an alleged conflict with its IP rights (highlight published by The Legal 500 Latin America 2025).",
    } as L,
  },
  {
    title: { es: "SACOA", en: "SACOA" } as L,
    text: {
      es: "Asesoramiento marcario.",
      en: "Trademark advice.",
    } as L,
  },
  {
    title: { es: "Sbarro Franchising Co. (EE. UU.)", en: "Sbarro Franchising Co. (USA)" } as L,
    text: {
      es: "Con su monitoreo de mercado, el estudio detectó un restaurante argentino que copiaba el diseño del menú, la diagramación y el material de marketing de Sbarro. Analizó el caso bajo la Ley 11.723 y la ley de marcas, reunió la prueba, envió cartas documento y lidera la negociación con el infractor: protege los activos creativos de una franquicia internacional sin necesidad de juicio.",
      en: "Through its market monitoring, the firm detected an Argentine restaurant copying Sbarro's menu design, layout and marketing materials. It analysed the case under copyright law (Law 11,723) and trademark law, gathered the evidence, sent formal cease-and-desist letters and leads the negotiation with the infringer, protecting an international franchise's creative assets without litigation.",
    } as L,
  },
  {
    title: { es: "Dr. Alberto Cormillot (Dietas Cormillot)", en: "Dr. Alberto Cormillot (Dietas Cormillot)" } as L,
    text: {
      es: "Un negocio que operaba como \"Dietas Rápidas\" usaba sin autorización el nombre y la marca registrada \"Dietas Cormillot\" para vender servicios online. Tras cartas documento sin respuesta, el estudio inició acciones judiciales en Argentina para que cese el uso: un precedente sobre la suplantación de una marca personal en canales digitales.",
      en: "A business operating as \"Dietas Rápidas\" was using the name and registered trademark \"Dietas Cormillot\" without authorisation to sell services online. After unanswered cease-and-desist letters, the firm brought legal action in Argentina to stop the use: a precedent on impersonation of a personal brand in digital channels.",
    } as L,
  },
  {
    title: { es: "Buldey Company S.A. (anteojos Infinit)", en: "Buldey Company S.A. (Infinit eyewear)" } as L,
    text: {
      es: "Una marca nacional de alimentos usó sin autorización los anteojos de sol de diseño de Infinit en una campaña publicitaria, sugiriendo un respaldo inexistente. El estudio reclamó la compensación por el uso no autorizado de diseños y marca, combinando argumentos de marcas, derecho de autor y competencia desleal. Antes, defendió la marca INFINIT frente a Cencosud (WTR 1000 2024).",
      en: "A national food brand used Infinit's designer sunglasses in an advertising campaign without authorisation, suggesting a non-existent endorsement. The firm claimed compensation for the unauthorised use of designs and trademark, combining trademark, copyright and unfair competition arguments. Previously, it defended the INFINIT trademark against Cencosud (WTR 1000 2024).",
    } as L,
  },
  {
    title: { es: "SUCKER S.A. (diseño de lente HARDEM)", en: "SUCKER S.A. (HARDEM lens design)" } as L,
    text: {
      es: "Un tercero pidió la marca HARDEM y la usaba en productos ópticos casi idénticos al diseño registrado del cliente. El estudio se opuso ante el INPI y negoció un acuerdo: retiro de la oposición a cambio de compromisos escritos de no uso en anteojos de sol y productos ópticos, y de no accionar contra las marcas del cliente en las clases 9, 25 y 35.",
      en: "A third party applied for the HARDEM trademark and used it on optical products almost identical to the client's registered design. The firm opposed it before INPI and negotiated a settlement: withdrawal of the opposition in exchange for written undertakings not to use the mark on sunglasses and optical products, and not to act against the client's marks in classes 9, 25 and 35.",
    } as L,
  },
  {
    title: { es: "Via Bariloche S.A.", en: "Via Bariloche S.A." } as L,
    text: {
      es: "Un operador de micros local adoptó un logo muy parecido al de Via Bariloche, una de las principales empresas de larga distancia del país, y generó confusión entre pasajeros. El estudio comparó las marcas, reunió la prueba y negoció directamente con el operador hasta lograr el cambio de identidad.",
      en: "A local coach operator adopted a logo very similar to that of Via Bariloche, one of the country's leading long-distance bus companies, causing confusion among passengers. The firm compared the marks, gathered the evidence and negotiated directly with the operator until it changed its identity.",
    } as L,
  },
  {
    title: { es: "El Gaucho Real Estate S.A. (SIPAN, ISABEL, PALERMITANO HOTEL)", en: "El Gaucho Real Estate S.A. (SIPAN, ISABEL, PALERMITANO HOTEL)" } as L,
    text: {
      es: "El estudio gestiona y vigila una cartera de más de 30 marcas argentinas e internacionales de gastronomía y hotelería. Su vigilancia detectó hoteles con nombres idénticos en Brasil, Perú y Bolivia; coordinó cartas de intimación a través de sus corresponsales y asesora la estrategia en cada país.",
      en: "The firm manages and watches a portfolio of more than 30 Argentine and international hospitality and food trademarks. Its watch service detected hotels with identical names in Brazil, Peru and Bolivia; it coordinated cease-and-desist letters through its correspondents and advises on the strategy in each country.",
    } as L,
  },
  {
    title: { es: "Saroj Vanijya Pvt. Ltd. (India)", en: "Saroj Vanijya Pvt. Ltd. (India)" } as L,
    text: {
      es: "El estudio actúa para esta comercializadora india contra competidores que usan marcas confundibles en Argentina y Uruguay, con una estrategia regional (intimaciones, oposiciones y, si hace falta, acciones por infracción y daños) coordinada con corresponsales en Uruguay, Brasil y Chile: funciona como hub regional de un titular asiático en el Cono Sur.",
      en: "The firm acts for this Indian trading company against competitors using confusingly similar marks in Argentina and Uruguay, with a regional strategy (cease-and-desist letters, oppositions and, if needed, infringement and damages actions) coordinated with correspondents in Uruguay, Brazil and Chile, serving as the Southern Cone hub for an Asian rights holder.",
    } as L,
  },
  {
    title: { es: "Comercial Alpaca S.A.", en: "Comercial Alpaca S.A." } as L,
    text: {
      es: "Registro de diseños industriales en Argentina: estrategia, presentación y trámite de las solicitudes para proteger los rasgos estéticos y ornamentales de sus productos frente a copias.",
      en: "Industrial design registration in Argentina: strategy, filing and prosecution of the applications to protect the aesthetic and ornamental features of its products against copies.",
    } as L,
  },
]

// Clientes que autorizaron figurar en la web (OK confirmado por el estudio).
export const CLIENTS = {
  argentina: [
    "AFA – Asociación del Fútbol Argentino",
    "SACOA",
    "Buldey Company / Infinit",
    "SUCKER S.A.",
    "Tropea S.A.",
    "Via Bariloche S.A.",
    "LBMA S.R.L.",
    "AADESA S.A.",
    "Intcomex S.A.",
    "Sipan / Andillian Wines / La Coste de los Andes",
    "El Gaucho Real Estate S.A.",
    "Comercial Alpaca S.A.",
    "Unihome S.A.",
    "Mija (María Laura Canavosio)",
    "Dr. Alberto Cormillot",
    "Tapi.la",
  ],
  abroad: [
    "Sbarro Franchising Co. (EE. UU.)",
    "Autodesk Inc. (EE. UU.)",
    "Amnesty International",
    "Buckman Laboratories International (EE. UU.)",
    "Somos Next / Somos TV (EE. UU.)",
    "Garlock Pipeline Technologies (EE. UU.)",
    "Fairbanks Morse (EE. UU.)",
    "Rocket Cat Digital (EE. UU.)",
    "Infinite Peripherals (EE. UU.)",
    "SNCF (Francia)",
    "SCEA du Château La Coste (Francia)",
    "GW Pharma (Reino Unido)",
    "Devix Midco (Luxemburgo)",
    "Air New Zealand",
    "IGUI World Wide Piscinas (Brasil)",
    "Saroj Vanijya (India)",
    "Zhejiang Chint Electrics (China)",
    "China UnionPay (China)",
  ],
}

// Perfiles en rankings y directorios (sameAs del schema).
export const FIRM_PROFILES = [
  "https://chambers.com/law-firm/litvin-marzorati-legales-latin-america-9:22399227",
  "https://www.legal500.com/rankings/ranking/c-argentina/intellectual-property/53807-litvin-marzorati-legales",
  "https://www.managingip.com/ipstars/firms/litvin-marzorati-legales-argentina",
  "https://www.worldtrademarkreview.com/rankings/wtr-1000/profile/firm/litvin-marzorati-legales",
  "https://www.leadersleague.com/en/firm/litvin-marzorati-legales",
  "https://www.lexology.com/firms/1179828",
]
