# Auditoría SEO, GEO y rendimiento — diciembre 2026

Sitio: Litvin Marzorati Legales (Next.js 16 + next-intl 4, español e inglés).
Alcance: SEO técnico, GEO (visibilidad en buscadores con IA: ChatGPT, Perplexity, Gemini, Claude,
AI Overviews de Google), rendimiento, accesibilidad y buenas prácticas. Este documento resume qué se
encontró, qué se corrigió y qué queda pendiente de decisión del estudio.

---

## 1. Resumen

| Área | Antes | Después |
| --- | --- | --- |
| URLs inexistentes (`/wp-admin`, `/fr`, `/lo-que-sea`) | **200 con la home** y `<html lang="wp-admin">` | 404 real (o redirección a `/es/...`) |
| Renderizado | Todas las páginas dinámicas (se generaban en cada visita) | HTML estático para las 26 URLs públicas |
| Title / description | Uno solo para todo el sitio; description de 420 caracteres | Propios por página y por idioma (≤ 60 / ~155 caracteres) |
| Canonical + hreflang | No había | En todas las páginas, recíprocos, con `x-default` |
| Open Graph / Twitter | No había | Imagen 1200×630 generada por idioma + etiquetas completas |
| sitemap.xml | No existía (respondía la home) | 26 URLs con alternativas de idioma |
| robots.txt | `Allow: /` sin sitemap | Sitemap, host, `/api` y checkout bloqueados |
| Datos estructurados | Ninguno | `LegalService`, `WebSite`, `Person` (equipo), `FAQPage`, `Service`, `BreadcrumbList` |
| llms.txt (GEO) | No | `/llms.txt` generado desde los textos del sitio |
| H1 | Faltaba en contacto, nosotros y legales; 2 H1 en la home en inglés | Exactamente uno por página |
| Peso de la home (móvil) | 3.185 KB | 818 KB |
| Lighthouse móvil, rendimiento (3 corridas) | 63 / 62 / 70 | 74 / 72 / 77 |
| Lighthouse accesibilidad | 89 | 100 |

Las mediciones de Lighthouse son locales, sin los scripts de terceros (GTM, píxel de Meta, Loona),
que en producción suman tiempo a ambas versiones por igual. Lighthouse SEO daba 100 también antes:
sus chequeos son básicos y no detectan los problemas graves de esta lista (soft 404, falta de
canonical, hreflang y sitemap).

---

## 2. Problemas críticos encontrados (corregidos)

1. **Contenido duplicado infinito / soft 404.** El segmento `[locale]` aceptaba cualquier valor:
   `/wp-admin`, `/sitemap.xml` o `/fr/contacto` devolvían 200 con la home completa. Además
   `routing.ts` declaraba un idioma `fr` sin traducciones. Ahora solo existen `es` y `en`
   (`dynamicParams = false` + `notFound()`), el proxy redirige las URLs sin idioma a `/es/...` y las
   rutas inexistentes muestran una página 404 con la marca y responden 404.
2. **Páginas legales duplicadas y en el idioma equivocado.** `/es/privacy-policy` mostraba el texto en
   inglés, `/en/politica-privacidad` mezclaba idiomas, etc. Ahora la versión cruzada redirige con 308
   (permanente) a su slug correcto, y los hreflang vinculan `politica-privacidad` ↔ `privacy-policy`.
3. **`/es/home` duplicaba la home** con un redirect temporal en el render: ahora es 308 en `next.config.js`.
4. **Sin metadata por página.** Las 11 páginas públicas compartían title y description.
5. **Todo se renderizaba en el servidor en cada visita** (sin `generateStaticParams` ni
   `setRequestLocale`). Ahora es HTML estático servido desde la CDN: menor TTFB y menor costo.

---

## 3. SEO técnico implementado

- **`src/lib/seo.ts`**: dominio canónico (`NEXT_PUBLIC_SITE_URL`, por defecto
  `https://www.lmlegales.com.ar`), mapa de rutas por idioma y `buildMetadata()`, que arma title,
  description, canonical, hreflang, Open Graph y Twitter.
- **Textos de metadata** en `messages/{es,en}.json` → `Metadata`. Se editan ahí, sin tocar código.
- **Plantilla de títulos**: `Página | Litvin Marzorati Legales`; la home usa un título completo.
- **`noindex`** en checkout y retorno de pago; 404 sin canonical.
- **`src/app/sitemap.ts`**, **`robots.ts`**, **`manifest.ts`** e imagen **`opengraph-image.tsx`**
  (una por idioma, generada en el build).
- **Redirecciones** de slugs legales cruzados y `/home`; se mantienen las antiguas (`/nosotros`, etc.).
- **Cabeceras**: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, HSTS,
  `Permissions-Policy`; sin `X-Powered-By`; caché de una semana para imágenes de `/public`.

## 4. GEO (buscadores con IA)

Los asistentes citan fuentes que pueden leer sin ejecutar JavaScript, con entidades claras y datos
verificables. Se hizo:

- **JSON-LD `LegalService`** con nombre y variantes (LM Legales, LMLegales, Litvin Legales), dirección,
  teléfonos, WhatsApp, email, redes (`sameAs`), áreas de práctica (`knowsAbout`), zonas atendidas,
  idiomas, **fundadores y equipo** (`Person` con cargo y LinkedIn) y **rankings** (Chambers 2023,
  Legal 500, WTR 1000, IP Stars, Leaders League 2022, Best Lawyers).
- **`FAQPage`** con las 11 preguntas frecuentes, en cada idioma.
- **`Service` + `BreadcrumbList`** en cada página de servicio.
- **`/llms.txt`**: resumen en Markdown (datos clave, servicios, páginas, equipo, contacto y FAQ en
  español e inglés). Se genera desde `messages/*.json`, así que no se desactualiza.
- **Texto alternativo real** en los 9 logos de premios y las 9 notas de prensa (antes `alt="award"` y
  `alt="media image"`): esa autoridad ahora es legible para buscadores e IA.
- **robots.txt** deja pasar a los crawlers de IA (GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot,
  Google-Extended…) por la regla general.
- El hero en inglés tenía una palabra que se escribía sola con JavaScript (invisible para crawlers):
  ahora es un titular fijo, igual que en español.

## 5. Rendimiento

| Recurso | Antes | Después |
| --- | --- | --- |
| Fondos (7 PNG en `public/assets`) | 9,5 MB | 209 KB en WebP (sin diferencia visible, PSNR 41–45 dB) |
| Fondo del hero (imagen más grande de la home) | 1.484 KB, descubierto tarde (CSS) | 17 KB, precargado con `fetchPriority="high"` |
| Fuentes | ~385 KB en OTF/TTF | 94 KB en WOFF2 con subset latino; DM Serif sin precarga |
| Chatbot (AI SDK + react-markdown) | En todas las páginas | Se descarga al pasar el mouse o hacer clic en el botón |
| Hero, feed de Instagram | Componentes de cliente | Componentes de servidor (sin JS) |
| Imágenes de Instagram | `unoptimized` | Optimizadas (AVIF/WebP, `sizes`) |
| Dependencias sin uso | 6 | Eliminadas: react-type-animation, @tanstack/react-query, embla-carousel-autoplay, @ai-sdk/google, tailwindcss-animate, @types/nodemailer |

## 6. Accesibilidad, semántica y buenas prácticas

- Un `<h1>` por página. Se quitaron encabezados usados como estilo: botones (`<h3>` dentro de
  links), cifras del hero, etiquetas de formularios, menú de servicios, subtítulos.
- `Heading` renderizaba un `<h2>` **vacío** cuando no había subtítulo (todas las legales).
- Labels asociados a los campos del formulario de contacto, newsletter y checkboxes.
- `aria-label` en el botón de WhatsApp, el chat, el menú móvil (`aria-expanded`) y el cambio de idioma
  (`hrefLang`). Títulos en los iframes de mapas. `rel="noopener noreferrer"` en links externos.
- Landmarks: `<header>` en la navegación, `<footer>` fuera de `<main>`, sin `<main>` duplicado en el chat.
- `/api/chat` valida el cuerpo y limita cantidad y largo de mensajes (cada request cuesta tokens).
- Archivos basura del repo eliminados (capturas temporales, logs del servidor local).

---

## 7. Pendientes que necesitan decisión o contenido del estudio

Ordenados por impacto.

### Configuración (rápido)
1. **Confirmar el dominio canónico.** Se asumió `https://www.lmlegales.com.ar` (es el que figura en
   los términos de uso). Si el sitio responde sin `www`, cambiar `NEXT_PUBLIC_SITE_URL` en Vercel y
   asegurar que la otra variante redirija con 301.
2. **Google Search Console y Bing Webmaster Tools**: verificar el dominio, enviar
   `/sitemap.xml`, revisar la cobertura tras el deploy (deberían desaparecer las URLs basura).
3. **Perfil de Empresa de Google** con el mismo nombre, dirección y teléfono que el sitio, y
   pedir reseñas a clientes. Es la principal señal para búsquedas locales ("abogado de marcas en
   Buenos Aires").
4. **Validar los datos estructurados** en <https://search.google.com/test/rich-results> y
   <https://validator.schema.org/> después del deploy.
5. Confirmar datos que se tomaron del propio material: código postal **C1428** (de una nota de prensa),
   oficina 308, rankings y años vigentes. Las oficinas de **Posadas** y **Los Ángeles** aparecen en
   los mapas de contacto pero no en el footer: si siguen activas conviene agregarlas al footer y al
   schema; si no, quitar los mapas.

### Contenido (lo que más mueve SEO y GEO)
6. **Páginas por intención de búsqueda.** Hoy hay 5 páginas de servicio genéricas. Las búsquedas reales
   son concretas: "registro de marca en Argentina costo", "cuánto tarda registrar una marca INPI",
   "renovación de marca", "oposición de marca", "clases de Niza", "patentar un invento en Argentina",
   "registrar software". Una página por tema, con pasos, plazos, costos orientativos y una FAQ propia,
   es lo que los buscadores y las IA citan.
7. **Respuestas con datos verificables** en el FAQ (vigencia de 10 años, plazos promedio del INPI,
   qué pasa si alguien se opone, etc.), validadas por el estudio. Las IA citan afirmaciones concretas.
8. **Perfiles individuales** de los socios y agentes (formación, matrícula, especialidad, publicaciones):
   refuerza E-E-A-T, crítico en temas legales (YMYL).
9. **H1 de la home**: "Asesoramiento legal a la altura de tu negocio." no menciona marcas ni propiedad
   intelectual. El title ya cubre la palabra clave, pero un H1 como "Registro de marcas y propiedad
   intelectual en Argentina" (o sumarlo como bajada) ayudaría. Es decisión de marca.
10. **Notas de prensa**: hoy son imágenes. Si existen online, enlazarlas; si no, transcribir un
    extracto de cada una mejora mucho su aprovechamiento.
11. Las descripciones de servicio tienen subtítulos poco específicos ("innovador, personalizado y
    eficiente"): conviene reescribirlas con qué se hace concretamente.

### Técnico (siguiente etapa)
12. **Slugs localizados**: en inglés las URLs siguen en español (`/en/servicios/propiedad-intelectual`,
    `/en/contacto`) y en español hay slugs en inglés (`/es/about`, `/es/brand-register`). Se puede
    resolver con `pathnames` de next-intl + redirecciones 301.
13. **Consulta de disponibilidad**: el H1 es la pregunta del paso actual ("Ingrese el nombre de su
    marca"). Es parte del manejo de foco del formulario; conviene sumar un encabezado de página
    descriptivo sin romper ese comportamiento.
14. **Menú "Servicios" de escritorio**: solo se abre con el mouse; no es accesible por teclado (los
    mismos links están en el footer).
15. **Scripts de terceros** (GTM, píxel de Meta, dos de Loona): son el mayor costo restante de JS.
    Unificarlos dentro de GTM y cargarlos con consentimiento (Ley 25.326 / RGPD para visitas desde la UE).
16. **Política de privacidad**: cita el RGPD europeo pero no la Ley 25.326 argentina; revisión legal.
17. **Rate limiting real** para `/api/chat` (Vercel Firewall o similar).
18. Assets sin uso en `public/` (`hero/LML_google_*`, `assets/finalCTA2.png`, `assets/accentHighliter.png`)
    y fuentes sin uso en `src/app/[locale]/fonts`: no afectan la carga, pero ensucian el repo.
19. El CTA de las páginas de servicio sigue llevando a Calendly, mientras el hero lleva a la consulta
    gratuita de disponibilidad: definir cuál es la conversión principal.

---

## 8. Dónde tocar cada cosa

| Qué | Archivo |
| --- | --- |
| Títulos y descripciones | `messages/{es,en}.json` → `Metadata` |
| Dominio canónico | variable `NEXT_PUBLIC_SITE_URL` (o `src/lib/seo.ts`) |
| Agregar una página al sitemap / hreflang | `PAGES` en `src/lib/seo.ts` |
| Datos del estudio (dirección, teléfonos, premios) | `src/lib/structured-data.ts` |
| Preguntas frecuentes (sitio + FAQPage + llms.txt) | `messages/{es,en}.json` → `FAQ` |
| Redirecciones | `next.config.js` |
