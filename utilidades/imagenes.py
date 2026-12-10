"""Genera las ilustraciones de un reel con FLUX.1-schnell en el Mac (gratis, sin internet).

Uso: ia/.venv/bin/python utilidades/imagenes.py textos/03-perro-copa-chilango.json [--solo gancho-0] [--rehacer] [--foto]
Lee "imagenes" de cada frase y guarda public/<id>/img/<escena>-<n>.png (salta las que ya existen).
"""
import argparse, hashlib, json, os, subprocess, sys, time

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODELO = os.path.join(RAIZ, "ia", "flux-schnell-q4")
GENERAR = os.path.join(RAIZ, "ia", ".venv", "bin", "mflux-generate")
ANCHO, ALTO = 640, 1136  # vertical 9:16 aprox. (más chico = mucho más rápido; el vídeo lo amplía)


def semilla(texto):
    return int(hashlib.md5(texto.encode()).hexdigest()[:8], 16) % 1_000_000


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("texto")
    ap.add_argument("--solo", help="genera solo esta imagen, p. ej. gancho-0")
    ap.add_argument("--rehacer", action="store_true", help="vuelve a generar aunque exista")
    ap.add_argument("--semilla", type=int, help="cambia la semilla (para otra versión de la imagen)")
    ap.add_argument("--foto", action="store_true",
                    help="versión fotorrealista: usa 'foto' de cada imagen y 'estilo_foto'; guarda en img-foto/")
    a = ap.parse_args()

    guion = json.load(open(a.texto, encoding="utf-8"))
    estilo = guion.get("estilo_foto" if a.foto else "estilo", "")
    carpeta = os.path.join(RAIZ, "public", guion["id"], "img-foto" if a.foto else "img")
    ancho, alto = (768, 1360) if a.foto else (ANCHO, ALTO)
    os.makedirs(carpeta, exist_ok=True)

    trabajos = []
    for f in guion["frases"]:
        for j, img in enumerate(f.get("imagenes", [])):
            nombre = f"{f['escena']}-{j}"
            if img.get("reusar") or not img.get("prompt"):
                continue
            if a.solo and nombre != a.solo:
                continue
            destino = os.path.join(carpeta, nombre + ".png")
            if os.path.exists(destino) and not a.rehacer:
                continue
            base = img.get("foto", img["prompt"]) if a.foto else img["prompt"]
            trabajos.append((nombre, f"{base}, {estilo}", destino))

    print(f"{len(trabajos)} imágenes por generar")
    for k, (nombre, prompt, destino) in enumerate(trabajos, 1):
        t0 = time.time()
        if os.path.exists(destino):  # mflux no sobrescribe: borra la anterior para rehacerla
            os.remove(destino)
        s = a.semilla if a.semilla is not None else semilla(nombre + guion["id"])
        subprocess.run([GENERAR, "--model", MODELO, "--base-model", "schnell", "--prompt", prompt,
                        "--steps", "4", "--width", str(ancho), "--height", str(alto), "--seed", str(s),
                        "--low-ram", "--no-exif", "--output", destino], check=True,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        print(f"  ✓ {k}/{len(trabajos)} {nombre} ({time.time() - t0:.0f} s)", flush=True)


if __name__ == "__main__":
    sys.exit(main())
