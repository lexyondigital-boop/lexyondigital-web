import Link from "next/link";
import { TarjetaVideo } from "@/components/TarjetaVideo";
import { SERVICIOS, type Servicio } from "@/lib/servicios";
import { CONFIG_DIRECTORIO, type TipoDirectorio } from "@/lib/directorio";

// A diferencia de los demás, este no tiene página de detalle propia (sin
// beneficios/pasos/FAQ que mostrar ahí): es una tarjeta que manda directo al
// sitio externo de nuestro aliado, en pestaña nueva.
const URL_PPR = "https://elgueydeloseguross.com.mx/ppr";

// Las fichas de Legal y Contable llevan al directorio de su sub-marca
// (/abogados, /contadores) con la descripción de ese directorio.
const DIRECTORIO: Record<string, TipoDirectorio> = { "asesoria-legal": "legal", contabilidad: "contable" };

function fichaDe(s: Servicio) {
  const tipo = DIRECTORIO[s.slug];
  if (!tipo) return { href: `/servicios/${s.slug}`, nombre: s.nombre, resumen: s.resumen };
  const c = CONFIG_DIRECTORIO[tipo];
  return { href: c.ruta, nombre: c.tituloListado.replace(/ en México$/, ""), resumen: c.descripcion };
}

// Servicios cuya tarjeta es un video corto (archivos en public/videos).
const VIDEOS: Record<string, string> = { "automatizacion-agentes-ia": "agentes-ia", "paginas-web-seo": "paginas-web", "capacitacion-marketing-digital": "capacitacion", "asesoria-legal": "abogados", contabilidad: "contadores" };

const ICONOS: Record<string, React.ReactNode> = {
  "paginas-web-seo": (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4.5" width="18" height="15" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M3 8.5h18" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="11" cy="14" r="2.6" stroke="currentColor" strokeWidth="1.6" />
      <path d="m13 16 2.2 2.2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  "capacitacion-marketing-digital": (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path d="M3 10v4l4 1 12 4V5L7 9l-4 1Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  ),
  "asesoria-legal": (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3v18M6 7l-3 6a3 3 0 0 0 6 0l-3-6ZM18 7l-3 6a3 3 0 0 0 6 0l-3-6ZM6 7h12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  contabilidad: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="3.5" width="16" height="17" rx="1.8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  ),
  "automatizacion-agentes-ia": (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 12a8 8 0 1 1 3.3 6.5L4 20l1.3-3.6A7.96 7.96 0 0 1 4 12Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

// --color-icono (solo en Tornasol Claro) pinta todos los íconos de un mismo
// turquesa; en los demás temas no existe y cada ficha usa su color.
function colorDe(color: Servicio["color"]) {
  const propio = color === "ia" ? "var(--color-ia)" : color === "datos" ? "var(--color-datos)" : "var(--color-marca)";
  return `var(--color-icono, ${propio})`;
}

export function ServiciosGrid() {
  return (
    <section id="servicios" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
      <div className="mx-auto max-w-xl text-center">
        <h2 className="text-3xl font-bold text-[var(--color-texto)]">Nuestros servicios</h2>
        <p className="mt-3 text-[var(--color-texto-mute)]">
          Todo lo que necesitas para operar, promocionar y proteger tu negocio, en un solo lugar.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICIOS.map((s) => VIDEOS[s.slug] ? (
          <TarjetaVideo
            key={s.slug}
            href={fichaDe(s).href}
            nombre={fichaDe(s).nombre}
            video={`/videos/${VIDEOS[s.slug]}.mp4`}
            mudo={`/videos/${VIDEOS[s.slug]}-mudo.mp4`}
            portada={`/videos/${VIDEOS[s.slug]}.jpg`}
          />
        ) : (
          <Link
            key={s.slug}
            href={fichaDe(s).href}
            className="group rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6 transition-colors hover:border-[var(--color-borde-alto)]"
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ background: "color-mix(in srgb, " + colorDe(s.color) + " 14%, transparent)", color: colorDe(s.color) }}
            >
              {ICONOS[s.slug]}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-[var(--color-texto)]">{fichaDe(s).nombre}</h3>
            <p className="mt-2 text-sm text-[var(--color-texto-mute)]">{fichaDe(s).resumen}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-marca)]">
              Saber más
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </Link>
        ))}

        <a
          href={URL_PPR}
          target="_blank"
          rel="noopener noreferrer"
          className="group rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6 transition-colors hover:border-[var(--color-borde-alto)]"
        >
          <span
            className="flex h-12 w-12 items-center justify-center rounded-xl"
            style={{ background: "color-mix(in srgb, var(--color-icono, var(--color-marca)) 14%, transparent)", color: "var(--color-icono, var(--color-marca))" }}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 3 4 6.5v5c0 5 3.4 8.4 8 9.5 4.6-1.1 8-4.5 8-9.5v-5L12 3Z"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path d="m9 12 2 2 4-4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3 className="mt-4 text-lg font-semibold text-[var(--color-texto)]">Seguros</h3>
          <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
            El único instrumento en México que hace crecer tu dinero mientras te devuelve impuestos cada año. Empieza
            con lo que gastas en un fin de semana.
          </p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-marca)]">
            Saber más
            <span className="transition-transform group-hover:translate-x-0.5">→</span>
          </span>
        </a>
      </div>
    </section>
  );
}
