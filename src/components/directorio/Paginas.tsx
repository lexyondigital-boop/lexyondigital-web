import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { metadataPagina } from "@/lib/metadata-pagina";
import { NOMBRE_SITIO, URL_SITIO, URL_WHATSAPP } from "@/lib/sitio";
import {
  buscarPerfiles,
  CONFIG_DIRECTORIO,
  especialidadesDe,
  ESTADOS_MEXICO,
  iniciales,
  MODALIDADES,
  nombreVisible,
  perfilPorSlug,
  promedioDe,
  resenasPublicas,
  redesVisibles,
  type Especialidad,
  type PerfilPublico,
  type TipoDirectorio,
} from "@/lib/directorio";
import { SolicitudForm } from "@/components/directorio/SolicitudForm";
import { ResenaForm } from "@/components/directorio/ResenaForm";
import { RegistroDirectorioForm } from "@/components/directorio/RegistroDirectorioForm";
import { RedesSociales } from "@/components/directorio/RedesSociales";

// Páginas del directorio, compartidas por /abogados, /contadores y /salud (las
// rutas solo eligen el tipo).

type ParamsBusqueda = Promise<{ [k: string]: string | string[] | undefined }>;

const TARJETA = "rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-5";
const INPUT =
  "w-full rounded-lg border border-[var(--color-borde)] bg-[var(--color-bg-elevada)] px-3 py-2.5 text-sm text-[var(--color-texto)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-marca)]";
const BOTON_ACCION = "inline-block rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90";
const BOTON_SECUNDARIO =
  "inline-block rounded-full border border-[var(--color-borde)] px-6 py-3 text-sm font-semibold text-[var(--color-texto)] hover:border-[var(--color-marca)]";

function texto(v: string | string[] | undefined): string {
  return (Array.isArray(v) ? v[0] : v) ?? "";
}

function jsonLd(datos: unknown) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />;
}

function urlWhatsapp(linea: string): string {
  return `${URL_WHATSAPP}?text=${encodeURIComponent(`Hola, ${linea}. Busco un profesional en el directorio.`)}`;
}

function Estrellas({ n, className = "" }: { n: number; className?: string }) {
  const llenas = Math.max(0, Math.min(5, Math.round(n)));
  return (
    <span className={`tracking-tight ${className}`} aria-hidden="true">
      <span className="text-amber-400">{"★".repeat(llenas)}</span>
      <span className="text-[var(--color-borde)]">{"★".repeat(5 - llenas)}</span>
    </span>
  );
}

function textoCalificaciones(total: number) {
  return `${total} ${total === 1 ? "calificación" : "calificaciones"}`;
}

const FECHA_RESENA = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric" });

function Aviso({ tipo }: { tipo: TipoDirectorio }) {
  const c = CONFIG_DIRECTORIO[tipo];
  return (
    <p className="mt-12 text-xs leading-relaxed text-[var(--color-texto-mute)]">
      Los {c.plural} del directorio son profesionales independientes. LexyonDigital revisa su cédula profesional antes de publicar el perfil (cuando lo
      indica la etiqueta &ldquo;Cédula verificada&rdquo;), pero no presta sus servicios, no cobra sus honorarios ni responde por la calidad o el
      resultado de su atención: la relación es solo entre tú y el profesional, y el alcance y los honorarios los acuerdas directamente con él o ella
      (ver los{" "}
      <Link href="/terminos#relacion" className="underline">
        Términos, sección 8.3
      </Link>{" "}
      y el{" "}
      <Link href="/descargo-de-responsabilidad" className="underline">
        Descargo de responsabilidad
      </Link>
      ).
      {tipo === "salud" && " El directorio no es un servicio de urgencias: si tu vida o la de alguien más está en riesgo, llama al 911."}
    </p>
  );
}

// Foto del perfil o, si no tiene, sus iniciales en el color de la marca.
function FotoPerfil({ p, tamaño }: { p: PerfilPublico; tamaño: number }) {
  const clase = "shrink-0 overflow-hidden rounded-2xl border border-[var(--color-borde)] bg-[var(--color-bg-elevada)]";
  if (p.foto_url) {
    return (
      <Image
        src={p.foto_url}
        alt={`Foto de ${nombreVisible(p)}`}
        width={tamaño}
        height={tamaño}
        sizes={`${tamaño}px`}
        className={`${clase} object-cover`}
        style={{ width: tamaño, height: tamaño }}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={`${clase} flex items-center justify-center font-bold text-[var(--color-marca)]`}
      style={{ width: tamaño, height: tamaño, fontSize: tamaño * 0.36 }}
    >
      {iniciales(p.nombre)}
    </span>
  );
}

// ---------- Listado ----------

export async function metadataListado(tipo: TipoDirectorio, searchParams: ParamsBusqueda): Promise<Metadata> {
  const c = CONFIG_DIRECTORIO[tipo];
  const sp = await searchParams;
  const filtrado = Boolean(texto(sp.estado) || texto(sp.especialidad) || texto(sp.q));
  const perfiles = await buscarPerfiles(tipo, {});
  const base = metadataPagina({ titulo: `${c.tituloListado} — ${c.marca}`, descripcion: c.descripcion, ruta: c.ruta });
  // Sin perfiles todavía (o con filtros) no se indexa: evita páginas vacías
  // o duplicadas en Google.
  return perfiles.length === 0 || filtrado ? { ...base, robots: { index: false, follow: true } } : base;
}

function TarjetaPerfil({ p, nombres }: { p: PerfilPublico; nombres: Map<string, string> }) {
  const c = CONFIG_DIRECTORIO[p.tipo];
  return (
    <li className={`${TARJETA} flex flex-col`}>
      <div className="flex items-start gap-4">
        <FotoPerfil p={p} tamaño={72} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-medium">
            {p.cedula_verificada && <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-600">Cédula verificada</span>}
            {p.destacado && <span className="rounded-full bg-[var(--color-bg-elevada)] px-2 py-0.5 text-[var(--color-marca)]">Destacado</span>}
          </div>
          <h2 className="mt-1.5 text-base font-semibold text-[var(--color-texto)]">
            <Link href={`${c.ruta}/${p.slug}`} className="hover:underline">
              {nombreVisible(p)}
            </Link>
          </h2>
          {p.despacho && <p className="text-sm text-[var(--color-texto-mute)]">{p.despacho}</p>}
          {promedioDe(p) !== null && (
            <p className="mt-1 flex items-center gap-1.5 text-sm" aria-label={`${promedioDe(p)} de 5 estrellas, ${textoCalificaciones(p.calificaciones_total)}`}>
              <Estrellas n={promedioDe(p)!} />
              <span className="font-semibold text-[var(--color-texto)]">{promedioDe(p)!.toFixed(1)}</span>
              <span className="text-xs text-[var(--color-texto-mute)]">({p.calificaciones_total})</span>
            </p>
          )}
        </div>
      </div>
      <p className="mt-1 text-sm text-[var(--color-texto-mute)]">
        {p.ciudad}, {p.estado} · {MODALIDADES[p.modalidad]}
      </p>
      <p className="mt-2 text-xs text-[var(--color-texto-mute)]">{p.especialidades.map((e) => nombres.get(e) ?? e).join(" · ")}</p>
      <Link href={`${c.ruta}/${p.slug}`} className="mt-auto pt-4 text-sm font-medium text-[var(--color-marca)] hover:underline">
        Ver perfil y escribir →
      </Link>
    </li>
  );
}

export async function PaginaListado({ tipo, searchParams }: { tipo: TipoDirectorio; searchParams: ParamsBusqueda }) {
  const c = CONFIG_DIRECTORIO[tipo];
  const sp = await searchParams;
  const filtros = { estado: texto(sp.estado), especialidad: texto(sp.especialidad), q: texto(sp.q) };
  const [especialidades, perfiles] = await Promise.all([especialidadesDe(tipo), buscarPerfiles(tipo, filtros)]);
  const nombres = new Map(especialidades.map((e) => [e.clave, e.nombre]));
  const filtrado = Boolean(filtros.estado || filtros.especialidad || filtros.q);

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      {jsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: NOMBRE_SITIO, item: URL_SITIO },
          { "@type": "ListItem", position: 2, name: c.tituloListado, item: `${URL_SITIO}${c.ruta}` },
        ],
      })}
      <h1 className="text-balance text-3xl font-bold leading-tight text-[var(--color-texto)] sm:text-5xl">{c.tituloListado}</h1>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-texto-mute)] sm:text-lg">{c.descripcion}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`${c.ruta}/precios#profesionales`} className={BOTON_SECUNDARIO}>
          ¿Eres {c.singular}? Aparece en el directorio
        </Link>
      </div>

      <form method="get" className="mt-10 grid gap-3 rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-4 sm:grid-cols-[1fr_1fr_1fr_auto]">
        <label className="block">
          <span className="sr-only">Buscar por nombre, {c.negocio} o ciudad</span>
          <input name="q" defaultValue={filtros.q} placeholder={`Nombre, ${c.negocio} o ciudad`} maxLength={60} className={INPUT} />
        </label>
        <label className="block">
          <span className="sr-only">Estado</span>
          <select name="estado" defaultValue={filtros.estado} className={INPUT}>
            <option value="">Todo México</option>
            {ESTADOS_MEXICO.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="sr-only">Especialidad</span>
          <select name="especialidad" defaultValue={filtros.especialidad} className={INPUT}>
            <option value="">Todas las especialidades</option>
            {especialidades.map((e) => (
              <option key={e.clave} value={e.clave}>
                {e.nombre}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className={BOTON_ACCION} style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}>
          Buscar
        </button>
      </form>

      {perfiles.length > 0 ? (
        <>
          <p className="mt-6 text-sm text-[var(--color-texto-mute)]">
            {perfiles.length} {perfiles.length === 1 ? c.singular : c.plural}
            {filtrado && (
              <>
                {" "}
                ·{" "}
                <Link href={c.ruta} className="underline">
                  quitar filtros
                </Link>
              </>
            )}
          </p>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {perfiles.map((p) => (
              <TarjetaPerfil key={p.id} p={p} nombres={nombres} />
            ))}
          </ul>
        </>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-[var(--color-borde)] p-8 text-center">
          <h2 className="text-lg font-semibold text-[var(--color-texto)]">
            {filtrado ? `Aún no hay ${c.plural} con esos filtros` : `Estamos sumando ${c.plural} al directorio`}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--color-texto-mute)]">
            Mientras tanto, el equipo de {c.marca} te puede orientar por WhatsApp.
            {filtrado ? " También puedes buscar en todo México." : ""}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href={urlWhatsapp(c.lineaWhatsapp)} target="_blank" rel="noreferrer" className={BOTON_ACCION} style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}>
              Escribir por WhatsApp
            </a>
            {filtrado ? (
              <Link href={c.ruta} className={BOTON_SECUNDARIO}>
                Ver todo México
              </Link>
            ) : (
              <Link href={`${c.ruta}/precios`} className={BOTON_SECUNDARIO}>
                Cómo funciona y precios
              </Link>
            )}
          </div>
        </div>
      )}

      <div className={`${TARJETA} mt-14 sm:flex sm:items-center sm:justify-between sm:gap-6`}>
        <div>
          <h2 className="text-lg font-semibold text-[var(--color-texto)]">¿Eres {c.singular}? Aparece en el directorio sin costo</h2>
          <p className="mt-1 text-sm text-[var(--color-texto-mute)]">
            Crea tu perfil, revisamos tu cédula y las solicitudes de {c.clientes} te llegan a tu correo.
          </p>
        </div>
        <Link href={`${c.ruta}/precios#profesionales`} className={`${BOTON_ACCION} mt-4 shrink-0 sm:mt-0`} style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}>
          Ver planes y registrarme
        </Link>
      </div>

      <Aviso tipo={tipo} />
    </section>
  );
}

// ---------- Perfil ----------

export async function metadataPerfil(tipo: TipoDirectorio, params: Promise<{ slug: string }>): Promise<Metadata> {
  const { slug } = await params;
  const p = await perfilPorSlug(tipo, slug);
  if (!p) return {};
  const c = CONFIG_DIRECTORIO[tipo];
  const especialidades = await especialidadesDe(tipo);
  const nombres = new Map(especialidades.map((e) => [e.clave, e.nombre]));
  const areas = p.especialidades.map((e) => nombres.get(e) ?? e).slice(0, 3).join(", ");
  return metadataPagina({
    titulo: `${nombreVisible(p)} · Directorio de ${c.plural} en ${p.ciudad} — ${c.marca}`,
    descripcion: `${nombreVisible(p)}${p.despacho ? ` (${p.despacho})` : ""} en ${p.ciudad}, ${p.estado}. ${areas}. Escríbele desde el directorio de ${c.marca}.`.slice(0, 158),
    ruta: `${c.ruta}/${slug}`,
    // Al compartir el perfil por WhatsApp o redes sale su foto.
    imagen: p.foto_url,
  });
}

export async function PaginaPerfil({ tipo, params }: { tipo: TipoDirectorio; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [p, especialidades] = await Promise.all([perfilPorSlug(tipo, slug), especialidadesDe(tipo)]);
  if (!p) notFound();
  const resenas = await resenasPublicas(p.id);
  const promedio = promedioDe(p);
  const c = CONFIG_DIRECTORIO[tipo];
  const nombres = new Map(especialidades.map((e: Especialidad) => [e.clave, e.nombre]));
  const url = `${URL_SITIO}${c.ruta}/${p.slug}`;
  const nombre = nombreVisible(p);
  const redes = redesVisibles(p);

  return (
    <article className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
      {jsonLd({
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": c.schema,
            "@id": `${url}#perfil`,
            name: p.despacho ? `${nombre} — ${p.despacho}` : nombre,
            url,
            description: p.descripcion ?? undefined,
            address: { "@type": "PostalAddress", addressLocality: p.ciudad, addressRegion: p.estado, addressCountry: "MX" },
            areaServed: p.modalidad === "presencial" ? p.estado : "MX",
            knowsAbout: p.especialidades.map((e) => nombres.get(e) ?? e),
            sameAs: [p.sitio_web, ...redes.map((r) => r.url)].filter(Boolean).length ? [p.sitio_web, ...redes.map((r) => r.url)].filter(Boolean) : undefined,
            image: p.foto_url ?? undefined,
            aggregateRating:
              promedio !== null
                ? { "@type": "AggregateRating", ratingValue: promedio, reviewCount: p.calificaciones_total, bestRating: 5, worstRating: 1 }
                : undefined,
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: NOMBRE_SITIO, item: URL_SITIO },
              { "@type": "ListItem", position: 2, name: c.tituloListado, item: `${URL_SITIO}${c.ruta}` },
              { "@type": "ListItem", position: 3, name: nombre, item: url },
            ],
          },
        ],
      })}

      <nav aria-label="Ruta" className="text-sm text-[var(--color-texto-mute)]">
        <Link href={c.ruta} className="hover:underline">
          Directorio de {c.plural}
        </Link>{" "}
        ›{" "}
        <Link href={`${c.ruta}?estado=${encodeURIComponent(p.estado)}`} className="hover:underline">
          {p.estado}
        </Link>{" "}
        › <span className="text-[var(--color-texto)]">{nombre}</span>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            <FotoPerfil p={p} tamaño={128} />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
                {p.cedula_verificada && <span className="rounded-full bg-emerald-500/15 px-2.5 py-1 text-emerald-600">Cédula profesional verificada</span>}
                <span className="rounded-full bg-[var(--color-bg-elevada)] px-2.5 py-1 text-[var(--color-texto-mute)]">{MODALIDADES[p.modalidad]}</span>
              </div>
              <h1 className="mt-3 text-balance text-3xl font-bold leading-tight text-[var(--color-texto)] sm:text-4xl">{nombre}</h1>
              {p.despacho && <p className="mt-1 text-lg text-[var(--color-texto-mute)]">{p.despacho}</p>}
              {promedio !== null && (
                <a href="#resenas" className="mt-2 flex w-fit items-center gap-2 text-sm hover:underline">
                  <Estrellas n={promedio} className="text-lg" />
                  <span className="font-semibold text-[var(--color-texto)]">{promedio.toFixed(1)}</span>
                  <span className="text-[var(--color-texto-mute)]">({textoCalificaciones(p.calificaciones_total)})</span>
                </a>
              )}
              <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
                {p.ciudad}, {p.estado}
                {p.anios_experiencia != null && p.anios_experiencia > 0 ? ` · ${p.anios_experiencia} años de experiencia` : ""}
              </p>
              <RedesSociales redes={redes} className="mt-3 flex gap-2" />
            </div>
          </div>

          <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-[var(--color-texto-mute)]">Especialidades</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {p.especialidades.map((e) => (
              <li key={e}>
                <Link
                  href={`${c.ruta}?especialidad=${e}`}
                  className="inline-block rounded-full border border-[var(--color-borde)] px-3 py-1.5 text-sm text-[var(--color-texto)] hover:border-[var(--color-marca)]"
                >
                  {nombres.get(e) ?? e}
                </Link>
              </li>
            ))}
          </ul>

          {p.descripcion && (
            <>
              <h2 className="mt-8 text-sm font-semibold uppercase tracking-wide text-[var(--color-texto-mute)]">Sobre su práctica</h2>
              <p className="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-[var(--color-texto)]">{p.descripcion}</p>
            </>
          )}

          {p.sitio_web && (
            <p className="mt-6 text-sm">
              <a href={p.sitio_web} target="_blank" rel="nofollow noreferrer ugc" className="text-[var(--color-marca)] hover:underline">
                Sitio web del {c.negocio}
              </a>
            </p>
          )}

          <section id="resenas" className="mt-10 scroll-mt-24 border-t border-[var(--color-borde)] pt-8">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-[var(--color-texto-mute)]">Calificaciones y comentarios</h2>
            {promedio !== null ? (
              <div className="mt-3 flex items-center gap-3">
                <span className="text-4xl font-bold text-[var(--color-texto)]">{promedio.toFixed(1)}</span>
                <div>
                  <Estrellas n={promedio} className="text-xl" />
                  <p className="text-sm text-[var(--color-texto-mute)]">{textoCalificaciones(p.calificaciones_total)}</p>
                </div>
              </div>
            ) : (
              <p className="mt-3 text-sm text-[var(--color-texto-mute)]">Aún no tiene calificaciones. Si te atendió, sé la primera persona en calificarle.</p>
            )}
            {resenas.length > 0 && (
              <ul className="mt-5 space-y-4">
                {resenas.map((r) => (
                  <li key={r.id} className="rounded-xl border border-[var(--color-borde)] p-4">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <Estrellas n={r.estrellas} />
                      <span className="sr-only">{r.estrellas} de 5 estrellas</span>
                      <span className="font-semibold text-[var(--color-texto)]">{r.nombre}</span>
                      {r.publicada_en && <span className="text-xs text-[var(--color-texto-mute)]">{FECHA_RESENA.format(new Date(r.publicada_en))}</span>}
                    </div>
                    {r.comentario && <p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-[var(--color-texto)]">{r.comentario}</p>}
                  </li>
                ))}
              </ul>
            )}
            <ResenaForm slug={p.slug} nombre={nombre} tipo={tipo} />
            <p className="mt-3 text-xs text-[var(--color-texto-mute)]">
              Las calificaciones son opiniones de personas que dicen haber sido atendidas. {CONFIG_DIRECTORIO[tipo].marca} las revisa antes de
              publicarlas para evitar insultos, datos personales o reseñas falsas, pero no confirma su contenido, y se reserva el derecho de
              retirar las que no cumplan las{" "}
              <Link href="/terminos#resenas" className="underline">
                reglas de las reseñas
              </Link>
              .
            </p>
          </section>

          <Aviso tipo={tipo} />
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <SolicitudForm slug={p.slug} nombre={nombre} tipo={tipo} />
        </aside>
      </div>
    </article>
  );
}

// ---------- Registro ----------

export function metadataRegistro(tipo: TipoDirectorio): Metadata {
  const c = CONFIG_DIRECTORIO[tipo];
  return metadataPagina({
    titulo: `Registro gratis en el directorio de ${c.plural} — ${c.marca}`,
    descripcion: `Crea gratis tu perfil de ${c.singular} en el directorio de ${c.marca}: revisamos tu cédula y las solicitudes de ${c.clientes} de todo México te llegan a tu correo.`,
    ruta: `${c.ruta}/registro`,
  });
}

const BENEFICIOS = [
  { titulo: "Gratis", texto: "El perfil en el directorio no tiene costo ni plazo forzoso." },
  { titulo: "Cédula verificada", texto: "Revisamos tu cédula en el Registro Nacional de Profesionistas y lo mostramos en tu perfil." },
  { titulo: "Tu panel gratis", texto: "Ves tus solicitudes, editas tu perfil y llevas hasta 50 contactos en un CRM sencillo. También te llegan a tu correo." },
];

// Planes que se pueden elegir desde Precios (?plan= en el link): nace la
// cuenta con su prueba de 7 días ya activa (ver registrarPerfil en
// lexyondigital-saas). Cualquier otro valor se ignora.
const NOMBRE_PLAN: Record<string, string> = { esencial: "Esencial", despacho: "Despacho Pro", despacho_ia: "Despacho IA", profesional: "Profesional", empresarial: "Empresarial" };

export async function PaginaRegistro({ tipo, searchParams }: { tipo: TipoDirectorio; searchParams: ParamsBusqueda }) {
  const c = CONFIG_DIRECTORIO[tipo];
  const sp = await searchParams;
  const planParam = typeof sp.plan === "string" ? sp.plan : "";
  const planElegido = NOMBRE_PLAN[planParam] ? planParam : null;
  const especialidades = await especialidadesDe(tipo);
  return (
    <section className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
      <nav aria-label="Ruta" className="text-sm text-[var(--color-texto-mute)]">
        <Link href={c.ruta} className="hover:underline">
          Directorio de {c.plural}
        </Link>{" "}
        › <span className="text-[var(--color-texto)]">Registro</span>
      </nav>
      <h1 className="mt-6 text-balance text-3xl font-bold leading-tight text-[var(--color-texto)] sm:text-5xl">
        Aparece en el directorio de {c.plural}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-[var(--color-texto-mute)] sm:text-lg">
        Personas y negocios de todo México buscan {c.plural} por estado y especialidad. Regístrate, revisamos tus datos y publicamos tu perfil.
      </p>
      {planElegido ? (
        <p className="mt-4 rounded-lg bg-[var(--color-marca)]/10 px-4 py-2.5 text-sm font-medium text-[var(--color-marca)]">
          Vas a registrarte con la prueba gratis de 7 días del plan Esencial, sin tarjeta. Al terminar contratas {NOMBRE_PLAN[planElegido]} desde Mi plan.{" "}
          <Link href={`${c.ruta}/precios#profesionales`} className="underline">
            Cambiar plan
          </Link>
        </p>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {BENEFICIOS.map((b) => (
            <div key={b.titulo} className={TARJETA}>
              <h2 className="font-semibold text-[var(--color-texto)]">{b.titulo}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-texto-mute)]">{b.texto}</p>
            </div>
          ))}
        </div>
      )}
      <div className="mt-10">
        <RegistroDirectorioForm tipo={tipo} especialidades={especialidades} planElegido={planElegido} />
      </div>
      {!planElegido && (
        <div className={`${TARJETA} mt-10`}>
          {tipo === "salud" ? (
            <>
              <h2 className="font-semibold text-[var(--color-texto)]">Expediente clínico y agenda en un solo lugar</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-texto-mute)]">
                Desde Esencial ($289 al mes con IVA): expediente clínico organizado según la NOM-004 (sin certificación NOM-024 por ahora) con historia clínica, notas y recetas, agenda de
                citas con recordatorios y un asistente con IA que atiende tu WhatsApp. Profesional suma consentimiento informado; Empresarial,
                bitácora de accesos.
              </p>
            </>
          ) : (
            <>
              <h2 className="font-semibold text-[var(--color-texto)]">Planes Despacho ya disponibles</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-texto-mute)]">
                Para que las solicitudes del directorio entren a un CRM con WhatsApp y agenda de citas (Despacho Pro, $449 al mes con IVA) y para
                tener además un asistente con IA que responde a tus clientes las 24 horas (Despacho IA, $899 al mes con IVA).
              </p>
            </>
          )}
          <Link href={`${c.ruta}/precios`} className="mt-3 inline-block text-sm font-semibold text-[var(--color-marca)] hover:underline">
            Ver precios y planes →
          </Link>
        </div>
      )}
    </section>
  );
}
