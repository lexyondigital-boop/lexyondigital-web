"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import { BotonPreferenciasCookies } from "@/components/MedicionGoogle";
import { SUBMARCAS, esGrupo, menuVisible, submarcaDeRuta, type Submarca } from "@/lib/submarcas";
import { TELEFONO_E164, TELEFONO_VISIBLE } from "@/lib/sitio";

const ENLACE = "hover:text-[var(--color-texto)]";

// En las páginas de una sub-marca va su propio pie; en el resto del sitio,
// el general (lo recibe ya renderado desde el layout).
export function PieSitio({ children }: { children: ReactNode }) {
  const submarca = submarcaDeRuta(usePathname());
  return submarca ? <PieSubmarca submarca={submarca} /> : <>{children}</>;
}

function PieSubmarca({ submarca }: { submarca: Submarca }) {
  const c = SUBMARCAS[submarca];
  return (
    <footer className="border-t border-[var(--color-borde)] bg-[var(--color-bg-elevada)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-4 sm:px-8">
        <div className="sm:col-span-2">
          <Link href={c.inicio} aria-label={c.nombre}>
            <Logo tamaño="sm" submarca={c.nombre} />
          </Link>
          <p className="mt-3 max-w-sm text-sm text-[var(--color-texto-mute)]">{c.descripcion}</p>
          <a
            href={c.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
            style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
          >
            Escríbenos por WhatsApp
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--color-texto)]">{c.nombre}</h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--color-texto-mute)]">
            {menuVisible(c.menu)
              .flatMap((item) => (esGrupo(item) ? item.hijos : [item]))
              .map((e) => (
                <li key={e.href}>
                  {e.externo ? (
                    <a href={e.href} target="_blank" rel="noopener noreferrer" className={ENLACE}>
                      {e.label} ↗
                    </a>
                  ) : (
                    <Link href={e.href} className={ENLACE}>
                      {e.label}
                    </Link>
                  )}
                </li>
              ))}
            <li>
              <a href="https://app.lexyondigital.com.mx" className={ENLACE}>
                Ir a la plataforma
              </a>
            </li>
            <li>
              <Link href="/" className={ENLACE}>
                Ir a LexyonDigital
              </Link>
            </li>
          </ul>
          <h3 className="mt-6 text-sm font-semibold text-[var(--color-texto)]">Contacto</h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--color-texto-mute)]">
            <li>
              <a href={`mailto:${c.correo}`} className={ENLACE}>
                {c.correo}
              </a>
            </li>
            <li>
              <a href={`tel:${TELEFONO_E164}`} className={ENLACE}>
                {TELEFONO_VISIBLE}
              </a>
            </li>
            <li>Atención en línea en todo México</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--color-texto)]">Legal</h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--color-texto-mute)]">
            <li>
              <Link href="/privacidad" className={`underline ${ENLACE}`}>
                Aviso de Privacidad
              </Link>
            </li>
            <li>
              <Link href={`${c.inicio}/privacidad/clientes`} className={`underline ${ENLACE}`}>
                Aviso de privacidad clientes
              </Link>
            </li>
            <li>
              <Link href={`${c.inicio}/privacidad/profesionales`} className={`underline ${ENLACE}`}>
                Aviso de privacidad profesionales
              </Link>
            </li>
            <li>
              <Link href="/terminos" className={`underline ${ENLACE}`}>
                Términos y Condiciones
              </Link>
            </li>
            <li>
              <Link href="/cookies" className={`underline ${ENLACE}`}>
                Política de Cookies
              </Link>
            </li>
            <li>
              <Link href="/descargo-de-responsabilidad" className={`underline ${ENLACE}`}>
                Descargo de responsabilidad
              </Link>
            </li>
            <li>
              <BotonPreferenciasCookies className={`underline ${ENLACE}`} />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-borde)] px-5 py-4 text-center text-xs text-[var(--color-texto-mute)] sm:px-8">
        © {new Date().getFullYear()} {c.nombre} es una línea de{" "}
        <Link href="/" className="underline hover:text-[var(--color-texto)]">
          LexyonDigital
        </Link>
        . Todos los derechos reservados.
      </div>
    </footer>
  );
}
