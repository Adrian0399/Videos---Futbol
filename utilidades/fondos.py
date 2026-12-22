"""Fondos del estilo estándar (sin personajes) con FLUX local. Son una biblioteca: sirven para todos los reels.

1. Agrega el lugar en textos/fondos.json  ("nombre": "descripción en inglés, sin gente ni letreros").
2. ia/.venv/bin/python utilidades/fondos.py nombre [otro…]     (unos 4 min cada uno; no repite los que ya existen)
   --rehacer lo vuelve a pintar · --semilla N cambia el resultado
Quedan en public/v2/fondos/ y se usan con <Fondo k="nombre" />.
"""
import argparse, json, os, subprocess, time
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ESTILO = (". Premium 2D animated movie background art, clean dark ink outlines, cel shading with painterly texture, cinematic dramatic lighting, "
          "rich saturated colors, strong perspective depth, eye-level camera, wide empty floor in the foreground. Empty place, nobody, plain surfaces without writing.")
ap = argparse.ArgumentParser(); ap.add_argument("nombres", nargs="+"); ap.add_argument("--rehacer", action="store_true"); ap.add_argument("--semilla", type=int)
a = ap.parse_args(); F = json.load(open(os.path.join(RAIZ, "textos", "fondos.json"), encoding="utf-8"))
for k in a.nombres:
    dest = os.path.join(RAIZ, "public", "v2", "fondos", f"{k}.png")
    if os.path.exists(dest) and not a.rehacer: print(f"· {k} ya existe"); continue
    estilo = ESTILO.replace(", wide empty floor in the foreground", "") if "no ground" in F[k] else ESTILO
    tmp, t = dest[:-4] + ".nuevo.png", time.time()
    if os.path.exists(tmp): os.remove(tmp)
    subprocess.run([os.path.join(RAIZ, "ia", ".venv", "bin", "mflux-generate"), "--model", os.path.join(RAIZ, "ia", "flux-schnell-q4"), "--base-model", "schnell",
                    "--prompt", F[k] + estilo, "--steps", "4", "--width", "720", "--height", "1280", "--seed", str(a.semilla or sum(map(ord, k)) * 11),
                    "--low-ram", "--no-exif", "--output", tmp], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.replace(tmp, dest); print(f"✓ {k} ({time.time() - t:.0f} s)", flush=True)
