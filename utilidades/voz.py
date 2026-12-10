"""Genera la voz de un texto con la voz del Mac (gratis, sin internet) y calcula los tiempos.

Uso: python3 utilidades/voz.py textos/01-balon-telstar.json [--voz Paulina] [--velocidad 175]
Salida: public/<id>/voz.wav y src/datos/<id>.json (frases + subtítulos con su segundo exacto).
"""
import argparse, json, os, re, subprocess, sys, tempfile, wave

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAUSA = 0.28  # segundos de silencio entre frases
RATE = 48000


def sintetizar(texto, voz, velocidad, destino):
    with tempfile.TemporaryDirectory() as tmp:
        aiff = os.path.join(tmp, "f.aiff")
        subprocess.run(["say", "-v", voz, "-r", str(velocidad), "-o", aiff, texto], check=True)
        subprocess.run(["afconvert", "-f", "WAVE", "-d", f"LEI16@{RATE}", "-c", "1", aiff, destino], check=True)


def leer(ruta):
    with wave.open(ruta) as w:
        return w.readframes(w.getnframes())


def limpia(p):
    return re.sub(r"\W", "", p).lower()


def trozos(texto, resaltar):
    """Parte la frase en golpes de 1-2 palabras para los subtítulos."""
    marcadas = {limpia(p) for p in resaltar}
    grupos, actual = [], []
    for p in texto.split():
        actual.append(p)
        if len(actual) == 2 or len(limpia(p)) > 3 or p[-1] in ",.:?!":
            grupos.append(actual)
            actual = []
    if actual:
        grupos.append(actual)
    salida = []
    for g in grupos:
        txt = " ".join(g)
        salida.append({
            "texto": txt,
            "peso": len(limpia(txt)) + 2,
            "resaltado": any(limpia(w) in marcadas for w in g),
        })
    return salida


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("texto")
    ap.add_argument("--voz", default="Paulina (Enhanced)")
    ap.add_argument("--velocidad", type=int, default=185)
    a = ap.parse_args()

    guion = json.load(open(a.texto, encoding="utf-8"))
    carpeta = os.path.join(RAIZ, "public", guion["id"])
    os.makedirs(carpeta, exist_ok=True)
    os.makedirs(os.path.join(RAIZ, "src", "datos"), exist_ok=True)

    silencio = b"\x00\x00" * int(PAUSA * RATE)
    audio = bytearray(silencio)
    t = PAUSA
    frases = []
    with tempfile.TemporaryDirectory() as tmp:
        for i, f in enumerate(guion["frases"]):
            ruta = os.path.join(tmp, f"{i}.wav")
            sintetizar(f["texto"], a.voz, a.velocidad, ruta)
            datos = leer(ruta)
            dur = len(datos) / 2 / RATE
            subs = trozos(f["texto"], f.get("resaltar", []))
            total = sum(s["peso"] for s in subs)
            cursor = t
            for s in subs:
                d = dur * s.pop("peso") / total
                s["inicio"], s["fin"] = round(cursor, 3), round(cursor + d, 3)
                cursor += d
            frases.append({"escena": f["escena"], "texto": f["texto"], "inicio": round(t, 3),
                           "fin": round(t + dur, 3), "subtitulos": subs})
            audio += datos + silencio
            t += dur + PAUSA

    with wave.open(os.path.join(carpeta, "voz.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(RATE)
        w.writeframes(bytes(audio))

    salida = {k: guion[k] for k in ("id", "titulo")}
    salida["duracion"] = round(t + 1.2, 3)  # cola final
    salida["frases"] = frases
    with open(os.path.join(RAIZ, "src", "datos", guion["id"] + ".json"), "w", encoding="utf-8") as fh:
        json.dump(salida, fh, ensure_ascii=False, indent=1)
    print(f"✓ Voz lista: {salida['duracion']:.1f} s, {len(frases)} frases")


if __name__ == "__main__":
    sys.exit(main())
