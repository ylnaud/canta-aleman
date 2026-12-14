# Canta Alemán by PolyLingua

Aprende alemán con canciones: frases, pronunciación, ejercicios de rellenar huecos y repetición inteligente cuando fallas.

**Sin API y sin IA.** Todo funciona en el navegador:

1. Eliges una de las **canciones que ya vienen en la app** o pegas tu propio texto o canción en alemán.
2. Primero ves una **guía por frases**: idea general en español, cada frase completa en alemán con su significado completo en español debajo, pronunciación aproximada y botones para escuchar normal o despacio (voz del dispositivo).
3. Después haces **ejercicios** generados desde el texto: rellenar huecos, elegir la palabra que falta, ordenar palabras y dictado.
4. Lo que fallas vuelve a salir hasta que lo aciertas **dos veces seguidas**. Tu progreso y tus errores se guardan en `localStorage`.
5. Las frases que el fraseario local no conoce **no se inventan**: puedes escribir su significado y quedará guardado en tu móvil.

Está hecha con **[Eleventy (11ty)](https://www.11ty.dev/)**: las canciones precargadas viven en `src/_data/canciones.js` y Eleventy genera la web estática en `_site/`, con PWA básica para funcionar sin conexión después de la primera visita. No necesita cuentas, claves ni servidor.

## Probar en local

```bash
npm install
npm start        # servidor de desarrollo de Eleventy
npm run build    # genera _site/
npm test         # pruebas de la lógica y de las canciones precargadas
```

## Desplegar en Cloudflare Pages

1. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
2. Elige el repositorio `ylnaud/canta-aleman`, rama `main`.
3. Framework preset: **Eleventy** (o None). Build command: `npm run build`. Build output directory: `_site`.
4. Deploy. Cada push a `main` publicará la nueva versión automáticamente.

También funciona en GitHub Pages, Netlify o Vercel con el mismo build: es 100% estática.

## Monetización

Gratis con anuncios cuando AdSense esté aprobado y Premium sin anuncios por 4,99 €/mes cuando Stripe y las cuentas estén activos. Hoy no se cobra nada y no se cargan anuncios sin un ID real. Pasos y variables: [MONETIZACION.md](MONETIZACION.md).
