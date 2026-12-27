"""Genera el archivo de voces de la app con Piper.
Uso: node herramientas/lista.js > lista.json ; python herramientas/generar_voces.py lista.json CARPETA_MODELOS voces-1.bin
Si cambian las frases, usar un número nuevo (voces-2.bin) y actualizarlo en app.js y sw.js.
Formato: 4 bytes con el largo del índice, índice JSON {clave: [inicio, largo]}, y los MP3 pegados."""
import json, struct, sys
import numpy as np, lameenc
from concurrent.futures import ThreadPoolExecutor
from piper import PiperVoice, SynthesisConfig
lista = json.load(open(sys.argv[1], encoding='utf8')); M = sys.argv[2]
modelo = PiperVoice.load(f'{M}/en_US-ljspeech-high.onnx'); tur = PiperVoice.load(f'{M}/en_GB-vctk-medium.onnx')
ids = tur.config.speaker_id_map if hasattr(tur.config, 'speaker_id_map') else json.load(open(f'{M}/en_GB-vctk-medium.onnx.json'))['speaker_id_map']
SR = 22050
def hacer(x):
    v, cfg = (tur, SynthesisConfig(speaker_id=ids[x['voz']], length_scale=1.05)) if x['q'] == 't' else (modelo, SynthesisConfig(length_scale=1.08))
    partes = []
    for c in v.synthesize(x['texto'], syn_config=cfg):
        assert c.sample_rate == SR
        if partes: partes.append(np.zeros(int(SR * .22), np.float32))
        partes.append(np.frombuffer(c.audio_int16_bytes, np.int16).astype(np.float32) / 32768)
    a = np.concatenate(partes)
    voz = np.where(np.abs(a) > .012)[0]; a = a[max(0, voz[0] - 900):voz[-1] + 2500]
    rms = np.sqrt(np.mean(a[np.abs(a) > .02] ** 2)); a = a * min(.16 / rms, .97 / np.abs(a).max())
    a = np.concatenate([np.zeros(int(SR * .08), np.float32), a, np.zeros(int(SR * .15), np.float32)])
    e = lameenc.Encoder(); e.set_bit_rate(48); e.set_in_sample_rate(SR); e.set_channels(1); e.set_quality(2); e.silence()
    return x['q'] + x['texto'], bytes(e.encode((a * 32767).astype(np.int16).tobytes()) + e.flush()), len(a) / SR
with ThreadPoolExecutor(3) as p: r = list(p.map(hacer, lista))
idx, cuerpo = {}, bytearray()
for k, mp3, _ in r: idx[k] = [len(cuerpo), len(mp3)]; cuerpo += mp3
j = json.dumps(idx, ensure_ascii=False, separators=(',', ':')).encode()
open(sys.argv[3], 'wb').write(struct.pack('<I', len(j)) + j + cuerpo)
vel = sorted((len(k) / s, round(s, 1), k) for k, _, s in r)
print(len(r), 'audios', round(len(cuerpo) / 1e6, 2), 'MB', round(sum(s for *_, s in r)), 'segundos')
print('más lentos (letras/seg):', vel[:5]); print('más rápidos:', vel[-5:])
