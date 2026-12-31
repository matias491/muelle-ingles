'use strict';
/* ---------- Guardado ---------- */
const CLAVE = 'muelle1';
const vacio = () => ({ cartas: {}, dias: {}, charlas: {}, tip: 0, propias: [] });
let S = vacio();
try { S = Object.assign(vacio(), JSON.parse(localStorage.getItem(CLAVE) || '{}')); } catch (e) {}
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch (e) {} };
const dia = (mas = 0) => { const d = new Date(); d.setDate(d.getDate() + mas); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const META = 5; // ejercicios para que el día cuente

const FRASES = SITUACIONES.flatMap(s => s.frases.map((f, i) => ({ id: s.id + i, sit: s, quien: f[0], en: f[1], es: f[2] })));
const porId = Object.fromEntries(FRASES.map(f => [f.id, f]));
// Frases que salieron de las correcciones de Conversar: se repasan como las demás.
const MIA = { id: 'mia', nombre: 'De tus conversaciones' }, MIAS = new Map();
const TOTAL = FRASES.length;
function sumarPropias() {
  FRASES.length = TOTAL;
  if (!Array.isArray(S.propias)) S.propias = [];
  S.propias.forEach(p => { const f = { id: p.id, sit: MIA, quien: 'y', en: p.en, es: p.es }; FRASES.push(f); porId[f.id] = f; if (!S.cartas[f.id]) S.cartas[f.id] = { n: 0, v: p.v }; });
}
function guardarPropia(c) {
  const en = c.mejor.trim(); if (!en || !c.mejor_es || en.split(/\s+/).length > 14 || FRASES.some(f => limpio(f.en) === limpio(en))) return false;
  const id = 'mia' + Date.now().toString(36) + S.propias.length;
  S.propias.push({ id, en: en.replace(/\s+/g, ' '), es: c.mejor_es, v: dia(1) });
  while (S.propias.length > 80) { const v = S.propias.shift(); delete S.cartas[v.id]; }
  sumarPropias(); guardar(); return true;
}
sumarPropias();
(async () => { try { const k = await caches.open('muelle-mias'); for (const q of await k.keys()) MIAS.set(decodeURIComponent(q.url.split('mia/')[1]), await (await k.match(q)).blob()); } catch (e) {} })();
const PASOS = [1, 1, 3, 7, 14, 30]; // días hasta volver a verla, según cuánto la sabe
const SABIDA = 3;
const sabe = id => (S.cartas[id] || { n: 0 }).n >= SABIDA;
const vencidas = () => FRASES.filter(f => S.cartas[f.id] && S.cartas[f.id].v <= dia()).sort((a, b) => S.cartas[a.id].v < S.cartas[b.id].v ? -1 : 1);

function anotar(id, nota) { // nota: 0 mal, 1 con dudas, 2 bien
  const c = S.cartas[id], n = c ? c.n : 0;
  if (nota === 0) S.cartas[id] = { n: Math.max(0, n - 2), v: dia(1) };
  else if (!c || c.v <= dia()) { const m = nota === 2 ? Math.min(5, n + 1) : n; S.cartas[id] = { n: m, v: dia(nota === 2 ? PASOS[m] : 1) }; }
  guardar();
}
function sumarEjercicio() { S.dias[dia()] = (S.dias[dia()] || 0) + 1; guardar(); }
function racha() { let n = 0, i = (S.dias[dia()] || 0) >= META ? 0 : -1; while ((S.dias[dia(i)] || 0) >= META) { n++; i--; } return n; }

/* ---------- Utilidades ---------- */
const $app = document.getElementById('app'), $nav = document.getElementById('nav');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mezclar = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PARLANTE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';

const A = '#0b3b86', Y = '#ffc917', W = '#fff';
const r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
// Banderas náuticas en versión azul y oro.
const BANDERAS = {
  W: r(0, 0, 60, 60, A) + r(12, 12, 36, 36, W) + r(22, 22, 16, 16, Y), K: r(0, 0, 30, 60, Y) + r(30, 0, 30, 60, A),
  P: r(0, 0, 60, 60, A) + r(20, 20, 20, 20, W), H: r(0, 0, 60, 60, A) + r(0, 20, 60, 20, Y),
  C: r(0, 0, 60, 60, A) + r(0, 12, 60, 36, W) + r(0, 24, 60, 12, Y), U: r(0, 0, 60, 60, Y) + r(0, 0, 30, 30, A) + r(30, 30, 30, 30, A),
  S: r(0, 0, 60, 60, Y) + r(20, 20, 20, 20, A), G: r(0, 0, 60, 60, Y) + r(10, 0, 10, 60, A) + r(30, 0, 10, 60, A) + r(50, 0, 10, 60, A),
  D: r(0, 0, 60, 60, Y) + r(0, 15, 60, 30, A), B: `${r(0, 0, 60, 60, Y)}<path d="M0 60 60 0V60z" fill="${A}"/>`, E: r(0, 0, 60, 30, A) + r(0, 30, 60, 30, Y),
  V: r(0, 0, 60, 60, A) + `<path d="M0 0 60 60M60 0 0 60" stroke="${Y}" stroke-width="13"/>`,
};
const cuantas = s => FRASES.filter(f => f.sit === s && sabe(f.id)).length;
const bandera = (s, parte = 1) => `<span class="ban"><svg viewBox="0 0 60 60" aria-hidden="true">${BANDERAS[s.bandera]}</svg><span class="velo" style="height:${Math.round((1 - parte) * 100)}%"></span></span>`;

/* ---------- Voces grabadas ----------
   Suenan aunque el iPhone esté en modo silencio (la voz automática no).
   Un solo archivo, que se baja una vez y queda guardado para usar sin señal. */
const VOCES = 'voces-1.bin';
let grabadas = null, bajando = null;
function cargarVoces() {
  if (grabadas || bajando) return;
  bajando = (async () => {
    const c = window.caches ? await caches.open('muelle-voces').catch(() => null) : null;
    let res = c && await c.match(VOCES);
    if (!res) {
      res = await fetch(VOCES); if (!res.ok) throw new Error(res.status);
      if (c) { await c.put(VOCES, res.clone()).catch(() => {}); for (const k of await c.keys()) if (!k.url.endsWith(VOCES)) c.delete(k); }
    }
    const b = await res.arrayBuffer(), n = new DataView(b).getUint32(0, true);
    grabadas = { b, base: 4 + n, idx: JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))) };
  })().catch(() => {}).finally(() => { bajando = null; });
}
cargarVoces(); window.addEventListener('online', cargarVoces);
const rep = new Audio(); let repUrl = null;
function tocarBlob(blob, lento, siFalla) {
  if (repUrl) URL.revokeObjectURL(repUrl);
  repUrl = URL.createObjectURL(blob);
  rep.src = repUrl; rep.preservesPitch = true;
  rep.defaultPlaybackRate = rep.playbackRate = lento ? .7 : 1;
  rep.play().catch(e => { if (siFalla && e.name === 'NotSupportedError') siFalla(); });
}
function tocar(texto, turista, lento) {
  if (MIAS.has(texto)) { tocarBlob(MIAS.get(texto), lento); return true; }
  const p = grabadas && (grabadas.idx[(turista ? 't' : 'm') + texto] || grabadas.idx[(turista ? 'm' : 't') + texto]);
  if (!p) return false;
  tocarBlob(new Blob([new Uint8Array(grabadas.b, grabadas.base + p[0], p[1])], { type: 'audio/mpeg' }), lento, () => decirAuto(texto, turista, lento));
  return true;
}

/* ---------- Voz automática (de respaldo, mientras bajan las grabadas) ---------- */
let voces = [];
const leerVoces = () => { if (window.speechSynthesis) voces = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); };
leerVoces(); if (window.speechSynthesis) speechSynthesis.onvoiceschanged = leerVoces;
const BUENAS = /samantha|daniel|karen|moira|tessa|rishi|ava|allison|zoe|evan|nathan|joelle|serena|jamie|google|microsoft/i;
function voz(texto, turista) {
  let v = voces.filter(x => BUENAS.test(x.name)); if (!v.length) v = voces;
  if (!v.length) return null;
  // La respuesta modelo va siempre con la misma voz; los turistas, con acentos variados.
  if (!turista) return v.find(x => /en[-_]US/i.test(x.lang)) || v[0];
  let h = 0; for (const c of texto) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return v[h % v.length];
}
// La primera vez que suena algo en cada apertura, recuerda el modo silencio del iPhone.
let avisado = false;
function avisar(t) {
  const a = document.createElement('div');
  a.id = 'aviso'; a.setAttribute('role', 'status'); a.textContent = t;
  document.body.appendChild(a); setTimeout(() => a.remove(), 6000);
}
function decir(texto, turista, lento) {
  callar();
  if (!tocar(texto, turista, lento)) { cargarVoces(); decirAuto(texto, turista, lento); }
}
function decirAuto(texto, turista, lento) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(texto), v = voz(texto, turista);
  if (v) u.voice = v; u.lang = v ? v.lang : 'en-US'; u.rate = lento ? .6 : .95;
  speechSynthesis.speak(u);
  if (!avisado) { avisado = true; avisar('Todavía se están bajando las voces. Si no escuchás, sacá el modo silencio por ahora.'); }
}
const callar = () => { rep.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); };
const botonesAudio = (t, tur) => `<div class="audio"><button data-decir="${esc(t)}" data-tur="${tur ? 1 : ''}">Escuchar</button><button data-decir="${esc(t)}" data-tur="${tur ? 1 : ''}" data-lento="1">Más lento</button></div>`;

/* ---------- Grabarse ---------- */
let rec = null, recUrl = null, recTurno = 0;
function soltarGrabacion() { recTurno++; if (rec && rec.state !== 'inactive') rec.stop(); rec = null; if (recUrl) URL.revokeObjectURL(recUrl); recUrl = null; }
async function grabar(btn) {
  if (rec && rec.state === 'recording') { rec.stop(); return; }
  callar();
  const turno = recTurno;
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    if (turno !== recTurno) { st.getTracks().forEach(t => t.stop()); return; }
    const partes = [], m = rec = new MediaRecorder(st);
    m.ondataavailable = e => partes.push(e.data);
    m.onstop = () => {
      st.getTracks().forEach(t => t.stop());
      if (turno !== recTurno) return;
      if (recUrl) URL.revokeObjectURL(recUrl);
      recUrl = URL.createObjectURL(new Blob(partes, { type: m.mimeType }));
      btn.textContent = 'Grabar de nuevo';
      const o = document.getElementById('oirme'); if (o) o.hidden = false;
    };
    m.start(); btn.textContent = 'Parar';
  } catch (e) { btn.textContent = 'Sin micrófono'; btn.disabled = true; }
}

const botonesMic = () => navigator.mediaDevices && window.MediaRecorder ? '<div class="audio"><button data-act="grabar">Grabarme</button><button data-act="oirme" id="oirme" hidden>Oírme</button></div>' : '';

/* ---------- Pantallas ---------- */
let pantalla = 'hoy', detalle = null, busca = '';
const SECCIONES = [['hoy', 'Hoy'], ['frases', 'Frases'], ['charlas', 'Charlas'], ['avance', 'Avance']];
function pintar() {
  ses = null; callar(); soltarGrabacion();
  $app.className = ''; $nav.hidden = false;
  $nav.innerHTML = SECCIONES.map(([k, n]) => `<button data-ir="${k}"${k === pantalla ? ' aria-current="page"' : ''}>${n}</button>`).join('');
  $app.innerHTML = ({ hoy: pHoy, frases: pFrases, charlas: pCharlas, avance: pAvance })[pantalla]();
  window.scrollTo(0, 0);
}
// Cambia a la medianoche del teléfono; todos los días toca la siguiente de la lista.
function fraseDelDia() { const d = new Date(), n = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5) - 20814; return FRASES_DIA[((n % FRASES_DIA.length) + FRASES_DIA.length) % FRASES_DIA.length]; }
function pHoy() {
  const fd = fraseDelDia();
  const v = vencidas().length, hechos = S.dias[dia()] || 0, rc = racha(), nuevo = !Object.keys(S.cartas).length;
  const titulo = nuevo ? 'Inglés para recibir turistas' : hechos >= META ? 'Hoy ya practicaste' : 'Tu práctica de hoy';
  const texto = nuevo ? 'Escuchás a turistas, armás la respuesta y la decís en voz alta. Son unos diez minutos por día.'
    : v ? (v === 1 ? 'Tenés 1 frase para repasar' : `Tenés ${v} frases para repasar`) + ' y algunas nuevas.' : 'Estás al día con el repaso. Hay frases nuevas y una charla.';
  const instalada = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  return `<section class="diaria" aria-label="Frase del día"><p class="rot">Frase del día</p><p class="fr" lang="en">${esc(fd[0])}</p><div class="pd"><div><p class="tr">${esc(fd[1])}</p><p class="cl">${esc(fd[2])}</p></div><button class="parl" data-decir="${esc(fd[0])}" data-tur="" aria-label="Escuchar la frase del día">${PARLANTE}</button></div></section>
  <h1>${titulo}</h1><p class="suave" style="margin-top:8px">${texto}</p>
  <div class="soga">${SITUACIONES.map(s => `<button data-sit="${s.id}" aria-label="${esc(s.nombre)}: ${cuantas(s)} de ${s.frases.length} aprendidas">${bandera(s, cuantas(s) / s.frases.length)}</button>`).join('')}</div>
  <button class="btn" data-act="empezar">${hechos >= META ? 'Seguir practicando' : 'Empezar'}</button>
  <p class="suave chico" style="margin-top:16px">${rc > 1 ? `Llevás ${rc} días seguidos. ` : ''}Cada bandera es una situación con turistas y toma color a medida que la aprendés.</p>
  ${instalada ? '' : `<h2>Instalala en el iPhone</h2><p class="suave">Abrila en Safari, tocá Compartir y elegí “Agregar a inicio”. Usala siempre desde ese ícono: ahí se guarda tu avance.</p>`}`;
}
const filaFrase = f => `<li><div class="fila"><div class="txt"><b lang="en">${esc(f.en)}</b><span class="suave">${esc(f.es)}</span>${f.quien === 't' ? '<br><span class="quien">Lo dice el turista</span>' : ''}</div><button class="parl" data-decir="${esc(f.en)}" data-tur="${f.quien === 't' ? 1 : ''}" aria-label="Escuchar">${PARLANTE}</button></div></li>`;
const limpio = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
function resultados() {
  const q = limpio(busca).split(/\s+/).filter(Boolean);
  if (!q.length) return `<ul class="lista" style="margin-top:20px">${SITUACIONES.map(s => `<li><button class="fila" data-sit="${s.id}">${bandera(s)}<span class="txt"><b>${esc(s.nombre)}</b></span><span class="der">${cuantas(s)} de ${s.frases.length}</span></button></li>`).join('')}</ul>${S.propias.length ? `<h2>De tus conversaciones</h2><ul class="lista">${FRASES.filter(f => f.sit === MIA).reverse().map(filaFrase).join('')}</ul>` : ''}`;
  const l = FRASES.filter(f => { const t = limpio(f.en + ' ' + f.es + ' ' + f.sit.nombre); return q.every(p => t.includes(p)); });
  return l.length ? `<ul class="lista" style="margin-top:20px">${l.map(filaFrase).join('')}</ul>` : '<p class="suave" style="margin-top:20px">No hay frases con eso. Probá con una sola palabra, como “barco” o “cuenta”.</p>';
}
function pFrases() {
  if (detalle) {
    const s = SITUACIONES.find(x => x.id === detalle);
    return `<button class="link" data-act="volver">Todas las situaciones</button><h1>${esc(s.nombre)}</h1><button class="btn" style="margin:20px 0" data-practicar="${s.id}">Practicar estas frases</button><ul class="lista">${s.frases.map((_, i) => filaFrase(porId[s.id + i])).join('')}</ul>`;
  }
  return `<h1>Frases</h1><p class="suave" style="margin-top:8px">¿Tenés un turista adelante? Buscá en español o en inglés y hacé sonar la frase.</p><input type="search" id="busca" placeholder="Buscar: vuelto, barco, cuenta…" aria-label="Buscar frases" value="${esc(busca)}" autocomplete="off"><div id="res">${resultados()}</div>`;
}
function pCharlas() {
  return `<h1>Charlas</h1>${listaEscenas()}${SERVIDOR ? '<h2>Charlas guiadas</h2>' : ''}<p class="suave" style="margin-top:8px">El turista habla y vos elegís qué contestar. Primero escuchá; el texto pedilo solo si hace falta.</p><ul class="lista" style="margin-top:24px">${CHARLAS.map(c => `<li><button class="fila" data-charla="${c.id}"><span class="txt"><b>${esc(c.titulo)}</b><span class="suave chico">${esc(c.lugar)}</span></span><span class="der">${S.charlas[c.id] === undefined ? 'Nueva' : `${S.charlas[c.id]} de ${c.turnos.length}`}</span></button></li>`).join('')}</ul>`;
}
function pAvance() {
  const sem = [-6, -5, -4, -3, -2, -1, 0].map(i => { const d = new Date(); d.setDate(d.getDate() + i); const si = (S.dias[dia(i)] || 0) >= META; return `<div aria-label="${dia(i)}: ${si ? 'practicaste' : 'sin práctica'}"><i class="${si ? 'si' : ''}"></i>${'DLMMJVS'[d.getDay()]}</div>`; }).join('');
  return `<h1>Tu avance</h1><div class="datos"><div><b>${racha()}</b><span class="suave chico">${racha() === 1 ? 'día seguido' : 'días seguidos'}</span></div><div><b>${FRASES.filter(f => f.sit !== MIA && sabe(f.id)).length}</b><span class="suave chico">aprendidas de ${TOTAL}</span></div><div><b>${Object.keys(S.charlas).length}</b><span class="suave chico">charlas de ${CHARLAS.length}</span></div></div>
  <h2>Últimos siete días</h2><div class="semana">${sem}</div>
  <h2>Errores típicos</h2><ul class="lista">${NATURAL.map(n => `<li style="padding:14px 0"><b lang="en">${esc(n[1])}</b><br><span class="suave">En vez de <s lang="en">${esc(n[0])}</s></span><br><span class="chico">${esc(n[2])}</span></li>`).join('')}</ul>
  <h2>Copia de seguridad</h2><p class="suave">El avance se guarda solo en este teléfono. Si cambiás de celular, copiá este código y pegalo en el nuevo.</p>
  <textarea id="cod" rows="2" aria-label="Código de tu avance" placeholder="Pegá acá tu código" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
  <div style="display:grid;gap:10px;margin-top:10px"><button class="btn claro" data-act="copiar">Copiar mi código</button><button class="btn claro" data-act="restaurar">Recuperar desde el código</button></div><p id="codmsg" class="chico" role="status" style="margin-top:10px"></p>
  <h2>Voces</h2><p class="suave chico">Generadas con Piper a partir de LJ Speech (dominio público) y de CSTR VCTK Corpus, Universidad de Edimburgo (<a href="https://creativecommons.org/licenses/by/4.0/deed.es" style="color:inherit">CC BY 4.0</a>).</p>`;
}

/* ---------- Sesión ---------- */
let ses = null;
const pasoDe = f => {
  if (f.quien === 't') return { k: 'oir', f };
  const n = (S.cartas[f.id] || { n: 0 }).n;
  return { k: n < 1 ? 'armar' : 'hablar', f };
};
function sesionDiaria() {
  const rep = vencidas().slice(0, 10).map(pasoDe);
  const nuevas = FRASES.filter(f => !S.cartas[f.id]).slice(0, rep.length >= 8 ? 3 : 5);
  const pasos = rep.slice();
  nuevas.forEach(f => pasos.push({ k: 'nueva', f }));
  mezclar(nuevas).forEach(f => pasos.push(pasoDe(f)));
  for (let i = 0; i < 2; i++) pasos.push({ k: 'natural', n: (S.tip + i) % NATURAL.length });
  S.tip = (S.tip + 2) % NATURAL.length; guardar();
  const orden = CHARLAS.slice().sort((a, b) => (S.charlas[a.id] ?? -1) - (S.charlas[b.id] ?? -1));
  arrancar(pasos.concat(pasosCharla(orden[0])));
}
const pasosCharla = c => { const pts = { ok: 0 }; return c.turnos.map((t, i) => ({ k: 'charla', c, i, t, pts, ops: mezclar(t.o) })); };
function arrancar(pasos) { ses = { pasos, i: 0, bien: 0, total: 0, volver: pantalla }; paso(); }
function paso() {
  callar(); soltarGrabacion();
  $nav.hidden = true; $app.className = 'sesion';
  const p = ses.pasos[ses.i];
  if (!p) return final();
  const [cuerpo, pie] = ({ nueva: eNueva, oir: eOir, armar: eArmar, hablar: eHablar, natural: eNatural, charla: eCharla })[p.k](p);
  $app.innerHTML = `<div class="cab"><button data-act="salir" aria-label="Salir de la práctica">×</button><div class="barra" role="progressbar" aria-label="Avance de la práctica" aria-valuemin="0" aria-valuemax="${ses.pasos.length}" aria-valuenow="${ses.i}"><i style="width:${ses.i / ses.pasos.length * 100}%"></i></div></div><div class="cuerpo">${cuerpo}</div><div class="pie" id="pie" aria-live="polite">${pie}</div>`;
  window.scrollTo(0, 0);
  if (p.k === 'armar') pintarFichas(p);
  if (p.k === 'nueva') decir(p.f.en, p.f.quien === 't');
  if (p.k === 'oir') decir(p.f.en, true);
  if (p.k === 'charla') decir(p.t.t, true);
}
const SEGUIR = '<button class="btn" data-act="seguir">Seguir</button>';
function eNueva({ f }) {
  return [`<p class="consigna">${esc(f.sit.nombre)}. ${f.quien === 't' ? 'Esto te lo va a decir el turista:' : 'Esto lo decís vos:'}</p><p class="grande" lang="en">${esc(f.en)}</p><p style="margin-top:10px;font-size:19px">${esc(f.es)}</p>${botonesAudio(f.en, f.quien === 't')}<p class="suave">${f.quien === 't' ? 'Escuchala un par de veces hasta reconocerla.' : 'Repetila en voz alta. Si querés, grabate y compará.'}</p>${f.quien === 't' ? '' : botonesMic()}`, SEGUIR];
}
function eOir(p) {
  const f = p.f, otras = mezclar(FRASES.filter(x => x.sit === f.sit && x !== f)).slice(0, 2);
  p.ops = mezclar([f, ...otras]);
  return [`<p class="consigna">${esc(f.sit.nombre)}</p><p class="grande">¿Qué te dijo el turista?</p>${botonesAudio(f.en, true)}<div class="ops">${p.ops.map((o, i) => `<button class="op" data-op="${i}">${esc(o.es)}</button>`).join('')}</div>`, ''];
}
function eArmar(p) {
  const pal = p.f.en.split(' ');
  p.fichas = mezclar(pal.map((w, i) => ({ w, i }))); p.puestas = [];
  if (pal.length > 1) while (p.fichas.every((x, i) => x.w === pal[i])) p.fichas = mezclar(p.fichas);
  return [`<p class="consigna">Armá la frase en inglés</p><p class="grande">${esc(p.f.es)}</p><div class="renglon" id="reng" aria-label="Tu frase"></div><div class="fichas" id="fich"></div>`, '<button class="btn" id="ver" data-act="corregir" disabled>Corregir</button>'];
}
function pintarFichas(p) {
  document.getElementById('reng').innerHTML = p.puestas.map((x, i) => `<button class="ficha" lang="en" data-sacar="${i}">${esc(p.fichas[x].w)}</button>`).join('');
  document.getElementById('fich').innerHTML = p.fichas.map((x, i) => `<button class="ficha${p.puestas.includes(i) ? ' usada' : ''}" lang="en" data-poner="${i}">${esc(x.w)}</button>`).join('');
  const v = document.getElementById('ver'); if (v) v.disabled = p.puestas.length !== p.fichas.length;
}
function eHablar({ f }) {
  return [`<p class="consigna">${esc(f.sit.nombre)}. Decilo en inglés, en voz alta:</p><p class="grande">${esc(f.es)}</p>${botonesMic()}<div id="sol"></div>`, '<button class="btn" data-act="revelar">Ver cómo se dice</button>'];
}
function eNatural(p) {
  const n = NATURAL[p.n]; p.ops = mezclar([n[0], n[1]]);
  return [`<p class="consigna">Errores típicos</p><p class="grande">¿Cuál suena mejor en inglés?</p><div class="ops">${p.ops.map((o, i) => `<button class="op" lang="en" data-op="${i}">${esc(o)}</button>`).join('')}</div>`, ''];
}
function eCharla(p) {
  return [`<p class="consigna">${esc(p.c.titulo)}${/[?!]$/.test(p.c.titulo) ? "" : "."} ${p.i ? '' : esc(p.c.lugar)}</p><div class="globo" id="globo">El turista te está hablando…</div>${botonesAudio(p.t.t, true)}<button class="link" data-act="texto">Leer lo que dijo</button><p style="margin-top:14px;font-weight:700">¿Qué le contestás?</p><div class="ops" style="margin-top:10px">${p.ops.map((o, i) => `<button class="op" lang="en" data-op="${i}">${esc(o[0])}</button>`).join('')}</div>`, ''];
}
function devolver(ok, titulo, texto) {
  document.getElementById('pie').innerHTML = `<div class="dev${ok ? ' ok' : ''}"><b class="tit">${titulo}</b>${texto}</div>${SEGUIR}`;
  document.getElementById('pie').scrollIntoView({ block: 'end', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
}
function calificar(p, nota) {
  sumarEjercicio();
  if (!p.repetida) { ses.total++; if (nota === 2) ses.bien++; if (p.f) anotar(p.f.id, nota); }
  // Lo que salió mal vuelve una vez más antes de la charla final.
  if (nota === 0 && p.f && !p.repetida) {
    let j = ses.pasos.findIndex((x, i) => i > ses.i && x.k === 'charla'); if (j < 0) j = ses.pasos.length;
    ses.pasos.splice(j, 0, { k: p.k, f: p.f, repetida: true });
  }
}
function elegir(i, btn) {
  const p = ses.pasos[ses.i]; if (p.hecho) return; p.hecho = true;
  const o = p.ops[i];
  const buena = p.k === 'oir' ? p.ops.indexOf(p.f) : p.k === 'natural' ? p.ops.indexOf(NATURAL[p.n][1]) : p.ops.indexOf(p.t.o[0]);
  const ok = i === buena, bts = $app.querySelectorAll('.op');
  bts[buena].classList.add('ok'); if (!ok) btn.classList.add('no');
  bts.forEach(b => b.disabled = true);
  if (p.k === 'charla' && ok) p.pts.ok++;
  calificar(p, ok ? 2 : 0);
  if (p.k === 'oir') devolver(ok, ok ? 'Bien' : 'Dijo otra cosa', `<b lang="en">${esc(p.f.en)}</b>${esc(p.f.es)}`);
  else if (p.k === 'natural') { decir(NATURAL[p.n][1]); devolver(ok, ok ? 'Bien' : 'Esa es la que nos sale a todos', esc(NATURAL[p.n][2])); }
  else {
    mostrarTexto(p); decir(p.t.o[0][0]);
    devolver(ok, ok ? 'Muy buena respuesta' : 'Hay una mejor', `${esc(o[1])}<span style="display:block;margin-top:8px">Ahora decila en voz alta: <b lang="en">${esc(p.t.o[0][0])}</b></span>`);
    if (p.i === p.c.turnos.length - 1) { S.charlas[p.c.id] = Math.max(S.charlas[p.c.id] || 0, p.pts.ok); guardar(); }
  }
}
function mostrarTexto(p) {
  document.getElementById('globo').innerHTML = `<span lang="en">${esc(p.t.t)}</span><span class="suave" style="display:block;font-size:16px;font-weight:500;margin-top:6px">${esc(p.t.es)}</span>`;
  const l = $app.querySelector('[data-act=texto]'); if (l) l.remove();
}
function final() {
  const { bien, total } = ses, rc = racha();
  $app.innerHTML = `<div class="cuerpo" style="padding-top:12vh"><h1>¡Dale, Bo! Listo por hoy</h1><p style="margin-top:12px;font-size:19px">${total ? `Te salieron bien ${bien} de ${total}.` : ''} ${bien < total ? 'Lo que costó vuelve mañana.' : ''}</p><p class="suave" style="margin-top:8px">${rc > 1 ? `Llevás ${rc} días seguidos.` : 'Volvé mañana: diez minutos por día rinden más que una hora por semana.'}</p></div><div class="pie"><button class="btn" data-act="salir">Terminar</button></div>`;
}

/* ---------- Eventos ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = b.dataset, p = ses && ses.pasos[ses.i];
  if (d.decir !== undefined) return decir(d.decir, !!d.tur, !!d.lento);
  if (d.ir) { pantalla = d.ir; detalle = null; busca = ''; return pintar(); }
  if (d.sit) { pantalla = 'frases'; detalle = d.sit; return pintar(); }
  if (d.practicar) return arrancar(mezclar(FRASES.filter(f => f.sit.id === d.practicar)).map(pasoDe));
  if (d.charla) return arrancar(pasosCharla(CHARLAS.find(c => c.id === d.charla)));
  if (d.op !== undefined) return elegir(+d.op, b);
  if (d.poner !== undefined) { if (!p.hecho && !p.puestas.includes(+d.poner)) { p.puestas.push(+d.poner); pintarFichas(p); } return; }
  if (d.sacar !== undefined) { if (!p.hecho) { p.puestas.splice(+d.sacar, 1); pintarFichas(p); } return; }
  switch (d.act) {
    case 'empezar': return sesionDiaria();
    case 'volver': detalle = null; return pintar();
    case 'salir': pantalla = ses.volver; return pintar();
    case 'seguir': ses.i++; paso(); return;
    case 'texto': return mostrarTexto(p);
    case 'grabar': return grabar(b);
    case 'oirme': if (recUrl) { callar(); new Audio(recUrl).play(); } return;
    case 'corregir': {
      if (p.hecho) return; p.hecho = true;
      const ok = p.puestas.map(i => p.fichas[i].w).join(' ') === p.f.en;
      calificar(p, ok ? 2 : 0); decir(p.f.en);
      return devolver(ok, ok ? 'Bien. Ahora decila en voz alta' : 'Casi. Se dice así', `<b lang="en">${esc(p.f.en)}</b>${botonesMic()}`);
    }
    case 'revelar':
      document.getElementById('sol').innerHTML = `<p class="grande" lang="en" style="margin-top:22px;color:var(--azul)">${esc(p.f.en)}</p>${botonesAudio(p.f.en)}`;
      document.getElementById('pie').innerHTML = '<p style="font-weight:700">¿Cómo te salió?</p><div class="tres"><button class="btn claro" data-nota="0">No me salió</button><button class="btn claro" data-nota="1">Con dudas</button><button class="btn" data-nota="2">Me salió</button></div>';
      if (!(rec && rec.state === 'recording')) decir(p.f.en);
      return;
    case 'copiar': {
      const t = document.getElementById('cod'), m = document.getElementById('codmsg');
      t.value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); t.select();
      const bien = () => m.textContent = 'Código copiado. Mandátelo por WhatsApp o guardalo en Notas.', mal = () => m.textContent = 'Copiá a mano el código del recuadro.';
      return navigator.clipboard ? navigator.clipboard.writeText(t.value).then(bien, mal) : mal();
    }
    case 'restaurar': {
      const m = document.getElementById('codmsg');
      try {
        const n = JSON.parse(decodeURIComponent(escape(atob(document.getElementById('cod').value.trim()))));
        if (!n || typeof n.cartas !== 'object' || typeof n.dias !== 'object') throw 0;
        if (!confirm('Esto reemplaza el avance de este teléfono. ¿Seguimos?')) return;
        S = Object.assign(vacio(), n); sumarPropias(); guardar(); pintar();
      } catch (x) { m.textContent = 'Ese código no sirve. Fijate de pegarlo completo.'; }
      return;
    }
  }
  if (d.nota !== undefined && !p.hecho) { p.hecho = true; calificar(p, +d.nota); ses.i++; paso(); }
});
document.addEventListener('input', e => { if (e.target.id === 'busca') { busca = e.target.value; document.getElementById('res').innerHTML = resultados(); } });
document.addEventListener('visibilitychange', () => { if (document.hidden) callar(); else if (!ses && pantalla === 'hoy') pintar(); });

pintar();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
