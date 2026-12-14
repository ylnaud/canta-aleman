# Canta Alemán

Aprende alemán con canciones: frases, pronunciación, ejercicios de rellenar huecos y repetición inteligente cuando fallas.

**Sin API y sin IA.** Todo funciona en el navegador:

1. Pegas un texto o una canción en alemán.
2. Primero ves una **guía por frases**: idea general en español, cada frase completa en alemán con su significado completo en español debajo, pronunciación aproximada y botones para escuchar normal o despacio (voz del dispositivo).
3. Después haces **ejercicios** generados desde tu propio texto: rellenar huecos, elegir la palabra que falta, ordenar palabras y dictado.
4. Lo que fallas vuelve a salir hasta que lo aciertas **dos veces seguidas**. Tu progreso y tus errores se guardan en `localStorage`.
5. Las frases que el fraseario local no conoce **no se inventan**: puedes escribir su significado y quedará guardado en tu móvil.

Es una app web estática (HTML + CSS + JavaScript) con PWA básica para funcionar sin conexión después de la primera visita. No necesita cuentas, claves ni servidor.

## Probar en local

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

Pruebas de la lógica:

```bash
node tests/app.test.js
```

## Desplegar en Cloudflare Pages

1. En Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**.
2. Elige el repositorio `ylnaud/canta-aleman`, rama `main`.
3. Framework preset: **None**. Build command: *(vacío)*. Build output directory: `/` (la raíz).
4. Deploy. Cada push a `main` publicará la nueva versión automáticamente.

También funciona en GitHub Pages, Netlify o Vercel sin cambios: es 100% estática.
