This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## SEO y GEO

- Dominio canónico: `NEXT_PUBLIC_SITE_URL` (por defecto `https://lmlegales.com.ar`, sin www).
- Slugs por idioma y sus redirecciones 308: `src/i18n/pathnames.mjs`. Para enlazar: `localePath(locale, "/ruta-interna")`.
- Títulos y descripciones por página: `messages/{es,en}.json` → `Metadata`.
- Rutas, canonical y hreflang: `src/lib/seo.ts`. Datos estructurados (JSON-LD): `src/lib/structured-data.ts`.
- Archivos generados: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/manifest.webmanifest`, `/{es,en}/opengraph-image`.
- Auditoría completa y pendientes: [`docs/seo-geo-audit.md`](docs/seo-geo-audit.md).

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
