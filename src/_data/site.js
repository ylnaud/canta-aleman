// Configuración pública de monetización. Nunca pongas claves secretas aquí:
// Eleventy incrusta estos valores en la web. Las claves secretas de Stripe
// pertenecen a un Worker/servidor futuro, no a esta web estática.
function clean(value) {
  return typeof value === "string" ? value.trim() : "";
}
function validAdsenseId(value) {
  const id = clean(value);
  return /^ca-pub-\d{10,}$/.test(id) ? id : "";
}
function validSlot(value) {
  const slot = clean(value);
  return /^\d{6,}$/.test(slot) ? slot : "";
}
function validStripePaymentLink(value) {
  const url = clean(value);
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" && parsed.hostname === "buy.stripe.com" ? parsed.href : "";
  } catch { return ""; }
}
function siteUrl(value) {
  // URL pública real: el proyecto se creó como Worker (no Pages), así que
  // vive en workers.dev. SITE_URL en el panel puede sustituirla si hay dominio.
  const fallback = "https://canta-aleman.thyronemiguelvegasantana-c6e.workers.dev";
  const url = clean(value) || fallback;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.origin : fallback;
  } catch { return fallback; }
}
module.exports = function () {
  const adsensePublisherId = validAdsenseId(process.env.ADSENSE_PUBLISHER_ID);
  const stripePaymentLinkUrl = validStripePaymentLink(process.env.STRIPE_PAYMENT_LINK_URL);
  return {
    name: "Canta Alemán by PolyLingua",
    shortName: "Canta Alemán",
    url: siteUrl(process.env.SITE_URL),
    description: "Aprende alemán con canciones: guía por frases en español, pronunciación y ejercicios que repiten lo que fallas.",
    premiumPrice: "4,99 €/mes",
    adsensePublisherId,
    adsenseSlotHome: adsensePublisherId ? validSlot(process.env.ADSENSE_SLOT_HOME) : "",
    adsenseSlotFooter: adsensePublisherId ? validSlot(process.env.ADSENSE_SLOT_FOOTER) : "",
    stripePaymentLinkUrl,
    monetizationReady: Boolean(adsensePublisherId || stripePaymentLinkUrl),
  };
};
module.exports.validAdsenseId = validAdsenseId;
module.exports.validSlot = validSlot;
module.exports.validStripePaymentLink = validStripePaymentLink;
module.exports.siteUrl = siteUrl;
