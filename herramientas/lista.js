// Lista de todo lo que la app dice en voz alta. m = voz modelo, t = turista.
const { SITUACIONES, NATURAL, CHARLAS } = require('../datos.js'), DIA = require('../frases-dia.js');
const TURISTAS = ['p225', 'p226', 'p294', 'p311', 'p326', 'p245', 'p302', 'p262', 'p248'];
const EN_CHARLA = { c1: 'p311', c2: 'p302', c3: 'p225', c4: 'p326', c5: 'p226', c6: 'p262', c7: 'p294', c8: 'p245' };
const l = new Map(); let n = 0;
const pone = (q, texto, voz) => { if (!l.has(q + texto)) l.set(q + texto, { q, texto, voz }); };
SITUACIONES.forEach(s => s.frases.forEach(f => f[0] === 't' ? pone('t', f[1], TURISTAS[n++ % TURISTAS.length]) : pone('m', f[1])));
DIA.forEach(f => pone('m', f[0]));
NATURAL.forEach(x => pone('m', x[1]));
CHARLAS.forEach(c => c.turnos.forEach(t => { pone('t', t.t, EN_CHARLA[c.id]); pone('m', t.o[0][0]); }));
process.stdout.write(JSON.stringify([...l.values()]));
