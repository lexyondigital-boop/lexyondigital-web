"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SUBMARCAS, submarcaDeRuta } from "@/lib/submarcas";

// En las páginas de una sub-marca (Legal, Contable, Salud) todo lo de adentro
// toma su tema fijo: las variables de color de [data-theme] aplican a
// cualquier elemento, no solo a <html>, así que basta con envolver.
export function MarcoSitio({ children }: { children: ReactNode }) {
  const submarca = submarcaDeRuta(usePathname());
  return (
    <div
      data-theme={submarca ? SUBMARCAS[submarca].tema : undefined}
      className="flex flex-1 flex-col bg-[var(--color-bg)] text-[var(--color-texto)]"
    >
      {children}
    </div>
  );
}
