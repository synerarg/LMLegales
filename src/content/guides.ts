// Guias de tramites (documento LML v5, seccion 7; datos legales y honorarios validados por el estudio).
// Plazos legales u oficiales; los tiempos de tramite son estimaciones del INPI y pueden variar.

type L = { es: string; en: string }

export type GuideSection = { id: string; title: L; body?: L[]; bullets?: L[] }

export type Guide = {
  /** Ruta interna (src/i18n/pathnames.mjs). */
  href: string
  /** Clave en messages Metadata y en PAGES (src/lib/seo.ts). */
  page: "guideRenewal" | "guideOpposition" | "guidePatents" | "guideCopyright" | "guideAbroad"
  eyebrow: L
  title: L
  intro: L
  summary: L[]
  stepsTitle?: L
  steps?: { name: L; text: L }[]
  sections: GuideSection[]
  /** Grupo de FEE_GROUPS (src/content/fees.ts) con los honorarios de este tramite. */
  feeGroup: string
  /** Ids de FAQ (src/content/faq.ts) relacionadas. */
  faq: string[]
  sources: { label: string; url?: string }[]
}

export const GUIDES: Guide[] = [
  {
    href: "/renovacion-de-marca",
    page: "guideRenewal",
    eyebrow: { es: "Guía práctica · Marcas", en: "Practical guide · Trademarks" },
    title: { es: "Renovación de marca en Argentina", en: "Trademark renewal in Argentina" },
    intro: {
      es: "Cuándo y cómo se renueva una marca ante el INPI, qué requisitos hay que cumplir antes y qué pasa si se vence el plazo.",
      en: "When and how a trademark is renewed before INPI, which requirements must be met first and what happens if the deadline is missed.",
    },
    summary: [
      { es: "Vigencia: 10 años desde la concesión, renovable indefinidamente por períodos iguales si la marca se usó en los 5 años previos al vencimiento (Ley 22.362, art. 5).", en: "Term: 10 years from grant, renewable indefinitely for equal periods if the mark was used in the 5 years before expiry (Law 22,362, s. 5)." },
      { es: "Cuándo: desde 6 meses antes del vencimiento hasta 6 meses después. En ese período de gracia el arancel es el doble.", en: "When: from 6 months before expiry until 6 months after it. During that grace period the official fee is doubled." },
      { es: "Requisito previo: la declaración jurada de uso de medio término, entre el 5.° y el 6.° año desde la concesión (art. 26). Sin ella, el INPI no da curso a la renovación.", en: "Prerequisite: the mid-term sworn declaration of use, between the 5th and 6th year after grant (s. 26). Without it, INPI will not process the renewal." },
      { es: "Tiempo estimado del trámite: 16 meses (INPI).", en: "Estimated processing time: 16 months (INPI)." },
    ],
    stepsTitle: { es: "Paso a paso", en: "Step by step" },
    steps: [
      { name: { es: "Controlar vencimientos", en: "Track deadlines" }, text: { es: "Verificar la fecha de vencimiento del registro y que se haya presentado la declaración jurada de uso de medio término.", en: "Check the registration's expiry date and that the mid-term sworn declaration of use was filed." } },
      { name: { es: "Revisar el uso de la marca", en: "Review use of the mark" }, text: { es: "La marca tiene que haberse usado en los 5 años anteriores al vencimiento.", en: "The mark must have been used in the 5 years before expiry." } },
      { name: { es: "Presentar la renovación", en: "File the renewal" }, text: { es: "Se presenta ante el INPI dentro de la ventana de 6 meses antes y 6 meses después del vencimiento, e incluye la declaración jurada de uso de los últimos 5 años.", en: "It is filed with INPI within the window from 6 months before to 6 months after expiry, and includes the sworn declaration of use for the last 5 years." } },
      { name: { es: "Seguimiento", en: "Follow-up" }, text: { es: "El estudio sigue el trámite hasta su resolución (unos 16 meses según el INPI).", en: "The firm follows the procedure until it is resolved (about 16 months according to INPI)." } },
    ],
    sections: [
      {
        id: "vencida",
        title: { es: "¿Qué pasa si se vence el plazo?", en: "What if the deadline is missed?" },
        body: [{ es: "Pasados los 6 meses de gracia ya no se puede renovar: hay que pedir la marca de nuevo, como una solicitud nueva y sin la antigüedad del registro anterior.", en: "Once the 6-month grace period has passed the mark can no longer be renewed: a new application must be filed, without the seniority of the previous registration." }],
      },
      {
        id: "avisos",
        title: { es: "Avisos de vencimiento", en: "Deadline reminders" },
        body: [{ es: "Para las marcas registradas con el estudio, Litvin Marzorati Legales avisa cuándo corresponde la declaración de uso y la renovación.", en: "For trademarks registered through the firm, Litvin Marzorati Legales sends reminders when the declaration of use and the renewal are due." }],
      },
    ],
    feeGroup: "marcas",
    faq: ["duracion-marca", "renovar-marca"],
    sources: [
      { label: "INPI – Renovar una marca", url: "https://www.argentina.gob.ar/inpi/marcas/renovar-una-marca" },
      { label: "INPI – Instructivo de renovación de marcas", url: "https://portaltramites.inpi.gob.ar/Instructivos/Marcas/RenovacionMarcas_JUL-26.pdf" },
      { label: "Ley 22.362 de Marcas, arts. 5 y 26", url: "https://www.argentina.gob.ar/normativa/nacional/18803/actualizacion" },
    ],
  },
  {
    href: "/oposicion-de-marca",
    page: "guideOpposition",
    eyebrow: { es: "Guía práctica · Marcas", en: "Practical guide · Trademarks" },
    title: { es: "Oposición de marca en Argentina", en: "Trademark opposition in Argentina" },
    intro: {
      es: "Cómo oponerse a una solicitud de marca parecida a la tuya, qué plazos corren y cómo sigue el trámite ante el INPI y la Justicia.",
      en: "How to oppose an application for a trademark similar to yours, which deadlines apply and how the procedure continues before INPI and the courts.",
    },
    summary: [
      { es: "Plazo: 30 días corridos contados desde el día siguiente a la publicación en el Boletín de Marcas (Ley 22.362, art. 13). Corren sábados, domingos y feriados.", en: "Deadline: 30 calendar days from the day after publication in the Trademark Bulletin (Law 22,362, s. 13). Weekends and holidays count." },
      { es: "Nadie avisa al titular de la marca anterior. Desde 2026 el INPI no observa de oficio por antecedentes idénticos: el titular tiene que oponerse, por eso la vigilancia de marcas es clave.", en: "Nobody notifies the owner of the earlier mark. Since 2026 INPI does not object ex officio on the basis of identical prior marks: the owner must oppose, which is why trademark watch is key." },
      { es: "Negociación: el solicitante tiene 3 meses para negociar el retiro de la oposición (art. 16).", en: "Negotiation: the applicant has 3 months to negotiate the withdrawal of the opposition (s. 16)." },
      { es: "Tiempo estimado: 15 meses desde la primera vista por oposición (INPI).", en: "Estimated time: 15 months from the first opposition notice (INPI)." },
    ],
    stepsTitle: { es: "Cómo sigue el trámite", en: "How the procedure works" },
    steps: [
      { name: { es: "Presentación", en: "Filing" }, text: { es: "La oposición se presenta online, con el fundamento: la marca propia y el grado de confusión con la solicitada.", en: "The opposition is filed online, stating the grounds: the earlier mark and the likelihood of confusion with the applied-for mark." } },
      { name: { es: "Notificación y negociación", en: "Notice and negotiation" }, text: { es: "El INPI notifica al solicitante, que tiene 3 meses para negociar el retiro (art. 16).", en: "INPI notifies the applicant, who has 3 months to negotiate the withdrawal (s. 16)." } },
      { name: { es: "Resolución administrativa", en: "Administrative decision" }, text: { es: "Si no se levanta, la oposición se mantiene y la resuelve la Dirección Nacional de Marcas en sede administrativa, con ampliación de fundamentos, contestación y prueba (art. 17; plazos según la Res. INPI P-183/18).", en: "If it is not withdrawn, the opposition is maintained and decided by the National Trademark Directorate in administrative proceedings, with further grounds, a response and evidence (s. 17; deadlines under INPI Resolution P-183/18)." } },
      { name: { es: "Apelación", en: "Appeal" }, text: { es: "Lo que resuelva el INPI se apela ante la Cámara Nacional Civil y Comercial Federal, dentro de los 30 días hábiles de notificada la resolución (art. 17).", en: "INPI's decision can be appealed before the National Federal Civil and Commercial Court of Appeals within 30 business days of notice (s. 17)." } },
    ],
    sections: [
      {
        id: "vigilancia",
        title: { es: "Vigilancia de marcas", en: "Trademark watch" },
        body: [{ es: "Como el plazo es corto y nadie avisa, el estudio ofrece vigilancia de marcas: detecta a tiempo las solicitudes parecidas publicadas en el Boletín de Marcas para que puedas oponerte. Para detectar infracciones online usa monitoreo con IA.", en: "Since the deadline is short and nobody gives notice, the firm offers trademark watch: it detects similar applications published in the Trademark Bulletin in time for you to oppose. To detect online infringements it uses AI-powered monitoring." }],
      },
      {
        id: "tasas",
        title: { es: "Tasas oficiales", en: "Official fees" },
        body: [{ es: "Las tasas del INPI se abonan aparte, según el arancel vigente, que se actualiza por UMAPI. Como referencia, al 18/12/2026 la tasa de mantenimiento de oposición es de AR$ 210.000 por acta (sin IVA).", en: "INPI fees are paid separately, according to the current schedule, which is updated by UMAPI. For reference, as of 18/12/2026 the official fee to maintain an opposition is ARS 210,000 per filing (no VAT)." }],
      },
    ],
    feeGroup: "oposiciones",
    faq: ["marca-parecida", "despues-oposicion"],
    sources: [
      { label: "INPI – Oponerse a una marca", url: "https://www.argentina.gob.ar/servicio/oponerse-una-marca" },
      { label: "INPI – Instructivo de presentación de oposiciones", url: "https://portaltramites.inpi.gob.ar/Instructivos/Marcas/PresentacionOposicion_JUL-26.pdf" },
      { label: "Ley 22.362 de Marcas, arts. 13 a 17", url: "https://www.argentina.gob.ar/normativa/nacional/18803/actualizacion" },
    ],
  },
  {
    href: "/patentes",
    page: "guidePatents",
    eyebrow: { es: "Guía práctica · Patentes", en: "Practical guide · Patents" },
    title: { es: "Patentes y modelos de utilidad en Argentina", en: "Patents and utility models in Argentina" },
    intro: {
      es: "Cuánto dura una patente, cuáles son los pasos ante el INPI, qué plazos no hay que dejar pasar y qué beneficios tienen pymes, particulares y universidades.",
      en: "How long a patent lasts, the steps before INPI, the deadlines that must not be missed and the benefits for SMEs, individuals and universities.",
    },
    summary: [
      { es: "Vigencia: patentes de invención 20 años y modelos de utilidad 10 años, improrrogables, contados desde la presentación (Ley 24.481, art. 35).", en: "Term: invention patents 20 years and utility models 10 years, non-extendable, counted from filing (Law 24,481, s. 35)." },
      { es: "El examen de fondo se pide y paga dentro de los 18 meses desde la presentación (modelo de utilidad: 3 meses), so pena de desistimiento.", en: "Substantive examination must be requested and paid within 18 months of filing (utility model: 3 months), otherwise the application is deemed abandoned." },
      { es: "Desde la concesión se paga una tasa anual de mantenimiento; si no se paga, la patente caduca de pleno derecho.", en: "An annual maintenance fee is due from grant; if unpaid, the patent lapses automatically." },
      { es: "Pymes, particulares y universidades: 50 % de reducción en los aranceles del INPI.", en: "SMEs, individuals and universities: 50% reduction in INPI fees." },
      { es: "Tiempo estimado (modelo de utilidad): 2 años (INPI).", en: "Estimated time (utility model): 2 years (INPI)." },
    ],
    stepsTitle: { es: "Paso a paso", en: "Step by step" },
    steps: [
      { name: { es: "Presentación", en: "Filing" }, text: { es: "Solicitud ante el INPI con la descripción, las reivindicaciones y los dibujos de la invención.", en: "Application before INPI with the description, claims and drawings of the invention." } },
      { name: { es: "Examen preliminar", en: "Preliminary examination" }, text: { es: "El INPI revisa los requisitos formales de la solicitud.", en: "INPI reviews the formal requirements of the application." } },
      { name: { es: "Publicación", en: "Publication" }, text: { es: "La solicitud se publica dentro de los 18 meses (art. 26).", en: "The application is published within 18 months (s. 26)." } },
      { name: { es: "Examen de fondo", en: "Substantive examination" }, text: { es: "Se pide y paga dentro de los 18 meses desde la presentación (modelo de utilidad: 3 meses). El INPI analiza novedad, actividad inventiva y aplicación industrial.", en: "Requested and paid within 18 months of filing (utility model: 3 months). INPI assesses novelty, inventive step and industrial application." } },
      { name: { es: "Concesión y anualidades", en: "Grant and annuities" }, text: { es: "Con la concesión empiezan a pagarse las tasas anuales de mantenimiento.", en: "Once granted, annual maintenance fees become due." } },
    ],
    sections: [
      {
        id: "pct",
        title: { es: "Argentina y el PCT", en: "Argentina and the PCT" },
        body: [{ es: "El 19/11/2026 el Senado aprobó la adhesión al PCT para patentes (con reserva del Capítulo II). Entra en vigor tres meses después de que Argentina deposite el instrumento ante la OMPI; hasta entonces se presenta por la vía tradicional del Convenio de París.", en: "On 19/11/2026 the Senate approved accession to the PCT for patents (with a reservation on Chapter II). It enters into force three months after Argentina deposits its instrument with WIPO; until then, filings follow the traditional Paris Convention route." }],
      },
      {
        id: "honorarios-patentes",
        title: { es: "Honorarios", en: "Fees" },
        body: [{ es: "Para clientes del exterior, USD 1.800 por patente, todo incluido. Para residentes en Argentina, los honorarios se cotizan en pesos según el caso.", en: "For foreign clients, USD 1,800 per patent, all inclusive. For residents of Argentina, fees are quoted in pesos per case." }],
      },
    ],
    feeGroup: "patentes",
    faq: ["patente", "madrid-pct", "idea"],
    sources: [
      { label: "INPI – Patentes de invención y modelos de utilidad", url: "https://www.argentina.gob.ar/inpi/patentes-de-invencion-y-modelos-de-utilidad" },
      { label: "Ley 24.481 de Patentes, arts. 26 y 35", url: "https://www.argentina.gob.ar/normativa/nacional/ley-24481-27289/texto" },
      { label: "Patentar tu invento (argentina.gob.ar)", url: "https://www.argentina.gob.ar/servicio/patentar-tu-invento" },
    ],
  },
  {
    href: "/derecho-de-autor-y-software",
    page: "guideCopyright",
    eyebrow: { es: "Guía práctica · Derecho de autor", en: "Practical guide · Copyright" },
    title: { es: "Registro de derecho de autor y software en Argentina", en: "Copyright and software registration in Argentina" },
    intro: {
      es: "Cómo se protege una obra (libro, música, diseño o software) ante la Dirección Nacional del Derecho de Autor (DNDA) y cuánto dura esa protección.",
      en: "How a work (book, music, design or software) is protected before Argentina's National Copyright Office (DNDA) and how long that protection lasts.",
    },
    summary: [
      { es: "La obra está protegida desde su creación. El registro en la DNDA no crea el derecho, pero sirve como prueba de autoría y de fecha.", en: "A work is protected from the moment it is created. Registration with the DNDA does not create the right, but it serves as proof of authorship and date." },
      { es: "Obras inéditas (incluido el software): depósito en custodia en sobre cerrado vía TAD, por 3 años renovables dentro de los 30 días posteriores al vencimiento. Si no se renueva, la obra se destruye (Decreto 972/2024).", en: "Unpublished works (including software): sealed deposit in custody through the TAD platform, for 3 years renewable within 30 days after expiry. If not renewed, the deposit is destroyed (Decree 972/2024)." },
      { es: "Obras publicadas (libros, software publicado, obras artísticas, multimedia): inscripción por TAD con el pago del trámite y de la tasa del Fondo Nacional de las Artes.", en: "Published works (books, published software, artistic works, multimedia): registration through TAD, paying the procedure fee and the National Arts Fund fee." },
      { es: "Duración: toda la vida del autor más 70 años desde el 1 de enero siguiente a su muerte (Ley 11.723, art. 5).", en: "Duration: the author's lifetime plus 70 years from 1 January following their death (Law 11,723, s. 5)." },
    ],
    sections: [
      {
        id: "ia",
        title: { es: "Obras creadas con inteligencia artificial", en: "Works created with artificial intelligence" },
        body: [{ es: "La ley argentina protege obras de autores humanos. Lo generado íntegramente por IA tiene una protección incierta; lo que suma el aporte creativo humano puede registrarse. Conviene documentar el proceso creativo.", en: "Argentine law protects works by human authors. Content generated entirely by AI has uncertain protection; what adds human creative input can be registered. Documenting the creative process is advisable." }],
      },
      {
        id: "logo",
        title: { es: "Logos: marca y obra a la vez", en: "Logos: trademark and work at the same time" },
        body: [{ es: "Un logo puede protegerse como marca ante el INPI y como obra ante la DNDA. Combinar ambas protecciones fortalece la defensa frente a copias.", en: "A logo can be protected as a trademark before INPI and as a work before the DNDA. Combining both strengthens the defence against copies." }],
      },
    ],
    feeGroup: "derecho-de-autor",
    faq: ["software", "duracion-derecho-autor", "ia", "logo"],
    sources: [
      { label: "DNDA – Obras inéditas", url: "https://www.argentina.gob.ar/justicia/derechodeautor/obrasineditas" },
      { label: "Depósito en custodia de obra inédita (software)", url: "https://www.argentina.gob.ar/servicio/deposito-en-custodia-de-obra-inedita-software" },
      { label: "Ley 11.723 de Propiedad Intelectual, art. 5", url: "https://www.argentina.gob.ar/normativa/nacional/ley-11723-1933-42755/actualizacion" },
    ],
  },
  {
    href: "/marcas-en-el-exterior",
    page: "guideAbroad",
    eyebrow: { es: "Guía práctica · Internacional", en: "Practical guide · International" },
    title: { es: "Registro de marca en el exterior", en: "Registering a trademark abroad" },
    intro: {
      es: "Cómo proteger una marca argentina en otros países: prioridad, estrategia y presentación local a través de una red de corresponsales en 120 países.",
      en: "How to protect a brand in other countries: priority, strategy and local filing through a network of correspondents in 120 countries.",
    },
    summary: [
      { es: "El registro es territorial: una marca argentina protege solo en Argentina.", en: "Registration is territorial: an Argentine trademark is protected only in Argentina." },
      { es: "Argentina no es parte del Protocolo de Madrid: las marcas se presentan país por país.", en: "Argentina is not a party to the Madrid Protocol: trademarks are filed country by country." },
      { es: "Con la solicitud argentina se puede reclamar prioridad unionista durante 6 meses (Convenio de París, art. 4).", en: "The Argentine application can be used to claim Paris Convention priority for 6 months (Paris Convention, art. 4)." },
      { es: "Red de corresponsales en 120 países de América Latina, Estados Unidos (con oficina en Los Ángeles), Europa y Asia, incluida China.", en: "Network of correspondents in 120 countries across Latin America, the United States (with an office in Los Angeles), Europe and Asia, including China." },
    ],
    stepsTitle: { es: "Paso a paso", en: "Step by step" },
    steps: [
      { name: { es: "Búsqueda en el país de destino", en: "Search in the target country" }, text: { es: "Se revisa la disponibilidad de la marca en cada país donde se quiere proteger.", en: "Availability is checked in each country where protection is sought." } },
      { name: { es: "Estrategia", en: "Strategy" }, text: { es: "Se definen países, clases y plazos, aprovechando la prioridad unionista de 6 meses desde la solicitud argentina.", en: "Countries, classes and timing are defined, using the 6-month Paris Convention priority from the Argentine application." } },
      { name: { es: "Presentación local", en: "Local filing" }, text: { es: "Cada solicitud la presenta un corresponsal del país, coordinado por el estudio.", en: "Each application is filed by a local correspondent, coordinated by the firm." } },
      { name: { es: "Seguimiento centralizado", en: "Centralised follow-up" }, text: { es: "El estudio sigue todos los trámites y reporta en un solo lugar.", en: "The firm follows every procedure and reports in one place." } },
    ],
    sections: [
      {
        id: "diferencias",
        title: { es: "Diferencias entre países", en: "Differences between countries" },
        body: [{ es: "Cada país tiene sus reglas. Por ejemplo, Argentina no es multiclase (una solicitud por clase) y Uruguay sí, con un adicional por cada clase.", en: "Each country has its own rules. For example, Argentina does not allow multi-class applications (one application per class) while Uruguay does, with an additional fee per class." }],
      },
      {
        id: "costos-exterior",
        title: { es: "Costos", en: "Costs" },
        body: [{ es: "Se cotiza a medida, por país y por clase, según la tarifa del corresponsal. Para clientes del exterior, en USD.", en: "Quoted per country and per class, according to the correspondent's rates. For foreign clients, in USD." }],
      },
    ],
    feeGroup: "exterior",
    faq: ["exterior", "madrid-pct", "exterior-ingles"],
    sources: [{ label: "Convenio de París para la Protección de la Propiedad Industrial, art. 4 (OMPI)", url: "https://www.wipo.int/treaties/es/ip/paris/" }],
  },
]
