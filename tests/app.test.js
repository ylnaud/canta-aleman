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
assert.match(indexHtml, /Canta Alemán by PolyLingua/);
assert.match(indexHtml, /premium\//);
assert.doesNotMatch(indexHtml, /ca-pub-\d/);
assert.ok(fs.existsSync(path.join(__dirname, "../src/premium.html")));
assert.ok(fs.existsSync(path.join(__dirname, "../src/privacidad.html")));
assert.ok(!fs.existsSync(path.join(__dirname, "../src/ads.txt")), "no debe existir ads.txt falso");

// La app usa la guía de las canciones y el service worker no congela versiones
const appJs = fs.readFileSync(path.join(__dirname, "../src/assets/app.js"), "utf8");
assert.match(appJs, /songMeanings\[key\]/, "la guía de canciones se usa al buscar significados");
const swJs = fs.readFileSync(path.join(__dirname, "../src/sw.js"), "utf8");
assert.match(swJs, /canta-aleman-v4/, "caché renovada para que llegue la corrección");
assert.match(swJs, /isPage/, "las páginas se piden primero a la red");

console.log("OK: todas las pruebas de Canta Alemán pasan.");
