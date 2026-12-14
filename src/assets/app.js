"use strict";
/* Canta Alemán — sin API y sin IA.
   Todo funciona en el navegador: fraseario local, ejercicios generados
   desde el texto pegado y progreso en localStorage. */

/* ---------- Fraseario local (frase completa -> significado en español) ---------- */
const PHRASEBOOK = {
  "ich bin genug": "Soy suficiente.",
  "ich bin frei": "Soy libre.",
  "ich bin nicht perfekt": "No soy perfecto.",
  "niemand ist perfekt": "Nadie es perfecto.",
  "ich steh wieder auf": "Me levanto de nuevo.",
  "ich stehe wieder auf": "Me levanto de nuevo.",
  "ich gebe nicht auf": "No me rindo.",
  "ich glaube an mich": "Creo en mí.",
  "ich bin stark": "Soy fuerte.",
  "ich bin hier": "Estoy aquí.",
  "ich bleibe ich": "Sigo siendo yo.",
  "genau wie ich bin": "Exactamente como soy.",
  "ich bin genau richtig": "Estoy bien tal como soy.",
  "mein herz ist frei": "Mi corazón es libre.",
  "ich habe keine angst": "No tengo miedo.",
  "ich tanze": "Bailo.",
  "ich lache": "Me río.",
  "ich singe": "Canto.",
  "ich lebe": "Vivo.",
  "heute ist mein tag": "Hoy es mi día.",
  "ich gehe meinen weg": "Sigo mi camino.",
  "ich fange neu an": "Empiezo de nuevo.",
  "alles wird gut": "Todo saldrá bien.",
  "ich schaffe das": "Puedo lograrlo.",
  "du bist genug": "Eres suficiente.",
  "du bist nicht allein": "No estás solo/a.",
  "wir sind frei": "Somos libres.",
  "guten morgen": "Buenos días.",
  "guten tag": "Buenas tardes / Hola.",
  "gute nacht": "Buenas noches.",
  "wie geht es dir": "¿Cómo estás?",
  "mir geht es gut": "Estoy bien.",
  "danke schön": "Muchas gracias.",
  "vielen dank": "Muchas gracias.",
  "ich liebe dich": "Te quiero.",
  "ich vermisse dich": "Te echo de menos.",
  "ich verstehe nicht": "No entiendo.",
  "ich lerne deutsch": "Estoy aprendiendo alemán.",
  "kannst du mir helfen": "¿Puedes ayudarme?",
  "ich möchte lernen": "Quiero aprender.",
  "ich bin müde": "Estoy cansado/a.",
  "ich bin glücklich": "Estoy feliz.",
  "ich bin traurig": "Estoy triste.",
  "bis bald": "Hasta pronto.",
  "auf wiedersehen": "Hasta luego.",
  "tschüss": "¡Chao!"
};

/* ---------- Diccionario de palabras frecuentes ---------- */
const WORDS = {
  ich:["yo","ij"], du:["tú","du"], er:["él","er"], sie:["ella / ellos","si"], wir:["nosotros","vir"],
  bin:["soy / estoy","bin"], bist:["eres / estás","bist"], ist:["es / está","ist"], sind:["somos / son","sint"],
  genug:["suficiente","gue-NUK"], frei:["libre","frai"], nicht:["no","nijt"], perfekt:["perfecto","per-FEKT"],
  wieder:["de nuevo / otra vez","VÍ-da"], auf:["arriba / sobre","auf"], stehe:["estoy de pie / me levanto","SHTÉ-e"],
  steh:["estoy de pie / me levanto","shté"], gebe:["doy (aufgeben = rendirse)","GUÉ-be"], glaube:["creo","GLÁU-be"],
  an:["en / a","an"], mich:["mí / me","mij"], stark:["fuerte","shtark"], herz:["corazón","jerts"],
  mein:["mi / mío","main"], meine:["mi / mía","MÁI-ne"], heute:["hoy","JÓI-te"], morgen:["mañana","MÓR-guen"],
  tag:["día","tak"], nacht:["noche","najt"], liebe:["amor / quiero","LÍ-be"], angst:["miedo","ankst"],
  keine:["ninguna / no (con sustantivo)","KÁI-ne"], kein:["ningún / no","kain"], tanze:["bailo","TÁN-tse"],
  lache:["me río","LÁ-je"], singe:["canto","SÍN-gue"], lebe:["vivo","LÉ-be"], leben:["vivir / vida","LÉ-ben"],
  weg:["camino","vek"], gehe:["voy","GUÉ-e"], neu:["nuevo","noi"], alles:["todo","Á-les"], wird:["será / se pondrá","virt"],
  gut:["bien / bueno","gut"], schaffe:["logro / consigo","SHÁ-fe"], das:["eso / el, la","das"],
  allein:["solo/a","a-LÁIN"], danke:["gracias","DÁN-ke"], schön:["bonito / muy","shön"],
  verstehe:["entiendo","fer-SHTÉ-e"], lerne:["aprendo","LÉR-ne"], deutsch:["alemán","doich"],
  kannst:["puedes","kanst"], mir:["a mí / me","mir"], helfen:["ayudar","JÉL-fen"], möchte:["quiero / me gustaría","MÖJ-te"],
  lernen:["aprender","LÉR-nen"], müde:["cansado/a","MÍU-de"], glücklich:["feliz","GLÍUK-lij"], traurig:["triste","TRÁU-rij"],
  bald:["pronto","balt"], und:["y","unt"], aber:["pero","Á-ba"], weil:["porque","vail"], wenn:["cuando / si","ven"],
  mit:["con","mit"], ohne:["sin","Ó-ne"], für:["para","fiur"], von:["de / desde","fon"], zu:["a / hacia","tsu"],
  in:["en","in"], im:["en el","im"], am:["en el / al","am"], der:["el / la (artículo)","der"], die:["la / los, las","di"],
  den:["el / la (acusativo)","den"], ein:["un / una","ain"], eine:["una","ÁI-ne"], auch:["también","auj"],
  noch:["todavía / aún","noj"], schon:["ya","shon"], immer:["siempre","Í-ma"], nie:["nunca","ni"],
  sehr:["muy","ser"], mehr:["más","mer"], viel:["mucho","fil"], wenig:["poco","VÉ-nij"],
  zeit:["tiempo","tsait"], welt:["mundo","velt"], licht:["luz","lijt"], hoffnung:["esperanza","JÓF-nunk"],
  mut:["valor / ánimo","mut"], traum:["sueño","traum"], träume:["sueños","TRÓI-me"], freund:["amigo","froint"],
  familie:["familia","fa-MÍ-li-e"], haus:["casa","jaus"], wasser:["agua","VÁ-sa"], essen:["comer / comida","É-sen"],
  sonne:["sol","SÓ-ne"], mond:["luna","mont"], stern:["estrella","shtern"], himmel:["cielo","JÍ-mel"],
  lieben:["amar / querer","LÍ-ben"], singen:["cantar","SÍN-guen"], tanzen:["bailar","TÁN-tsen"],
  lachen:["reír","LÁ-jen"], weinen:["llorar","VÁI-nen"], kämpfen:["luchar","KÉM-pfen"],
  fallen:["caer","FÁ-len"], aufstehen:["levantarse","ÁUF-shté-en"], weiter:["seguir / más lejos","VÁI-ta"],
  zusammen:["juntos","tsu-SÁ-men"], hier:["aquí","jir"], da:["ahí / allí","da"], wo:["dónde","vo"],
  was:["qué","vas"], wer:["quién","ver"], wie:["cómo","vi"], warum:["por qué","va-RUM"],
  ja:["sí","ya"], nein:["no","nain"], bitte:["por favor","BÍ-te"], genau:["exactamente","gue-NÁU"],
  richtig:["correcto / bien","RÍJ-tij"], falsch:["mal / incorrecto","falsh"], groß:["grande","gros"],
  klein:["pequeño","klain"], neu2:["nuevo","noi"], alt:["viejo","alt"], jung:["joven","yunk"],
  schön2:["bonito","shön"], schnell:["rápido","shnel"], langsam:["despacio","LÁNK-sam"]
};
delete WORDS.neu2; delete WORDS.schön2;

const STOPWORDS = new Set(["der","die","das","den","dem","des","ein","eine","einen","einem","und","oder","aber","ist","sind","bin","bist","war","ich","du","er","sie","es","wir","ihr","mein","meine","dein","deine","sich","nicht","auch","noch","schon","so","zu","in","im","am","an","auf","mit","von","für","als","da","doch","ja","mal","nur","sehr","wie","was","wenn","weil","dass","wird","werden","haben","habe","hat","sein","seine","ihrer","ihm","ihn","uns","euch","man","bei","nach","vor","über","unter","durch","ohne","um","bis","seit","gegen"]);

/* ---------- Utilidades de texto ---------- */
function normalizePhrase(s){
  return s.toLowerCase().replace(/[.,!?;:„"“”«»()\[\]]/g," ").replace(/\s+/g," ").trim();
}
function normalizeAnswer(s){
  return normalizePhrase(s)
    .replace(/ä/g,"a").replace(/ö/g,"o").replace(/ü/g,"u").replace(/ß/g,"ss")
    .replace(/ae/g,"a").replace(/oe/g,"o").replace(/ue/g,"u");
}
function splitPhrases(text){
  const out = [];
  for (const line of text.split(/\n+/)){
    const clean = line.trim();
    if (!clean) continue;
    const parts = clean.match(/[^.!?…]+[.!?…]?/g) || [clean];
    for (const p of parts){
      const phrase = p.trim().replace(/\s+/g," ");
      if (phrase && /[a-zA-ZäöüÄÖÜß]/.test(phrase)) out.push(phrase);
    }
  }
  return out;
}
function wordsOf(phrase){
  return phrase.match(/[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)?/g) || [];
}
function uniquePhrases(phrases){
  const map = new Map();
  for (const p of phrases){
    const key = normalizePhrase(p);
    if (map.has(key)) map.get(key).count++;
    else map.set(key, { text:p, key, count:1 });
  }
  return [...map.values()];
}
function pronounceWord(w){
  const lower = w.toLowerCase();
  if (WORDS[lower]) return WORDS[lower][1];
  let p = lower
    .replace(/sch/g,"sh").replace(/ch/g,"j").replace(/ei/g,"ai").replace(/ie/g,"i")
    .replace(/eu/g,"oi").replace(/äu/g,"oi").replace(/ä/g,"e").replace(/ö/g,"e")
    .replace(/ü/g,"iu").replace(/ß/g,"s").replace(/^sp/,"shp").replace(/^st/,"sht")
    .replace(/w/g,"v").replace(/v/g,"f").replace(/j/g,"y").replace(/z/g,"ts")
    .replace(/h(?=[bcdfgklmnpqrstvwxz])/g,"").replace(/r$/,"a").replace(/er$/,"a");
  return p;
}
function pronouncePhrase(phrase){
  return wordsOf(phrase).map(pronounceWord).join(" ");
}
function keyVocabulary(phrases, limit = 14){
  const freq = new Map();
  for (const p of phrases){
    for (const w of wordsOf(p)){
      const lower = w.toLowerCase();
      if (STOPWORDS.has(lower) || lower.length < 3) continue;
      freq.set(lower, (freq.get(lower) || 0) + 1);
    }
  }
  return [...freq.entries()]
    .sort((a,b) => (WORDS[b[0]] ? 1 : 0) - (WORDS[a[0]] ? 1 : 0) || b[1] - a[1])
    .slice(0, limit)
    .map(([word,count]) => ({
      word, count,
      meaning: WORDS[word] ? WORDS[word][0] : null,
      pron: pronounceWord(word)
    }));
}
function generalIdea(phrases, knownCount){
  const all = " " + phrases.map(p => normalizePhrase(p)).join(" ") + " ";
  const themes = [];
  if (/ genug | perfekt /.test(all)) themes.push("aceptarte tal como eres, sin necesidad de ser perfecto");
  if (/ frei /.test(all)) themes.push("sentirte libre");
  if (/ wieder auf | aufstehen | gebe nicht auf | weiter /.test(all)) themes.push("levantarte y seguir adelante cuando caes");
  if (/ stark | mut | angst | kämpfen /.test(all)) themes.push("tener fuerza y valor frente al miedo");
  if (/ liebe | herz /.test(all)) themes.push("el amor y lo que siente el corazón");
  if (/ glaube | hoffnung | traum | träume /.test(all)) themes.push("creer en ti y en tus sueños");
  if (/ tanze|tanzen | singe|singen | lache|lachen /.test(all)) themes.push("disfrutar cantando, bailando y riendo");
  let idea;
  if (themes.length){
    idea = "Idea general: este texto habla de " + themes.join("; de ") + ".";
  } else {
    idea = "Idea general: lee cada frase con su significado. Si alguna frase no está en el fraseario, escribe tú su significado y quedará guardado para la próxima vez.";
  }
  if (knownCount < phrases.length){
    idea += ` Conozco el significado de ${knownCount} de ${phrases.length} frases; las demás puedes completarlas tú.`;
  }
  return idea;
}

/* ---------- Generación de ejercicios (local, desde el texto) ---------- */
function shuffle(arr, rnd = Math.random){
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--){
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pickTarget(words, difficulty, rnd = Math.random){
  const minLen = difficulty === "facil" ? 3 : difficulty === "dificil" ? 5 : 4;
  let candidates = words.map((w,i) => ({w,i})).filter(({w}) => w.length >= minLen && !STOPWORDS.has(w.toLowerCase()));
  if (!candidates.length) candidates = words.map((w,i) => ({w,i})).filter(({w}) => w.length >= 3);
  if (!candidates.length) return null;
  return candidates[Math.floor(rnd() * candidates.length)];
}
function generateExercises(phrases, difficulty = "normal", rnd = Math.random){
  const usable = uniquePhrases(phrases).map(p => p.text).filter(p => wordsOf(p).length >= 3);
  const vocabPool = [...new Set(usable.flatMap(p => wordsOf(p)).filter(w => w.length >= 3 && !STOPWORDS.has(w.toLowerCase())))];
  const typesByDifficulty = {
    facil: ["choice","fill","choice","order"],
    normal: ["fill","choice","fill","order","dictation"],
    dificil: ["fill","dictation","order","fill","choice"]
  };
  const cycle = typesByDifficulty[difficulty] || typesByDifficulty.normal;
  const exercises = [];
  usable.forEach((phrase, idx) => {
    const words = wordsOf(phrase);
    const type = cycle[idx % cycle.length];
    const target = pickTarget(words, difficulty, rnd);
    if (!target && type !== "order" && type !== "dictation") return;
    const base = { id: `${type}:${normalizePhrase(phrase)}:${target ? target.w.toLowerCase() : ""}`, type, phrase };
    if (type === "fill" || type === "choice"){
      const distractors = shuffle(vocabPool.filter(w => normalizeAnswer(w) !== normalizeAnswer(target.w)), rnd).slice(0, 3);
      exercises.push({ ...base, target: target.w, targetIndex: target.i,
        options: type === "choice" ? shuffle([target.w, ...distractors], rnd) : null });
    } else if (type === "order"){
      if (words.length < 3 || words.length > 10) return;
      let shuffled = shuffle(words, rnd);
      if (shuffled.join(" ") === words.join(" ")) shuffled = [...words].reverse();
      exercises.push({ ...base, words, shuffled });
    } else if (type === "dictation"){
      exercises.push({ ...base, target: phrase });
    }
  });
  return exercises;
}
/* Cola con repetición: un fallo vuelve a la cola; hacen falta 2 aciertos seguidos. */
function createSession(exercises){
  return {
    queue: exercises.map(ex => ({ ex, streak: 0 })),
    total: exercises.length,
    mastered: 0,
    answered: 0,
    correct: 0
  };
}
function answerCurrent(session, wasCorrect){
  const item = session.queue[0];
  if (!item) return { done: true, masteredNow: false };
  session.answered++;
  if (wasCorrect){
    session.correct++;
    item.streak++;
    if (item.streak >= 2){
      session.queue.shift();
      session.mastered++;
      return { done: session.queue.length === 0, masteredNow: true };
    }
    // Un acierto: vuelve pronto para confirmar el segundo.
    session.queue.shift();
    session.queue.splice(Math.min(2, session.queue.length), 0, item);
    return { done: false, masteredNow: false };
  }
  item.streak = 0;
  session.queue.shift();
  session.queue.splice(Math.min(3, session.queue.length), 0, item);
  return { done: false, masteredNow: false };
}

if (typeof module !== "undefined" && module.exports){
  module.exports = { PHRASEBOOK, WORDS, normalizePhrase, normalizeAnswer, splitPhrases,
    wordsOf, uniquePhrases, pronounceWord, pronouncePhrase, keyVocabulary, generalIdea,
    generateExercises, createSession, answerCurrent };
}

/* ---------- Interfaz (solo en el navegador) ---------- */
if (typeof document !== "undefined"){
  const $ = id => document.getElementById(id);
  const LS = { text:"canta-aleman:texto", meanings:"canta-aleman:significados",
    stats:"canta-aleman:stats", errors:"canta-aleman:errores", difficulty:"canta-aleman:dificultad" };
  const load = (k, fallback) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  let phrases = [];
  let session = null;
  let currentAnswered = false;

  /* Canciones precargadas (vienen en la página, con su guía en español) */
  const cancionesPrecargadas = (() => {
    try {
      const el = document.getElementById("canciones-data");
      const data = el ? JSON.parse(el.textContent) : [];
      return Array.isArray(data) ? data : [];
    } catch { return []; }
  })();
  /* Significados de las canciones precargadas, por frase normalizada.
     Así la guía sale completa aunque la letra se pegue a mano. */
  const songMeanings = {};
  for (const cancion of cancionesPrecargadas){
    for (const [frase, significado] of Object.entries(cancion.significados || {})){
      songMeanings[normalizePhrase(frase)] = significado;
    }
  }

  const meanings = () => load(LS.meanings, {});
  const stats = () => load(LS.stats, { answered:0, correct:0, mastered:0, sessions:0 });
  const errors = () => load(LS.errors, {});

  function renderStats(){
    const s = stats();
    const errCount = Object.keys(errors()).length;
    $("stats").innerHTML =
      `<span>✅ Aciertos: ${s.correct}/${s.answered}</span>` +
      `<span>🏆 Dominados: ${s.mastered}</span>` +
      `<span>🔁 Para repasar: ${errCount}</span>`;
  }
  function speak(text, rate = 0.92){
    if (!("speechSynthesis" in window)){
      alert("Este navegador no puede leer en voz alta. Prueba con Chrome en el móvil para escuchar el alemán y hacer el dictado.");
      return;
    }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE"; u.rate = rate;
    const voice = speechSynthesis.getVoices().find(v => v.lang && v.lang.toLowerCase().startsWith("de"));
    if (voice) u.voice = voice;
    speechSynthesis.speak(u);
  }
  function meaningOf(phrase){
    const key = normalizePhrase(phrase);
    // Lo que el usuario escribió manda; después, la guía de las canciones
    // precargadas; por último, el fraseario general.
    return meanings()[key] || songMeanings[key] || PHRASEBOOK[key] || null;
  }
  function buildGuide(options = {}){
    const scroll = options.scroll !== false;
    const keepScrollY = options.keepScroll ? window.scrollY : null;
    const text = $("texto").value.trim();
    if (!text){ $("texto").focus(); return; }
    save(LS.text, text);
    phrases = splitPhrases(text);
    const uniques = uniquePhrases(phrases);
    const known = uniques.filter(p => meaningOf(p.text)).length;
    $("idea-general").textContent = generalIdea(uniques.map(p => p.text), known);
    const box = $("frases");
    box.innerHTML = "";
    for (const p of uniques){
      const meaning = meaningOf(p.text);
      const div = document.createElement("div");
      div.className = "frase";
      div.innerHTML = `
        <p class="de" lang="de"></p>
        <p class="es ${meaning ? "" : "unknown"}"></p>
        <p class="pron">Se pronuncia más o menos: <em></em></p>
        <div class="tools">
          <button type="button" data-act="listen">🔊 Escuchar</button>
          <button type="button" data-act="slow">🐢 Despacio</button>
        </div>
        <div class="meaning-edit">
          <input type="text" placeholder="Escribe el significado en español…" aria-label="Significado en español de la frase">
          <button type="button" data-act="save">Guardar significado</button>
        </div>`;
      div.querySelector(".de").textContent = p.text + (p.count > 1 ? `  ` : "");
      if (p.count > 1){
        const c = document.createElement("span");
        c.className = "count"; c.textContent = `(se repite ${p.count} veces)`;
        div.querySelector(".de").appendChild(c);
      }
      div.querySelector(".es").textContent = meaning || "Significado todavía no guardado. Escríbelo debajo y quedará para siempre en tu móvil.";
      div.querySelector(".pron em").textContent = pronouncePhrase(p.text);
      const input = div.querySelector("input");
      input.value = meaning || "";
      div.querySelector('[data-act="listen"]').addEventListener("click", () => speak(p.text));
      div.querySelector('[data-act="slow"]').addEventListener("click", () => speak(p.text, 0.55));
      div.querySelector('[data-act="save"]').addEventListener("click", () => {
        const value = input.value.trim();
        if (!value) return;
        const all = meanings(); all[p.key] = value; save(LS.meanings, all);
        buildGuide({ keepScroll: true });
      });
      box.appendChild(div);
    }
    const vocab = keyVocabulary(phrases);
    $("vocabulario").innerHTML = vocab.length ? "" : "<p class='hint'>Sin vocabulario clave todavía.</p>";
    for (const v of vocab){
      const d = document.createElement("button");
      d.type = "button";
      d.className = "vocab-item";
      d.innerHTML = `<b lang="de"></b><span></span><small></small>`;
      d.querySelector("b").textContent = v.word;
      d.querySelector("span").textContent = v.meaning || "significado por guardar";
      d.querySelector("small").textContent = `/${v.pron}/ · aparece ${v.count} ${v.count === 1 ? "vez" : "veces"}`;
      d.title = "Tocar para escuchar";
      d.setAttribute("aria-label", `Escuchar ${v.word}`);
      d.addEventListener("click", () => speak(v.word, 0.8));
      $("vocabulario").appendChild(d);
    }
    $("guia-card").classList.remove("hidden");
    if (keepScrollY !== null) window.scrollTo(0, keepScrollY);
    else if (scroll) $("guia-card").scrollIntoView({ behavior:"smooth", block:"start" });
  }

  function startExercises(fromErrors = false){
    if (!phrases.length) buildGuide();
    let exercises;
    if (fromErrors){
      exercises = Object.values(errors());
      if (!exercises.length){
        $("ejercicios-card").classList.remove("hidden");
        $("ejercicio").innerHTML = "<p>🎉 No tienes errores guardados. ¡Muy bien!</p>";
        $("progress-text").textContent = "";
        $("progress-bar").style.width = "100%";
        return;
      }
    } else {
      exercises = generateExercises(phrases, $("dificultad").value);
    }
    if (!exercises.length){
      $("ejercicios-card").classList.remove("hidden");
      $("ejercicio").innerHTML = "<p>El texto es muy corto para crear ejercicios. Pega frases un poco más largas.</p>";
      return;
    }
    session = createSession(shuffle(exercises).slice(0, 14));
    const s = stats(); s.sessions++; save(LS.stats, s);
    $("ejercicios-card").classList.remove("hidden");
    renderExercise();
    $("ejercicios-card").scrollIntoView({ behavior:"smooth", block:"start" });
  }

  function blankedPhrase(ex){
    const words = wordsOf(ex.phrase);
    return words.map((w,i) => i === ex.targetIndex
      ? `<span class="blank">______</span>` : escapeHtml(w)).join(" ");
  }
  function escapeHtml(s){
    return s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  }
  const TYPE_LABEL = { fill:"Rellena el hueco", choice:"Elige la palabra que falta",
    order:"Ordena las palabras", dictation:"Dictado: escucha y escribe" };

  function renderExercise(){
    currentAnswered = false;
    const box = $("ejercicio");
    if (!session || !session.queue.length){
      box.innerHTML = `<p class="ex-prompt">🎉 ¡Ronda terminada!</p>
        <p>Has dominado ${session ? session.mastered : 0} ejercicios. Lo que fallaste quedó guardado en «Repasar mis errores».</p>`;
      $("progress-bar").style.width = "100%";
      $("progress-text").textContent = "Ronda completada.";
      renderStats();
      return;
    }
    const ex = session.queue[0].ex;
    const donePct = Math.round((session.mastered / session.total) * 100);
    $("progress-bar").style.width = donePct + "%";
    $("progress-text").textContent =
      `Dominados ${session.mastered} de ${session.total} · quedan ${session.queue.length} en la cola (los fallos vuelven hasta acertar 2 veces seguidas).`;
    const meaning = meaningOf(ex.phrase);
    let html = `<p class="ex-type">${TYPE_LABEL[ex.type]}</p>`;
    if (ex.type === "fill" || ex.type === "choice"){
      html += `<p class="ex-prompt" lang="de">${blankedPhrase(ex)}</p>`;
      if (meaning) html += `<p class="hint">Significa: ${escapeHtml(meaning)}</p>`;
      if (ex.type === "fill"){
        html += `<input class="ex-input" id="ex-answer" type="text" autocomplete="off"
                   autocapitalize="off" placeholder="Escribe la palabra que falta…" aria-label="Tu respuesta">
                 <div class="actions"><button class="primary" id="ex-check" type="button">Comprobar</button>
                 <button id="ex-listen" type="button">🔊 Escuchar la frase</button></div>`;
      } else {
        html += `<div class="options">${ex.options.map(o =>
          `<button type="button" class="option" data-value="${escapeHtml(o)}" lang="de">${escapeHtml(o)}</button>`).join("")}</div>
          <div class="actions"><button id="ex-listen" type="button">🔊 Escuchar la frase</button></div>`;
      }
    } else if (ex.type === "order"){
      if (meaning) html += `<p class="hint">Significa: ${escapeHtml(meaning)}</p>`;
      html += `<div class="answer-line" id="order-answer" aria-live="polite"></div>
               <div class="chips" id="order-chips">${ex.shuffled.map((w,i) =>
                 `<button type="button" class="chip" data-i="${i}" lang="de">${escapeHtml(w)}</button>`).join("")}</div>
               <div class="actions"><button class="primary" id="ex-check" type="button">Comprobar</button>
               <button id="order-reset" type="button">Empezar de nuevo</button>
               <button id="ex-listen" type="button">🔊 Escuchar la frase</button></div>`;
    } else if (ex.type === "dictation"){
      html += `<p class="hint">Escucha la frase en alemán y escríbela completa.</p>
               <div class="actions"><button class="primary" id="ex-listen" type="button">🔊 Escuchar</button>
               <button id="ex-listen-slow" type="button">🐢 Despacio</button></div>
               <input class="ex-input" id="ex-answer" type="text" autocomplete="off" autocapitalize="off"
                      placeholder="Escribe la frase que escuchas…" aria-label="Frase dictada" style="margin-top:1rem">
               <div class="actions"><button class="primary" id="ex-check" type="button">Comprobar</button></div>`;
    }
    html += `<div id="ex-feedback"></div>`;
    box.innerHTML = html;

    const listen = $("ex-listen");
    if (listen) listen.addEventListener("click", () => speak(ex.phrase));
    const slow = $("ex-listen-slow");
    if (slow) slow.addEventListener("click", () => speak(ex.phrase, 0.55));

    if (ex.type === "choice"){
      box.querySelectorAll(".option").forEach(btn => btn.addEventListener("click", () => {
        if (currentAnswered) return;
        const ok = normalizeAnswer(btn.dataset.value) === normalizeAnswer(ex.target);
        btn.classList.add(ok ? "correct" : "wrong");
        if (!ok) box.querySelectorAll(".option").forEach(b => {
          if (normalizeAnswer(b.dataset.value) === normalizeAnswer(ex.target)) b.classList.add("correct");
        });
        finishAnswer(ex, ok);
      }));
    }
    if (ex.type === "order"){
      const chosen = [];
      const answerLine = $("order-answer");
      const renderChosen = () => {
        answerLine.innerHTML = chosen.length
          ? chosen.map(w => `<span class="chip" lang="de">${escapeHtml(w)}</span>`).join("")
          : "<span class='hint'>Toca las palabras en orden…</span>";
      };
      renderChosen();
      box.querySelectorAll("#order-chips .chip").forEach(chip => chip.addEventListener("click", () => {
        if (chip.classList.contains("used") || currentAnswered) return;
        chip.classList.add("used");
        chosen.push(ex.shuffled[Number(chip.dataset.i)]);
        renderChosen();
      }));
      $("order-reset").addEventListener("click", () => {
        chosen.length = 0;
        box.querySelectorAll("#order-chips .chip").forEach(c => c.classList.remove("used"));
        renderChosen();
      });
      $("ex-check").addEventListener("click", () => {
        if (currentAnswered) return;
        const ok = normalizeAnswer(chosen.join(" ")) === normalizeAnswer(ex.words.join(" "));
        finishAnswer(ex, ok);
      });
    }
    if (ex.type === "fill" || ex.type === "dictation"){
      const check = () => {
        if (currentAnswered) return;
        const value = $("ex-answer").value;
        const ok = normalizeAnswer(value) === normalizeAnswer(ex.target);
        finishAnswer(ex, ok);
      };
      $("ex-check").addEventListener("click", check);
      $("ex-answer").addEventListener("keydown", e => { if (e.key === "Enter") check(); });
      $("ex-answer").focus();
    }
  }

  function finishAnswer(ex, ok){
    currentAnswered = true;
    const s = stats();
    s.answered++; if (ok) s.correct++;
    const errs = errors();
    if (!ok) errs[ex.id] = ex;
    const result = answerCurrent(session, ok);
    if (result.masteredNow){
      s.mastered++;
      delete errs[ex.id];
    }
    save(LS.stats, s); save(LS.errors, errs);
    renderStats();
    const fb = $("ex-feedback");
    fb.innerHTML = `<div class="feedback ${ok ? "ok" : "bad"}">
      ${ok ? (result.masteredNow ? "✅ ¡Correcto y dominado!" : "✅ ¡Correcto! Una vez más y lo dominas.")
           : `❌ Casi. La respuesta correcta es: <span lang="de">${escapeHtml(ex.type === "order" ? ex.words.join(" ") : ex.target)}</span>. Volverá a salir para repasarlo.`}
      <div class="actions"><button class="primary" id="ex-next" type="button">${result.done ? "Ver resultado" : "Siguiente →"}</button></div>
    </div>`;
    $("ex-next").addEventListener("click", renderExercise);
    $("ex-next").focus();
  }

  /* ---------- Canciones precargadas: tocar una abre su guía ---------- */
  document.querySelectorAll("[data-song-index]").forEach(btn => {
    btn.addEventListener("click", () => {
      const cancion = cancionesPrecargadas[Number(btn.dataset.songIndex)];
      if (!cancion) return;
      $("texto").value = cancion.texto;
      save(LS.text, cancion.texto);
      buildGuide();
    });
  });

  /* ---------- Eventos principales ---------- */
  $("btn-guia").addEventListener("click", buildGuide);
  $("btn-ejemplo").addEventListener("click", () => {
    $("texto").value = ["Ich bin genug.","Ich bin frei.","Ich bin nicht perfekt.",
      "Ich steh wieder auf.","Ich gebe nicht auf.","Ich glaube an mich."].join("\n");
    buildGuide();
  });
  $("btn-borrar").addEventListener("click", () => {
    $("texto").value = ""; save(LS.text, "");
    $("guia-card").classList.add("hidden");
    $("ejercicios-card").classList.add("hidden");
  });
  $("btn-ejercicios").addEventListener("click", () => startExercises(false));
  $("btn-otra-ronda").addEventListener("click", () => startExercises(false));
  $("btn-repaso").addEventListener("click", () => startExercises(true));
  $("btn-volver-guia").addEventListener("click", () =>
    $("guia-card").scrollIntoView({ behavior:"smooth", block:"start" }));
  $("dificultad").addEventListener("change", e => save(LS.difficulty, e.target.value));
  $("texto").addEventListener("input", e => save(LS.text, e.target.value));

  const savedText = load(LS.text, "");
  if (savedText) $("texto").value = savedText;
  const savedDifficulty = load(LS.difficulty, "normal");
  if (["facil","normal","dificil"].includes(savedDifficulty)) $("dificultad").value = savedDifficulty;
  renderStats();
  // Si había un texto guardado, la guía queda preparada sin saltar la página.
  if (savedText) buildGuide({ scroll: false });

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")){
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
}
