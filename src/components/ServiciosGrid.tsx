import Link from "next/link";
import { TarjetaVideo } from "@/components/TarjetaVideo";
import { SERVICIOS, type Servicio } from "@/lib/servicios";
import { CONFIG_DIRECTORIO, type TipoDirectorio } from "@/lib/directorio";

// A diferencia de los demás, este no tiene página de detalle propia (sin
// beneficios/pasos/FAQ que mostrar ahí): es una tarjeta que manda directo al
// sitio externo de nuestro aliado, en pestaña nueva.
const URL_PPR = "https://elgueydeloseguross.com.mx/ppr";

// Tarjetas de los directorios (LexyonDigital no presta servicios legales ni
// contables: en esas líneas solo opera el directorio de su sub-marca).
const DIRECTORIOS: { tipo: TipoDirectorio; video: string }[] = [
  { tipo: "legal", video: "abogados" },
  { tipo: "contable", video: "contadores" },
];

// Servicios cuya tarjeta es un video corto (archivos en public/videos).
const VIDEOS: Record<string, string> = { "automatizacion-agentes-ia": "agentes-ia", "paginas-web-seo": "paginas-web", "capacitacion-marketing-digital": "capacitacion" };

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
          Todo lo que necesitas para atender y promocionar tu negocio, y directorios para encontrar al profesional que buscas.
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICIOS.map((s) => VIDEOS[s.slug] ? (
          <TarjetaVideo
            key={s.slug}
            href={`/servicios/${s.slug}`}
            nombre={s.nombre}
            video={`/videos/${VIDEOS[s.slug]}.mp4`}
            mudo={`/videos/${VIDEOS[s.slug]}-mudo.mp4`}
            portada={`/videos/${VIDEOS[s.slug]}.jpg`}
          />
        ) : (
          <Link
            key={s.slug}
            href={`/servicios/${s.slug}`}
            className="group rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6 transition-colors hover:border-[var(--color-borde-alto)]"
          >
            <span
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ background: "color-mix(in srgb, " + colorDe(s.color) + " 14%, transparent)", color: colorDe(s.color) }}
            >
              {ICONOS[s.slug]}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-[var(--color-texto)]">{s.nombre}</h3>
            <p className="mt-2 text-sm text-[var(--color-texto-mute)]">{s.resumen}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[var(--color-marca)]">
              Saber más
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </span>
          </Link>
        ))}

        {DIRECTORIOS.map((d) => (
          <TarjetaVideo
            key={d.tipo}
            href={CONFIG_DIRECTORIO[d.tipo].ruta}
            nombre={CONFIG_DIRECTORIO[d.tipo].tituloListado.replace(/ en México$/, "")}
            video={`/videos/${d.video}.mp4`}
            mudo={`/videos/${d.video}-mudo.mp4`}
            portada={`/videos/${d.video}.jpg`}
          />
        ))}

        <TarjetaVideo
          href={URL_PPR}
          externo
          nombre="Seguros"
          video="/videos/seguros.mp4"
          mudo="/videos/seguros-mudo.mp4"
          portada="/videos/seguros.jpg"
        />
      </div>
    </section>
  );
}
