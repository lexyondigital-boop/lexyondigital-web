"use client";

import { AvisoListo } from "@/components/AvisoListo";
import { useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { Turnstile, type TurnstileHandle } from "@/components/Turnstile";
import { evento } from "@/lib/medicion";
import { CONFIG_DIRECTORIO, ESTADOS_MEXICO, MODALIDADES, URL_API_DIRECTORIO, type Especialidad, type TipoDirectorio } from "@/lib/directorio";

const NOMBRE_PLAN: Record<string, string> = { esencial: "Esencial", despacho: "Despacho Pro", despacho_ia: "Despacho IA", profesional: "Profesional", empresarial: "Empresarial" };

const INPUT =
  "w-full rounded-lg border border-[var(--color-borde)] bg-[var(--color-bg-elevada)] px-3 py-2.5 text-sm text-[var(--color-texto)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-marca)]";
const ETIQUETA = "mb-1.5 block text-sm font-medium text-[var(--color-texto)]";
const MAX_ESPECIALIDADES = 6;

const VACIO = {
  nombre: "",
  titulo: "",
  despacho: "",
  cedula: "",
  estado: "",
  ciudad: "",
  modalidad: "ambas",
  anios_experiencia: "",
  descripcion: "",
  telefono: "",
  correo: "",
  sitio_web: "",
  trampa: "",
};

// Registro en el directorio: el perfil queda en revisión hasta que el
// equipo verifica la cédula y lo publica (ver /api/directorio/registro).
// Con planElegido (viene de Precios), la cuenta nace con la prueba de 7
// días de ese plan ya activa en vez del plan Directorio gratis sin más.
export function RegistroDirectorioForm({ tipo, especialidades, planElegido }: { tipo: TipoDirectorio; especialidades: Especialidad[]; planElegido?: string | null }) {
  const c = CONFIG_DIRECTORIO[tipo];
  const [datos, setDatos] = useState(VACIO);
  const [elegidas, setElegidas] = useState<string[]>([]);
  const [acepta, setAcepta] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listo, setListo] = useState(false);
  const [resultado, setResultado] = useState<{ cuenta: string | null; avisoCorreo: string | null }>({ cuenta: null, avisoCorreo: null });
  const turnstileRef = useRef<TurnstileHandle>(null);

  const cambiar = (campo: keyof typeof VACIO) => (e: { target: { value: string } }) => setDatos((d) => ({ ...d, [campo]: e.target.value }));

  function alternar(clave: string) {
    setElegidas((xs) => (xs.includes(clave) ? xs.filter((x) => x !== clave) : xs.length >= MAX_ESPECIALIDADES ? xs : [...xs, clave]));
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (elegidas.length === 0) {
      setError("Elige al menos una especialidad.");
      return;
    }
    setEnviando(true);
    setError(null);
    // Segundo token de Turnstile: la plataforma crea tu panel y Supabase
    // exige su propio captcha para mandar el correo de "crea tu contraseña"
    // (un token solo sirve una vez).
    const tokenCorreo = await turnstileRef.current?.obtenerTokenFresco();
    const res = await fetch(`${URL_API_DIRECTORIO}/registro`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        tipo,
        nombre: datos.nombre,
        titulo: datos.titulo,
        despacho: datos.despacho,
        cedula: datos.cedula.replace(/\D/g, ""),
        estado: datos.estado,
        ciudad: datos.ciudad,
        modalidad: datos.modalidad,
        anios_experiencia: datos.anios_experiencia,
        especialidades: elegidas,
        descripcion: datos.descripcion,
        telefono: datos.telefono.replace(/\D/g, ""),
        correo: datos.correo,
        sitio_web: datos.sitio_web,
        acepta,
        plan_elegido: planElegido ?? "",
        sitio_web_2: datos.trampa,
        turnstile_token: token,
        turnstile_token_correo: tokenCorreo,
      }),
    }).catch(() => null);
    setEnviando(false);
    if (!res) {
      setError("No se pudo conectar. Revisa tu conexión e intenta de nuevo.");
      return;
    }
    const r = await res.json().catch(() => ({}));
    if (!res.ok) {
      setError(r.error ?? "No se pudo completar el registro.");
      return;
    }
    setResultado({ cuenta: r.cuenta ?? null, avisoCorreo: r.avisoCorreo ?? null });
    setListo(true);
    evento("sign_up", { method: "directorio", tipo });
  }

  if (listo) {
    return (
      <AvisoListo className="rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-8 text-center">
        <h2 className="text-lg font-semibold text-[var(--color-texto)]">¡Gracias, recibimos tu registro!</h2>
        <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
          Revisamos tus datos{datos.cedula ? " y tu cédula profesional" : ""} y te avisamos a <strong className="text-[var(--color-texto)]">{datos.correo}</strong> cuando tu
          perfil esté publicado, normalmente en uno o dos días hábiles.
        </p>
        {resultado.cuenta === "creada" && !resultado.avisoCorreo && (
          <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
            {planElegido ? (
              <>
                También activamos tu <strong className="text-[var(--color-texto)]">prueba gratis de 7 días del plan Esencial</strong>: <strong className="text-[var(--color-texto)]">revisa tu correo para
                crear tu contraseña</strong>. Contrata {NOMBRE_PLAN[planElegido] ?? "tu plan"} cuando quieras desde Mi plan.
              </>
            ) : (
              <>
                También te creamos tu <strong className="text-[var(--color-texto)]">panel gratis</strong>: <strong className="text-[var(--color-texto)]">revisa tu correo para crear tu contraseña</strong>. Ahí verás
                tus solicitudes y podrás editar tu perfil.
              </>
            )}
          </p>
        )}
        {resultado.cuenta === "correo_existente" && (
          <p className="mt-2 text-sm text-[var(--color-texto-mute)]">
            Tu correo ya tiene acceso a la plataforma de LexyonDigital: ligaremos tu perfil a tu cuenta y lo verás en &ldquo;Mi directorio&rdquo;.
          </p>
        )}
        {resultado.avisoCorreo && <p className="mt-2 text-sm text-amber-600">{resultado.avisoCorreo}</p>}
        <Link href={c.ruta} className="mt-4 inline-block text-sm font-medium text-[var(--color-marca)] hover:underline">
          Ver el directorio
        </Link>
      </AvisoListo>
    );
  }

  return (
    <form onSubmit={enviar} className="rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-[8rem_1fr]">
        <label className="block">
          <span className={ETIQUETA}>Título</span>
          <input value={datos.titulo} onChange={cambiar("titulo")} maxLength={60} placeholder={tipo === "legal" ? "Lic., Mtro." : tipo === "salud" ? "Dra., Psic., L.N." : "C.P., Mtra."} className={INPUT} />
        </label>
        <label className="block">
          <span className={ETIQUETA}>Nombre completo</span>
          <input value={datos.nombre} onChange={cambiar("nombre")} required minLength={3} maxLength={120} className={INPUT} autoComplete="name" />
        </label>
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={ETIQUETA}>{tipo === "salud" ? "Consultorio o clínica (opcional)" : "Despacho (opcional)"}</span>
          <input value={datos.despacho} onChange={cambiar("despacho")} maxLength={120} className={INPUT} autoComplete="organization" />
        </label>
        <label className="block">
          <span className={ETIQUETA}>{tipo === "salud" ? "Cédula profesional (obligatoria)" : "Cédula profesional"}</span>
          <input value={datos.cedula} onChange={cambiar("cedula")} required={tipo === "salud"} inputMode="numeric" maxLength={9} placeholder="6 a 9 dígitos" className={INPUT} />
          <span className="mt-1 block text-xs text-[var(--color-texto-mute)]">La revisamos en el Registro Nacional de Profesionistas. No se muestra en tu perfil.</span>
        </label>
        <label className="block">
          <span className={ETIQUETA}>Estado</span>
          <select value={datos.estado} onChange={cambiar("estado")} required className={INPUT}>
            <option value="">Elige un estado</option>
            {ESTADOS_MEXICO.map((e) => (
              <option key={e}>{e}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={ETIQUETA}>Ciudad</span>
          <input value={datos.ciudad} onChange={cambiar("ciudad")} required minLength={2} maxLength={80} className={INPUT} autoComplete="address-level2" />
        </label>
        <label className="block">
          <span className={ETIQUETA}>Atención</span>
          <select value={datos.modalidad} onChange={cambiar("modalidad")} className={INPUT}>
            {Object.entries(MODALIDADES).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className={ETIQUETA}>Años de experiencia (opcional)</span>
          <input value={datos.anios_experiencia} onChange={cambiar("anios_experiencia")} type="number" min={0} max={70} className={INPUT} />
        </label>
      </div>

      <fieldset className="mt-5">
        <legend className={ETIQUETA}>Especialidades (hasta {MAX_ESPECIALIDADES})</legend>
        <div className="flex flex-wrap gap-2">
          {especialidades.map((e) => {
            const activa = elegidas.includes(e.clave);
            return (
              <button
                key={e.clave}
                type="button"
                onClick={() => alternar(e.clave)}
                aria-pressed={activa}
                className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                  activa
                    ? "border-[var(--color-marca)] bg-[var(--color-marca)] text-[var(--color-marca-fg)]"
                    : "border-[var(--color-borde)] text-[var(--color-texto-mute)] hover:border-[var(--color-marca)]"
                }`}
              >
                {e.nombre}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="mt-5 block">
        <span className={ETIQUETA}>Sobre ti y tu práctica (opcional)</span>
        <textarea
          value={datos.descripcion}
          onChange={cambiar("descripcion")}
          maxLength={1500}
          rows={5}
          placeholder={tipo === "salud" ? "A quién atiendes, qué consultas das y cómo trabajas. Sin enlaces ni HTML." : "Qué tipo de casos atiendes, a quién ayudas y cómo trabajas. Sin enlaces ni HTML."}
          className={INPUT}
        />
      </label>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={ETIQUETA}>Teléfono o WhatsApp</span>
          <input value={datos.telefono} onChange={cambiar("telefono")} required inputMode="tel" maxLength={20} placeholder="10 dígitos" className={INPUT} autoComplete="tel-national" />
          <span className="mt-1 block text-xs text-[var(--color-texto-mute)]">Privado: solo para que te contactemos.</span>
        </label>
        <label className="block">
          <span className={ETIQUETA}>Correo</span>
          <input type="email" value={datos.correo} onChange={cambiar("correo")} required maxLength={160} className={INPUT} autoComplete="email" />
          <span className="mt-1 block text-xs text-[var(--color-texto-mute)]">Ahí te llegan las solicitudes. No se muestra.</span>
        </label>
        <label className="block sm:col-span-2">
          <span className={ETIQUETA}>Sitio web (opcional)</span>
          <input value={datos.sitio_web} onChange={cambiar("sitio_web")} maxLength={200} placeholder={tipo === "salud" ? "www.tuconsultorio.mx" : "www.tudespacho.mx"} className={INPUT} autoComplete="url" />
        </label>
      </div>

      <input value={datos.trampa} onChange={cambiar("trampa")} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" name="sitio_web_2" />

      <label className="mt-5 flex items-start gap-2 text-xs text-[var(--color-texto-mute)]">
        <input type="checkbox" checked={acepta} onChange={(e) => setAcepta(e.target.checked)} required className="mt-0.5" />
        <span>
          Confirmo que los datos son verdaderos y acepto el{" "}
          <Link href={`${c.ruta}/privacidad/profesionales`} className="underline">
            aviso de privacidad
          </Link>{" "}
          y los{" "}
          <Link href="/terminos#directorio" className="underline">
            términos del directorio
          </Link>
          . LexyonDigital puede contactarme sobre mi perfil y sus planes para {c.plural}.
        </span>
      </label>
      <div className="mt-4">
        <Turnstile ref={turnstileRef} onVerify={setToken} />
      </div>
      {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
      <button
        type="submit"
        disabled={enviando}
        className="mt-5 w-full rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
        style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
      >
        {enviando ? "Enviando…" : planElegido ? "Empezar mi prueba de 7 días" : "Registrarme gratis"}
      </button>
    </form>
  );
}
