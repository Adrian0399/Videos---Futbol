#!/usr/bin/env bash
# Rehace imágenes defectuosas de 04-06, vuelve a montar sus versiones realistas
# (las anteriores se guardan en respaldo/) y luego genera las imágenes de 07-11.
cd "$(dirname "$0")/.."
export PATH="$PWD/../node/bin:$PATH"
PY=ia/.venv/bin/python
$PY utilidades/imagenes.py textos/04-149-autogoles-chilango.json --solo protesta-0 --rehacer
for e in gancho-1 fundacion-1 abuelo-0 bianconeri-1; do $PY utilidades/imagenes.py textos/05-juventus-rosa-chilango.json --solo $e --rehacer; done
$PY utilidades/imagenes.py textos/06-quinto-partido-chilango.json --solo 94_98-0 --rehacer
echo "== imágenes arregladas"
# imágenes de los reels nuevos en segundo plano mientras se monta
( for id in 07-copa-robada-chilango 08-guerra-futbol-chilango 09-tregua-navidad-chilango 10-mundial-barco-chilango 11-dos-balones-chilango; do
    echo "== $id"; $PY utilidades/imagenes.py textos/$id.json 2>&1; done; echo "== imágenes nuevas listas" ) &
while pgrep -f "utilidades/cola.sh" >/dev/null; do sleep 20; done
mkdir -p respaldo
for t in "04 - Un partido que terminó 149 a 0 (chilango)" "05 - La Juventus vestía de rosa (chilango)" "06 - La maldición del quinto partido (chilango)"; do
  [ -f "listos/$t - realista.mp4" ] && mv "listos/$t - realista.mp4" "respaldo/"
done
npx remotion render src/index.ts 04-149-autogoles-chilango-real "listos/04 - Un partido que terminó 149 a 0 (chilango) - realista.mp4" --concurrency=2 --log=error && echo "✓ 04 real"
npx remotion render src/index.ts 05-juventus-rosa-chilango-real "listos/05 - La Juventus vestía de rosa (chilango) - realista.mp4" --concurrency=2 --log=error && echo "✓ 05 real"
npx remotion render src/index.ts 06-quinto-partido-chilango-real "listos/06 - La maldición del quinto partido (chilango) - realista.mp4" --concurrency=2 --log=error && echo "✓ 06 real"
wait
echo "✓ arreglos terminados"
