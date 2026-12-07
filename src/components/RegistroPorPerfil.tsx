"use client";

import Link from "next/link";
import { useState } from "react";
import { evento } from "@/lib/medicion";
import { RegistroForm } from "@/components/RegistroForm";
import type { Paquete } from "@/lib/planes";

// "¿A qué te dedicas?" antes de los planes: abogados, contadores y
// profesionales de la salud se van a los precios de LexyonLegal,
// LexyonContable o LexyonSalud (directorio gratis y sus planes), y de ahí a
// su registro; los demás negocios ven los planes de LexyonDigital.

export type Perfil = "medico" | "otro";

const OPCIONES = [
  { clave: "abogado", texto: "Soy abogado", icono: "⚖️", href: "/abogados/precios#profesionales" },
  { clave: "contador", texto: "Soy contador", icono: "📊", href: "/contadores/precios#profesionales" },
  { clave: "medico", texto: "Soy médico", icono: "🩺", href: "/salud/precios#profesionales" },
  { clave: "otro", texto: "Otro negocio", icono: "🏪", href: null },
] as const;

const CLASE_BOTON =
  "flex min-h-14 items-center justify-center gap-2 rounded-xl px-4 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-marca)]";
const ESTILO_BOTON = { background: "var(--color-accion)", color: "var(--color-accion-fg)" } as const;

export function RegistroPorPerfil({ planInicial, perfilInicial }: { planInicial: Paquete["clave"] | null; perfilInicial: Perfil | null }) {
  // Quien llega de /precios con un plan ya eligió: va directo a los planes.
  const [perfil, setPerfil] = useState<Perfil | null>(perfilInicial ?? (planInicial ? "otro" : null));

  if (!perfil) {
    return (
      <div className="rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6 sm:p-8">
        <h2 className="mb-4 text-center text-base font-semibold text-[var(--color-texto)]">¿A qué te dedicas?</h2>
        <div className="grid grid-cols-2 gap-3">
          {OPCIONES.map((o) =>
            o.href ? (
              <Link key={o.clave} href={o.href} onClick={() => evento("perfil_registro", { perfil: o.clave })} className={CLASE_BOTON} style={ESTILO_BOTON}>
                <span aria-hidden="true">{o.icono}</span>
                {o.texto}
              </Link>
            ) : (
              <button
                key={o.clave}
                type="button"
                onClick={() => {
                  evento("perfil_registro", { perfil: o.clave });
                  setPerfil(o.clave);
                }}
                className={CLASE_BOTON}
                style={ESTILO_BOTON}
              >
                <span aria-hidden="true">{o.icono}</span>
                {o.texto}
              </button>
            ),
          )}
        </div>
        <p className="mt-4 text-center text-xs text-[var(--color-texto-mute)]">Abogados, contadores y profesionales de la salud tienen sus propios planes, con perfil gratis en el directorio.</p>
      </div>
    );
  }

  return (
    <div>
      <p className="mb-3 text-center text-xs text-[var(--color-texto-mute)]">
        {perfil === "medico" ? "Planes para tu consultorio o clínica" : "Planes para tu negocio"} ·{" "}
        <button type="button" onClick={() => setPerfil(null)} className="underline hover:text-[var(--color-texto)]">
          ← Cambiar
        </button>
      </p>
      <RegistroForm key={perfil} planInicial={planInicial} nichoInicial={perfil === "medico" ? "clinicas" : ""} />
    </div>
  );
}
