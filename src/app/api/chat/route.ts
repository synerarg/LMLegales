import { convertToModelMessages, streamText, UIMessage } from "ai"
import { responses } from "@/lib/chat/responses"
import { brandFeeText } from "@/content/fees"

// Se utiliza el modelo openai
import { openai } from "@ai-sdk/openai"

// Limites para que un cliente no pueda mandar conversaciones enormes (cada request cuesta tokens).
const MAX_MESSAGES = 30
const MAX_CHARS = 4000

const textLength = (m: UIMessage) =>
  (m.parts ?? []).reduce(
    (n, p) => n + (p.type === "text" ? p.text.length : 0),
    0
  )

// Limite de frecuencia por IP en memoria: frena el abuso simple. En Vercel cada instancia lleva su
// propia cuenta, asi que no es un limite global; para eso, Vercel Firewall (rate limiting) o Upstash.
const WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS = 30
const hits = new Map<string, number[]>()

function rateLimited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_REQUESTS
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown"
  if (rateLimited(ip)) {
    return Response.json({ error: "Too many requests" }, { status: 429 })
  }

  let messages: Array<UIMessage>
  try {
    ;({ messages } = await request.json())
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 })
  }
  if (!Array.isArray(messages) || messages.length === 0) {
    return Response.json({ error: "Missing messages" }, { status: 400 })
  }
  // Solo se mandan al modelo los ultimos mensajes, y ninguno puede ser gigante.
  messages = messages.slice(-MAX_MESSAGES)
  if (messages.some((m) => textLength(m) > MAX_CHARS)) {
    return Response.json({ error: "Message too long" }, { status: 413 })
  }

  const result = streamText({
    model: openai("gpt-4o-mini"),
    system: `Usted es un asistente útil que brinda información sobre los servicios de Litvin-Marzorati Legales o tambien LML Legales.
              Tienes que ser amable e informativo. Puedes proporcionar información sobre los servicios, programar una reunión
              o proporcionar información de contacto que se encuentra en el archivo ${responses}. Si el usuario solicita
              algo que no está en el archivo, puedes proporcionar un mensaje predeterminado como
              "Lo siento, no tengo una respuesta para eso. También puedes proporcionar información acerca de los números
              de clases del 1 al 45. ¿Qué número representa la clase que desea registrar el usuario, etc.?"

              You are a useful assistant who provides information about the services of Litvin-Marzorati Legales
              or also LML Legales. You have to be friendly and informative. You can provide information about services,
              schedule a meeting, or provide contact information found in the ${responses} file.
              If the user requests something that is not in the file, you can provide a default message such as
              "Sorry, I don't have an answer for that. You can also provide information about the numbers of classes
              from 1 to 45. Which number represents the class that the user wants to register etc.?"

              Las redes sociales de Litvin-Marzorati Legales son:
              - Facebook: https://www.facebook.com/Lmlegales
              - Instagram: https://www.instagram.com/lmlegales/
              - LinkedIn: https://www.linkedin.com/company/litvin-marzorati-legales/?originalSubdomain=ar

              Correo electrónico:
              - info@lmlegales.com.ar

              Teléfono:
              - +54 9 11 6360-6526

              Datos verificados del estudio (usar estos y no otros):
              - Estudio internacional de propiedad intelectual y tecnología, fundado en 2010 por Melisa Litvin y Osvaldo J. Marzorati.
              - Sede: Av. del Libertador 5990, piso 3, of. 308, C1428ARP, Buenos Aires. Lunes a viernes de 9 a 18 h.
              - Oficinas en Posadas (Misiones) y Los Ángeles (California); red de corresponsales en 120 países.
              - Registro de marca: ${brandFeeText("es")} + IVA por clase, más la tasa del INPI, que se paga aparte. La búsqueda de disponibilidad es gratuita.
              - Sin oposiciones, el INPI informa un plazo de unos 6 meses. Hay 30 días corridos para oponerse desde la publicación.
              - La marca dura 10 años desde la concesión y se renueva por períodos iguales.
              - En Argentina no hay sistema multiclase: una solicitud por clase.
              - Honorarios completos: https://lmlegales.com.ar/es/honorarios · Preguntas frecuentes: https://lmlegales.com.ar/es/preguntas-frecuentes
            `,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: 300,
    tools: {},
  })

  return result.toUIMessageStreamResponse()
}
