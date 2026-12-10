# KaibilFootball — shorts de fútbol

Reels animados (1080×1920) hechos con Remotion: curiosidades de fútbol con tono chilango.

- `textos/` guiones (JSON por frase) · `src/shorts/` escenas de cada reel · `src/comun/` motor y personajes
- `public/` voces alineadas, fondos e imágenes · `utilidades/` alinear voz (`voz_externa.py`), fondos FLUX, etc.

Montar un reel:
```
npm install
npx remotion render src/index.ts <id-del-reel> "listos/<nombre>.mp4"
```
No incluidos: `node_modules/`, `ia/` (modelos FLUX/whisper, solo Mac), `listos/` (videos finales).
