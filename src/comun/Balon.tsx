import React from "react";

/**
 * Balón clásico en 3D de verdad (icosaedro truncado: 12 pentágonos + 20 hexágonos) dibujado en SVG.
 * Se puede girar, "explotar" en sus 32 piezas y pintar de un solo color.
 */
type V = [number, number, number];
const PHI = (1 + Math.sqrt(5)) / 2;
const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: V, k: number): V => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V): V => mul(a, 1 / Math.hypot(a[0], a[1], a[2]));
const lerp = (a: V, b: V, t: number): V => add(a, mul(sub(b, a), t));

type Cara = { tipo: "pent" | "hex"; puntos: V[]; centro: V };

const construir = (): Cara[] => {
  const ico: V[] = [];
  for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) {
    ico.push([0, s1, s2 * PHI], [s1, s2 * PHI, 0], [s2 * PHI, 0, s1]);
  }
  const vecinos = (i: number) =>
    ico.map((_, j) => j).filter((j) => j !== i && Math.abs(Math.hypot(...sub(ico[i], ico[j])) - 2) < 1e-6);

  const ordenar = (pts: V[]): V[] => {
    const c = norm(pts.reduce((acc, p) => add(acc, p), [0, 0, 0] as V));
    const u = norm(sub(pts[0], mul(c, dot(pts[0], c))));
    const w = cross(c, u);
    return [...pts].sort((a, b) => Math.atan2(dot(a, w), dot(a, u)) - Math.atan2(dot(b, w), dot(b, u)));
  };
  // curva cada lado del polígono sobre la esfera
  const curvar = (pts: V[]): V[] => {
    const out: V[] = [];
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length];
      for (let k = 0; k < 6; k++) out.push(norm(lerp(p, q, k / 6)));
    });
    return out;
  };

  const caras: Cara[] = [];
  ico.forEach((v, i) => {
    const pts = ordenar(vecinos(i).map((j) => lerp(v, ico[j], 1 / 3)));
    caras.push({ tipo: "pent", puntos: curvar(pts), centro: norm(v) });
  });
  for (let a = 0; a < 12; a++) for (let b = a + 1; b < 12; b++) for (let c = b + 1; c < 12; c++) {
    const na = vecinos(a);
    if (!na.includes(b) || !na.includes(c) || !vecinos(b).includes(c)) continue;
    const [A, B, C] = [ico[a], ico[b], ico[c]];
    const pts = ordenar([lerp(A, B, 1 / 3), lerp(A, B, 2 / 3), lerp(B, C, 1 / 3), lerp(B, C, 2 / 3), lerp(C, A, 1 / 3), lerp(C, A, 2 / 3)]);
    caras.push({ tipo: "hex", puntos: curvar(pts), centro: norm(add(add(A, B), C)) });
  }
  return caras;
};
const CARAS = construir();
export const NUM_PIEZAS = CARAS.length; // 32

/** Giro que deja un pentágono mirando de frente con una punta hacia arriba (como el balón dibujado). */
export const FRENTE = (() => {
  const rx = Math.atan2(1, PHI); // lleva el pentágono de (0, 1, φ) al centro
  const cara = CARAS.find((c) => Math.abs(c.centro[0]) < 1e-6 && c.centro[1] > 0 && c.centro[2] > 0 && c.tipo === "pent")!;
  const [x, y] = ((p: V): V => [p[0], p[1] * Math.cos(rx) - p[2] * Math.sin(rx), 0])(cara.puntos[0]);
  return { rx, rz: -Math.PI / 2 - Math.atan2(y, x) };
})();

const girar = (p: V, rx: number, ry: number, rz: number): V => {
  let [x, y, z] = p;
  [y, z] = [y * Math.cos(rx) - z * Math.sin(rx), y * Math.sin(rx) + z * Math.cos(rx)];
  [x, z] = [x * Math.cos(ry) + z * Math.sin(ry), -x * Math.sin(ry) + z * Math.cos(ry)];
  [x, y] = [x * Math.cos(rz) - y * Math.sin(rz), x * Math.sin(rz) + y * Math.cos(rz)];
  return [x, y, z];
};

const LUZ = norm([-0.5, -0.7, 0.9]);
const tono = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(Math.min(255, v * k)));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

export const Balon: React.FC<{
  size: number;
  rx?: number;
  ry?: number;
  rz?: number;
  /** 0 = balón entero, 1 = piezas separadas */
  explotar?: number;
  /** cuántas piezas se ven (para contarlas una a una) */
  visibles?: number;
  colorPent?: string;
  colorHex?: string;
  sombra?: boolean;
  style?: React.CSSProperties;
}> = ({ size, rx = 0, ry = 0, rz = 0, explotar = 0, visibles = 32, colorPent = "#151515", colorHex = "#f4f4f4", sombra = true, style }) => {
  const R = size / 2;
  const caras = CARAS.map((c, i) => {
    const centro = girar(c.centro, rx, ry, rz);
    const desp = mul(centro, explotar * 0.75);
    const pts = c.puntos.map((p) => add(girar(p, rx, ry, rz), desp));
    return { i, c, centro, pts, z: centro[2] + desp[2] };
  })
    .filter((x) => x.i < visibles)
    .sort((a, b) => a.z - b.z);

  const lado = size * 2.2;
  const o = lado / 2;
  return (
    <svg width={lado} height={lado} viewBox={`0 0 ${lado} ${lado}`} style={{ overflow: "visible", ...style }}>
      <defs>
        <radialGradient id="brillo" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#fff" stopOpacity={0.55} />
          <stop offset="35%" stopColor="#fff" stopOpacity={0.08} />
          <stop offset="100%" stopColor="#000" stopOpacity={0.35} />
        </radialGradient>
      </defs>
      {sombra && explotar < 0.05 && (
        <ellipse cx={o} cy={o + R * 1.08} rx={R * 0.85} ry={R * 0.16} fill="rgba(0,0,0,0.35)" />
      )}
      {explotar < 0.05 && <circle cx={o} cy={o} r={R} fill="#333" />}
      {caras.map(({ i, c, centro, pts, z }) => {
        const visible = explotar > 0.05 ? centro[2] > -0.15 || true : true;
        if (!visible) return null;
        const luz = 0.45 + 0.6 * Math.max(0, dot(centro, LUZ));
        const atras = z < 0 && explotar > 0.05 ? 0.55 : 1;
        const base = c.tipo === "pent" ? colorPent : colorHex;
        const d = pts.map((p, k) => `${k ? "L" : "M"}${(o + p[0] * R).toFixed(1)},${(o + p[1] * R).toFixed(1)}`).join("") + "Z";
        return (
          <path key={i} d={d} fill={tono(base, luz * atras)} stroke="#2a2a2a" strokeWidth={Math.max(1.5, size / 160)} strokeLinejoin="round" />
        );
      })}
      {explotar < 0.05 && <circle cx={o} cy={o} r={R} fill="url(#brillo)" />}
    </svg>
  );
};

/** Pentágono / hexágono plano para iconos. */
export const Poligono: React.FC<{ lados: number; size: number; color: string; borde?: string }> = ({ lados, size, color, borde = "#000" }) => {
  const r = size / 2 - 6;
  const pts = Array.from({ length: lados }, (_, k) => {
    const a = -Math.PI / 2 + (k * 2 * Math.PI) / lados;
    return `${size / 2 + r * Math.cos(a)},${size / 2 + r * Math.sin(a)}`;
  }).join(" ");
  return (
    <svg width={size} height={size}>
      <polygon points={pts} fill={color} stroke={borde} strokeWidth={8} strokeLinejoin="round" />
    </svg>
  );
};
