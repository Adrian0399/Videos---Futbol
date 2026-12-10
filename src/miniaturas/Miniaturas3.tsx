import React from "react";
import { AbsoluteFill } from "remotion";
import { Balon } from "../comun/Balon";
import { En, Etiqueta, Texto } from "../comun/piezas";
import { Bandera, Fondo } from "../comun/escenario";
import { MarcaAgua } from "../comun/MarcaAgua";
import { Gente } from "../comun/kit";
import { Arbolito, Trinchera } from "../comun/dibujos";
import { Copa } from "../shorts/03-perro-copa";

// Miniaturas (portadas) de los reels 07b, 08b y 09b. Lo importante entre y 300 y 1600 (recorte 4:5).
const Sticker: React.FC<{ x: number; y: number; g?: number; fondo?: string; children: string }> = ({ x, y, g = 12, fondo = "#e63946", children }) => (
  <En x={x} y={y} quieto giro={g}>
    <div style={{ background: fondo, border: "8px solid #000", borderRadius: 24, padding: "12px 30px", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
      <Texto size={60} borde={9}>{children}</Texto>
    </div>
  </En>
);
const Brillo: React.FC<{ y: number }> = ({ y }) => (
  <div style={{ position: "absolute", left: 20, top: y - 520, width: 1040, height: 1040, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,240,170,0.5), transparent 65%)" }} />
);

export const Miniatura07b: React.FC = () => (
  <AbsoluteFill>
    <Fondo a="#ffd60a" b="#0b5d2a" rayos f={0} cy="50%" />
    <Brillo y={930} />
    <En x={540} y={300} quieto giro={-3}><Texto size={110} borde={14}>La Copa del Mundo</Texto></En>
    <En x={540} y={450} quieto giro={-3}><Texto size={140} color="#e63946" borde={18}>que se chingaron</Texto></En>
    <En x={600} y={960} quieto><Gente size={330} color="#222" short="#111" cara="risa" antifaz sombrero="ratero" brazo={120} paso={1} /></En>
    <En x={860} y={820} quieto giro={12}><Copa h={420} /></En>
    <En x={220} y={860} quieto giro={-8}><Copa h={300} fantasma /></En>
    <Sticker x={240} y={640} g={-10}>Neta</Sticker>
    <En x={540} y={1450} quieto giro={3}><Texto size={110} color="#ffd60a" borde={16}>¡Y nunca apareció!</Texto></En>
    <MarcaAgua />
  </AbsoluteFill>
);

const AZUL = "#0047ab";
export const Miniatura08b: React.FC = () => (
  <AbsoluteFill>
    <Fondo a="#ff9f1c" b="#6a040f" rayos f={0} cy="50%" />
    <Brillo y={900} />
    <En x={540} y={300} quieto giro={-3}><Texto size={120} borde={14}>¿Una guerra</Texto></En>
    <En x={540} y={460} quieto giro={-3}><Texto size={150} color="#ffd60a" borde={18}>por futbol?</Texto></En>
    <En x={540} y={880} quieto><Balon size={460} ry={0.5} rx={0.3} /></En>
    <En x={170} y={1000} quieto><Gente size={230} color={AZUL} short="#fff" cara="enojado" brazo={20} /></En>
    <En x={910} y={1000} quieto><Gente size={230} color="#fff" short="#00bce4" cara="enojado" brazo={160} /></En>
    <En x={210} y={640} quieto giro={-10}><Bandera colores={[AZUL, "#fff", AZUL]} w={220} /></En>
    <En x={870} y={640} quieto giro={10}><Bandera colores={["#00bce4", "#fff", "#00bce4"]} w={220} extra={<span style={{ color: "#00bce4", fontSize: 26 }}>★★★★★</span>} /></En>
    <En x={540} y={1440} quieto giro={2}><Etiqueta fondo="#111" color="#ffd60a" size={70}>1969 · 100 horas</Etiqueta></En>
    <MarcaAgua />
  </AbsoluteFill>
);

export const Miniatura09b: React.FC = () => (
  <AbsoluteFill>
    <Fondo a="#e5e5e5" b="#3d405b" rayos f={0} cy="50%" />
    <Brillo y={880} />
    <Trinchera top={1180} />
    <En x={540} y={300} quieto giro={-3}><Texto size={130} borde={16}>Cascarita</Texto></En>
    <En x={540} y={450} quieto giro={-3}><Texto size={130} color="#e63946" borde={16}>en plena guerra</Texto></En>
    <En x={230} y={950} quieto><Gente size={280} color="#6b7f3a" short="#4a5a28" cara="risa" brazo={60} acc={["gorro-navidad"]} /></En>
    <En x={850} y={950} quieto><Gente size={280} color="#5a5f66" short="#3a3f44" cara="risa" brazo={120} acc={["gorro-navidad"]} /></En>
    <En x={540} y={860} quieto><Balon size={300} ry={0.5} rx={0.3} /></En>
    <En x={930} y={540} quieto giro={8}><Arbolito f={0} h={220} /></En>
    <Sticker x={220} y={640} g={-10}>No mames</Sticker>
    <En x={540} y={1450} quieto giro={3}><Etiqueta fondo="#d62828" color="#fff" size={80}>🎄 Navidad 1914</Etiqueta></En>
    <MarcaAgua />
  </AbsoluteFill>
);
