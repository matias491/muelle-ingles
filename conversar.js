'use strict';
/* ---------- Conversar: charla hablada con un turista hecho con IA ----------
   La clave de la IA vive en el servidor, nunca acá. Sin SERVIDOR, la sección no se muestra. */
/* Mientras se prueba, la sección aparece solo entrando con ?probar al final del link. */
const SERVIDOR = location.hostname === 'localhost' ? 'http://localhost:8771'
  : /[?&]probar\b/.test(location.search) ? 'https://muelle-servidor-production.up.railway.app' : '';
const ESCENAS = [
  ['libre', 'Charla libre', 'Megan quiere charlar de lo que sea'],
  ['llegada', 'Recién bajan del barco', 'Tom no sabe por dónde empezar'],
  ['barco', 'Perdieron el barco', 'Ryan tiene que volver hoy al hotel'],
  ['comida', 'Dónde comer', 'Emily tiene hambre y una alergia'],
  ['queja', 'Un huésped molesto', 'El señor Harris tiene un problema con su reserva'],
  ['emergencia', 'Una emergencia', 'A la amiga de Anna le picó algo'],
  ['entreno', 'Entrenamiento y ayuno', 'Jack quiere saber tu rutina'],
  ['futbol', 'Fútbol y Boca', 'Sean pregunta por la Bombonera'],
];
const MAX_GRAB = 40; // segundos por turno
let conv = null, micro = null, reloj = null;
const leerCodigo = () => { try { return localStorage.getItem('muelle-codigo') || ''; } catch (e) { return ''; } };
const ponerCodigo = c => { try { c ? localStorage.setItem('muelle-codigo', c) : localStorage.removeItem('muelle-codigo'); } catch (e) {} };

class Falla extends Error { constructor(m, n) { super(m); this.n = n; } }
async function pedir(ruta, datos, seg = 75) {
  const corte = new AbortController(), t = setTimeout(() => corte.abort(), seg * 1000);
  const op = { method: 'POST', headers: { 'X-Codigo': encodeURIComponent(leerCodigo()) }, signal: corte.signal };
  if (datos instanceof FormData) op.body = datos; else { op.headers['Content-Type'] = 'application/json'; op.body = JSON.stringify(datos || {}); }
  let r, j;
  try { r = await fetch(SERVIDOR + ruta, op); j = await r.json(); }
  catch (e) { throw new Falla(navigator.onLine === false ? 'Para conversar necesitás internet.' : 'No hubo respuesta. Fijate la señal y probá de nuevo.', 0); }
  finally { clearTimeout(t); }
  if (!r.ok) throw new Falla(typeof j.detail === 'string' ? j.detail : 'Algo falló. Probá de nuevo.', r.status);
  return j;
}
// El servidor se duerme cuando nadie lo usa; esto lo despierta y espera a que esté listo.
async function despertar() {
  for (let i = 0; i < 40; i++) {
    try { const j = await (await fetch(SERVIDOR + '/salud', { cache: 'no-store' })).json(); if (j.listo) return; } catch (e) { if (navigator.onLine === false) break; }
    await new Promise(ok => setTimeout(ok, 2000));
  }
  throw new Falla('No se pudo conectar. Para conversar necesitás internet.', 0);
}

/* Audio que llega del servidor. Usa el mismo reproductor que las voces grabadas (suena en modo silencio). */
const aBlob = b => new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))], { type: 'audio/mpeg' });
const MUDO = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
// El iPhone solo deja sonar después de un toque: se habilita el reproductor en ese momento.
const habilitar = () => { rep.src = MUDO; rep.play().catch(() => {}); };
const sonar = (m, lento) => { callar(); tocarBlob(m.audio, lento); };

/* ---------- Pantallas ---------- */
const listaEscenas = () => !SERVIDOR ? '' : `<h2>Conversar</h2><p class="suave">Hablás en inglés con un turista. Te contesta y te corrige. Necesita internet.</p><ul class="lista" style="margin-top:16px">${ESCENAS.map(e => `<li><button class="fila" data-conv="abrir" data-e="${e[0]}"><span class="txt"><b>${e[1]}</b><span class="suave chico">${e[2]}</span></span></button></li>`).join('')}</ul>`;
function marco(cuerpo, pie) {
  $nav.hidden = true; $app.className = 'sesion charla';
  $app.innerHTML = `<div class="cab"><button data-conv="cerrar" aria-label="Terminar la charla">×</button><b>${esc(conv.nombre)}</b></div><div class="cuerpo" id="hilo">${cuerpo}</div><div class="pie" id="pie" aria-live="polite">${pie}</div>`;
}
function pedirCodigo(msg) {
  marco(`<h1>Tu código</h1><p style="margin:12px 0 0">Escribí el código que te pasaron. Se pide una sola vez.</p><input id="codigo" type="text" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" aria-label="Código"><p class="chico" role="alert" style="margin-top:10px;color:var(--mal)">${esc(msg || '')}</p><p class="suave chico" style="margin-top:18px">Lo que decís lo procesa una inteligencia artificial para contestarte. La grabación no se guarda.</p>`, '<button class="btn" data-conv="codigo">Entrar</button>');
}
async function abrir(id) {
  const e = ESCENAS.find(x => x[0] === id), c = conv = { id, nombre: e[1], m: [], fase: 'espera', errores: [], turnos: 0 };
  callar(); habilitar();
  if (!leerCodigo()) return pedirCodigo();
  marco('<p class="suave" id="conectando">Llamando al turista…</p>', '');
  const t = setTimeout(() => { const p = document.getElementById('conectando'); if (conv === c && p) p.textContent = 'Llamando al turista… La primera vez del día puede tardar cerca de un minuto.'; }, 5000);
  try {
    await despertar(); if (conv !== c) return;
    const r = await pedir('/empezar', { escena: id }); if (conv !== c) return;
    c.m.push({ quien: 't', texto: r.texto, es: r.es, ayuda: r.ayuda, audio: aBlob(r.audio) });
    c.fase = 'quieto'; dibujar(); sonar(c.m[0]);
  } catch (x) {
    if (conv !== c) return;
    if (x.n === 401) { ponerCodigo(''); return pedirCodigo(x.message); }
    marco(`<p>${esc(x.message)}</p>`, '<button class="btn" data-conv="otra">Probar de nuevo</button>');
  } finally { clearTimeout(t); }
}
const correccion = c => `<div class="corr"><span class="suave">Dijiste <s lang="en">${esc(c.dijo)}</s></span><div class="fila2"><b lang="en">${esc(c.mejor)}</b><button class="parl" data-conv="mejor" data-t="${esc(c.mejor)}" aria-label="Escuchar cómo se dice">${PARLANTE}</button></div><span>${esc(c.porque)}</span></div>`;
function burbuja(m, i) {
  if (m.quien === 't') return `<div class="globo turi"><span lang="en">${esc(m.texto)}</span>${m.ver ? `<span class="tradu">${esc(m.es)}</span>` : ''}<div class="mini"><button data-conv="oir" data-i="${i}">Escuchar</button><button data-conv="oir" data-i="${i}" data-l="1">Más lento</button>${m.ver ? '' : `<button data-conv="traducir" data-i="${i}">Traducir</button>`}</div></div>`;
  return `<div class="globo yo"><span lang="en">${esc(m.texto)}</span></div>${m.entendi === false ? '<p class="nota">No se entendió bien. Probá decirlo de otra manera.</p>' : m.corr.length ? m.corr.map(correccion).join('') : '<p class="nota bien">Bien dicho.</p>'}`;
}
function pieConv() {
  const c = conv, u = c.m[c.m.length - 1];
  if (c.fase === 'graba') return '<p class="estado" id="reloj">Te escucho…</p><button class="btn hablar on" data-conv="listo">Listo</button><button class="link" data-conv="tirar">Cancelar</button>';
  if (c.fase === 'piensa') return '<p class="estado">El turista está pensando…</p><button class="btn hablar" disabled>Hablar</button>';
  const error = c.error ? `<p class="estado mal" role="alert">${esc(c.error)}</p>${c.pendiente ? '<button class="btn claro" data-conv="reenviar">Mandar de nuevo</button>' : ''}` : '';
  if (c.fase === 'escribe') return `${error}<textarea id="escrito" rows="2" lang="en" aria-label="Tu respuesta en inglés" placeholder="Escribí en inglés" maxlength="500"></textarea><button class="btn" data-conv="mandar">Mandar</button><button class="link" data-conv="voz">Prefiero hablar</button>`;
  return `${error}${c.ayuda ? `<p class="estado">Podés decir: <b lang="en">${esc(u.ayuda)}</b></p>` : ''}<button class="btn hablar" data-conv="hablar">Hablar</button><div class="tresl">${c.ayuda || !u.ayuda ? '' : '<button class="link" data-conv="ayuda">¿Qué digo?</button>'}${c.turnos ? '<button class="link" data-conv="nofue">No dije eso</button>' : ''}<button class="link" data-conv="escribir">Escribir</button></div>`;
}
function dibujar(abajo = true) {
  marco(conv.m.map(burbuja).join('') + (conv.fase === 'piensa' && conv.texto ? `<div class="globo yo"><span lang="en">${esc(conv.texto)}</span></div>` : ''), pieConv());
  if (abajo) window.scrollTo(0, document.body.scrollHeight);
}
const pie = () => { document.getElementById('pie').innerHTML = pieConv(); window.scrollTo(0, document.body.scrollHeight); };

/* ---------- Turnos ---------- */
function soltarMicro() { clearInterval(reloj); if (micro) { const m = micro; micro = null; m.tirado = true; if (m.r.state !== 'inactive') m.r.stop(); m.st.getTracks().forEach(t => t.stop()); } }
async function hablar() {
  const c = conv; callar(); c.error = ''; c.pendiente = null;
  if (!navigator.mediaDevices || !window.MediaRecorder) { c.error = 'Este teléfono no deja grabar. Escribí tu respuesta.'; c.fase = 'escribe'; return pie(); }
  c.fase = 'piensa'; let st;
  try { st = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
  catch (e) { if (conv !== c) return; c.fase = 'quieto'; c.error = 'No hay permiso para el micrófono. Tocá Hablar y elegí Permitir, o escribí tu respuesta.'; return pie(); }
  if (conv !== c) return st.getTracks().forEach(t => t.stop());
  const partes = [], g = { st, r: new MediaRecorder(st), t0: Date.now() };
  micro = g; c.fase = 'graba';
  g.r.ondataavailable = e => { if (e.data.size) partes.push(e.data); };
  g.r.onstop = () => {
    st.getTracks().forEach(t => t.stop());
    if (g.tirado || conv !== c) return;
    clearInterval(reloj); micro = null;
    if (Date.now() - g.t0 < 700 || !partes.length) { c.fase = 'quieto'; c.error = 'Fue muy cortito. Tocá Hablar, decilo y después tocá Listo.'; return pie(); }
    mandar({ audio: new Blob(partes, { type: g.r.mimeType }) });
  };
  g.r.start(); pie();
  reloj = setInterval(() => {
    const s = Math.floor((Date.now() - g.t0) / 1000), p = document.getElementById('reloj');
    if (p) p.textContent = s < MAX_GRAB - 10 ? `Te escucho… ${s} s` : `Te escucho… quedan ${Math.max(0, MAX_GRAB - s)} s`;
    if (s >= MAX_GRAB && g.r.state === 'recording') g.r.stop();
  }, 500);
}
async function mandar(q) {
  const c = conv; c.fase = 'piensa'; c.error = ''; c.pendiente = q; c.texto = q.texto || ''; c.ayuda = false; dibujar();
  const f = new FormData();
  f.append('escena', c.id); f.append('historial', JSON.stringify(c.m.map(m => ({ quien: m.quien, texto: m.texto }))));
  if (q.audio) f.append('audio', q.audio, 'voz'); else f.append('texto', q.texto);
  try {
    const r = await pedir('/turno', f); if (conv !== c) return;
    c.m.push({ quien: 'y', texto: r.dijiste, entendi: r.entendi, corr: r.correcciones });
    c.m.push({ quien: 't', texto: r.respuesta, es: r.respuesta_es, ayuda: r.ayuda, audio: aBlob(r.audio) });
    c.turnos++; c.pendiente = null; c.fase = 'quieto'; sumarEjercicio();
    dibujar(false);
    // Deja a la vista lo que dijo él, con la corrección, y no solo la respuesta nueva.
    const yo = [...document.querySelectorAll('.globo.yo')].pop(); if (yo) window.scrollTo(0, yo.getBoundingClientRect().top + scrollY - 70);
    sonar(c.m[c.m.length - 1]);
  } catch (x) {
    if (conv !== c) return;
    if (x.n === 401) { ponerCodigo(''); return pedirCodigo(x.message); }
    if ([400, 402, 422, 429].includes(x.n)) c.pendiente = null; // repetir lo mismo no serviría
    c.fase = q.texto ? 'escribe' : 'quieto'; c.error = x.message; dibujar();
    if (q.texto) document.getElementById('escrito').value = q.texto;
  }
}
function cerrar() {
  soltarMicro(); callar();
  if (!conv || !conv.turnos) { conv = null; return pintar(); }
  const corr = conv.m.flatMap(m => m.corr || []).filter((x, i, a) => a.findIndex(y => limpio(y.mejor) === limpio(x.mejor)) === i), n = conv.turnos, perdidas = conv.m.some(m => m.entendi === false);
  const guardadas = corr.filter(guardarPropia); conv = null;
  guardadas.forEach(x => bajarVoz(x.mejor));
  $app.innerHTML = `<div class="cuerpo" style="padding-top:6vh"><h1>Buena charla</h1><p style="margin-top:12px;font-size:19px">${n === 1 ? 'Hablaste 1 vez' : `Hablaste ${n} veces`} en inglés. ${corr.length ? 'Esto es para pulir:' : perdidas ? 'Hubo partes que no se entendieron: la próxima probá con frases más cortas.' : 'No hubo nada para corregir.'}</p>${corr.map(correccion).join('')}${guardadas.length ? '<p class="suave" style="margin-top:18px">Desde mañana estas frases aparecen en tu práctica diaria.</p>' : ''}</div><div class="pie"><button class="btn" data-conv="fin">Terminar</button></div>`;
  window.scrollTo(0, 0);
}
async function bajarVoz(t) {
  const r = await pedir('/decir', { texto: t }), b = aBlob(r.audio); MIAS.set(t, b);
  if (window.caches) { const k = await caches.open('muelle-mias'); await k.put('mia/' + encodeURIComponent(t), new Response(b)); }
}
let pidiendo = '';
async function oirMejor(t) {
  habilitar(); if (MIAS.has(t)) return decir(t);
  if (pidiendo === t) return; pidiendo = t;
  try { await bajarVoz(t); if (pidiendo === t) decir(t); } catch (e) { if (pidiendo === t) decir(t); } finally { if (pidiendo === t) pidiendo = ''; }
}

document.addEventListener('click', e => {
  const b = e.target.closest('button[data-conv]'); if (!b) return;
  const d = b.dataset, c = conv;
  switch (d.conv) {
    case 'abrir': return void abrir(d.e);
    case 'otra': return void abrir(c.id);
    case 'codigo': { const v = document.getElementById('codigo').value.trim(); if (!v) return; ponerCodigo(v); return void abrir(c.id); }
    case 'cerrar': return cerrar();
    case 'fin': return pintar();
    case 'mejor': return void oirMejor(d.t);
    case 'oir': return sonar(c.m[+d.i], !!d.l);
    case 'traducir': { c.m[+d.i].ver = true; const y = scrollY; const t = document.getElementById('escrito'), v = t && t.value; if (c.fase !== 'graba') { dibujar(false); if (v) document.getElementById('escrito').value = v; scrollTo(0, y); } return; }
    case 'hablar': return void hablar();
    case 'listo': habilitar(); if (micro && micro.r.state === 'recording') micro.r.stop(); return;
    case 'tirar': soltarMicro(); c.fase = 'quieto'; return pie();
    case 'reenviar': habilitar(); return void mandar(c.pendiente);
    case 'ayuda': c.ayuda = true; return pie();
    case 'escribir': callar(); c.fase = 'escribe'; c.error = ''; pie(); return document.getElementById('escrito').focus();
    case 'voz': c.fase = 'quieto'; c.error = ''; return pie();
    case 'mandar': { const t = document.getElementById('escrito').value.trim(); if (t) { habilitar(); mandar({ texto: t }); } return; }
    case 'nofue': { // borra el último turno y deja corregir lo que se entendió mal
      callar(); const t = c.m[c.m.length - 2].texto; c.m.splice(-2); c.turnos--; c.fase = 'escribe'; c.ayuda = false; c.error = 'Corregí lo que se entendió mal, o volvé a decirlo.'; dibujar(); document.getElementById('escrito').value = t; return;
    }
  }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && conv && micro) { soltarMicro(); conv.fase = 'quieto'; pie(); } });
