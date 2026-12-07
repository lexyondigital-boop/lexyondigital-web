"use client";

import { useEffect, useState, type FormEvent } from "react";
import { AgendaReservas } from "@/components/AgendaReservas";
import { OPCIONES, type Opcion } from "@/lib/landing-capacitacion";
import { evento } from "@/lib/medicion";
import { URL_WHATSAPP } from "@/lib/sitio";

// Agendar usa la agenda en línea (la misma de /agenda): la plataforma crea el
// contacto en la subcuenta de la agenda. Pedir información entrega el PDF gratis
// y abre WhatsApp con el mensaje escrito, donde lo atiende el agente.
const PDF_INFORMACION = "/landing/capacitacion/capacitacion-marketing-lexyondigital.pdf";
export function Reserva() {
  const [accion, setAccion] = useState<"agendar" | "informacion">("agendar");
  const [opcion, setOpcion] = useState<Opcion>("tres");
  const [enviado, setEnviado] = useState(false);

  // Los botones de la página (portada, precios, barra fija) dicen qué abrir.
  useEffect(() => {
    const alClic = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[data-accion]") as HTMLAnchorElement | null;
      if (!a) return;
      setAccion(a.dataset.accion === "informacion" ? "informacion" : "agendar");
      if (a.dataset.opcion) setOpcion(a.dataset.opcion as Opcion);
    };
    document.addEventListener("click", alClic);
    return () => document.removeEventListener("click", alClic);
  }, []);

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const texto = `Hola, soy ${d.get("nombre")}. Quiero el PDF con la información de la Capacitación en Marketing Digital. Me dedico a: ${d.get("giro")}. Lo que necesito: ${d.get("necesito")}`;
    evento("clic_whatsapp", { destino: "whatsapp", pagina: window.location.pathname, ubicacion: "formulario_informacion" });
    window.open(`${URL_WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
    const descarga = document.createElement("a");
    descarga.href = PDF_INFORMACION;
    descarga.download = "";
    descarga.click();
    evento("descarga_pdf", { pagina: window.location.pathname });
    setEnviado(true);
  }

  return (
    <>
      <div className="tabs doble" role="group" aria-label="¿Qué quieres hacer?">
        <button type="button" aria-pressed={accion === "agendar"} onClick={() => setAccion("agendar")}>Agendar mi sesión</button>
        <button type="button" aria-pressed={accion === "informacion"} onClick={() => setAccion("informacion")}>Recibir información gratis</button>
      </div>

      <div hidden={accion !== "agendar"}>
        <fieldset className="opciones">
          <legend>¿Qué quieres reservar?</legend>
          {(Object.keys(OPCIONES) as Opcion[]).map((o) => (
            <label key={o}>
              <input type="radio" name="opcion" value={o} checked={opcion === o} onChange={() => setOpcion(o)} />
              <span><b>{OPCIONES[o].nombre}</b> ${OPCIONES[o].precio}, IVA incluido</span>
            </label>
          ))}
        </fieldset>
        {opcion === "tres" && <p className="nota">Eliges aquí la primera sesión. Las otras dos las programamos contigo.</p>}
        <div className="agenda" id="agenda-reserva">
          <AgendaReservas servicio={OPCIONES[opcion].servicio} ancla="agenda-reserva" />
        </div>
      </div>

      <form className="info" hidden={accion !== "informacion"} onSubmit={enviar}>
        <label>Tu nombre<input name="nombre" required maxLength={80} autoComplete="name" /></label>
        <label>¿A qué te dedicas?
          <select name="giro" required defaultValue="">
            <option value="" disabled>Elige una opción</option>
            <option>Abogacía</option><option>Psicología</option><option>Nutrición</option><option>Tengo un negocio</option><option>Otra profesión</option>
          </select>
        </label>
        <label>¿Qué necesitas?<textarea name="necesito" required rows={3} maxLength={400} placeholder="Por ejemplo: publico seguido y casi nadie me escribe" /></label>
        <button className="btn" type="submit">Recibir el PDF gratis</button>
        <p className="nota">El PDF se descarga aquí mismo y se abre WhatsApp con tu mensaje escrito para resolver tus dudas. Tú decides si lo envías.</p>
        {enviado && (
          <p className="listo" role="status">
            Listo, tu PDF se está descargando. ¿No empezó? <a href={PDF_INFORMACION} download data-ubicacion="pdf_informacion">Descárgalo aquí</a>.
          </p>
        )}
      </form>
    </>
  );
}
