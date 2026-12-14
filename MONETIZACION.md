# Monetización de Canta Alemán by PolyLingua

Estado: **preparado, sin cobros ni anuncios reales activos**. La práctica actual no está bloqueada.

## Modelo

- **Gratis:** canciones precargadas, texto propio, guía frase por frase en español, ejercicios básicos y repetición de errores. Con anuncios discretos cuando AdSense esté aprobado.
- **Premium — 4,99 €/mes:** sin anuncios y ventajas avanzadas cuando existan cuentas de usuario y activación automática. Hoy el botón dice «Premium próximamente» si no hay enlace de pago configurado.

## Variables públicas de build en Cloudflare Workers

El proyecto es un **Worker** (no Pages): https://canta-aleman.thyronemiguelvegasantana-c6e.workers.dev/

Configúralas en **Workers y Pages → canta-aleman → Settings → Build → Build variables and secrets** y vuelve a desplegar. Son valores públicos que Eleventy incrusta en la web; **nunca pongas claves secretas**.

| Variable | Ejemplo de formato | Cuándo |
|---|---|---|
| `SITE_URL` | `https://canta-aleman.thyronemiguelvegasantana-c6e.workers.dev` | Si cambia el dominio |
| `ADSENSE_PUBLISHER_ID` | `ca-pub-` + dígitos reales | Tras aprobación de AdSense |
| `ADSENSE_SLOT_HOME` | ID numérico del bloque | Tras crear el bloque en AdSense |
| `ADSENSE_SLOT_FOOTER` | ID numérico del bloque | Tras crear el bloque en AdSense |
| `STRIPE_PAYMENT_LINK_URL` | `https://buy.stripe.com/...` | Tras crear el Payment Link |

Sin `ADSENSE_PUBLISHER_ID`, no se carga ningún script publicitario. Con ID válido, los anuncios solo se cargan tras aceptar el consentimiento; si la persona rechaza, no se cargan.

## Activar AdSense de verdad

1. Crear/aprobar la cuenta de Google AdSense con los datos reales del titular y verificar el sitio/dominio.
2. Crear bloques de anuncio y copiar el publisher ID y los slot IDs reales a las variables anteriores.
3. Publicar `ads.txt` **solo entonces**, con la línea exacta que indique AdSense para el publisher real. Este repo no incluye un `ads.txt` falso.
4. Completar datos legales/privacidad definitivos y revisar consentimiento para España/UE antes de servir anuncios.
5. Redesplegar y comprobar que los anuncios aparecen fuera de los ejercicios y desaparecen al rechazar consentimiento.

## Activar Stripe de verdad

1. Crear la cuenta Stripe del titular, completar identidad, banco e impuestos. Primero trabajar en **modo prueba**.
2. Crear producto/precio recurrente de 4,99 €/mes y un Payment Link de prueba; poner su URL pública en `STRIPE_PAYMENT_LINK_URL`.
3. Antes de cobrar en vivo hace falta backend/cuentas: un Worker o servidor que reciba webhooks de Stripe, verifique la firma y active/desactive Premium por usuario. Las claves secretas (`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`) van solo como secretos del Worker/servidor, nunca en este repo ni en variables públicas de build.
4. Probar alta, renovación, cancelación y pago fallido en modo prueba. Solo después cambiar al Payment Link en vivo.
5. Revisar obligaciones fiscales/legales de vender suscripciones desde España.

## Ingresos reales

El código por sí solo no genera ingresos: hacen falta aprobación de AdSense o Stripe en vivo, tráfico constante y, para Premium, cuentas con activación automática. YouTube/PolyLingua pueden llevar tráfico a Canta Alemán.
