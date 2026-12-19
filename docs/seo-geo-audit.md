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
| Renderizado | Todas las páginas dinámicas (se generaban en cada visita) | HTML estático para las 50 URLs públicas (las que muestran honorarios se regeneran cada hora) |
| URLs | Slugs mezclados (`/es/about`, `/en/servicios/...`, `/es/brand-register`) | Slugs en el idioma de cada página (`/es/sobre-nosotros`, `/en/services/...`) con redirecciones 308 desde las viejas |
| Dominio canónico | No declarado | `https://lmlegales.com.ar` (www y vercel.app ya redirigen en Vercel) |
| Title / description | Uno solo para todo el sitio; description de 420 caracteres | Propios por página y por idioma |
| Canonical + hreflang | No había | En todas las páginas, recíprocos, con `x-default` |
| Open Graph / Twitter | No había | Imagen 1200×630 generada por idioma + etiquetas completas |
| sitemap.xml | No existía (respondía la home) | 50 URLs con alternativas de idioma |
| robots.txt | `Allow: /` sin sitemap | Sitemap, host, `/api` y checkout bloqueados |
| Datos estructurados | Ninguno | `LegalService` (fundación, horario, 3 oficinas, rankings), `WebSite`, `Person` con bio, `FAQPage`, `Service` con honorarios, `HowTo`, `DefinedTermSet`, `BreadcrumbList` |
| llms.txt (GEO) | No | `/llms.txt` generado desde los textos del sitio |
| Páginas de contenido | 0 guías | 6 guías de trámites, clases de Niza, FAQ (26 preguntas), Prensa, Honorarios y 2 perfiles (ES/EN) |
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
  interno apunta a una redirección (verificado rastreando todas las URLs del sitio).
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

### 2.7 Datos del estudio (documento "LML datos SEO/GEO v5", validado por Melisa Litvin el 18/12/2026)

Se aplicaron todas las correcciones aprobadas para la web:

- **Sin "boutique"**: el posicionamiento es "estudio internacional de propiedad intelectual y tecnología" en la home, Sobre nosotros, metadata, imagen OG, schema y `llms.txt`.
- **Equipo con cargos actuales**: Melisa Litvin, Osvaldo J. Marzorati, Antonio López Forastier, Paula Vallejo Staghezza, Constanza Capici, Nicole Pessaj, Federico Ostrovsky, Jonathan Herscovich, Manuela Iraolagoitia, Soledad Errea y Helena Andino. Sin Kiara Herscovich. Quienes no tienen foto se muestran con sus iniciales.
- **NAP completo**: CPA C1428ARP, horario (lunes a viernes de 9 a 18 h) en footer, contacto y schema (`openingHoursSpecification`).
- **Fundación 2010** en schema, Sobre nosotros, FAQ y `llms.txt`.
- **Reconocimientos con nombre y año** (no solo logos); link solo en Chambers, The Legal 500, Luxury Law Awards e INTA.
- **Red de corresponsales en 120 países** y las tres oficinas (Buenos Aires, Posadas, Los Ángeles) en home, Sobre nosotros y contacto.
- **Honorarios publicados** con la promo "honorarios 2026 hasta el 31/12". **El cambio a 2027 (+20 %) es automático** por fecha (`src/lib/pricing.ts`): cobra el checkout y se actualizan la web, el schema y `llms.txt` sin tocar código.
- **Tasas del INPI aparte**: se corrigió el pop-up "¿Qué incluye?" del registro online, que las listaba como incluidas.
- **Plazo del trámite**: el FAQ y la guía decían ~18 meses; ahora dicen lo que informa el INPI (unos 6 meses sin oposiciones, 60 días por la vía rápida) y el examen previo vigente desde el 1/03/2026.
- **Páginas nuevas aprobadas**: Prensa (notas de Perfil rotuladas como espacio publicitario), FAQ con `FAQPage` (26 preguntas) y franja de 6 testimonios en la home.
- **Bios** de Melisa y Osvaldo con schema `Person` (formación, matrícula, membresías, premios, perfiles en rankings).
- **Guías**: renovación, oposición, patentes, derecho de autor y software, y marcas en el exterior, con fuentes legales y honorarios.
- **Casos**: solo los autorizados o públicos (AFA – COPA PAÍS, Luxury Law Awards, AADESA, Tropea, SACOA).
- El **chatbot** recibe los mismos datos (honorario vigente, tasas aparte, horario, oficinas, plazos).

Lo que el documento marca como pendiente o propuesta **no** se publicó: clientes sin OK (Sbarro, Cormillot, Infinit/Buldey, Sucker, Via Bariloche, El Gaucho, Saroj Vanijya, Comercial Alpaca y la lista larga), nada de Garmin/Ultralight, postulaciones 2027, las 3 citas de The Legal 500 "por verificar", calendario editorial y copys marcados como [PROPUESTA].

---

## 3. Qué falta para un 10/10

Lo técnico y el contenido disponible están completos. Lo que queda depende de acciones externas o de aprobaciones.

### A. Configuración externa (alto impacto)
1. **Google Search Console** (dominio `lmlegales.com.ar`): enviar `/sitemap.xml` y pedir indexación de las páginas nuevas.
2. **Bing Webmaster Tools** (alimenta a ChatGPT y Copilot): importar desde Search Console.
3. **Perfil de Empresa de Google**: verificar la ficha de Libertador (Google pidió otro video), unificar las dos fichas, cargar horario y servicios, y pedir las 15 reseñas previstas.
4. **Unificar el año de fundación (2010)** en LinkedIn ("Aug 2008 / 18 years"), perfiles de rankings (2011 o 2015), Google Business y redes.
5. Pedir a WIPR, Legal 500, Luxury y Global Legal Post que reemplacen "boutique" donde el perfil lo permita.
6. Validar los datos estructurados en <https://search.google.com/test/rich-results> tras el deploy.

### B. Aprobaciones pendientes (del propio documento)
7. OK de cada cliente para publicar sus casos (lista de la sección 8).
8. Si la bio de Melisa nombra a Allende & Brea.
9. Perfil de Melisa en chambers.com (da 404): confirmar edición vigente.
10. Las 3 citas de The Legal 500 2026 "por verificar".
11. Fotos de Jonathan Herscovich, Manuela Iraolagoitia, Soledad Errea y Helena Andino (hoy se muestran iniciales) y cargo de Jonathan (hoy "Equipo del estudio").

### C. Contenido para seguir creciendo
12. Bios de Antonio López Forastier y Paula Vallejo Staghezza para sumar perfiles.
13. Blog/novedades con la serie de derecho de autor y los temas del calendario (PCT, examen previo, IA).
14. Landing local de Posadas ("registro de marcas Posadas Misiones").

### D. Decisiones
15. **H1 de la home**: hoy "Asesoramiento legal a la altura de tu negocio." El documento sugiere copys como "Protegemos marcas, tecnología y creatividad desde Argentina para América Latina y el mundo." [propuesta].
16. **CTA principal**: los servicios llevan a Calendly y el hero a la consulta gratuita.
17. **Consentimiento de cookies** para GTM, Meta y Loona (Ley 25.326 / RGPD) y revisión de la política de privacidad, que no cita la Ley 25.326.

---

## 4. Información que todavía hace falta

| # | Dato | Para qué |
| --- | --- | --- |
| 1 | Acceso a Search Console, Bing Webmaster y Perfil de Empresa de Google | Sitemap, indexación y ficha local |
| 2 | OK de los clientes de la sección 8 | Casos publicables |
| 3 | Fotos y cargo exacto de Jonathan, Manuela, Soledad y Helena | Tarjetas de equipo |
| 4 | Bios de Antonio y Paula | Perfiles con schema `Person` |
| 5 | Si se nombra a Allende & Brea en la bio de Melisa | Bio |
| 6 | Confirmación de las citas "por verificar" de Legal 500 2026 y del perfil de Chambers | Testimonios y links |
| 7 | Decisión sobre H1 de la home, CTA principal y herramienta de cookies | Conversión y cumplimiento |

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
| Honorarios y cambio automático 2027 | `src/lib/pricing.ts` y `src/content/fees.ts` |
| Datos del estudio (oficinas, horario, reconocimientos, testimonios, casos) | `src/content/firm.ts` |
| Equipo y cargos | `src/utils/team-data.ts` y `messages/*.json` → `Team.positions` |
| Bios de los socios | `src/content/bios.ts` |
| Guías de trámites | `src/content/guides.ts` |
| FAQ (26 preguntas) | `src/content/faq.ts` |
| Prensa y eventos | `src/content/press.ts` |
| Preguntas frecuentes (sitio + FAQPage + llms.txt) | `messages/{es,en}.json` → `FAQ` |
| Otras redirecciones | `next.config.js` |
