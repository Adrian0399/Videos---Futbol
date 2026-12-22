# Estilo estándar de KaibilFootball

Aprobado el 22 de diciembre de 2026 con el reel **01j**. **Todos los videos nuevos se hacen así.** El ejemplo completo es `src/v2/reels/01j.tsx`.

## Cómo se ve
- **El plátano es el protagonista** (`marca/personaje-marca.webp`). Actúa dentro de la escena; nunca va pegado en una esquina.
- **Todos los demás también son plátanos**: abuelo, cronista, disenador, retro, morro y mamador. Si falta uno, se agrega en `src/v2/actor.tsx` con su piel, ropa y pelo.
- **Sin logos reales.** El jersey dice KAIBIL y lleva una K.
- **Una toma nueva cada 2 o 3 segundos** (unas 40 por video de 1:45). Cada toma muestra lo que se está diciendo, con un chiste visual.
- **Algo pasa en la palabra exacta**: un gesto, un golpe, un letrero o un cambio de cámara.
- Fondos ilustrados de `public/v2/fondos/`, un poco desenfocados y con la cámara en movimiento.
- Letreros de cómic solo para rematar («¡POC!», «¿CAFÉS?»); que no repitan todo lo que dice la voz.
- Subtítulos grandes de 1 o 2 palabras, amarillos en las fuertes. Ninguna cara queda detrás de ellos (van entre y 1385 y 1515).
- Marca KaibilFootball siempre visible.
- **«JOTO EL QUE NO DÉ LIKE»** en la última toma, unos 3 segundos.
- **Loop**: la última toma termina en la misma pose y encuadre que la primera.
- **Las muertes y tragedias van serias**, sin chistes.

## Cómo se hace un reel nuevo
1. Guion en `textos/<id>.json`; la voz de ElevenLabs (Pablo) en `voz-externa/`.
2. Tiempos: `../.venv/bin/python utilidades/voz_externa.py textos/<id>.json --cola 0.15`
3. Bocas: `../.venv/bin/python utilidades/bocas.py <id>`
4. Fondos que falten: agregarlos a `textos/fondos.json` y `ia/.venv/bin/python utilidades/fondos.py <nombre>`
5. Tomas en `src/v2/reels/<reel>.tsx` y registrarlas en `src/v2/reels/index.ts`.
6. Sonidos en `textos/<reel>-sonidos.json` y `../.venv/bin/python utilidades/mezcla.py <reel> <id>`
7. Revisar cuadros: `node utilidades/hoja.mjs <id del reel> <carpeta> .33 0 30 60 …`
8. Montar: `npx remotion render src/index.ts <id del reel> "listos/<nombre>.mp4" --crf=18 --concurrency=6 --audio-bitrate=256k`
9. Miniatura (como `src/miniaturas/Miniatura01j.tsx`) y `.txt` con el crédito de la música.

Nunca se borra ni se sobrescribe un video anterior de `listos/`.

## Una toma mínima
```tsx
{ t: 12.4, ent: "latigo", r: ({ f, d, g }) => (
  <Camara cam={cam(f, d, { z: 1 }, { z: 1.1 })}>
    <Fondo k="sala" blur={3} />
    <Capa><S>
      <M x={540} y={1800} alto={1400} animo="sorpresa" manoI="abierta"
        pose={actua(f, [[0, {}], [g(12.9), { mi: [40, 700], cab: 6 }]])} />
    </S></Capa>
    <Vineta />
  </Camara>) }
```
`t` y `g(…)` son segundos del audio. `M` es el plátano narrando; `Actor tipo="abuelo"` es otro personaje. `mi` y `md` dicen a dónde va cada mano y el codo se dobla solo.
