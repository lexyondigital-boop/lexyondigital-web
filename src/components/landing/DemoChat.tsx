"use client";

import { useEffect, useRef, useState } from "react";

const MENSAJES: { cliente: boolean; texto: string }[] = [
  { cliente: true, texto: "Hola, ¿tienes cita mañana?" },
  { cliente: false, texto: "¡Hola! Sí, mañana tengo 10:00, 12:30 y 5:00. ¿Cuál te acomoda?" },
  { cliente: true, texto: "A las 12:30 porfa" },
  { cliente: false, texto: "Listo, te agendé mañana a las 12:30." },
  { cliente: true, texto: "¿La puedo mover a las 5?" },
  { cliente: false, texto: "Claro, ya quedó a las 5:00. Te esperamos." },
];

const PASOS = [
  { titulo: "El cliente pregunta", texto: "A la hora que sea, por el WhatsApp de tu negocio." },
  { titulo: "El agente responde", texto: "Con tu información y en el tono que tú elijas." },
  { titulo: "Agenda la cita", texto: "Ofrece horarios reales y la guarda en tu calendario." },
  { titulo: "La reagenda o la cancela", texto: "Sin llamadas ni vueltas." },
  { titulo: "Todo queda en tu CRM", texto: "Y tu equipo puede tomar la conversación cuando quiera." },
];

// Paso que se enciende con cada mensaje; el último (CRM) va al terminar.
const PASO_DE_MENSAJE = [0, 1, 1, 2, 3, 3, 4];

export function DemoChat() {
  const chat = useRef<HTMLDivElement>(null);
  const [vistos, setVistos] = useState(0);

  useEffect(() => {
    const total = PASO_DE_MENSAJE.length;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const tiempos: number[] = [];
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        if (quieto) return setVistos(total);
        for (let k = 0; k < total; k++) tiempos.push(window.setTimeout(() => setVistos(k + 1), 350 + k * 1100));
      },
      { threshold: 0.35 },
    );
    if (chat.current) obs.observe(chat.current);
    return () => {
      obs.disconnect();
      tiempos.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  const paso = vistos ? PASO_DE_MENSAJE[vistos - 1] : -1;
  return (
    <>
      <div className="tel">
        <div className="pant">
          <div className="cab">
            <i>IA</i>
            <div>
              <b>Tu negocio</b>
              <small>en línea, responde al instante</small>
            </div>
          </div>
          <div className="chat" ref={chat}>
            {MENSAJES.map((m, k) => (
              <div key={m.texto} className={`msj${m.cliente ? " yo" : ""}${k < vistos ? " ve" : ""}`}>
                {m.texto}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="txt">
        <span className="hora">11:02 p. m.</span>
        <h2>El mismo mensaje, con tu agente de IA</h2>
        <ol className="pasos">
          {PASOS.map((p, n) => (
            <li key={p.titulo} className={n <= paso ? "on" : undefined}>
              <b>{p.titulo}</b>
              {p.texto}
            </li>
          ))}
        </ol>
        <p className="pie">Conversación de ejemplo.</p>
      </div>
    </>
  );
}
