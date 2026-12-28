import createMiddleware from "next-intl/middleware"
import { routing } from "./i18n/routing"

export default createMiddleware(routing)

export const config = {
  // Todo menos API, internos de Next/Vercel y archivos con extension (sitemap.xml, robots.txt,
  // llms.txt, imagenes). Asi una URL vieja sin idioma (/servicios/internet) redirige a /es/...
  // en vez de terminar en un 404 o, peor, en la home con otro "idioma".
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
}
