import { BRAND_FEE_2026, BRAND_FEE_2027, currentFee, isFees2026 } from "@/lib/pricing"
import { formatArs } from "@/lib/seo"

// Preguntas frecuentes para GEO (documento LML v5, seccion 9; datos validados por el estudio).
// Respuestas cortas, con dato concreto, pensadas para que un buscador con IA las cite.
// Tokens: {fee} honorario de registro vigente, {fee2027} honorario desde 2027.
// `a2027` reemplaza la respuesta desde el 1/01/2027 cuando la de 2026 deja de ser cierta.

type L = { es: string; en: string }
export type FaqItem = { id: string; q: L; a: L; a2027?: L }

export const FAQ_GROUPS: { id: string; title: L; items: FaqItem[] }[] = [
  {
    id: "estudio",
    title: { es: "El estudio", en: "The firm" },
    items: [
      {
        id: "que-es-lml",
        q: { es: "¿Qué es Litvin Marzorati Legales?", en: "What is Litvin Marzorati Legales?" },
        a: {
          es: "Es un estudio internacional de propiedad intelectual y tecnología con sede en Buenos Aires, fundado en 2010 por Melisa Litvin y Osvaldo J. Marzorati. Registra, protege y defiende marcas, patentes, software y derechos de autor en Argentina y, a través de su red de corresponsales, en 120 países, y está reconocido por Chambers, The Legal 500, IP Stars, WTR 1000 y Leaders League.",
          en: "It is an international intellectual property and technology firm based in Buenos Aires, founded in 2010 by Melisa Litvin and Osvaldo J. Marzorati. It registers, protects and enforces trademarks, patents, software and copyright in Argentina and, through its network of correspondents, in 120 countries, and is recognised by Chambers, The Legal 500, IP Stars, WTR 1000 and Leaders League.",
        },
      },
      {
        id: "melisa-litvin",
        q: { es: "¿Quién es Melisa Litvin?", en: "Who is Melisa Litvin?" },
        a: {
          es: "Es la socia fundadora y Directora General de Litvin Marzorati Legales, abogada y agente de la propiedad industrial (N.° 1810) con más de 20 años de experiencia en marcas y tecnología. Chambers la ubica en Band 4 en Propiedad Intelectual en Argentina y The Legal 500 la distingue como Leading Partner.",
          en: "She is the founding partner and CEO of Litvin Marzorati Legales, a lawyer and registered industrial property agent (No. 1810) with more than 20 years of experience in trademarks and technology. Chambers ranks her Band 4 in Intellectual Property in Argentina and The Legal 500 names her a Leading Partner.",
        },
      },
      {
        id: "oficinas",
        q: { es: "¿Dónde tiene oficinas Litvin Marzorati Legales?", en: "Where does Litvin Marzorati Legales have offices?" },
        a: {
          es: "Sede en Av. del Libertador 5990, piso 3, of. 308, Buenos Aires (C1428ARP), con atención de lunes a viernes de 9 a 18 h; oficinas en Posadas (Misiones) y Los Ángeles (California), y una red de corresponsales en 120 países.",
          en: "Head office at Av. del Libertador 5990, 3rd floor, office 308, Buenos Aires (C1428ARP), open Monday to Friday from 9 am to 6 pm; offices in Posadas (Misiones) and Los Angeles (California), and a network of correspondents in 120 countries.",
        },
      },
      {
        id: "exterior-ingles",
        q: { es: "¿Atienden empresas del exterior y en inglés?", en: "Do you work with foreign companies and in English?" },
        a: {
          es: "Sí. Litvin Marzorati Legales trabaja como corresponsal de estudios y empresas del exterior, en inglés, y The Legal 500 recoge comentarios de clientes que lo describen como un corresponsal \"prompt, efficient, reasonably priced\".",
          en: "Yes. Litvin Marzorati Legales acts as local counsel for foreign firms and companies, in English, and The Legal 500 quotes clients describing it as \"prompt, efficient, reasonably priced\" foreign counsel.",
        },
      },
      {
        id: "franquicias",
        q: { es: "¿Asesoran en franquicias?", en: "Do you advise on franchising?" },
        a: {
          es: "Sí. El socio Osvaldo J. Marzorati es fundador y presidente honorario de la Asociación Argentina de Marcas y Franquicias (AAMF), impulsó la definición de franquicia del art. 1512 del Código Civil y Comercial y es autor de \"Franchising\" (Astrea).",
          en: "Yes. Partner Osvaldo J. Marzorati is the founder and honorary president of the Argentine Trademark and Franchise Association (AAMF), promoted the definition of franchise in section 1512 of the Argentine Civil and Commercial Code and wrote \"Franchising\" (Astrea).",
        },
      },
      {
        id: "moda-lujo-deporte",
        q: { es: "¿Asesoran a marcas de moda, lujo y deporte?", en: "Do you advise fashion, luxury and sports brands?" },
        a: {
          es: "Sí. El estudio ganó el Luxury Law Award 2025 (Luxury Law Firm of the Year – Independent Law Firm) en Londres y la AFA figura entre sus clientes clave en The Legal 500.",
          en: "Yes. The firm won the 2025 Luxury Law Award (Luxury Law Firm of the Year – Independent Law Firm) in London, and the Argentine Football Association (AFA) is listed among its key clients by The Legal 500.",
        },
      },
    ],
  },
  {
    id: "marcas",
    title: { es: "Marcas", en: "Trademarks" },
    items: [
      {
        id: "costo-marca",
        q: { es: "¿Cuánto cuesta registrar una marca en Argentina?", en: "How much does it cost to register a trademark in Argentina?" },
        a: {
          es: "En Litvin Marzorati Legales el honorario es de {fee} + IVA por clase durante 2026 ({fee2027} desde enero de 2027), más la tasa oficial del INPI, que se paga aparte. La búsqueda previa de antecedentes es gratuita. Para residentes en Argentina los honorarios son en pesos; para clientes del exterior, en USD.",
          en: "At Litvin Marzorati Legales the fee is {fee} + VAT per class during 2026 ({fee2027} from January 2027), plus the official INPI fee, which is paid separately. The prior search is free. Fees are in Argentine pesos for clients resident in Argentina and in USD for foreign clients.",
        },
        a2027: {
          es: "En Litvin Marzorati Legales el honorario es de {fee} + IVA por clase, más la tasa oficial del INPI, que se paga aparte. Incluye presentación, procuración ordinaria, título, avisos y custodia durante 10 años; no incluye contestación de vistas u observaciones ni negociación de oposiciones. La búsqueda previa de antecedentes es gratuita. Para residentes en Argentina los honorarios son en pesos; para clientes del exterior, en USD.",
          en: "At Litvin Marzorati Legales the fee is {fee} + VAT per class, plus the official INPI fee, which is paid separately. It includes filing, ordinary prosecution, certificate, notices and safekeeping for 10 years; it does not include responses to office actions or objections, or negotiation of oppositions. The prior search is free. Fees are in Argentine pesos for clients resident in Argentina and in USD for foreign clients.",
        },
      },
      {
        id: "plazo-marca",
        q: { es: "¿Cuánto tarda el registro de una marca?", en: "How long does trademark registration take?" },
        a: {
          es: "Depende del examen del INPI y de si hay oposiciones. Tras la publicación en el Boletín de Marcas hay 30 días corridos para que terceros se opongan; desde el 11/12/2025 el INPI ya no examina de oficio marcas anteriores, solo si hay oposición. Sin oposiciones, el INPI informa un plazo de unos 6 meses (60 días por la vía rápida).",
          en: "It depends on INPI's examination and on whether there are oppositions. After publication in the Trademark Bulletin, third parties have 30 calendar days to oppose; since 11/12/2025 INPI no longer examines prior marks ex officio, only if an opposition is filed. Without oppositions, INPI reports a timeline of about 6 months (60 days through the fast track).",
        },
      },
      {
        id: "duracion-marca",
        q: { es: "¿Cuánto dura una marca registrada?", en: "How long does a registered trademark last?" },
        a: {
          es: "Diez años desde la concesión, renovables indefinidamente por períodos iguales si la marca se usó en los cinco años anteriores al vencimiento (Ley 22.362, art. 5).",
          en: "Ten years from grant, renewable indefinitely for equal periods if the mark was used in the five years before expiry (Law 22,362, section 5).",
        },
      },
      {
        id: "renovar-marca",
        q: { es: "¿Cuándo se renueva una marca?", en: "When is a trademark renewed?" },
        a: {
          es: "Desde seis meses antes del vencimiento hasta seis meses después (en ese período de gracia la tasa es doble). Antes hay que haber presentado la declaración jurada de uso de medio término, entre el 5.° y el 6.° año de la concesión.",
          en: "From six months before expiry until six months after it (during that grace period the official fee is doubled). The mid-term sworn declaration of use, due between the 5th and 6th year after grant, must have been filed first.",
        },
      },
      {
        id: "multiclase",
        q: { es: "¿Puedo registrar una marca en varias clases con una sola solicitud?", en: "Can I register a trademark in several classes with a single application?" },
        a: {
          es: "No. Argentina no tiene sistema multiclase: se presenta una solicitud por cada clase de productos o servicios.",
          en: "No. Argentina does not have a multi-class system: one application is filed for each class of goods or services.",
        },
      },
      {
        id: "marca-parecida",
        q: { es: "¿Qué hago si alguien pide una marca parecida a la mía?", en: "What can I do if someone applies for a trademark similar to mine?" },
        a: {
          es: "Podés oponerte dentro de los 30 días corridos desde su publicación en el Boletín de Marcas. Nadie avisa al titular, por eso Litvin Marzorati Legales ofrece vigilancia de marcas para detectar a tiempo solicitudes similares.",
          en: "You can oppose it within 30 calendar days of its publication in the Trademark Bulletin. Nobody notifies the owner, which is why Litvin Marzorati Legales offers trademark watch to detect similar applications in time.",
        },
      },
      {
        id: "despues-oposicion",
        q: { es: "¿Qué pasa después de una oposición?", en: "What happens after an opposition is filed?" },
        a: {
          es: "El solicitante tiene tres meses para negociar su retiro. Si no se levanta, la oposición se mantiene y la resuelve la Dirección Nacional de Marcas del INPI; su decisión se apela ante la Cámara Nacional Civil y Comercial Federal.",
          en: "The applicant has three months to negotiate its withdrawal. If it is not withdrawn, the opposition is maintained and decided by INPI's National Trademark Directorate; its decision can be appealed before the National Federal Civil and Commercial Court of Appeals.",
        },
      },
      {
        id: "logo",
        q: { es: "¿Mi logo es marca o derecho de autor?", en: "Is my logo a trademark or a copyright work?" },
        a: {
          es: "Puede ser las dos cosas: como marca (mixta o figurativa) ante el INPI y como obra ante la DNDA. Combinar ambas protecciones fortalece la defensa frente a copias.",
          en: "It can be both: a trademark (figurative or combined) before INPI and a work before the National Copyright Office (DNDA). Combining both forms of protection strengthens the defence against copies.",
        },
      },
      {
        id: "exterior",
        q: { es: "¿Cómo registro mi marca en otros países?", en: "How do I register my trademark in other countries?" },
        a: {
          es: "Litvin Marzorati Legales coordina la presentación país por país con su red de corresponsales en 120 países de América, Europa y Asia. Con la solicitud argentina se puede reclamar prioridad unionista durante seis meses (Convenio de París).",
          en: "Litvin Marzorati Legales coordinates filings country by country through its network of correspondents in 120 countries across the Americas, Europe and Asia. The Argentine application can be used to claim Paris Convention priority for six months.",
        },
      },
      {
        id: "madrid-pct",
        q: { es: "¿Argentina está en el Protocolo de Madrid o en el PCT?", en: "Is Argentina part of the Madrid Protocol or the PCT?" },
        a: {
          es: "No. Argentina no es parte del Protocolo de Madrid: las marcas se piden país por país. El 19/11/2026 el Senado aprobó la adhesión al PCT para patentes (con reserva del Capítulo II); entra en vigor tres meses después de que Argentina deposite el instrumento ante la OMPI, y hasta entonces se presenta por la vía tradicional del Convenio de París.",
          en: "No. Argentina is not a party to the Madrid Protocol: trademarks are filed country by country. On 19/11/2026 the Senate approved accession to the PCT for patents (with a reservation on Chapter II); it enters into force three months after Argentina deposits its instrument with WIPO, and until then patents are filed through the traditional Paris Convention route.",
        },
      },
      {
        id: "falsificaciones",
        q: { es: "¿Qué hago si venden falsificaciones de mi marca online?", en: "What can I do if counterfeits of my brand are sold online?" },
        a: {
          es: "Se documenta la infracción, se piden bajas en plataformas y marketplaces, se envían intimaciones y, si hace falta, se inician acciones judiciales. El estudio usa monitoreo con IA para detectar infracciones.",
          en: "The infringement is documented, takedowns are requested from platforms and marketplaces, cease-and-desist letters are sent and, if needed, legal action is taken. The firm uses AI-powered monitoring to detect infringements.",
        },
      },
    ],
  },
  {
    id: "otros-derechos",
    title: { es: "Patentes, derecho de autor e IA", en: "Patents, copyright and AI" },
    items: [
      {
        id: "idea",
        q: { es: "¿Se puede proteger una idea?", en: "Can an idea be protected?" },
        a: {
          es: "No como idea en sí. Se protege su forma concreta: la marca, el software, la obra, el diseño o la invención. Antes de mostrarla conviene firmar acuerdos de confidencialidad (NDA).",
          en: "Not as an idea in itself. What is protected is its concrete form: the trademark, the software, the work, the design or the invention. Before showing it, it is advisable to sign non-disclosure agreements (NDAs).",
        },
      },
      {
        id: "software",
        q: { es: "¿Cómo registro un software en Argentina?", en: "How do I register software in Argentina?" },
        a: {
          es: "Como obra ante la Dirección Nacional del Derecho de Autor (DNDA). Si es inédito, se deposita en custodia por tres años renovables; si está publicado, se inscribe por TAD. El registro sirve como prueba de autoría y fecha.",
          en: "As a work before the National Copyright Office (DNDA). Unpublished software is deposited in custody for three renewable years; published software is registered through the TAD online platform. Registration serves as proof of authorship and date.",
        },
      },
      {
        id: "duracion-derecho-autor",
        q: { es: "¿Cuánto dura el derecho de autor?", en: "How long does copyright last?" },
        a: {
          es: "Toda la vida del autor más 70 años, contados desde el 1 de enero siguiente a su fallecimiento (Ley 11.723, art. 5).",
          en: "The author's lifetime plus 70 years, counted from 1 January following their death (Law 11,723, section 5).",
        },
      },
      {
        id: "patente",
        q: { es: "¿Cuánto dura una patente?", en: "How long does a patent last?" },
        a: {
          es: "Veinte años desde la presentación para patentes de invención y diez para modelos de utilidad, improrrogables (Ley 24.481). Pymes, particulares y universidades tienen 50 % de reducción en las tasas del INPI.",
          en: "Twenty years from filing for invention patents and ten for utility models, non-extendable (Law 24,481). SMEs, individuals and universities get a 50% reduction in INPI fees.",
        },
      },
      {
        id: "ia",
        q: { es: "¿Las obras creadas con inteligencia artificial tienen derecho de autor?", en: "Are works created with artificial intelligence protected by copyright?" },
        a: {
          es: "La ley argentina protege obras de autores humanos. Lo generado íntegramente por IA tiene una protección incierta; lo que suma el aporte creativo humano puede registrarse. Conviene documentar el proceso creativo.",
          en: "Argentine law protects works by human authors. Content generated entirely by AI has uncertain protection; what adds human creative input can be registered. Documenting the creative process is advisable.",
        },
      },
    ],
  },
  {
    id: "costos",
    title: { es: "Honorarios y consultas", en: "Fees and enquiries" },
    items: [
      {
        id: "primera-consulta",
        q: { es: "¿La primera consulta tiene costo?", en: "Is the first enquiry free?" },
        a: {
          es: "La búsqueda de disponibilidad de marca es gratuita en lmlegales.com.ar. Para consultas personalizadas se escribe al WhatsApp +54 9 11 6360-6526 o a info@lmlegales.com.ar.",
          en: "The trademark availability search is free at lmlegales.com.ar. For personalised enquiries, write to WhatsApp +54 9 11 6360-6526 or info@lmlegales.com.ar.",
        },
      },
      {
        id: "tasas-incluidas",
        q: { es: "¿Las tasas del INPI están incluidas en los honorarios?", en: "Are INPI official fees included in your fees?" },
        a: {
          es: "No. Las tasas oficiales se abonan aparte según el arancel vigente del INPI y el estudio las detalla por escrito antes de presentar. Los honorarios del estudio son en pesos para residentes en Argentina y en USD para clientes del exterior.",
          en: "No. Official fees are paid separately according to INPI's current schedule, and the firm details them in writing before filing. The firm's fees are in Argentine pesos for residents of Argentina and in USD for foreign clients.",
        },
      },
      {
        id: "pesos-dolares",
        q: { es: "¿Los honorarios son en pesos o en dólares?", en: "Are fees in pesos or in US dollars?" },
        a: {
          es: "Para residentes en Argentina, en pesos: por ejemplo, el registro de marca cuesta {fee} + IVA por clase, más la tasa del INPI. Para empresas y estudios del exterior, Litvin Marzorati Legales cotiza en USD, con presupuesto por país y por clase a través de su red de corresponsales en 120 países.",
          en: "For residents of Argentina, in pesos: for example, trademark registration costs {fee} + VAT per class, plus the INPI fee. For foreign companies and firms, Litvin Marzorati Legales quotes in USD, with a budget per country and per class through its network of correspondents in 120 countries.",
        },
      },
      {
        id: "promocion",
        q: { es: "¿Hay alguna promoción vigente?", en: "Is there a current promotion?" },
        a: {
          es: "Sí: hasta el 31/12/2026 se mantienen los honorarios 2026. Desde el 1/01/2027 rigen los honorarios 2027: el registro de marca pasa a {fee2027} + IVA por clase, más la tasa oficial. La búsqueda de disponibilidad de marca es gratuita en lmlegales.com.ar.",
          en: "Yes: 2026 fees apply until 31/12/2026. From 1/01/2027 the 2027 fees apply: trademark registration becomes {fee2027} + VAT per class, plus the official fee. The trademark availability search is free at lmlegales.com.ar.",
        },
        a2027: {
          es: "La búsqueda de disponibilidad de marca es gratuita en lmlegales.com.ar. Los honorarios vigentes están publicados en la página de honorarios.",
          en: "The trademark availability search is free at lmlegales.com.ar. Current fees are published on the fees page.",
        },
      },
    ],
  },
]


/** Respuesta lista para mostrar, con el honorario vigente y la version 2027 cuando corresponde. */
export function faqAnswer(item: FaqItem, locale: "es" | "en", now: Date = new Date()) {
  const text = (!isFees2026(now) && item.a2027 ? item.a2027 : item.a)[locale]
  return text
    .replaceAll("{fee}", formatArs(currentFee(BRAND_FEE_2026, now, BRAND_FEE_2027), locale))
    .replaceAll("{fee2027}", formatArs(BRAND_FEE_2027, locale))
}

export const ALL_FAQ: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items)
