"use client";

import dynamic from "next/dynamic";

// Carrega o react-confetti em um chunk separado, só no navegador e depois da
// hidratação, para não pesar no bundle inicial nem ser renderizado no servidor.
// Sem width/height, o componente usa o tamanho da janela por padrão.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  return <Confetti recycle={false} style={{ position: "fixed" }} />;
}
