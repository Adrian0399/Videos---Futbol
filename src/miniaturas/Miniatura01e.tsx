import React from "react";
import { AbsoluteFill } from "remotion";
import { Balon } from "../comun/Balon";
import { En, Etiqueta, Texto } from "../comun/piezas";
import { Fondo, Persona } from "../comun/escenario";
import { MarcaAgua } from "../comun/MarcaAgua";
import { PartidoMini, Tele } from "../shorts/01-balon-telstar";
import { Abuelito, BalonCuero } from "../shorts/01c-balon-blanco-negro";

// Miniatura (portada) del reel 01e. Lo importante va entre y 300 y 1600 para que no se corte en el recorte 4:5.
export const Miniatura01e: React.FC = () => (
  <AbsoluteFill>
    <Fondo a="#2a9150" b="#041309" rayos f={0} cy="48%" />
    <div style={{ position: "absolute", left: 540 - 520, top: 900 - 520, width: 1040, height: 1040, borderRadius: "50%",
      background: "radial-gradient(circle, rgba(255,240,170,0.55), transparent 65%)" }} />
    <En x={540} y={300} quieto giro={-3}><Texto size={100} borde={14}>¿Por qué el balón es</Texto></En>
    <En x={540} y={450} quieto giro={-3}>
      <div style={{ display: "flex", gap: 30 }}>
        <Texto size={170} color="#fff" borde={20}>Blanco</Texto>
        <Texto size={170} color="#ffd60a" borde={20}>y</Texto>
      </div>
    </En>
    <En x={540} y={620} quieto giro={-3}><Texto size={190} color="#111" borde={0} style={{ WebkitTextStroke: "16px #fff", paintOrder: "stroke fill" }}>Negro?</Texto></En>
    <En x={570} y={1010} quieto><Balon size={560} ry={0.6} rx={0.3} /></En>
    <En x={150} y={900} quieto giro={-18}><BalonCuero size={210} /></En>
    <En x={160} y={760} quieto giro={-10}><Etiqueta fondo="#5e3412" color="#fff" size={40}>Antes</Etiqueta></En>
    <En x={230} y={1250} quieto giro={-6}>
      <div style={{ transform: "scale(0.38)", filter: "grayscale(1)" }}><Tele f={0}><PartidoMini f={0} opacidadBalon={0.15} /></Tele></div>
    </En>
    <En x={890} y={1230} quieto><Abuelito size={230} cara="enojado" brazo={160} /></En>
    <En x={540} y={1490} quieto giro={3}><Texto size={115} color="#ffd60a" borde={16}>¡Culpa de tu abuelito!</Texto></En>
    <En x={850} y={790} quieto giro={14}>
      <div style={{ background: "#e63946", border: "8px solid #000", borderRadius: 24, padding: "12px 30px", boxShadow: "0 10px 0 rgba(0,0,0,0.45)" }}>
        <Texto size={56} borde={9}>No mames</Texto>
      </div>
    </En>
    <MarcaAgua />
  </AbsoluteFill>
);
