"""Crea los efectos de sonido por código (sin licencias): whoosh y pop.

Uso: ../.venv/bin/python utilidades/efectos.py  → public/sfx/whoosh.wav, public/sfx/pop.wav
"""
import os, wave
import numpy as np

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000


def guardar(nombre, x):
    x = np.clip(x / (np.max(np.abs(x)) + 1e-9) * 0.9, -1, 1)
    os.makedirs(os.path.join(RAIZ, "public", "sfx"), exist_ok=True)
    with wave.open(os.path.join(RAIZ, "public", "sfx", nombre), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())


rng = np.random.default_rng(7)

# whoosh: ruido filtrado con un barrido de frecuencia que sube y baja
n = int(0.45 * SR)
t = np.linspace(0, 1, n)
ruido = rng.standard_normal(n)
env = np.sin(np.pi * t) ** 2
corte = 300 + 4200 * np.sin(np.pi * t) ** 1.5  # Hz
y = np.zeros(n)
acc = 0.0
for i in range(n):  # filtro paso bajo de un polo con corte variable
    a = 1 - np.exp(-2 * np.pi * corte[i] / SR)
    acc += a * (ruido[i] - acc)
    y[i] = acc
guardar("whoosh.wav", y * env)

# pop: seno corto con caída rápida de tono
n = int(0.12 * SR)
t = np.arange(n) / SR
f = 900 * np.exp(-t * 25) + 250
fase = 2 * np.pi * np.cumsum(f) / SR
guardar("pop.wav", np.sin(fase) * np.exp(-t * 38))
print("✓ efectos en public/sfx")
