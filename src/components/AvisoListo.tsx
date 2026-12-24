"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Mensaje que reemplaza a un formulario al enviarlo («revisa tu correo»…).
// El formulario es más largo que el mensaje, así que la pantalla se quedaba
// abajo, donde estaba el botón, y el mensaje quedaba fuera de vista: al
// aparecer se centra en la pantalla y recibe el foco (lectores de pantalla).
export function AvisoListo({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const suave = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: suave ? "smooth" : "auto", block: "center" });
    el.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className={`scroll-mt-24 outline-none ${className ?? ""}`}>
      {children}
    </div>
  );
}
