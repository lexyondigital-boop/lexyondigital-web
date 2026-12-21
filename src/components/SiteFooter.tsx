import Link from "next/link";
import { Logo } from "@/components/Logo";
import { BotonPreferenciasCookies } from "@/components/MedicionGoogle";
import { REDES_SOCIALES, TELEFONO_E164, TELEFONO_VISIBLE, URL_RESENA_GOOGLE, URL_WHATSAPP } from "@/lib/sitio";

const ESTILO_RED = {
  facebook: { label: "Facebook", color: "#1877f2", icon: "f" },
  instagram: { label: "Instagram", color: "#e1306c", icon: "ig" },
  tiktok: { label: "TikTok", color: "#000000", icon: "tt" },
  youtube: { label: "YouTube", color: "#ff0000", icon: "yt" },
};

const REDES = [
  ...REDES_SOCIALES.filter((r) => r.url).map((r) => ({ ...ESTILO_RED[r.red], href: r.url as string })),
  { label: "WhatsApp", href: URL_WHATSAPP, color: "#25d366", icon: "wa" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-borde)] bg-[var(--color-bg-elevada)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:grid-cols-4">
        <div className="sm:col-span-2">
          <Logo tamaño="sm" />
          <p className="mt-3 max-w-xs text-sm text-[var(--color-texto-mute)]">
            Automatización con inteligencia artificial, marketing digital y un directorio de abogados, contadores y
            profesionales de la salud — todo lo que un negocio necesita para crecer, en un solo lugar.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--color-texto)]">Contacto</h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--color-texto-mute)]">
            <li>
              <Link href="/acerca-de" className="hover:text-[var(--color-texto)]">
                Quiénes somos
              </Link>
            </li>
            <li>
              <Link href="/abogados" className="hover:text-[var(--color-texto)]">
                Directorio de abogados
              </Link>
            </li>
            <li>
              <Link href="/contadores" className="hover:text-[var(--color-texto)]">
                Directorio de contadores
              </Link>
            </li>
            <li>
              <Link href="/salud" className="hover:text-[var(--color-texto)]">
                Directorio de salud
              </Link>
            </li>
            <li>contacto@lexyondigital.com.mx</li>
            <li>
              <a href={`tel:${TELEFONO_E164}`} className="hover:text-[var(--color-texto)]">
                {TELEFONO_VISIBLE}
              </a>
            </li>
            <li>www.lexyondigital.com.mx</li>
          </ul>
          <h3 className="mt-6 text-sm font-semibold text-[var(--color-texto)]">Síguenos</h3>
          <div className="mt-3 flex gap-2.5">
            {REDES.map((r) => (
              <a
                key={r.label}
                href={r.href}
                target="_blank"
                rel="noreferrer me"
                aria-label={r.label}
                className="flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white"
                style={{ background: r.color }}
              >
                {r.icon}
              </a>
            ))}
          </div>
          <a
            href={URL_RESENA_GOOGLE}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--color-borde)] px-3.5 py-2 text-sm font-medium text-[var(--color-texto)] transition-colors hover:border-[var(--color-marca)]"
          >
            <span aria-hidden="true">⭐</span> Déjanos tu reseña en Google
          </a>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[var(--color-texto)]">Legal</h3>
          <ul className="mt-3 space-y-2 text-sm text-[var(--color-texto-mute)]">
            <li>
              <Link href="/privacidad" className="underline hover:text-[var(--color-texto)]">
                Aviso de Privacidad
              </Link>
            </li>
            <li>
              <Link href="/privacidad/clientes" className="underline hover:text-[var(--color-texto)]">
                Aviso de privacidad clientes
              </Link>
            </li>
            <li>
              <Link href="/privacidad/profesionales" className="underline hover:text-[var(--color-texto)]">
                Aviso de privacidad profesionales
              </Link>
            </li>
            <li>
              <Link href="/terminos" className="underline hover:text-[var(--color-texto)]">
                Términos y Condiciones
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="underline hover:text-[var(--color-texto)]">
                Política de Cookies
              </Link>
            </li>
            <li>
              <Link href="/descargo-de-responsabilidad" className="underline hover:text-[var(--color-texto)]">
                Descargo de responsabilidad
              </Link>
            </li>
            <li>
              <BotonPreferenciasCookies className="underline hover:text-[var(--color-texto)]" />
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--color-borde)] px-5 py-4 text-center text-xs text-[var(--color-texto-mute)] sm:px-8">
        © {new Date().getFullYear()} LexyonDigital. Todos los derechos reservados.
      </div>
    </footer>
  );
}
