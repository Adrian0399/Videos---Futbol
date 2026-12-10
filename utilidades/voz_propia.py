"""Genera la voz de un guion con la voz clonada del usuario (Chatterbox multilingüe, local y gratis).

Uso: ia/voz-venv/bin/python utilidades/voz_propia.py textos/07-copa-robada-chilango.json [--prueba] [--semilla N]
     [--exagerar 0.6] [--cfg 0.4]

Lee la muestra de voz en voz-propia/muestra/referencia.wav y deja el audio en
voz-externa/<id> - voz propia.wav, listo para utilidades/voz_externa.py.
--prueba solo dice las 2 primeras frases (para probar rápido).
"""
import argparse, json, os, re, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
os.environ.setdefault("HF_HOME", str(RAIZ / "ia" / "hf"))
os.environ.setdefault("PYTORCH_ENABLE_MPS_FALLBACK", "1")

import difflib, unicodedata
import torch, torchaudio
from faster_whisper import WhisperModel
from num2words import num2words
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

REFERENCIA = RAIZ / "voz-propia" / "muestra" / "referencia.wav"


# Cómo se dicen algunos nombres extranjeros (solo para la voz; el subtítulo no cambia).
PRONUNCIA = {"Jules Rimet": "Yul Rimé", "Rimet": "Rimé", "Langenus": "Lánguenus", "Lucien Laurent": "Lusián Lorán",
             "Conte Verde": "Conte Verde", "Notts County": "Nots Caunti", "Savage": "Sávach", "John": "Yon"}


def pronuncia(t: str) -> str:
    for k, v in PRONUNCIA.items():
        t = t.replace(k, v)
    return t


def numeros_a_letras(t: str) -> str:
    t = re.sub(r"(\d+)\s*%", lambda m: num2words(int(m.group(1)), lang="es") + " por ciento", t)
    return re.sub(r"\d+", lambda m: num2words(int(m.group(0)), lang="es"), t)


def normaliza(t: str) -> str:
    t = unicodedata.normalize("NFD", t.lower())
    t = "".join(c for c in t if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9ñ ]+", " ", t)


def trozos(texto: str):
    """Corta en oraciones; junta las muy cortas para que la entonación fluya."""
    partes = [p.strip() for p in re.split(r"(?<=[.!?…])\s+(?=[¿¡A-ZÁÉÍÓÚÑ0-9])", texto) if p.strip()]
    out = []
    for p in partes:
        if out and (len(out[-1]) < 40 or len(p) < 20) and len(out[-1]) + len(p) < 180:
            out[-1] += " " + p
        else:
            out.append(p)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("guion")
    ap.add_argument("--prueba", action="store_true")
    ap.add_argument("--semilla", type=int, default=7)
    ap.add_argument("--exagerar", type=float, default=0.85, help="emoción (0.5 normal, 0.7-0.9 más intensa)")
    ap.add_argument("--cfg", type=float, default=0.3, help="ritmo/fidelidad (más bajo = más pausado y natural)")
    a = ap.parse_args()

    g = json.load(open(a.guion, encoding="utf-8"))
    frases = g["frases"][:2] if a.prueba else g["frases"]
    texto = " ".join(f["texto"] for f in frases)

    disp = "mps" if torch.backends.mps.is_available() else "cpu"
    print(f"Cargando el modelo ({disp})…", flush=True)
    m = ChatterboxMultilingualTTS.from_pretrained(device=disp)
    m.prepare_conditionals(str(REFERENCIA), exaggeration=a.exagerar)

    oido = WhisperModel("small", device="cpu", compute_type="int8")

    def parecido(wav, esperado):
        audio = torchaudio.functional.resample(wav, m.sr, 16000)[0].numpy()
        seg, _ = oido.transcribe(audio, language="es")
        oyo = normaliza(numeros_a_letras(" ".join(x.text for x in seg)))
        return difflib.SequenceMatcher(None, normaliza(esperado).split(), oyo.split()).ratio()

    pausa = torch.zeros(1, int(m.sr * 0.18))
    piezas = []
    ts = trozos(texto)
    for k, t in enumerate(ts, 1):
        dicho = numeros_a_letras(pronuncia(t))
        mejor = (-1, None)
        for intento in range(5):  # si se traba, repite palabras o se come alguna, lo vuelve a decir
            torch.manual_seed(a.semilla + k + 1000 * intento)
            wav = m.generate(dicho, language_id="es", exaggeration=a.exagerar, cfg_weight=a.cfg).cpu()
            r = parecido(wav, numeros_a_letras(t))
            if r > mejor[0]:
                mejor = (r, wav)
            if r >= 0.9:
                break
        piezas += [mejor[1], pausa]
        print(f"  ✓ {k}/{len(ts)} ({mejor[0]:.0%}, {intento + 1} int.) {t[:60]}", flush=True)

    carpeta = "voz-propia" if a.prueba else "voz-externa"
    sal = RAIZ / carpeta / f"{g['id']}{f' - prueba e{a.exagerar} c{a.cfg}' if a.prueba else ''} - voz propia.wav"
    torchaudio.save(str(sal), torch.cat(piezas, dim=1), m.sr)
    print(f"✓ {sal.relative_to(RAIZ)}")


if __name__ == "__main__":
    main()
