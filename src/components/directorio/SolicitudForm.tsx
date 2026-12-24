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

// Solicitud de contacto a un perfil del directorio. Le llega al profesional
// por correo (lo manda la plataforma, ver /api/directorio/solicitud).
export function SolicitudForm({ slug, nombre, tipo }: { slug: string; nombre: string; tipo: TipoDirectorio }) {
  const [datos, setDatos] = useState({ nombre: "", telefono: "", correo: "", mensaje: "", trampa: "" });
  const [acepta, setAcepta] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listo, setListo] = useState(false);
  const salud = tipo === "salud";

  const cambiar = (campo: keyof typeof datos) => (e: { target: { value: string } }) => setDatos((d) => ({ ...d, [campo]: e.target.value }));

  async function enviar(e: FormEvent) {
    e.preventDefault();
    setEnviando(true);
    setError(null);
    const res = await fetch(`${URL_API_DIRECTORIO}/solicitud`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        perfil: slug,
        nombre: datos.nombre,
        telefono: datos.telefono.replace(/\D/g, ""),
        correo: datos.correo,
        mensaje: datos.mensaje,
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
      setError(r.error ?? "No se pudo enviar tu solicitud.");
      return;
    }
    setListo(true);
    evento("generate_lead", { method: "directorio", tipo });
  }

  if (listo) {
    return (
      <AvisoListo className="rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6 text-center">
        <h2 className="text-lg font-semibold text-[var(--color-texto)]">Solicitud enviada</h2>
        <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
          Le hicimos llegar tu mensaje a {nombre}. Te contactará por teléfono, WhatsApp o correo.
        </p>
      </AvisoListo>
    );
  }

  return (
    <form onSubmit={enviar} className="rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6">
      <h2 className="text-lg font-semibold text-[var(--color-texto)]">Escríbele a {nombre}</h2>
      <p className="mt-1 text-sm text-[var(--color-texto-mute)]">
        {salud
          ? "Cuéntale en pocas palabras qué consulta buscas. Sin costo y sin compromiso. Si es una urgencia, llama al 911."
          : "Cuéntale tu caso en pocas palabras. Sin costo y sin compromiso."}
      </p>
      <div className="mt-5 space-y-4">
        <label className="block">
          <span className={ETIQUETA}>Tu nombre</span>
          <input value={datos.nombre} onChange={cambiar("nombre")} required maxLength={120} className={INPUT} autoComplete="name" />
        </label>
        <label className="block">
          <span className={ETIQUETA}>Teléfono o WhatsApp</span>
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
          <span className={ETIQUETA}>Correo (opcional)</span>
          <input type="email" value={datos.correo} onChange={cambiar("correo")} maxLength={160} className={INPUT} autoComplete="email" />
        </label>
        <label className="block">
          <span className={ETIQUETA}>¿Qué necesitas?</span>
          {salud && (
            <span className="mb-1.5 block text-xs text-[var(--color-texto-mute)]">
              Solo el motivo general, por ejemplo «consulta de control» o «terapia en línea». Los detalles, en la consulta.
            </span>
          )}
          <textarea value={datos.mensaje} onChange={cambiar("mensaje")} required minLength={10} maxLength={1500} rows={5} className={INPUT} />
        </label>
        {/* Honeypot: oculto para personas. */}
        <input value={datos.trampa} onChange={cambiar("trampa")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" name="sitio_web_2" />
        <label className="flex items-start gap-2 text-xs text-[var(--color-texto-mute)]">
          <input type="checkbox" checked={acepta} onChange={(e) => setAcepta(e.target.checked)} required className="mt-0.5" />
          <span>
            Acepto que LexyonDigital comparta mis datos con este profesional para que me contacte, conforme al{" "}
            <Link href={`${CONFIG_DIRECTORIO[tipo].ruta}/privacidad/clientes`} className="underline">
              aviso de privacidad
            </Link>{" "}
            y los{" "}
            <Link href="/terminos#directorio" className="underline">
              términos del directorio
            </Link>
            .{salud ? " Si mi mensaje menciona algo de mi salud, consiento expresamente que se le comparta para atenderme." : ""} No compartas
            contraseñas ni datos bancarios.
          </span>
        </label>
        <Turnstile onVerify={setToken} />
      </div>
      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={enviando}
        className="mt-5 w-full rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60"
        style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
      >
        {enviando ? "Enviando…" : "Enviar solicitud"}
      </button>
    </form>
  );
}
