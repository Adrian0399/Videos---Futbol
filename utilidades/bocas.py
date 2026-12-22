"""Bocas (visemas) por cuadro a partir del texto alineado y del volumen de la voz.
Uso: ../.venv/bin/python utilidades/bocas.py <id de src/datos>"""
import json, re, sys, unicodedata, wave
import numpy as np
gid = sys.argv[1]
d = json.load(open(f"src/datos/{gid}.json", encoding="utf-8"))
w = wave.open(f"public/{gid}/voz.wav"); sr, ch = w.getframerate(), w.getnchannels()
a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32)
if ch > 1: a = a.reshape(-1, ch).mean(1)
hop = sr // 30; k = len(a) // hop
vol = np.sqrt((a[:k * hop].reshape(k, hop) ** 2).mean(1)); vol = np.clip(vol / np.percentile(vol, 92), 0, 1)
# (abierta, ancha, redonda)
F = {"a": (1, .6, 0), "e": (.62, .9, 0), "i": (.36, 1, 0), "o": (.78, .25, 1), "u": (.42, 0, 1), "m": (0, .45, 0), "b": (0, .45, 0), "p": (0, .45, 0),
     "f": (.14, .6, 0), "v": (.05, .5, 0), "s": (.2, .85, 0), "c": (.25, .75, 0), "z": (.2, .85, 0), "r": (.36, .6, 0), "g": (.4, .5, 0), "j": (.4, .5, 0),
     "k": (.4, .5, 0), "q": (.4, .4, .2), "x": (.25, .7, 0), "y": (.3, .7, 0), "h": None}
U = "cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciseis diecisiete dieciocho diecinueve veinte".split()
DE = "x x veinti treinta cuarenta cincuenta sesenta setenta ochenta noventa".split(); CE = "x ciento doscientos trescientos cuatrocientos quinientos seiscientos setecientos ochocientos novecientos".split()
def letras(n):
    if n <= 20: return U[n]
    if n < 100: return DE[n // 10] + ("" if n % 10 == 0 else (U[n % 10] if n < 30 else "y" + U[n % 10]))
    if n < 1000: return "cien" if n == 100 else CE[n // 100] + (letras(n % 100) if n % 100 else "")
    if n < 1000000: return ("" if n < 2000 else letras(n // 1000)) + "mil" + (letras(n % 1000) if n % 1000 else "")
    return "millones"
T = np.zeros((k, 3)); T[:, 1] = .5
for s in (s for f in d["frases"] for s in f["subtitulos"]):
    t = "".join(c for c in unicodedata.normalize("NFD", s["texto"].lower()) if unicodedata.category(c) != "Mn")
    t = re.sub(r"[^a-z0-9]", "", t); t = re.sub(r"\d+", lambda m: letras(int(m.group())), t)
    fs = [(F.get(c, (.3, .6, 0)), 1.7 if c in "aeiou" else .9) for c in t if F.get(c, 1) is not None]
    tot = sum(p for _, p in fs) or 1; x = s["inicio"]; dur = min(s["fin"] - s["inicio"], .11 * tot)
    for v, p in fs:
        y = x + dur * p / tot
        for i in range(max(0, int(x * 30)), min(k, int(np.ceil(y * 30)))): T[i] = v
        x = y
T[:, 0] *= np.clip(vol * 1.7 + .12, 0, 1) * (vol > .05)
K = np.array([.22, .56, .22]); S = np.stack([np.convolve(np.pad(T[:, i], 1, mode="edge"), K, "valid") for i in range(3)], 1)
json.dump({"b": np.round(S, 2).tolist(), "v": np.round(vol, 2).tolist()}, open(f"src/datos/{gid}-bocas.json", "w"))
print(k, "cuadros")
