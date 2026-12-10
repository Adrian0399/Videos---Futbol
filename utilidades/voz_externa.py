"""Usa una voz hecha fuera (ElevenLabs, grabación propia…) en lugar de la voz del Mac.

Uso (con el Python de ../.venv, que trae faster-whisper):
  ../.venv/bin/python utilidades/voz_externa.py textos/01-balon-telstar-chilango.json [audio.mp3]
Si no se indica audio, coge el más reciente de la carpeta «voz-externa».
Escucha el audio, encuentra cada palabra del texto y apunta su segundo exacto.
Salida: public/<id>/voz.wav y src/datos/<id>.json (mismo formato que voz.py).
"""
import argparse, difflib, glob, json, os, subprocess, sys, tempfile, wave

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from voz import RAIZ, limpia, trozos  # noqa: E402

RATE = 48000
EXTS = (".mp3", ".wav", ".m4a", ".aac", ".ogg", ".flac")


def ffmpeg():
    import imageio_ffmpeg
    return imageio_ffmpeg.get_ffmpeg_exe()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("texto")
    ap.add_argument("audio", nargs="?")
    ap.add_argument("--cola", type=float, default=1.0, help="segundos tras la última palabra (0.1 para vídeos en bucle)")
    a = ap.parse_args()

    audio = a.audio
    if not audio:
        candidatos = [p for p in glob.glob(os.path.join(RAIZ, "voz-externa", "*")) if p.lower().endswith(EXTS)]
        if not candidatos:
            sys.exit("✗ No hay ningún audio en la carpeta «voz-externa».")
        audio = max(candidatos, key=os.path.getmtime)
    print(f"Audio: {os.path.basename(audio)}")

    guion = json.load(open(a.texto, encoding="utf-8"))
    carpeta = os.path.join(RAIZ, "public", guion["id"])
    os.makedirs(carpeta, exist_ok=True)
    wav = os.path.join(carpeta, "voz.wav")
    subprocess.run([ffmpeg(), "-loglevel", "error", "-y", "-i", audio, "-ac", "1", "-ar", str(RATE),
                    "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
                    "silenceremove=start_periods=1:start_threshold=-45dB,areverse,loudnorm=I=-16:TP=-1.5:LRA=11",
                    wav], check=True)
    with wave.open(wav) as w:
        largo = w.getnframes() / w.getframerate()

    # 1) Escuchar el audio palabra a palabra
    from faster_whisper import WhisperModel
    modelo = WhisperModel("small", device="cpu", compute_type="int8")
    texto_plano = " ".join(f["texto"] for f in guion["frases"])
    segs, _ = modelo.transcribe(wav, language="es", word_timestamps=True, initial_prompt=texto_plano)
    oidas = [(limpia(w.word), w.start, w.end) for s in segs for w in s.words if limpia(w.word)]

    # 2) Palabras del texto, agrupadas igual que los subtítulos
    frases = []
    palabras = []  # (limpia, frase_i, trozo_i)
    for fi, f in enumerate(guion["frases"]):
        subs = trozos(f["texto"], f.get("resaltar", []))
        for s in subs:
            s.pop("peso")
        frases.append({"escena": f["escena"], "texto": f["texto"], "subtitulos": subs})
        for ti, s in enumerate(subs):
            for w in s["texto"].split():
                if limpia(w):
                    palabras.append((limpia(w), fi, ti))

    # 3) Emparejar palabras del texto con las oídas
    sm = difflib.SequenceMatcher(None, [p[0] for p in palabras], [o[0] for o in oidas], autojunk=False)
    tiempos = [None] * len(palabras)
    for bloque in sm.get_matching_blocks():
        for k in range(bloque.size):
            o = oidas[bloque.b + k]
            tiempos[bloque.a + k] = (o[1], o[2])
    acierto = sum(t is not None for t in tiempos) / len(tiempos)
    # rellenar las no encontradas repartiendo el hueco entre vecinas
    i = 0
    while i < len(tiempos):
        if tiempos[i] is None:
            j = i
            while j < len(tiempos) and tiempos[j] is None:
                j += 1
            ini = tiempos[i - 1][1] if i > 0 else 0.0
            fin = tiempos[j][0] if j < len(tiempos) else largo
            paso = (fin - ini) / (j - i)
            for k in range(i, j):
                tiempos[k] = (ini + paso * (k - i), ini + paso * (k - i + 1))
            i = j
        else:
            i += 1

    # 4) Tiempos de cada trozo de subtítulo y de cada frase
    for (_, fi, ti), (t0, t1) in zip(palabras, tiempos):
        s = frases[fi]["subtitulos"][ti]
        s["inicio"] = min(s.get("inicio", t0), t0)
        s["fin"] = max(s.get("fin", t1), t1)
    todos = [s for f in frases for s in f["subtitulos"]]
    for s, sig in zip(todos, todos[1:]):
        if sig["inicio"] - s["fin"] < 0.35:
            s["fin"] = sig["inicio"]
    for f in frases:
        f["inicio"] = round(max(0.0, f["subtitulos"][0]["inicio"] - 0.05), 3)
        f["fin"] = round(f["subtitulos"][-1]["fin"], 3)
        for s in f["subtitulos"]:
            s["inicio"], s["fin"] = round(s["inicio"], 3), round(s["fin"], 3)

    salida = {"id": guion["id"], "titulo": guion["titulo"], "duracion": round(largo + a.cola, 3), "frases": frases}
    with open(os.path.join(RAIZ, "src", "datos", guion["id"] + ".json"), "w", encoding="utf-8") as fh:
        json.dump(salida, fh, ensure_ascii=False, indent=1)
    print(f"✓ Voz lista: {largo:.1f} s · palabras encontradas: {acierto:.0%}")
    if acierto < 0.6:
        print("⚠ La voz no parece decir el texto tal cual: revisa que pegaste el guion exacto.")


if __name__ == "__main__":
    sys.exit(main())
