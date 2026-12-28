// Prensa, eventos y docencia (documento LML v5, secciones 5 y 5 bis; solo items verificados).
// `sponsored`: secciones de publicidad no tradicional (PNT) de Perfil. Se listan rotuladas como tales,
// nunca como cobertura editorial independiente.

type L = { es: string; en: string }

export type PressItem = {
  outlet: string
  date: string // ISO o año
  title: string
  url?: string
  sponsored?: boolean
}

export const PRESS: PressItem[] = [
  { outlet: "The Global Legal Post", date: "2025-06-12", title: "Luxury Law Awards 2025: Litvin Marzorati Legales, ganador de Independent Law Firm", url: "https://www.globallegalpost.com/news/breitling-bulgari-and-baker-mckenzie-among-winners-at-luxury-law-awards-2025-1494396043" },
  { outlet: "Perfil – Empresas y protagonistas", date: "2024-04-29", title: "Emprender con seguridad: conocé las franquicias más prometedoras del 2024 (entrevista a Melisa Litvin)", url: "https://www.perfil.com/noticias/empresas-y-protagonistas/emprender-con-seguridad-conoce-las-franquicias-mas-prometedoras-del-2024-en-diferentes-sectores-del-mercado.phtml", sponsored: true },
  { outlet: "The Global Legal Post", date: "2023-07-10", title: "Who won Luxury Law Awards 2023 – and why (el estudio, en el shortlist)", url: "https://www.globallegalpost.com/news/who-won-luxury-law-awards-2023-and-why-2033482621" },
  { outlet: "Lexology / WTR 1000", date: "2023-02-07", title: "Análisis WTR 1000 de los principales estudios de Argentina", url: "https://www.lexology.com/library/detail.aspx?g=814e221d-253e-4b55-97e9-fddad797ef62" },
  { outlet: "GAF Franquicias", date: "2022-09-19", title: "Litvin Marzorati Legales: abogados especializados en emprendedores y start up", url: "https://www.gaf-franquicias.com/noticia/litvin-marzorati-legales-abogados-especializados-en-emprendedores-y-start-up-2228" },
  { outlet: "Forbes Argentina", date: "2022-05-14", title: "Radiografía post pandemia: cómo está y dónde va el mercado de las franquicias (cita a Osvaldo J. Marzorati)", url: "https://www.forbesargentina.com/innovacion/radiografia-post-pandemia-como-esta-donde-va-mercado-franquicias-argentina-n15967" },
  { outlet: "World IP Review", date: "2020-06-02", title: "Melisa Litvin: Finding your own voice (Influential Women in IP)", url: "https://www.worldipreview.com/community-and-inclusion/melisa-litvin-finding-your-own-voice" },
  { outlet: "Women's IP World Annual", date: "2020", title: "Artículo de Melisa Litvin como contributor", url: "https://www.womensipworld.com/contributors" },
  { outlet: "Perfil – Guía de profesionales", date: "2019-10-28", title: "En época de crisis existen oportunidades", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/legales-litvin-martozarati.phtml", sponsored: true },
  { outlet: "Perfil – Guía de profesionales", date: "2019-09-24", title: "Litvin Marzorati Legales: asesoramiento legal a emprendedores (registro de marcas)", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/litvin-melisas.phtml", sponsored: true },
  { outlet: "Perfil – Guía de profesionales", date: "2019-08-27", title: "Litvin Marzorati Legales: asesoramiento legal a emprendedores", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/melisa-litvins.phtml", sponsored: true },
  { outlet: "Perfil – Guía de profesionales", date: "2019-07-23", title: "La importancia de la propiedad intelectual y el asesoramiento en tecnología", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/litvin-melisa.phtml", sponsored: true },
  { outlet: "Revista Fortuna", date: "2019-07", title: "Nota con Melisa Litvin y Osvaldo J. Marzorati (edición impresa)" },
  { outlet: "Perfil – Guía de profesionales", date: "2019-06-30", title: "Todos podemos proteger nuestras creaciones: asesorarse con expertos en tecnología y propiedad intelectual es clave", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/todos-podemos-proteger-nuestras-creaciones-asesorarse-con-expertos-en-tecnologia-y-propiedad-intelectual-es-clave.phtml", sponsored: true },
  { outlet: "Perfil – Guía de abogados", date: "2019-04-01", title: "Innovar en época de crisis: asesorarse legalmente es fundamental", url: "https://www.perfil.com/noticias/guia-de-abogados-pnt/innovar-en-epoca-de-crisis-asesorarse-legalmente-es-fundamental.phtml", sponsored: true },
  { outlet: "Perfil – Guía de profesionales", date: "2018-12-26", title: "¿Cómo se puede proteger tu idea mientras desarrollás tu proyecto?", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/melisa-litvin.phtml", sponsored: true },
  { outlet: "Perfil – Guía de profesionales", date: "2018-11-27", title: "G20: Nuestro país no le da importancia necesaria a la propiedad intelectual", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/litvin-legales-litvin-legales.phtml", sponsored: true },
  { outlet: "Perfil – Guía de profesionales", date: "2018-11-12", title: "¿Por qué posponer el registro y protección de la propiedad intelectual de tu empresa?", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/litvin-legales-por-que-posponer-el-registro-y-proteccion-de-la-propiedad-intelectual-de-tu-empresa.phtml", sponsored: true },
  { outlet: "Perfil – Guía de abogados", date: "2018-07-19", title: "Convertimos tu creatividad en un derecho", url: "https://www.perfil.com/noticias/guia-de-abogados-pnt/que-es-lo-que-se-debe-proteger.phtml", sponsored: true },
  { outlet: "Perfil – Guía de profesionales", date: "2018-07-04", title: "Litvin Legales (falsificación y venta online)", url: "https://www.perfil.com/noticias/guia-de-profesionales-pnt/litvin-legales.phtml", sponsored: true },
  { outlet: "Revista Locally (Nordelta)", date: "2016-05-22", title: "Soluciones en materia de protección y crecimiento marcario", url: "https://www.locally.com.ar/2016/05/22/soluciones-en-materia-de-proteccion-y-crecimiento-marcario/" },
  { outlet: "Fortuna (Perfil)", date: "2012-05-14", title: "La alfombra roja de las marcas – columna de Melisa Litvin desde el INTA Annual Meeting (Washington DC)", url: "https://fortuna.perfil.com/noticias/editor/2012-05-14-92949-la-alfombra-roja-de-las-marcas.phtml" },
]

export type EventItem = { date: string; title: L; detail: L }

export const EVENTS: EventItem[] = [
  {
    date: "2027-05-27",
    title: { es: "Webinar INTA: \"From Idea to Brand: IP Risks When Starting a Business in Latin America\"", en: "INTA webinar: \"From Idea to Brand: IP Risks When Starting a Business in Latin America\"" },
    detail: { es: "Modera Melisa Litvin y expone Paula Vallejo Staghezza. Horario a confirmar por INTA.", en: "Moderated by Melisa Litvin, with Paula Vallejo Staghezza as speaker. Time to be confirmed by INTA." },
  },
  {
    date: "2026-06",
    title: { es: "Desafío América Latina Original (INTA, Mercado Libre y Junior Achievement)", en: "Desafío América Latina Original (INTA, Mercado Libre and Junior Achievement)" },
    detail: { es: "Melisa Litvin, mentora de los equipos argentinos. Final regional el 17/06/2026.", en: "Melisa Litvin mentored the Argentine teams. Regional final on 17/06/2026." },
  },
  {
    date: "2023-04",
    title: { es: "World Law Alliance 2023, Dubái", en: "World Law Alliance 2023, Dubai" },
    detail: { es: "Melisa Litvin, oradora sobre protección de la propiedad intelectual en Argentina.", en: "Melisa Litvin spoke on intellectual property protection in Argentina." },
  },
  {
    date: "2019-08-29",
    title: { es: "Congreso Internacional de Franquicias, Buenos Aires", en: "International Franchise Congress, Buenos Aires" },
    detail: { es: "Charla \"Aspectos legales a la hora de adquirir una franquicia\", de Melisa Litvin y Osvaldo J. Marzorati.", en: "Talk on the legal aspects of acquiring a franchise, by Melisa Litvin and Osvaldo J. Marzorati." },
  },
  {
    date: "docencia",
    title: { es: "Universidad Austral – programa \"Doing Business in China\"", en: "Universidad Austral – \"Doing Business in China\" programme" },
    detail: { es: "Melisa Litvin integra el equipo docente (módulo de marcas en China).", en: "Melisa Litvin is part of the faculty (trademarks in China module)." },
  },
  {
    date: "inta",
    title: { es: "INTA – International Trademark Association", en: "INTA – International Trademark Association" },
    detail: { es: "Melisa Litvin participa en los Annual Meetings de INTA (Washington DC 2012, Boston 2019, San Diego 2025) y en reuniones de comité.", en: "Melisa Litvin takes part in INTA Annual Meetings (Washington DC 2012, Boston 2019, San Diego 2025) and committee meetings." },
  },
]
