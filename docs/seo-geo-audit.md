# Auditoría SEO, GEO y rendimiento — diciembre 2026

Sitio: Litvin Marzorati Legales — <https://lmlegales.com.ar> (Next.js 16 + next-intl 4, español e inglés).
Alcance: SEO técnico, GEO (visibilidad en buscadores con IA: ChatGPT, Perplexity, Gemini, Claude,
AI Overviews de Google), contenido, rendimiento, accesibilidad y buenas prácticas.

Este documento resume qué se encontró, qué se corrigió, qué falta para un 10/10 y qué información
del estudio hace falta para lograrlo.

---

## 1. Resumen

| Área | Antes | Ahora |
| --- | --- | --- |
| URLs inexistentes (`/wp-admin`, `/fr`, `/lo-que-sea`) | **200 con la home** y `<html lang="wp-admin">` | 404 real o redirección a `/es/...` |
| Renderizado | Todas las páginas dinámicas (se generaban en cada visita) | HTML estático para las 30 URLs públicas |
| URLs | Slugs mezclados (`/es/about`, `/en/servicios/...`, `/es/brand-register`) | Slugs en el idioma de cada página (`/es/sobre-nosotros`, `/en/services/...`) con redirecciones 308 desde las viejas |
| Dominio canónico | No declarado | `https://lmlegales.com.ar` (www y vercel.app ya redirigen en Vercel) |
| Title / description | Uno solo para todo el sitio; description de 420 caracteres | Propios por página y por idioma |
| Canonical + hreflang | No había | En todas las páginas, recíprocos, con `x-default` |
| Open Graph / Twitter | No había | Imagen 1200×630 generada por idioma + etiquetas completas |
| sitemap.xml | No existía (respondía la home) | 30 URLs con alternativas de idioma |
| robots.txt | `Allow: /` sin sitemap | Sitemap, host, `/api` y checkout bloqueados |
| Datos estructurados | Ninguno | `LegalService`, `WebSite`, `Person`, `FAQPage`, `Service`, `Offer`, `HowTo`, `DefinedTermSet`, `BreadcrumbList` |
| llms.txt (GEO) | No | `/llms.txt` generado desde los textos del sitio |
| Páginas de contenido | 0 guías | Guía de registro de marca + las 45 clases de Niza (ES/EN) |
| H1 | Faltaba en contacto, nosotros y legales; 2 en la home en inglés | Exactamente uno por página |
| Peso de la home (móvil) | 3.185 KB | 818 KB |
| Lighthouse móvil, home (3 corridas) | Rendimiento 63 / 62 / 70 · Accesibilidad 89 | Rendimiento 74 / 72 / 77 · Accesibilidad 100 |
| Lighthouse, guía nueva | — | Rendimiento 82 · Accesibilidad 100 · SEO 100 |

Mediciones locales y sin los scripts de terceros (GTM, píxel de Meta, Loona), que en producción suman
tiempo por igual. Lighthouse SEO daba 100 también antes: sus chequeos son básicos y no detectan los
problemas graves de esta lista (soft 404, falta de canonical, hreflang y sitemap).

---

## 2. Qué se hizo

### 2.1 Problemas críticos corregidos

1. **Contenido duplicado infinito / soft 404.** El segmento `[locale]` aceptaba cualquier valor:
   `/wp-admin`, `/sitemap.xml` o `/fr/contacto` devolvían 200 con la home. Ahora solo existen `es` y
   `en`, las URLs sin idioma redirigen a `/es/...` y las inexistentes muestran un 404 con la marca.
2. **Páginas legales duplicadas y en el idioma equivocado** (`/es/privacy-policy` mostraba inglés).
   Ahora hay una ruta por documento con su slug en cada idioma, y las combinaciones cruzadas redirigen.
3. **Todo se renderizaba en el servidor en cada visita.** Ahora es HTML estático desde la CDN.
4. **Sin metadata por página.**

### 2.2 SEO técnico

- **URLs localizadas** (`src/i18n/pathnames.mjs`): un slug por idioma para cada página. Las URLs viejas
  redirigen con **308 permanente** (las genera `next.config.js` desde el mismo mapa) y ningún enlace
  interno apunta a una redirección (verificado rastreando las 30 URLs).
- **Dominio canónico sin www.** Confirmado en Vercel: `www.lmlegales.com.ar` y `lmlegales.vercel.app`
  redirigen a `lmlegales.com.ar`.
- **`src/lib/seo.ts`**: URL canónica, mapa de páginas y `buildMetadata()` (title, description,
  canonical, hreflang, Open Graph, Twitter). Textos en `messages/{es,en}.json` → `Metadata`.
- **sitemap**, **robots**, **manifest** e **imagen Open Graph** por idioma.
- **Migas de pan visibles** con su `BreadcrumbList` en servicios y guías.
- **Enlazado interno**: bloque "Otros servicios" en cada servicio, enlaces a las guías desde el footer,
  el FAQ de la home, el formulario de registro y las páginas de servicio.
- **`noindex`** en checkout y retorno de pago; 404 sin canonical.
- **Cabeceras** de seguridad y caché de una semana para imágenes de `/public`.

### 2.3 Contenido nuevo (sin inventar datos)

- **`/es/como-registrar-una-marca`** (`/en/how-to-register-a-trademark-in-argentina`): guía completa
  con resumen, 7 pasos, plazos, vigencia, oposiciones, territorialidad, costo y qué incluye. **Todos los
  datos salen de lo que el estudio ya publica** en el FAQ y en el registro online (18 meses, 10 años,
  30 días, 34 + 11 clases, precio por clase, servicios incluidos). El precio se lee de
  `src/lib/pricing.ts`, el mismo valor que cobra el checkout. Schema `HowTo`.
- **`/es/clases-de-niza`** (`/en/nice-classification`): las 45 clases con su título abreviado de la
  Clasificación de Niza (OMPI), ancla por clase (`#clase-25`) y schema `DefinedTermSet`. Es una de
  las búsquedas más frecuentes antes de registrar una marca.
- El **selector de clases** del registro online muestra el nombre de cada clase al pasar el mouse y
  enlaza a la tabla y a la guía (antes solo decía "consulte al chatbot").
- **Contacto** muestra dirección, teléfono, WhatsApp y email en texto (antes solo en el footer).
- **Sobre nosotros** suma la franja de reconocimientos.

### 2.4 GEO (buscadores con IA)

- **`LegalService`** con variantes del nombre, dirección, teléfonos, WhatsApp, email, redes,
  áreas de práctica, zonas, idiomas, **fundadores y equipo** (con LinkedIn) y **rankings**.
- **`FAQPage`**, **`HowTo`** (pasos del registro), **`DefinedTermSet`** (clases de Niza),
  **`Service` + `Offer`** con el precio por clase.
- **`/llms.txt`**: resumen en Markdown con datos clave, servicios, guía de registro paso a paso,
  las 45 clases, equipo, contacto y FAQ, en español e inglés. Se genera desde los textos del sitio.
- **Texto alternativo real** en los 9 logos de premios y las 9 notas de prensa.
- Bloques de "respuesta corta" (resumen de la guía) pensados para ser citados textualmente.

### 2.5 Rendimiento

| Recurso | Antes | Ahora |
| --- | --- | --- |
| Fondos (7 PNG) | 9,5 MB | 209 KB en WebP (sin diferencia visible) |
| Fondo del hero | 1.484 KB, descubierto tarde | 17 KB, precargado |
| Fuentes | ~385 KB OTF/TTF | 94 KB WOFF2 con subset latino |
| Chatbot (AI SDK + markdown) | En todas las páginas | Se descarga al usarlo |
| Dependencias sin uso | 6 | Eliminadas |
| Fuentes y SVG sobrantes en el repo | 22 archivos (~2,8 MB) | Eliminados |

### 2.6 Accesibilidad y buenas prácticas

- Un `<h1>` por página; sin encabezados usados como estilo. En la consulta de disponibilidad el H1 es
  el título de la página y la pregunta de cada paso pasó a `<h2>` (el manejo de foco sigue igual).
- Labels en todos los campos; `aria-label` en botones de ícono; títulos en iframes; `rel="noopener"`.
- **Menú "Servicios" accesible por teclado** (botón con `aria-expanded`, Escape cierra).
- `/api/chat`: validación del cuerpo, límite de mensajes y de frecuencia por IP.

---

## 3. Qué falta para un 10/10

Lo técnico está resuelto. Lo que queda depende de **contenido, autoridad externa y decisiones** del
estudio. Ordenado por impacto.

### A. Configuración externa (rápido, alto impacto)
1. **Google Search Console** (propiedad de dominio `lmlegales.com.ar`): enviar `/sitemap.xml`,
   pedir indexación de las páginas nuevas y revisar la cobertura. Las URLs basura viejas van a
   desaparecer como 404.
2. **Bing Webmaster Tools** (alimenta a ChatGPT y Copilot): importar desde Search Console.
3. **Perfil de Empresa de Google** con el mismo nombre, dirección y teléfono del sitio, categoría
   "Abogado especialista en propiedad intelectual", y **reseñas** de clientes. Es la principal señal
   para "abogado de marcas en Buenos Aires" y la que más usan los asistentes con IA.
4. Validar los datos estructurados en <https://search.google.com/test/rich-results> tras el deploy.

### B. Contenido (lo que más mueve SEO y GEO)
5. **Páginas por intención** adicionales: renovación de marca, oposiciones, patentes en Argentina,
   registro de software y derechos de autor, registro de marca en el exterior, marcas para startups.
6. **Perfiles individuales** de socios y agentes (formación, matrícula, especialidad, publicaciones,
   foto): E-E-A-T, crítico en temas legales.
7. **Casos y logros** concretos (con permiso o anonimizados) y **testimonios** verificables.
8. **Notas de prensa** como texto o enlace (hoy son imágenes).
9. **Blog / novedades** con una frecuencia sostenible (1–2 notas por mes).
10. Reescribir los subtítulos genéricos de servicios ("innovador, personalizado y eficiente") con lo
    que se hace concretamente.

### C. Decisiones de marca o negocio
11. **H1 de la home**: "Asesoramiento legal a la altura de tu negocio." no nombra marcas ni propiedad
    intelectual (el title sí).
12. **CTA principal**: los servicios llevan a Calendly y el hero a la consulta gratuita.
13. **Precio y tasas**: el checkout dice "$300.000 por clase más IVA y tasas oficiales", pero el
    pop-up "¿Qué incluye?" lista "Tasas oficiales del INPI" como incluidas. Es una contradicción
    visible para el usuario y para las IA. La guía nueva sigue la versión del checkout y omite esa línea.
14. **Oficinas de Posadas y Los Ángeles**: aparecen en los mapas de contacto pero no en el footer ni
    en los datos estructurados.

### D. Técnico pendiente
15. **Scripts de terceros** (GTM, píxel de Meta, dos de Loona) con consentimiento: mayor costo de JS
    restante y requisito de la Ley 25.326 / RGPD.
16. **Política de privacidad**: cita el RGPD pero no la Ley 25.326 argentina (revisión legal).
17. **Rate limiting global** del chat (Vercel Firewall o Upstash); el actual es por instancia.
18. Assets que parecen sin uso pero podrían estar enlazados desde fuera: `public/hero/LML_google_*`,
    `public/assets/finalCTA2.png`, `accentHighliter.png`, `logo.svg`, `logo-cream.svg`, banderas.

---

## 4. Información que necesitamos del estudio

| # | Dato | Para qué |
| --- | --- | --- |
| 1 | Acceso a Google Search Console, Bing Webmaster y Perfil de Empresa de Google (o que nos agreguen como usuarios) | Enviar sitemap, monitorear indexación, completar el perfil local |
| 2 | Año de fundación del estudio | `foundingDate` en el schema y frase de autoridad ("desde 20XX") |
| 3 | Horario de atención | `openingHours` y Perfil de Empresa |
| 4 | Confirmar código postal **C1428**, oficina 308, y si Posadas y Los Ángeles siguen activas (con dirección y teléfono) | Datos locales consistentes en sitio, schema y Google |
| 5 | Bio de cada integrante: formación, matrícula, año de ingreso, especialidad, idiomas, publicaciones | Páginas de perfil (E-E-A-T) |
| 6 | Años y categorías exactas de cada ranking (Chambers, Legal 500, WTR 1000, IP Stars, Leaders League, Best Lawyers, Latin Lawyer, WIPR) y si INTA es membresía | Texto de reconocimientos y schema `award` / `memberOf` |
| 7 | Enlaces o PDFs de las notas de prensa (medio y fecha) | Página de prensa con texto citable |
| 8 | Confirmar si las tasas del INPI están incluidas en el precio o no | Resolver la contradicción del checkout |
| 9 | Plazos, pasos y costos orientativos de: renovación, oposición, patente, modelo de utilidad, derecho de autor, registro en el exterior | Nuevas guías por intención de búsqueda |
| 10 | 3 a 5 casos o resultados publicables y testimonios con permiso | Prueba social para buscadores e IA |
| 11 | Decisión sobre el H1 de la home y el CTA principal (Calendly o consulta gratuita) | Coherencia de conversión y palabra clave |
| 12 | Herramienta de consentimiento de cookies preferida (o aprobación para usar una) | Cargar GTM / Meta / Loona con consentimiento |

---

## 5. Dónde tocar cada cosa

| Qué | Archivo |
| --- | --- |
| Títulos y descripciones | `messages/{es,en}.json` → `Metadata` |
| Slugs por idioma (y sus redirecciones) | `src/i18n/pathnames.mjs` |
| Dominio canónico | variable `NEXT_PUBLIC_SITE_URL` (o `src/lib/seo.ts`) |
| Agregar una página al sitemap / hreflang | `PAGES` en `src/lib/seo.ts` |
| Datos del estudio (dirección, teléfonos, premios) | `src/lib/structured-data.ts` |
| Guía de registro | `messages/{es,en}.json` → `Guide` |
| Clases de Niza | `src/utils/nice-classes.ts` |
| Precio por clase (sitio, guía, schema, checkout) | `src/lib/pricing.ts` |
| Preguntas frecuentes (sitio + FAQPage + llms.txt) | `messages/{es,en}.json` → `FAQ` |
| Otras redirecciones | `next.config.js` |
