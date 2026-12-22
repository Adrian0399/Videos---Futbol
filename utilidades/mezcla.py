"""Audio de un reel del estilo estándar: voz + música que baja cuando habla + efectos en su segundo exacto.
Uso: ../.venv/bin/python utilidades/mezcla.py <reel> <id de la voz>      (ej. 01j 01e-balon-blanco-negro-v3)
Los efectos van en textos/<reel>-sonidos.json como [segundo, "nombre", volumen, …ajustes]. Nombres:
whoosh boom popp toc brillo boing estatica zap splash lluvia gente bip lapiz corneta triste silbo camp
(estatica, lluvia, gente y lapiz llevan los segundos que duran). Deja public/<reel>/mezcla.wav a unos -14 LUFS."""
import json, os, subprocess, sys, wave, numpy as np, imageio_ffmpeg
reel, idv = sys.argv[1:3]
FF = imageio_ffmpeg.get_ffmpeg_exe(); SR = 48000; rng = np.random.default_rng(7)
def lee(p, extra=()):
    r = subprocess.run([FF, "-v", "error", *extra, "-i", p, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout
    return np.frombuffer(r, np.float32).copy()
voz = lee(f"public/{idv}/voz.wav"); N = int(np.ceil(json.load(open(f"src/datos/{idv}.json"))["duracion"] * 30)) * SR // 30
voz = np.pad(voz, (0, max(0, N - len(voz))))[:N]
T = lambda s: np.arange(int(s * SR)) / SR
def banda(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4); return np.fft.irfft(X, len(x))
ru = lambda s: rng.standard_normal(int(s * SR))
nrm = lambda x: x / (np.abs(x).max() + 1e-9)
env = lambda n, a, k: np.minimum(1, np.arange(n) / (a * SR + 1)) * np.exp(-np.arange(n) / SR * k)
def tono(f0, f1, s, k=6, forma="sin"):
    t = T(s); f = f0 * (f1 / f0) ** (t / s); ph = 2 * np.pi * np.cumsum(f) / SR; x = np.sin(ph) if forma == "sin" else np.sign(np.sin(ph)) * .5 if forma == "cuad" else 2 * ((ph / 2 / np.pi) % 1) - 1
    return x * env(len(t), .004, k)
def whoosh(s=.38, lo=300, hi=5200):
    n = int(s * SR); x = banda(ru(s), lo, hi); e = np.sin(np.pi * np.linspace(0, 1, n) ** .7) ** 2; return nrm(x * e)
def boom(s=.8, f=95): t = T(s); return nrm(np.sin(2 * np.pi * np.cumsum(f * np.exp(-t * 7) + 34) / SR) * np.exp(-t * 6) + .35 * banda(ru(s), 60, 1800) * np.exp(-t * 28))
def popp(f=520): return nrm(tono(f, f * 2.1, .09, 28))
def toc(): return nrm(tono(310, 190, .13, 42) + .5 * banda(ru(.13), 500, 2600) * env(int(.13 * SR), .001, 80))
def brillo(b=1300): return nrm(sum(np.pad(tono(b * m, b * m, .5, 9), (int(i * .055 * SR), int((4 - i) * .055 * SR))) for i, m in enumerate([1, 1.26, 1.5, 2, 2.52])))
def boing(): t = T(.5); return nrm(np.sin(2 * np.pi * np.cumsum(190 + 130 * np.sin(2 * np.pi * 11 * t) * np.exp(-t * 5)) / SR) * np.exp(-t * 6))
def estatica(s): return nrm(banda(ru(s), 900, 9000) * (.6 + .4 * np.sign(np.sin(2 * np.pi * 50 * T(s)))) )
def zap(): return nrm(estatica(.3) * np.exp(-T(.3) * 7) + tono(1800, 260, .3, 9, "sierra") * .6)
def splash(): return nrm(banda(ru(.7), 350, 5200) * env(int(.7 * SR), .02, 6))
def lluvia(s): return nrm(banda(ru(s), 500, 9000) + .5 * banda(ru(s), 60, 260))
def gente(s, grito=False):
    x = sum(banda(ru(s), a, b) * (1 + .5 * np.sin(2 * np.pi * v * T(s) + v)) for a, b, v in [(300, 800, .7), (700, 1700, 1.1), (1500, 3200, .5)]); return nrm(x * (np.minimum(1, T(s) * 5) if grito else 1))
def bip(): return nrm(np.concatenate([tono(1150, 1150, .09, 4), np.zeros(int(.05 * SR)), tono(1550, 1550, .09, 4)]))
def lapiz(s): t = T(s); return nrm(banda(ru(s), 1800, 7000) * np.abs(np.sin(2 * np.pi * 5.3 * t)) ** 1.5)
def corneta(): return nrm(sum(tono(f, f, .55, 3, "cuad") for f in (392, 494, 587)))
def triste(): return nrm(np.concatenate([tono(f, f * .97, .2 if i < 3 else .5, 3, "sierra") for i, f in enumerate([294, 277, 262, 247])]))
def silbo(up=True): return nrm(tono(500, 1700, .35, 1.5) if up else tono(1500, 260, .5, 1.5))
def camp(): return nrm(tono(110, 110, 1.6, 2.2) + .6 * tono(233, 233, 1.6, 3) + .4 * tono(367, 367, 1.6, 4))
SON = {n: globals()[n] for n in "whoosh boom popp toc brillo boing estatica zap splash lluvia gente bip lapiz corneta triste silbo camp".split()}
E = [(s, SON[n](*ar), v) for s, n, v, *ar in json.load(open(f"textos/{reel}-sonidos.json", encoding="utf-8"))]
os.makedirs(f"public/{reel}", exist_ok=True)
fx = np.zeros(N + SR * 8)
for s, x, v in E: i = int(s * SR); fx[i:i + len(x)] += x * v
fx = fx[:N]
mus = lee("public/musica.mp3"); mus = np.resize(mus, N); mus /= np.sqrt((mus ** 2).mean())
hop = SR // 100; e = np.sqrt(np.add.reduceat(voz ** 2, np.arange(0, N, hop)) / hop); hab = np.clip(e / (np.percentile(e, 80) + 1e-9), 0, 1)
k = np.hanning(41); k /= k.sum(); baja = np.interp(np.arange(N), np.arange(len(hab)) * hop, np.convolve(np.pad(hab, 20, mode="edge"), k, "valid"))
rv = np.sqrt((voz[np.abs(voz) > .01] ** 2).mean())
izq = np.roll(fx, 0); der = np.concatenate([np.zeros(420), fx[:-420]])  # un pelín de anchura en los efectos
base = voz + mus * rv * (.17 - .07 * baja)
mix = np.stack([base + (izq * .85 + der * .15) * .55 * rv / .17, base + (der * .85 + izq * .15) * .55 * rv / .17], 1); mix /= max(1, np.abs(mix).max() / .97)
with wave.open(f"public/{reel}/cruda.wav", "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype("<i2").tobytes())
subprocess.run([FF, "-v", "error", "-y", "-i", f"public/{reel}/cruda.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=9", "-ar", "48000", f"public/{reel}/mezcla.wav"], check=True)
r = subprocess.run([FF, "-i", f"public/{reel}/mezcla.wav", "-af", "ebur128=peak=true", "-f", "null", "-"], capture_output=True, text=True).stderr
print(N / SR, "s ·", [l.strip() for l in r.splitlines()[-14:] if "I:" in l or "Peak:" in l])
os.remove(f"public/{reel}/cruda.wav")
