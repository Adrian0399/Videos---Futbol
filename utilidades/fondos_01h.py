"""Fondos pintados (sin personajes) para el reel 01h, estilo cuento/ilustración, con FLUX local."""
import os, subprocess, sys, time
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GEN = os.path.join(RAIZ, "ia", ".venv", "bin", "mflux-generate")
MODELO = os.path.join(RAIZ, "ia", "flux-schnell-q4")
ESTILO = (", cozy detailed hand-painted 2D cartoon background illustration, storybook animation background art, soft volumetric light, "
          "atmospheric depth, rich painterly textures, vertical composition, empty scene, no people, no characters, no animals, no text, no letters, no logos")
F = {
 "sala": "a cozy 1970s Mexican living room at night, an old wooden tube television with rabbit-ear antenna on a small table, patterned wallpaper, warm lamp light, sofa with crochet doilies, window with night sky",
 "cuero": "an old 1930s sports equipment storeroom with worn brown leather balls on wooden shelves, dusty sunlight beams, wooden floor",
 "lluvia": "an old muddy football pitch in heavy rain at dusk, simple wooden goal posts, puddles, dark stormy clouds",
 "estadio": "a giant packed concrete football stadium in Mexico City on a sunny afternoon, green pitch, colorful blurred crowd, green white and red paper streamers in the air",
 "tienda": "inside view of a cozy 1970s electronics shop at night, wooden shelves full of old televisions with glowing screens, warm lamps, plain walls without any signs or writing",
 "cabina": "a 1970s television commentary booth overlooking a football stadium, old microphones on a wooden desk, big window to the green pitch",
 "taller": "a 1970s workshop, wooden workbench with hexagon and pentagon leather panels, sewing tools, thread spools, warm desk lamp",
 "oficina": "a 1970s design office with drawing tables, sketches of geometric hexagon patterns pinned on the wall, big windows, daylight",
 "espacio": "outer space view of planet Earth from orbit, the blue planet glowing at the bottom, deep starry sky, soft nebula colors",
 "salon": "a Mexican elementary school classroom in the afternoon, wooden desks, green chalkboard, notebooks and pencils on desks, sunlight through windows",
 "barrio": "a colorful Mexican neighborhood street at sunset, small houses painted in bright colors, paper bunting flags crossing the street, a dirt football pitch with small goals",
}
solo = sys.argv[1:] or list(F)
for k in solo:
    dest = os.path.join(RAIZ, "public", "01h", "fondos", f"{k}.png")
    if os.path.exists(dest):
        os.remove(dest)
    t = time.time()
    subprocess.run([GEN, "--model", MODELO, "--base-model", "schnell", "--prompt", F[k] + ESTILO, "--steps", "4", "--width", "640",
                    "--height", "1136", "--seed", str(abs(hash(k)) % 99999 if False else sum(map(ord, k)) * 7), "--low-ram", "--no-exif", "--output", dest],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(f"✓ {k} ({time.time() - t:.0f} s)", flush=True)
