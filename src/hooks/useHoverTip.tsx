"use client";

import { useState, type CSSProperties, type FocusEvent, type PointerEvent } from "react";
import { HoverTip, type HoverTipContent } from "@/components/molecules/HoverTip";

interface TipState {
  x: number;
  y: number;
  content: HoverTipContent;
}

const HALF_WIDTH = 143; // mitad del ancho máximo del tooltip + margen
const ROOM_ABOVE = 260;

/** Tooltip que sigue al cursor y también aparece con el teclado. Uso: `<li {...bind(contenido)}>` y pintar `tip`. */
export const useHoverTip = () => {
  const [state, setState] = useState<TipState | null>(null);
  const hide = () => setState(null);

  const bind = (content: HoverTipContent) => ({
    onPointerMove: (e: PointerEvent) => setState({ x: e.clientX, y: e.clientY, content }),
    onPointerLeave: hide,
    onFocus: (e: FocusEvent) => {
      const r = e.currentTarget.getBoundingClientRect();
      setState({ x: r.left + r.width / 2, y: r.top, content });
    },
    onBlur: hide,
  });

  let tip = null;
  if (state) {
    const below = state.y < ROOM_ABOVE;
    const style: CSSProperties = {
      position: "fixed",
      zIndex: 60,
      pointerEvents: "none",
      left: Math.min(Math.max(state.x, HALF_WIDTH), window.innerWidth - HALF_WIDTH),
      top: below ? state.y + 22 : state.y - 14,
      transform: `translate(-50%, ${below ? "0" : "-100%"})`,
    };
    tip = <div role="status" style={style}><HoverTip {...state.content} /></div>;
  }
  return { bind, tip };
};
