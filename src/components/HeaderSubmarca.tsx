"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SUBMARCAS, enlaceActivo, esGrupo, menuVisible, type EnlaceMenu, type IconoMenu, type Submarca } from "@/lib/submarcas";

const ICONOS: Record<IconoMenu, React.ReactNode> = {
  blog: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M14 3v5h5M9 13h6M9 17h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  libro: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 6.5C10.5 5 8 4.5 3 4.5v14c5 0 7.5.5 9 2 1.5-1.5 4-2 9-2v-14c-5 0-7.5.5-9 2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12 6.5v14" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  pergamino: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M8 21h10a2 2 0 0 0 2-2v-1H10v1a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h11a2 2 0 0 1 2 2v13" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4 3a2 2 0 0 0-2 2v2h4M10 8h4M10 12h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  edificio: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20.5h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
};

function Flecha({ abierto }: { abierto: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className={`transition-transform ${abierto ? "rotate-180" : ""}`}>
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EnlaceHijo({ e, onClick, className }: { e: EnlaceMenu; onClick?: () => void; className: string }) {
  const contenido = (
    <>
      {e.icono && <span style={{ color: "var(--color-marca)" }}>{ICONOS[e.icono]}</span>}
      {e.label}
    </>
  );
  return e.externo ? (
    <a href={e.href} target="_blank" rel="noopener noreferrer" onClick={onClick} className={className}>
      {contenido}
    </a>
  ) : (
    <Link href={e.href} onClick={onClick} className={className}>
      {contenido}
    </Link>
  );
}

// Submenú de escritorio (Centro jurídico / Centro fiscal): abre con clic o
// al pasar el mouse; se cierra al salir, con Escape o con clic fuera.
function GrupoEscritorio({ label, hijos }: { label: string; hijos: EnlaceMenu[] }) {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!abierto) return;
    const fuera = (ev: MouseEvent) => {
      if (ref.current && !ref.current.contains(ev.target as Node)) setAbierto(false);
    };
    const escape = (ev: KeyboardEvent) => ev.key === "Escape" && setAbierto(false);
    document.addEventListener("mousedown", fuera);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", fuera);
      document.removeEventListener("keydown", escape);
    };
  }, [abierto]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setAbierto(true)} onMouseLeave={() => setAbierto(false)}>
      <button
        type="button"
        aria-expanded={abierto}
        aria-haspopup="true"
        // Con mouse el submenú ya se abrió al pasar encima: el clic solo lo
        // deja abierto (si alternara, lo cerraría). Se cierra al salir, con
        // Escape o con clic fuera.
        onClick={() => setAbierto(true)}
        className="flex items-center gap-1 text-sm font-medium transition-colors"
        style={{ color: abierto ? "var(--color-texto)" : "var(--color-texto-mute)" }}
      >
        {label}
        <Flecha abierto={abierto} />
      </button>
      {abierto && (
        <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
          <div className="w-52 rounded-xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-1.5 shadow-lg">
            {hijos.map((h) => (
              <EnlaceHijo
                key={h.href}
                e={h}
                onClick={() => setAbierto(false)}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-texto)] hover:bg-[var(--color-bg-elevada)]"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Encabezado de una sub-marca (Legal, Contable): su logo y solo su menú,
// sin selector de tema (el tema es fijo, ver MarcoSitio), carrito ni prueba
// de la plataforma. El botón principal es WhatsApp con la línea de la
// sub-marca en el mensaje.
export function HeaderSubmarca({ submarca, ruta }: { submarca: Submarca; ruta: string }) {
  const c = SUBMARCAS[submarca];
  const menu = menuVisible(c.menu);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [grupoMovil, setGrupoMovil] = useState<string | null>(null);
  const cerrar = () => setMenuAbierto(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-borde)] bg-[var(--color-bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-4 max-[340px]:px-4 sm:gap-4 sm:px-8">
        <Link href={c.inicio} onClick={cerrar} aria-label={c.nombre}>
          <Logo submarca={c.nombre} />
        </Link>

        <nav className="hidden items-center gap-6 whitespace-nowrap lg:flex">
          {menu.map((item) =>
            esGrupo(item) ? (
              <GrupoEscritorio key={item.label} label={item.label} hijos={item.hijos} />
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors"
                style={{ color: enlaceActivo(ruta, item.href, c) ? "var(--color-marca)" : "var(--color-texto-mute)" }}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="https://app.lexyondigital.com.mx"
            className="hidden shrink-0 text-sm font-medium text-[var(--color-texto-mute)] transition-colors hover:text-[var(--color-texto)] xl:inline-block"
          >
            Ir a la plataforma
          </a>

          <a
            href={c.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90 md:inline-block"
            style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)", boxShadow: "var(--halo-accion)" }}
          >
            Escríbenos por WhatsApp
          </a>

          <button
            type="button"
            onClick={() => setMenuAbierto((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={menuAbierto}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-borde)] text-[var(--color-texto)] lg:hidden"
          >
            <span className="text-lg leading-none">{menuAbierto ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav className="flex flex-col gap-1 border-t border-[var(--color-borde)] px-5 py-3 lg:hidden">
          {menu.map((item) => {
            if (esGrupo(item)) {
              const abierto = grupoMovil === item.label;
              return (
                <div key={item.label}>
                  <button
                    type="button"
                    aria-expanded={abierto}
                    onClick={() => setGrupoMovil(abierto ? null : item.label)}
                    className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-texto)]"
                  >
                    {item.label}
                    <Flecha abierto={abierto} />
                  </button>
                  {abierto && (
                    <div className="ml-3 flex flex-col gap-0.5 border-l border-[var(--color-borde)] pl-2">
                      {item.hijos.map((h) => (
                        <EnlaceHijo
                          key={h.href}
                          e={h}
                          onClick={cerrar}
                          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-texto)]"
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            const activo = enlaceActivo(ruta, item.href, c);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={cerrar}
                className="rounded-lg px-3 py-2.5 text-sm font-medium"
                style={{ color: activo ? "var(--color-marca)" : "var(--color-texto)", background: activo ? "var(--color-bg-elevada)" : "transparent" }}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={c.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={cerrar}
            className="mt-2 rounded-lg px-4 py-2.5 text-center text-sm font-semibold"
            style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
          >
            Escríbenos por WhatsApp
          </a>
          <a
            href="https://app.lexyondigital.com.mx"
            className="rounded-lg border border-[var(--color-borde)] px-4 py-2.5 text-center text-sm font-medium text-[var(--color-texto)]"
          >
            Ir a la plataforma
          </a>
        </nav>
      )}
    </header>
  );
}
