import { notFound } from "next/navigation"

// Cualquier ruta inexistente dentro de un idioma (/es/lo-que-sea) muestra el 404 con la marca
// (./not-found.tsx) y responde 404, en vez del 404 generico de Next.
export default function CatchAll() {
  notFound()
}
