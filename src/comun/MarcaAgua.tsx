import React from "react";
import { FUENTE } from "./Subtitulos";

/** Nombre del canal que sale en todos los shorts. */
export const MARCA = "KaibilFootball";

/** Marca de agua fija, debajo de los subtítulos y fuera de los botones de TikTok/Reels. */
export const MarcaAgua: React.FC<{ dx?: number }> = ({ dx = 0 }) => (
  <div
    style={{ transform: `translateX(${dx}px)`,
      position: "absolute", left: 0, right: 0, top: 1590, display: "flex", justifyContent: "center",
      pointerEvents: "none",
    }}
  >
    <div
      style={{
        display: "flex", alignItems: "center", gap: 14, padding: "10px 26px", borderRadius: 999,
        background: "rgba(0,0,0,0.38)", opacity: 0.85,
      }}
    >
      <svg width={40} height={40} viewBox="0 0 40 40">
        <circle cx="20" cy="20" r="17" fill="#fff" stroke="#000" strokeWidth="3" />
        <polygon points="20,11 28.6,17.2 25.3,27.3 14.7,27.3 11.4,17.2" fill="#111" />
      </svg>
      <span
        style={{
          fontFamily: FUENTE, fontWeight: 900, fontSize: 40, color: "#fff", letterSpacing: 1,
          textShadow: "0 3px 6px rgba(0,0,0,0.6)",
        }}
      >
        {MARCA}
      </span>
    </div>
  </div>
);
