"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { SUBMARCAS, enlaceActivo, submarcaDeRuta, type Submarca } from "@/lib/submarcas";

// Calculadora Ads y Contacto se ocultan del menú por ahora (a pedido del
// usuario) -- las rutas siguen existiendo, solo no están enlazadas aquí.
const ENLACES = [
  { href: "/", label: "Inicio" },
  { href: "/precios", label: "Precios" },
  { href: "/biblioteca", label: "Biblioteca" },
  { href: "/blog", label: "Blog" },
  { href: "/tienda", label: "Tienda" },
  { href: "/acerca-de", label: "Quiénes somos" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const submarca = submarcaDeRuta(pathname);
  if (submarca) return <HeaderSubmarca submarca={submarca} ruta={pathname} />;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-borde)] bg-[var(--color-bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-4 max-[340px]:px-4 sm:gap-4 sm:px-8">
        <Link href="/" onClick={() => setMenuAbierto(false)}>
          <Logo />
        </Link>

        <nav className="hidden items-center gap-6 whitespace-nowrap lg:flex">
          {ENLACES.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="text-sm font-medium transition-colors"
              style={{ color: pathname === e.href ? "var(--color-marca)" : "var(--color-texto-mute)" }}
            >
              {e.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/tienda"
            aria-label="Carrito"
            className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--color-borde)] text-[var(--color-texto)] transition-colors hover:border-[var(--color-borde-alto)] sm:flex"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M3 4h2l1.6 10.6a2 2 0 0 0 2 1.7h8a2 2 0 0 0 2-1.6L20 8H6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="9.5" cy="20" r="1.4" fill="currentColor" />
              <circle cx="17.5" cy="20" r="1.4" fill="currentColor" />
            </svg>
          </Link>

          <ThemeSwitcher />

          <a
            href="https://app.lexyondigital.com.mx"
            className="hidden shrink-0 text-sm font-medium text-[var(--color-texto-mute)] transition-colors hover:text-[var(--color-texto)] xl:inline-block"
          >
            Ir a la plataforma
          </a>

          <Link
            href="/registro"
            className="hidden shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90 md:inline-block"
            style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)", boxShadow: "var(--halo-accion)" }}
          >
            Prueba gratis
          </Link>

          <button
            type="button"
            onClick={() => setMenuAbierto((v) => !v)}
            aria-label="Abrir menú"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-borde)] text-[var(--color-texto)] lg:hidden"
          >
            <span className="text-lg leading-none">{menuAbierto ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav className="flex flex-col gap-1 border-t border-[var(--color-borde)] px-5 py-3 lg:hidden">
          {ENLACES.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              onClick={() => setMenuAbierto(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium"
              style={{
                color: pathname === e.href ? "var(--color-marca)" : "var(--color-texto)",
                background: pathname === e.href ? "var(--color-bg-elevada)" : "transparent",
              }}
            >
              {e.label}
            </Link>
          ))}
          <Link
            href="/registro"
            onClick={() => setMenuAbierto(false)}
            className="mt-2 rounded-lg px-4 py-2.5 text-center text-sm font-semibold"
            style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
          >
            Prueba gratis
          </Link>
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

// Encabezado de una sub-marca (Legal, Contable): su logo y solo su menú,
// sin selector de tema (el tema es fijo, ver MarcoSitio), carrito ni prueba
// de la plataforma. El botón principal es WhatsApp con la línea de la
// sub-marca en el mensaje.
function HeaderSubmarca({ submarca, ruta }: { submarca: Submarca; ruta: string }) {
  const c = SUBMARCAS[submarca];
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-borde)] bg-[var(--color-bg)]/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-5 py-4 max-[340px]:px-4 sm:gap-4 sm:px-8">
        <Link href={c.inicio} onClick={() => setMenuAbierto(false)} aria-label={`LexyonDigital ${c.nombre}`}>
          <Logo submarca={c.nombre} />
        </Link>

        <nav className="hidden items-center gap-6 whitespace-nowrap lg:flex">
          {c.menu.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="text-sm font-medium transition-colors"
              style={{ color: enlaceActivo(ruta, e.href, c) ? "var(--color-marca)" : "var(--color-texto-mute)" }}
            >
              {e.label}
            </Link>
          ))}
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
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-borde)] text-[var(--color-texto)] lg:hidden"
          >
            <span className="text-lg leading-none">{menuAbierto ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav className="flex flex-col gap-1 border-t border-[var(--color-borde)] px-5 py-3 lg:hidden">
          {c.menu.map((e) => {
            const activo = enlaceActivo(ruta, e.href, c);
            return (
              <Link
                key={e.href}
                href={e.href}
                onClick={() => setMenuAbierto(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium"
                style={{ color: activo ? "var(--color-marca)" : "var(--color-texto)", background: activo ? "var(--color-bg-elevada)" : "transparent" }}
              >
                {e.label}
              </Link>
            );
          })}
          <a
            href={c.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuAbierto(false)}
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
