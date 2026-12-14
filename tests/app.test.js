"use strict";
const assert = require("node:assert");
const app = require("../src/assets/app.js");

// Fraseario: frases clave de la canción
assert.strictEqual(app.PHRASEBOOK["ich bin genug"], "Soy suficiente.");
assert.strictEqual(app.PHRASEBOOK["ich bin frei"], "Soy libre.");
assert.strictEqual(app.PHRASEBOOK["ich bin nicht perfekt"], "No soy perfecto.");
assert.strictEqual(app.PHRASEBOOK["ich steh wieder auf"], "Me levanto de nuevo.");
assert.strictEqual(app.PHRASEBOOK["ich stehe wieder auf"], "Me levanto de nuevo.");

// División por frases y repeticiones (estribillo)
const text = "Ich bin genug.\nIch bin frei.\nIch bin genug.\nIch steh wieder auf!";
const phrases = app.splitPhrases(text);
assert.strictEqual(phrases.length, 4);
const uniques = app.uniquePhrases(phrases);
assert.strictEqual(uniques.length, 3);
assert.strictEqual(uniques[0].count, 2);

// Idea general y vocabulario
const idea = app.generalIdea(uniques.map(p => p.text), 3);
assert.match(idea, /Idea general/);
const vocab = app.keyVocabulary(phrases);
assert.ok(vocab.some(v => v.word === "genug" && v.meaning === "suficiente"));
assert.ok(vocab.some(v => v.word === "frei"));

// Pronunciación aproximada
assert.match(app.pronouncePhrase("Ich bin genug"), /ij bin/);

// Ejercicios desde el texto: tipos variados y respuestas presentes en el texto
let seed = 42;
const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const exercises = app.generateExercises(
  ["Ich bin genug.", "Ich bin frei.", "Ich bin nicht perfekt.", "Ich steh wieder auf.", "Ich gebe nicht auf."],
  "normal", rnd);
assert.ok(exercises.length >= 4, "debe generar ejercicios");
assert.ok(exercises.some(e => e.type === "fill"), "debe incluir rellenar huecos");
for (const ex of exercises){
  if (ex.type === "fill" || ex.type === "choice"){
    assert.ok(app.wordsOf(ex.phrase).includes(ex.target), "la respuesta sale del texto");
  }
  if (ex.type === "choice") assert.ok(ex.options.includes(ex.target));
  if (ex.type === "order") assert.deepStrictEqual([...ex.shuffled].sort(), [...ex.words].sort());
}

// Repetición: fallo vuelve; hacen falta 2 aciertos seguidos para dominar
const session = app.createSession(exercises.slice(0, 3));
const firstId = session.queue[0].ex.id;
let r = app.answerCurrent(session, false);
assert.strictEqual(r.masteredNow, false);
assert.ok(session.queue.some(i => i.ex.id === firstId), "el fallo vuelve a la cola");
assert.strictEqual(session.mastered, 0);
// Acierta todo hasta terminar: cada ejercicio necesita 2 aciertos seguidos
let guard = 0;
while (session.queue.length && guard++ < 100) app.answerCurrent(session, true);
assert.strictEqual(session.queue.length, 0);
assert.strictEqual(session.mastered, 3);

// Normalización de respuestas (umlauts y mayúsculas)
assert.strictEqual(app.normalizeAnswer("  Genug! "), app.normalizeAnswer("genug"));
assert.strictEqual(app.normalizeAnswer("schön"), app.normalizeAnswer("schon"));

// Canciones precargadas (datos de Eleventy): las 6 de Duanly
const canciones = require("../src/_data/canciones.js");
assert.strictEqual(canciones.length, 6, "deben venir 6 canciones precargadas");
assert.deepStrictEqual(canciones.map(c => c.titulo), [
  "Ich bin genug", "Mach die Augen auf", "Ich will etwas Größeres finden",
  "Ich renn durch den Regen", "Bleib bei mir", "In deinen Armen"]);
for (const c of canciones){
  assert.ok(c.texto.length > 500, c.titulo + " trae la letra completa");
  const ex = app.generateExercises(app.splitPhrases(c.texto), "normal", rnd);
  assert.ok(ex.length >= 10, c.titulo + " genera ejercicios");
  // Guía en español completa: ninguna frase de la canción sin significado.
  const significados = {};
  for (const [frase, significado] of Object.entries(c.significados || {})){
    significados[app.normalizePhrase(frase)] = significado;
  }
  for (const p of app.uniquePhrases(app.splitPhrases(c.texto))){
    assert.ok(significados[p.key], `${c.titulo}: falta el significado de «${p.text}»`);
  }
}

// Monetización: sin IDs reales no se activa nada; valores falsos se ignoran
const fs = require("node:fs");
const path = require("node:path");
const siteConfig = require("../src/_data/site.js");
assert.strictEqual(siteConfig.validAdsenseId(""), "");
assert.strictEqual(siteConfig.validAdsenseId("ca-pub-falso"), "");
assert.strictEqual(siteConfig.validAdsenseId("ca-pub-1234567890123456"), "ca-pub-1234567890123456");
assert.strictEqual(siteConfig.validSlot("abc"), "");
assert.strictEqual(siteConfig.validStripePaymentLink("https://example.com/pay"), "");
assert.strictEqual(siteConfig.validStripePaymentLink("https://buy.stripe.com/test_123"), "https://buy.stripe.com/test_123");
const indexHtml = fs.readFileSync(path.join(__dirname, "../src/index.html"), "utf8");
assert.match(indexHtml, /Canta Alemán/);
assert.match(indexHtml, /premium\//);
assert.doesNotMatch(indexHtml, /ca-pub-\d/);
assert.ok(fs.existsSync(path.join(__dirname, "../src/premium.html")));
assert.ok(fs.existsSync(path.join(__dirname, "../src/privacidad.html")));
assert.ok(!fs.existsSync(path.join(__dirname, "../src/ads.txt")), "no debe existir ads.txt falso");

// La app usa la guía de las canciones y el service worker no congela versiones
const appJs = fs.readFileSync(path.join(__dirname, "../src/assets/app.js"), "utf8");
assert.match(appJs, /songMeanings\[key\]/, "la guía de canciones se usa al buscar significados");
const swJs = fs.readFileSync(path.join(__dirname, "../src/sw.js"), "utf8");
assert.match(swJs, /canta-aleman-v5/, "caché renovada para que llegue la corrección");
assert.match(swJs, /isPage/, "las páginas se piden primero a la red");

// Diccionario local ampliado: palabras, frases y formas comunes de canciones
assert.ok(Object.keys(app.WORDS).length >= 450, "diccionario de palabras ampliado");
assert.ok(Object.keys(app.PHRASEBOOK).length >= 140, "fraseario ampliado");
assert.strictEqual(app.WORDS.herz[0], "corazón");
assert.strictEqual(app.WORDS.bleibe[0], "me quedo");
assert.strictEqual(app.WORDS.augen[0], "ojos");
assert.strictEqual(app.PHRASEBOOK["bleib bei mir"], "Quédate conmigo.");
assert.strictEqual(app.PHRASEBOOK["ich spreche ein bisschen deutsch"], "Hablo un poco de alemán.");

// MyMemory: URL solo de una frase, alemán→español, memoria humana (mt=0)
const memoryUrl = new URL(app.buildMyMemoryUrl("Ich bleibe bei dir."));
assert.strictEqual(memoryUrl.origin + memoryUrl.pathname, "https://api.mymemory.translated.net/get");
assert.strictEqual(memoryUrl.searchParams.get("q"), "Ich bleibe bei dir.");
assert.strictEqual(memoryUrl.searchParams.get("langpair"), "de|es");
assert.strictEqual(memoryUrl.searchParams.get("mt"), "0");
assert.strictEqual(app.buildMyMemoryUrl("ä".repeat(251)), null, "500 bytes UTF-8 como máximo");
assert.strictEqual(app.utf8ByteLength("ä"), 2);

// MyMemory: respuesta humana, cuota y sin resultado
assert.deepStrictEqual(
  app.parseMyMemoryResponse({
    responseStatus: 200,
    responseData: { translatedText: "Me quedo contigo." },
    matches: [{ translation: "Me quedo contigo.", quality: "90", "usage-count": "3" }]
  }, "Ich bleibe bei dir."),
  { ok: true, suggestion: "Me quedo contigo.", source: "MyMemory" });
assert.strictEqual(app.parseMyMemoryResponse({
    responseStatus: 200,
    responseData: { translatedText: "Quédate con nosotros.", match: 0.75 },
    matches: [
      { translation: "Quédate con nosotros.", quality: "0", match: 0.75 },
      { translation: "Otra frase distinta.", quality: "74", match: 0.51 }
    ]
  }, "Bleib bei mir.").suggestion, "Quédate con nosotros.",
  "manda la mejor coincidencia de MyMemory, no solo la calidad");
assert.strictEqual(app.parseMyMemoryResponse(
  { responseStatus: 403, quotaFinished: true, responseData: { translatedText: "QUOTA" } },
  "Ich bleibe bei dir.").code, "quota");
assert.strictEqual(app.parseMyMemoryResponse(
  { responseStatus: 200, responseData: { translatedText: "Ich bleibe bei dir." }, matches: [] },
  "Ich bleibe bei dir.").code, "no-match");

// UI/privacidad: botón opcional claro, sin envío automático de la canción
assert.match(appJs, /Buscar traducción \(MyMemory\)/);
assert.match(appJs, /mymemory-cache/, "la sugerencia se cachea en el navegador");
assert.match(appJs, /aria-live="polite"/, "estado accesible de la búsqueda");
assert.match(indexHtml, /solo si pulsas «Buscar traducción \(MyMemory\)»/);
const privacyHtml = fs.readFileSync(path.join(__dirname, "../src/privacidad.html"), "utf8");
assert.match(privacyHtml, /MyMemory opcional/);
assert.match(privacyHtml, /No se envía toda la canción/);

(async () => {
  let calls = 0;
  const okFetch = async (url) => {
    calls++;
    assert.match(String(url), /langpair=de%7Ces/);
    assert.match(String(url), /mt=0/);
    return { ok: true, status: 200, json: async () => ({
      responseStatus: 200,
      responseData: { translatedText: "Quédate conmigo." },
      matches: [{ translation: "Quédate conmigo.", quality: "95" }]
    }) };
  };
  const found = await app.fetchMyMemoryTranslation("Bleib bei mir.", { fetchImpl: okFetch });
  assert.strictEqual(found.ok, true);
  assert.strictEqual(found.suggestion, "Quédate conmigo.");
  assert.strictEqual(calls, 1);

  const tooLong = await app.fetchMyMemoryTranslation("a".repeat(501), { fetchImpl: okFetch });
  assert.strictEqual(tooLong.code, "too-long");
  assert.strictEqual(calls, 1, "una frase demasiado larga no se envía");

  const offline = await app.fetchMyMemoryTranslation("Bleib bei mir.", {
    fetchImpl: async () => { throw new Error("network down"); }
  });
  assert.strictEqual(offline.code, "offline");

  const quota = await app.fetchMyMemoryTranslation("Bleib bei mir.", {
    fetchImpl: async () => ({ ok: false, status: 429, json: async () => ({}) })
  });
  assert.strictEqual(quota.code, "quota");

  console.log("OK: todas las pruebas de Canta Alemán pasan.");
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
