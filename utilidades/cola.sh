#!/usr/bin/env bash
# Cola de montaje: primero las versiones con dibujos y, cuando estén todas las imágenes de un reel,
# su versión realista. Nunca sobrescribe un vídeo que ya exista.
cd "$(dirname "$0")/.."
export PATH="$PWD/../node/bin:$PATH"

montar() { # composición, archivo de salida
  if [ -f "listos/$2" ]; then echo "· ya existe: $2"; return; fi
  npx remotion render src/index.ts "$1" "listos/$2" --concurrency=2 --log=error && echo "✓ $2"
}

imagenes_listas() { # id del reel → 0 si todas sus imágenes existen y no se está generando ninguna de ese reel
  ../.venv/bin/python - "$1" <<'EOF'
import json, os, sys
i = sys.argv[1]
d = json.load(open(f"textos/{i}.json", encoding="utf-8"))
falta = [f"{f['escena']}-{k}" for f in d["frases"] for k, im in enumerate(f.get("imagenes", []))
         if im.get("prompt") and not os.path.exists(f"public/{i}/img/{f['escena']}-{k}.png")]
sys.exit(1 if falta else 0)
EOF
}

esperar_y_montar() { # id, título
  until imagenes_listas "$1"; do sleep 60; done
  montar "$1-real" "$2 - realista.mp4"
}

montar 04-149-autogoles-chilango "04 - Un partido que terminó 149 a 0 (chilango).mp4"
montar 05-juventus-rosa-chilango "05 - La Juventus vestía de rosa (chilango).mp4"
montar 06-quinto-partido-chilango "06 - La maldición del quinto partido (chilango).mp4"

esperar_y_montar 01-balon-telstar-chilango "01b - Por qué el pinche balón tiene manchas negras (chilango)"
esperar_y_montar 02-tarjetas-semaforo-chilango "02 - Las tarjetas las inventó un wey en un semáforo (chilango)"
esperar_y_montar 04-149-autogoles-chilango "04 - Un partido que terminó 149 a 0 (chilango)"
esperar_y_montar 05-juventus-rosa-chilango "05 - La Juventus vestía de rosa (chilango)"
esperar_y_montar 06-quinto-partido-chilango "06 - La maldición del quinto partido (chilango)"
echo "✓ cola terminada"
