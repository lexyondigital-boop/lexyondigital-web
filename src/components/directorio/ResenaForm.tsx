"use client";

import { AvisoListo } from "@/components/AvisoListo";
import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Turnstile } from "@/components/Turnstile";
import { evento } from "@/lib/medicion";
import { CONFIG_DIRECTORIO, URL_API_DIRECTORIO, type TipoDirectorio } from "@/lib/directorio";

const INPUT =
  "w-full rounded-lg border border-[var(--color-borde)] bg-[var(--color-bg-elevada)] px-3 py-2.5 text-sm text-[var(--color-texto)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-marca)]";
const ETIQUETA = "mb-1.5 block text-sm font-medium text-[var(--color-texto)]";
const TEXTO_ESTRELLAS = ["", "Mala", "Regular", "Buena", "Muy buena", "Excelente"];

// Reseña de un perfil del directorio. La recibe la plataforma
// (/api/directorio/resena) y el equipo la revisa antes de publicarla. En el
// sitio solo se muestra el nombre de quien califica.
export function ResenaForm({ slug, nombre, tipo }: { slug: string; nombre: string; tipo: TipoDirectorio }) {
  const [abierto, setAbierto] = useState(false);
  const [datos, setDatos] = useState({ nombre: "", apellido: "", telefono: "", correo: "", comentario: "", trampa: "" });
  const [estrellas, setEstrellas] = useState(0);
  const [encima, setEncima] = useState(0);
  const [acepta, setAcepta] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listo, setListo] = useState(false);
  const c = CONFIG_DIRECTORIO[tipo];

  const cambiar = (campo: keyof typeof datos) => (e: { target: { value: string } }) => setDatos((d) => ({ ...d, [campo]: e.target.value }));

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (!estrellas) {
      setError("Elige de 1 a 5 estrellas.");
      return;
    }
    setEnviando(true);
    setError(null);
    const res = await fetch(`${URL_API_DIRECTORIO}/resena`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        perfil: slug,
        nombre: datos.nombre,
        apellido: datos.apellido,
        telefono: datos.telefono.replace(/\D/g, ""),
        correo: datos.correo,
        estrellas,
        comentario: datos.comentario,
        acepta,
        sitio_web_2: datos.trampa,
        turnstile_token: token,
      }),
    }).catch(() => null);
    setEnviando(false);
    if (!res) {
      setError("No se pudo conectar. Revisa tu conexión e intenta de nuevo.");
      return;
    }
    const r = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(r.error ?? "No se pudo enviar tu reseña.");
      return;
    }
    setListo(true);
    evento("resena_directorio", { tipo, estrellas });
  }

  if (listo) {
    return (
      <AvisoListo className="mt-5 rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6">
        <p className="font-semibold text-[var(--color-texto)]">¡Gracias por tu reseña!</p>
        <p className="mt-1 text-sm text-[var(--color-texto-mute)]">
          El equipo de {c.marca} la revisa antes de publicarla, normalmente en uno o dos días hábiles. Solo se mostrará tu nombre.
        </p>
      </AvisoListo>
    );
  }

  if (!abierto) {
    return (
      <button
        type="button"
        onClick={() => setAbierto(true)}
        className="mt-5 rounded-full border border-[var(--color-borde)] px-5 py-2.5 text-sm font-semibold text-[var(--color-texto)] hover:border-[var(--color-marca)]"
      >
        ★ Calificar a {nombre}
      </button>
    );
  }

  const mostradas = encima || estrellas;

  return (
    <form onSubmit={enviar} className="mt-5 rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6">
      <h3 className="text-lg font-semibold text-[var(--color-texto)]">Califica a {nombre}</h3>
      <p className="mt-1 text-sm text-[var(--color-texto-mute)]">
        Cuéntanos cómo te atendió. Revisamos cada reseña antes de publicarla y solo mostramos tu nombre.
      </p>

      <fieldset className="mt-5">
        <legend className={ETIQUETA}>Tu calificación</legend>
        <div className="flex items-center gap-1" onMouseLeave={() => setEncima(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setEstrellas(n)}
              onMouseEnter={() => setEncima(n)}
              aria-label={`${n} de 5 estrellas`}
              aria-pressed={estrellas === n}
              className={`text-3xl leading-none transition-transform hover:scale-110 ${n <= mostradas ? "text-amber-400" : "text-[var(--color-borde)]"}`}
            >
              ★
            </button>
          ))}
          <span className="ml-2 text-sm text-[var(--color-texto-mute)]">{TEXTO_ESTRELLAS[mostradas]}</span>
        </div>
      </fieldset>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={ETIQUETA}>Nombre</span>
          <input value={datos.nombre} onChange={cambiar("nombre")} required maxLength={60} className={INPUT} autoComplete="given-name" />
        </label>
        <label className="block">
          <span className={ETIQUETA}>Apellido</span>
          <input value={datos.apellido} onChange={cambiar("apellido")} required maxLength={60} className={INPUT} autoComplete="family-name" />
        </label>
        <label className="block">
          <span className={ETIQUETA}>Teléfono</span>
          <input
            value={datos.telefono}
            onChange={cambiar("telefono")}
            required
            inputMode="tel"
            maxLength={20}
            placeholder="10 dígitos"
            className={INPUT}
            autoComplete="tel-national"
          />
        </label>
        <label className="block">
          <span className={ETIQUETA}>Correo</span>
          <input type="email" value={datos.correo} onChange={cambiar("correo")} required maxLength={160} className={INPUT} autoComplete="email" />
        </label>
      </div>
      <label className="mt-4 block">
        <span className={ETIQUETA}>Comentario (opcional)</span>
        <textarea
          value={datos.comentario}
          onChange={cambiar("comentario")}
          maxLength={1000}
          rows={4}
          placeholder={`¿Cómo fue tu experiencia con ${nombre}?`}
          className={INPUT}
        />
        <span className="mt-1 block text-xs text-[var(--color-texto-mute)]">
          {tipo === "salud"
            ? "No escribas diagnósticos, tratamientos ni otros datos de tu salud: cuenta solo cómo fue la atención."
            : "No escribas detalles de tu asunto ni datos de otras personas: cuenta solo cómo fue la atención."}
        </span>
      </label>
      {/* Honeypot: oculto para personas. */}
      <input value={datos.trampa} onChange={cambiar("trampa")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" name="sitio_web_2" />

      <div className="mt-4 rounded-lg bg-[var(--color-bg-elevada)] p-3 text-xs leading-relaxed text-[var(--color-texto-mute)]">
        <strong className="text-[var(--color-texto)]">Aviso de privacidad simplificado.</strong> LexyonDigital usa tu nombre, apellido,
        teléfono y correo solo para validar tu reseña y evitar reseñas falsas. En el sitio y para el profesional solo se muestra tu
        nombre, con tu calificación y tu comentario; no le compartimos tu apellido, teléfono ni correo. Puedes pedir que la borremos
        cuando quieras. Más detalles en el{" "}
        <Link href={`${c.ruta}/privacidad/clientes#resenas`} className="underline">
          aviso de privacidad
        </Link>
        .
      </div>
      <label className="mt-3 flex items-start gap-2 text-xs text-[var(--color-texto-mute)]">
        <input type="checkbox" checked={acepta} onChange={(e) => setAcepta(e.target.checked)} required className="mt-0.5" />
        <span>
          Leí y acepto el{" "}
          <Link href={`${c.ruta}/privacidad/clientes#resenas`} className="underline">
            aviso de privacidad
          </Link>{" "}
          y las{" "}
          <Link href="/terminos#resenas" className="underline">
            reglas de las reseñas
          </Link>
          . Mi reseña es sobre una atención que recibí y es verdadera.
        </span>
      </label>
      <div className="mt-4">
        <Turnstile onVerify={setToken} />
      </div>
      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={enviando}
          className="rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
          style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
        >
          {enviando ? "Enviando…" : "Enviar reseña"}
        </button>
        <button type="button" onClick={() => setAbierto(false)} className="px-3 text-sm text-[var(--color-texto-mute)] hover:underline">
          Cancelar
        </button>
      </div>
    </form>
  );
}
