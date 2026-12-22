// Saca cuadros sueltos de un reel, en paralelo, para revisarlo antes de montarlo:
// node utilidades/hoja.mjs <id> <carpeta> <escala> <cuadro> <cuadro> …
import { bundle } from "@remotion/bundler"; import { selectComposition, renderStill, openBrowser } from "@remotion/renderer"; import path from "path";
const [id, out, esc, ...fr] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts") }), br = await openBrowser("chrome");
const composition = await selectComposition({ serveUrl, id, inputProps: { id }, puppeteerInstance: br });
const q = [...fr]; await Promise.all(Array.from({ length: 5 }, async () => { while (q.length) { const n = q.shift(); await renderStill({ serveUrl, composition, inputProps: { id }, frame: +n, scale: +esc, output: `${out}/c${String(n).padStart(4, "0")}.png`, puppeteerInstance: br }); } }));
await br.close({ silent: true }); process.exit(0);
