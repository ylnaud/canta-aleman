# Canta Alemán

Aprende alemán con canciones: frases, pronunciación, ejercicios de rellenar huecos y repetición inteligente cuando fallas.

**Diccionario propio primero y sin IA.** La guía y los ejercicios funcionan en el navegador:

1. Eliges una de las **canciones que ya vienen en la app** o pegas tu propio texto o canción en alemán.
2. Primero ves una **guía por frases**: idea general en español, cada frase completa en alemán con su significado completo en español debajo, pronunciación aproximada y botones para escuchar normal o despacio (voz del dispositivo).
3. Después haces **ejercicios** generados desde el texto: rellenar huecos, elegir la palabra que falta, ordenar palabras y dictado.
4. Lo que fallas vuelve a salir hasta que lo aciertas **dos veces seguidas**. Tu progreso y tus errores se guardan en `localStorage`.
5. Las frases que el diccionario local no conoce **no se inventan**: puedes escribir su significado o pulsar «Buscar traducción (MyMemory)» para enviar solo esa frase a MyMemory (memoria humana, `mt=0`, sin clave ni pago). La sugerencia es editable y queda en caché local para no repetir la consulta.

Está hecha con **[Eleventy (11ty)](https://www.11ty.dev/)**: las canciones precargadas viven en `src/_data/canciones.js` y Eleventy genera la web estática en `_site/`, con PWA básica para funcionar sin conexión después de la primera visita. No necesita cuentas ni claves.

## Probar en local

```bash
npm install
npm start        # servidor de desarrollo de Eleventy
npm run build    # genera _site/
npm test         # pruebas de la lógica y de las canciones precargadas
```

## Desplegar en Cloudflare (Workers)

El proyecto está creado como **Worker** (no Pages), con Workers Builds conectado a GitHub. URL pública: https://canta-aleman.thyronemiguelvegasantana-c6e.workers.dev/

1. En Cloudflare: **Workers y Pages → canta-aleman → Settings → Build**.
2. Repositorio `ylnaud/canta-aleman`, rama `main`, raíz `/`.
3. Build command: `npm run build`. Deploy command: `npx wrangler deploy`.
4. `wrangler.toml` declara `[assets] directory = "./_site"`, así que Wrangler sube la salida de Eleventy como archivos estáticos. Cada push a `main` publica la nueva versión automáticamente.

Ojo: con la antigua configuración de Pages (`pages_build_output_dir`) el deploy de Workers fallaba y la URL respondía 404.

También funciona en GitHub Pages, Netlify o Vercel con el mismo build: es 100% estática.

## Monetización

Gratis con anuncios cuando AdSense esté aprobado y Premium sin anuncios por 4,99 €/mes cuando Stripe y las cuentas estén activos. Hoy no se cobra nada y no se cargan anuncios sin un ID real. Pasos y variables: [MONETIZACION.md](MONETIZACION.md).
