"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CAPTCHA_SITE_KEY, Turnstile, type TurnstileHandle } from "@/components/Turnstile";
import {
  URL_API_AGENDA,
  archivoIcs,
  celdasDelMes,
  enlaceGoogleCalendar,
  etiquetaFecha,
  etiquetaZona,
  mesesNavegables,
  tipoPorNombre,
  type CampoAgenda,
  type InfoAgenda,
  type ResultadoReserva,
} from "@/lib/agenda";
import { evento } from "@/lib/medicion";
import { URL_WHATSAPP } from "@/lib/sitio";

// /agenda: tipo de sesión → día y hora → datos → listo. Todo lo decide la
// plataforma (ver src/lib/agenda.ts); aquí solo se pinta con el diseño de
// la web.

type Horario = { hora_inicio: string; hora_fin: string };
type Paso = 1 | 2 | 3 | 4;

const DIAS_CORTOS = ["L", "M", "M", "J", "V", "S", "D"];
const ENLACE_WHATSAPP = `${URL_WHATSAPP}?text=${encodeURIComponent("Hola, quiero agendar una sesión con LexyonDigital.")}`;

const tarjeta = "rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)]";
const botonAccion =
  "block w-full rounded-full px-5 py-3 text-center text-sm font-semibold transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40";
const estiloAccion = { background: "var(--color-accion)", color: "var(--color-accion-fg)" };

function Pasos({ paso }: { paso: Paso }) {
  const nombres = ["Tipo de sesión", "Día y hora", "Tus datos", "Listo"];
  return (
    <ol className="mb-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
      {nombres.map((n, i) => {
        const numero = (i + 1) as Paso;
        const hecho = numero < paso;
        const actual = numero === paso;
        return (
          <li key={n} className="flex items-center gap-2.5 text-sm">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold"
              style={
                hecho
                  ? { background: "var(--color-marca)", color: "var(--color-marca-fg)" }
                  : actual
                    ? estiloAccion
                    : { background: "var(--color-bg-elevada)", color: "var(--color-texto-mute)" }
              }
            >
              {hecho ? "✓" : numero}
            </span>
            <span className={actual ? "font-semibold text-[var(--color-texto)]" : "text-[var(--color-texto-mute)]"}>{n}</span>
          </li>
        );
      })}
    </ol>
  );
}

function Campo({ campo, valor, error, onCambio }: { campo: CampoAgenda; valor: string; error?: string; onCambio: (v: string) => void }) {
  const clase = `mt-1.5 w-full rounded-lg border bg-[var(--color-bg-elevada)] px-3 py-2.5 text-sm text-[var(--color-texto)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-marca)] ${error ? "border-red-500" : "border-[var(--color-borde)]"}`;
  const etiqueta = (
    <span className="text-sm font-medium text-[var(--color-texto)]">
      {campo.etiqueta}
      {campo.requerido && <span className="text-red-500"> *</span>}
    </span>
  );
  if (campo.tipo === "checkbox") {
    return (
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={valor === "true"} onChange={(e) => onCambio(e.target.checked ? "true" : "")} />
        {etiqueta}
      </label>
    );
  }
  return (
    <label className="block">
      {etiqueta}
      {campo.tipo === "textarea" || campo.tipo === "ubicacion" ? (
        <textarea rows={3} maxLength={1000} value={valor} onChange={(e) => onCambio(e.target.value)} className={clase} />
      ) : campo.tipo === "select" ? (
        <select value={valor} onChange={(e) => onCambio(e.target.value)} className={clase}>
          <option value="">Elige…</option>
          {(campo.opciones ?? []).map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input
          value={valor}
          onChange={(e) => onCambio(e.target.value)}
          maxLength={300}
          type={campo.tipo === "email" ? "email" : campo.tipo === "phone" ? "tel" : campo.tipo === "number" ? "number" : campo.tipo === "date" ? "date" : "text"}
          inputMode={campo.tipo === "phone" ? "tel" : undefined}
          placeholder={campo.tipo === "phone" ? "10 dígitos" : undefined}
          autoComplete={campo.clave === "nombre" ? "name" : campo.clave === "correo" ? "email" : campo.clave === "telefono" ? "tel" : undefined}
          className={clase}
        />
      )}
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

// Dentro de una landing: `servicio` se antepone al motivo de la cita (la agenda
// es la misma para todos los servicios) y `ancla` es el id al que se regresa la
// vista en cada paso, en vez del inicio de la página.
type PropsAgenda = { tipoBuscado?: string; servicio?: string; ancla?: string };

export function AgendaReservas(props: PropsAgenda) {
  const [info, setInfo] = useState<InfoAgenda | null>(null);
  const [noDisponible, setNoDisponible] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch(URL_API_AGENDA).catch(() => null);
      const json = res?.ok ? await res.json().catch(() => null) : null;
      if (json) setInfo(json as InfoAgenda);
      else setNoDisponible(true);
    })();
  }, []);

  if (noDisponible) {
    return (
      <div className={`${tarjeta} mx-auto max-w-md p-8 text-center`}>
        <p className="text-lg font-semibold text-[var(--color-texto)]">La agenda en línea no está disponible en este momento</p>
        <p className="mt-2 text-sm text-[var(--color-texto-mute)]">Escríbenos por WhatsApp y te agendamos en un momento.</p>
        <a href={ENLACE_WHATSAPP} target="_blank" rel="noopener noreferrer" className={`${botonAccion} mt-6`} style={estiloAccion}>
          Agendar por WhatsApp
        </a>
      </div>
    );
  }
  if (!info) return <p className="py-20 text-center text-sm text-[var(--color-texto-mute)]">Cargando la agenda…</p>;
  return <Reservar info={info} {...props} />;
}

function Reservar({ info, tipoBuscado, servicio, ancla }: PropsAgenda & { info: InfoAgenda }) {
  const meses = useMemo(() => mesesNavegables(info.hoy, info.diasMaximos), [info.hoy, info.diasMaximos]);
  const ap = info.apariencia;
  const tieneAviso = !!(ap.avisoPrivacidadUrl || ap.avisoPrivacidadTexto);
  const necesitaTipo = info.tipos.length > 0;
  const zona = etiquetaZona(info.zona);

  const [tipoId, setTipoId] = useState(() => tipoPorNombre(info.tipos, tipoBuscado));
  const [mes, setMes] = useState(meses[0] ?? info.hoy.slice(0, 7));
  const [dias, setDias] = useState<{ clave: string; lista: string[] } | null>(null);
  // Mientras la persona no cambie de mes ella misma, un mes sin lugar (por
  // ejemplo el último día del mes, ya tarde) salta solo al siguiente.
  const mesElegidoAMano = useRef(false);
  const [fecha, setFecha] = useState("");
  const [horarios, setHorarios] = useState<{ clave: string; lista: Horario[] } | null>(null);
  const [hora, setHora] = useState<Horario | null>(null);
  const [enDatos, setEnDatos] = useState(false);
  const [datos, setDatos] = useState<Record<string, string>>(() => Object.fromEntries(info.campos.map((c) => [c.clave, ""])));
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [aceptaAviso, setAceptaAviso] = useState(false);
  const [trampa, setTrampa] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const turnstile = useRef<TurnstileHandle>(null);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [listo, setListo] = useState<ResultadoReserva | null>(null);
  const [recarga, setRecarga] = useState(0);

  const tipo = info.tipos.find((t) => t.id === tipoId) ?? null;
  const claveDias = `${mes}|${tipoId}`;
  const diasCargados = dias?.clave === claveDias ? dias.lista : null;
  const horariosCargados = fecha && horarios?.clave === `${fecha}|${tipoId}` ? horarios.lista : null;
  const paso: Paso = listo ? 4 : enDatos ? 3 : necesitaTipo && !tipoId ? 1 : 2;

  useEffect(() => {
    if (necesitaTipo && !tipoId) return;
    let vigente = true;
    (async () => {
      const q = new URLSearchParams({ mes, ...(tipoId ? { tipo: tipoId } : {}) });
      const res = await fetch(`${URL_API_AGENDA}/dias?${q}`).catch(() => null);
      const json = res ? await res.json().catch(() => ({})) : {};
      if (!vigente) return;
      // Por ejemplo, Google Calendar no respondió: se explica en vez de un
      // engañoso "no hay horarios".
      if (res && !res.ok && json.error) setError(json.error);
      const lista: string[] = res?.ok ? (json.dias ?? []) : [];
      const siguiente = meses[meses.indexOf(mes) + 1];
      if (res?.ok && lista.length === 0 && siguiente && !mesElegidoAMano.current) {
        setMes(siguiente);
        return;
      }
      setDias({ clave: `${mes}|${tipoId}`, lista });
    })();
    return () => {
      vigente = false;
    };
  }, [mes, meses, tipoId, necesitaTipo, recarga]);

  useEffect(() => {
    if (!fecha || (necesitaTipo && !tipoId)) return;
    let vigente = true;
    (async () => {
      const q = new URLSearchParams({ fecha, ...(tipoId ? { tipo: tipoId } : {}) });
      const res = await fetch(`${URL_API_AGENDA}/horarios?${q}`).catch(() => null);
      const json = res ? await res.json().catch(() => ({})) : {};
      if (!vigente) return;
      if (res && !res.ok && json.error) setError(json.error);
      setHorarios({ clave: `${fecha}|${tipoId}`, lista: res?.ok ? (json.slots ?? []) : [] });
    })();
    return () => {
      vigente = false;
    };
  }, [fecha, tipoId, necesitaTipo, recarga]);

  function subir() {
    if (ancla) document.getElementById(ancla)?.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function confirmar() {
    setEnviando(true);
    setError(null);
    // Cada token del captcha sirve una vez: si ya se usó, se pide otro.
    const captcha = token ?? (await turnstile.current?.obtenerTokenFresco()) ?? undefined;
    setToken(null);
    const res = await fetch(URL_API_AGENDA, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fecha,
        hora_inicio: hora?.hora_inicio,
        ...(tipoId ? { tipo_cita_id: tipoId } : {}),
        datos: servicio ? { ...datos, motivo: [servicio, datos.motivo?.trim()].filter(Boolean).join(" ") } : datos,
        acepta_aviso: aceptaAviso,
        turnstile_token: captcha,
        sitio_web: trampa,
      }),
    }).catch(() => null);
    const json = res ? await res.json().catch(() => ({})) : {};
    setEnviando(false);
    if (res?.ok) {
      setListo(json as ResultadoReserva);
      evento("cita_agendada", { pagina: window.location.pathname, ...(servicio ? { servicio } : {}) });
      subir();
      return;
    }
    setErrores(json.errores ?? {});
    setError(json.error ?? "No se pudo agendar la cita. Intenta de nuevo o escríbenos por WhatsApp.");
    if (res?.status === 409) {
      setEnDatos(false);
      setHora(null);
      setRecarga((n) => n + 1);
    }
  }

  if (listo) {
    return (
      <>
        <Pasos paso={4} />
        <Confirmacion r={listo} mensajeFinal={ap.mensajeFinal} zona={zona} />
      </>
    );
  }

  if (enDatos && hora) {
    return (
      <>
        <Pasos paso={3} />
        <div className={`${tarjeta} mx-auto max-w-lg p-6 sm:p-8`}>
          <button type="button" onClick={() => setEnDatos(false)} className="text-sm text-[var(--color-texto-mute)] hover:text-[var(--color-texto)]">
            ← Cambiar día u hora
          </button>
          <h2 className="mt-3 text-xl font-semibold text-[var(--color-texto)]">Tus datos</h2>
          <div className="mt-4 rounded-xl border border-[var(--color-marca)]/40 bg-[var(--color-marca)]/10 px-4 py-3 text-sm">
            <b className="text-[var(--color-texto)]">{tipo ? `${tipo.nombre} · ${tipo.duracion_minutos} min` : "Sesión"}</b> con {info.profesional.nombre}
            <span className="block text-[var(--color-texto-mute)]">
              {etiquetaFecha(fecha, { weekday: "long", day: "numeric", month: "long" })} · {hora.hora_inicio} – {hora.hora_fin} (hora de {zona})
            </span>
            {servicio && <span className="block text-[var(--color-texto-mute)]">{servicio}</span>}
          </div>
          <div className="mt-5 space-y-4">
            {info.campos.map((c) => (
              <Campo key={c.clave} campo={c} valor={datos[c.clave] ?? ""} error={errores[c.clave]} onCambio={(v) => setDatos((d) => ({ ...d, [c.clave]: v }))} />
            ))}
            {/* Campo trampa: invisible para una persona, los robots lo llenan. */}
            <input
              type="text"
              name="sitio_web"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={trampa}
              onChange={(e) => setTrampa(e.target.value)}
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />
            {tieneAviso && (
              <label className="flex items-start gap-2 text-sm text-[var(--color-texto-mute)]">
                <input type="checkbox" checked={aceptaAviso} onChange={(e) => setAceptaAviso(e.target.checked)} className="mt-1" />
                <span>
                  {ap.avisoPrivacidadTexto ?? "Acepto el"}{" "}
                  {ap.avisoPrivacidadUrl && (
                    <a href={ap.avisoPrivacidadUrl} target="_blank" rel="noreferrer" className="text-[var(--color-marca)] underline">
                      aviso de privacidad
                    </a>
                  )}
                </span>
              </label>
            )}
            {info.captcha && CAPTCHA_SITE_KEY && <Turnstile ref={turnstile} onVerify={setToken} />}
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button type="button" onClick={confirmar} disabled={enviando || (tieneAviso && !aceptaAviso)} className={botonAccion} style={estiloAccion}>
              {enviando ? "Agendando…" : "Confirmar cita"}
            </button>
          </div>
        </div>
      </>
    );
  }

  const indiceMes = meses.indexOf(mes);
  const disponibles = new Set(diasCargados ?? []);
  const conColumnaTipos = info.tipos.length > 1;

  return (
    <>
      <Pasos paso={paso} />
      {error && (
        <p className="mx-auto mb-5 max-w-xl rounded-lg bg-red-500/10 px-4 py-2 text-center text-sm text-red-500">
          {error}{" "}
          <a href={ENLACE_WHATSAPP} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            Escríbenos por WhatsApp
          </a>
        </p>
      )}
      <div className={`grid gap-4 ${conColumnaTipos ? "lg:grid-cols-[280px_1fr_270px]" : "lg:grid-cols-[1fr_280px]"}`}>
        {conColumnaTipos && (
          <div className={`${tarjeta} p-5`}>
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-bold text-white" style={{ background: "linear-gradient(135deg, #a855f7, #ec4899)" }}>
                {info.profesional.nombre
                  .split(/\s+/)
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <span>
                <b className="block text-[var(--color-texto)]">{info.profesional.nombre}</b>
                {info.profesional.especialidad && <span className="text-xs text-[var(--color-texto-mute)]">{info.profesional.especialidad}</span>}
              </span>
            </div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-[var(--color-texto-mute)]">Tipo de sesión</p>
            <div className="space-y-2.5">
              {info.tipos.map((t) => {
                const elegido = t.id === tipoId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTipoId(t.id);
                      setFecha("");
                      setHora(null);
                    }}
                    className={`w-full rounded-xl px-4 py-3 text-left transition-colors ${elegido ? "border-2 border-[var(--color-marca)] bg-[var(--color-marca)]/10" : "border border-[var(--color-borde)] hover:border-[var(--color-borde-alto)]"}`}
                  >
                    <b className="block text-sm text-[var(--color-texto)]">{t.nombre}</b>
                    <span className="block text-xs text-[var(--color-texto-mute)]">
                      {t.duracion_minutos} min{t.nota ? ` · ${t.nota}` : ""}
                      {t.precio_mxn ? ` · $${t.precio_mxn.toLocaleString("es-MX")}` : ""}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className={`${tarjeta} p-5 sm:p-6`}>
          <div className="mb-3 flex items-center justify-between">
            <button type="button" aria-label="Mes anterior" disabled={indiceMes <= 0} onClick={() => {
                mesElegidoAMano.current = true;
                setMes(meses[indiceMes - 1]);
              }} className="px-2 text-xl text-[var(--color-texto)] disabled:opacity-25">
              ‹
            </button>
            <b className="text-[var(--color-texto)]">{etiquetaFecha(`${mes}-01`, { month: "long", year: "numeric" })}</b>
            <button
              type="button"
              aria-label="Mes siguiente"
              disabled={indiceMes >= meses.length - 1}
              onClick={() => {
                mesElegidoAMano.current = true;
                setMes(meses[indiceMes + 1]);
              }}
              className="px-2 text-xl text-[var(--color-texto)] disabled:opacity-25"
            >
              ›
            </button>
          </div>
          {necesitaTipo && !tipoId ? (
            <p className="py-16 text-center text-sm text-[var(--color-texto-mute)]">Elige primero el tipo de sesión.</p>
          ) : (
            <>
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {DIAS_CORTOS.map((d, i) => (
                  <span key={i} className="py-1 text-xs text-[var(--color-texto-mute)]">
                    {d}
                  </span>
                ))}
                {celdasDelMes(mes).map((f, i) => {
                  if (!f) return <span key={`h${i}`} />;
                  const libre = disponibles.has(f);
                  const elegido = f === fecha;
                  return (
                    <button
                      key={f}
                      type="button"
                      disabled={!libre}
                      onClick={() => {
                        setFecha(f);
                        setHora(null);
                        setError(null);
                      }}
                      className={`rounded-lg py-2.5 text-sm font-semibold transition-colors ${
                        elegido ? "bg-[var(--color-marca)] text-[var(--color-marca-fg)]" : libre ? "bg-[var(--color-marca)]/15 text-[var(--color-texto)] hover:bg-[var(--color-marca)]/30" : "cursor-default text-[var(--color-texto-mute)] opacity-40"
                      }`}
                    >
                      {Number(f.slice(8))}
                    </button>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-[var(--color-texto-mute)]">
                {diasCargados === null ? "Buscando días con lugar…" : diasCargados.length ? "Los días resaltados tienen horarios libres." : "No hay horarios libres este mes."}
              </p>
            </>
          )}
        </div>

        <div className={`${tarjeta} flex flex-col p-5`}>
          {!fecha ? (
            <p className="py-10 text-center text-sm text-[var(--color-texto-mute)]">Elige un día para ver los horarios.</p>
          ) : (
            <>
              <b className="text-[var(--color-texto)]">{etiquetaFecha(fecha, { weekday: "long", day: "numeric", month: "long" })}</b>
              <span className="mb-3 text-xs text-[var(--color-texto-mute)]">🕒 Hora de {zona}</span>
              {horariosCargados === null ? (
                <p className="text-sm text-[var(--color-texto-mute)]">Buscando horarios…</p>
              ) : horariosCargados.length === 0 ? (
                <p className="text-sm text-[var(--color-texto-mute)]">Ya no quedan horarios este día. Elige otro.</p>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  {horariosCargados.map((h) => (
                    <button
                      key={h.hora_inicio}
                      type="button"
                      onClick={() => setHora(h)}
                      className={`rounded-lg py-2.5 text-sm font-medium ${hora?.hora_inicio === h.hora_inicio ? "bg-[var(--color-marca)] font-bold text-[var(--color-marca-fg)]" : "border border-[var(--color-borde)] text-[var(--color-texto)] hover:border-[var(--color-borde-alto)]"}`}
                    >
                      {h.hora_inicio}
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-auto pt-5">
                {hora && (
                  <div className="mb-3 rounded-xl border border-[var(--color-borde)] bg-[var(--color-bg-elevada)] px-3 py-2.5 text-sm">
                    <b className="text-[var(--color-texto)]">{tipo ? `${tipo.nombre} · ${tipo.duracion_minutos} min` : "Sesión"}</b>
                    <span className="block text-[var(--color-texto-mute)]">
                      {etiquetaFecha(fecha, { weekday: "short", day: "numeric", month: "short" })} · {hora.hora_inicio} – {hora.hora_fin}
                    </span>
                  </div>
                )}
                <button
                  type="button"
                  disabled={!hora}
                  onClick={() => {
                    setError(null);
                    setEnDatos(true);
                    if (ancla) subir();
                  }}
                  className={botonAccion}
                  style={estiloAccion}
                >
                  Continuar
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-[var(--color-texto-mute)]">
        🔒 Solo mostramos horarios libres, nunca los detalles de nuestra agenda. Tus datos se usan únicamente para tu cita.
      </p>
    </>
  );
}

function Confirmacion({ r, mensajeFinal, zona }: { r: ResultadoReserva; mensajeFinal: string | null; zona: string }) {
  const evento = {
    titulo: `${r.tipo ?? "Sesión"} con ${r.profesional} · ${r.negocio}`,
    inicioUtc: r.inicio_utc,
    finUtc: r.fin_utc,
    detalles: `Sesión agendada en ${r.negocio}. Dudas o cambios: ${URL_WHATSAPP}`,
  };

  function descargarIcs() {
    const contenido = archivoIcs(evento, `${r.inicio_utc.replace(/\W/g, "")}@agenda.lexyondigital.com.mx`, new Date().toISOString());
    const url = URL.createObjectURL(new Blob([contenido], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "cita-lexyondigital.ics";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className={`${tarjeta} mx-auto max-w-md p-6 text-center sm:p-8`}>
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full text-3xl font-extrabold" style={estiloAccion}>
        ✓
      </div>
      <h2 className="mt-4 text-2xl font-bold text-[var(--color-texto)]">¡Listo, tu cita quedó confirmada!</h2>
      <div className="mt-6 space-y-3 rounded-xl border border-[var(--color-borde)] bg-[var(--color-bg-elevada)] p-4 text-left text-sm">
        <p>
          <span className="block text-[var(--color-texto-mute)]">Sesión</span>
          <b className="text-[var(--color-texto)]">{r.tipo ?? "Sesión"}</b>
        </p>
        <p>
          <span className="block text-[var(--color-texto-mute)]">Cuándo</span>
          <b className="text-[var(--color-texto)]">{etiquetaFecha(r.fecha, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}</b>
          <br />
          <b className="text-[var(--color-texto)]">
            {r.hora_inicio} – {r.hora_fin}
          </b>{" "}
          <span className="text-[var(--color-texto-mute)]">(hora de {zona})</span>
        </p>
        <p>
          <span className="block text-[var(--color-texto-mute)]">Con</span>
          <b className="text-[var(--color-texto)]">
            {r.profesional} · {r.negocio}
          </b>
        </p>
      </div>
      <a
        href={enlaceGoogleCalendar(evento)}
        target="_blank"
        rel="noreferrer"
        className="mt-5 block rounded-full border border-[var(--color-borde)] px-5 py-2.5 text-sm font-semibold text-[var(--color-texto)] hover:border-[var(--color-borde-alto)]"
      >
        📅 Agregar a Google Calendar
      </a>
      <button
        type="button"
        onClick={descargarIcs}
        className="mt-2.5 block w-full rounded-full border border-[var(--color-borde)] px-5 py-2.5 text-sm font-semibold text-[var(--color-texto)] hover:border-[var(--color-borde-alto)]"
      >
        ⬇️ Descargar para Outlook / iPhone
      </button>
      <p className="mt-5 rounded-xl bg-[var(--color-bg-elevada)] p-3 text-sm text-[var(--color-texto-mute)]">
        💬 {mensajeFinal ?? "Te mandamos la confirmación a tu WhatsApp. ¿Necesitas cambiarla? Respóndenos ahí y te ayudamos."}
      </p>
    </div>
  );
}
