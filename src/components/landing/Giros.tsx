"use client";

import { useRef, useState, type KeyboardEvent } from "react";

export type Giro = { boton: string; titulo: string; texto: string; puntos: string[] };

const GIROS: Giro[] = [
  { boton: "Soy médico", titulo: "Atiende a tu paciente, no al celular", texto: "El agente informa y agenda. El diagnóstico sigue siendo tuyo.", puntos: ["Informa horarios y servicios", "Agenda y reagenda pacientes", "Envía recordatorios de cita"] },
  { boton: "Soy abogado", titulo: "El prospecto queda registrado aunque estés en audiencia", texto: "El agente recibe y agenda. El consejo legal lo das tú.", puntos: ["Recibe el motivo de la consulta", "Agenda la asesoría", "Guarda al prospecto en tu CRM"] },
  { boton: "Tengo un negocio", titulo: "Responde lo que te preguntan todos los días", texto: "Sin copiar y pegar la misma respuesta una y otra vez.", puntos: ["Precios, servicios y horarios", "Citas en tu calendario", "Clientes ordenados en tu CRM"] },
];

export function Giros({ giros = GIROS }: { giros?: Giro[] }) {
  const [actual, setActual] = useState(0);
  const botones = useRef<(HTMLButtonElement | null)[]>([]);

  const alTeclear = (e: KeyboardEvent, n: number) => {
    const paso = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!paso) return;
    const sig = (n + paso + giros.length) % giros.length;
    setActual(sig);
    botones.current[sig]?.focus();
  };

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Elige tu giro">
        {giros.map((g, n) => (
          <button
            key={g.boton}
            ref={(el) => {
              botones.current[n] = el;
            }}
            type="button"
            role="tab"
            id={`giro-t${n}`}
            aria-controls={`giro-p${n}`}
            aria-selected={n === actual}
            tabIndex={n === actual ? 0 : -1}
            onClick={() => setActual(n)}
            onKeyDown={(e) => alTeclear(e, n)}
          >
            {g.boton}
          </button>
        ))}
      </div>
      {giros.map((g, n) => (
        <div key={g.boton} className="panel" role="tabpanel" id={`giro-p${n}`} aria-labelledby={`giro-t${n}`} hidden={n !== actual}>
          <div>
            <h3>{g.titulo}</h3>
            <p>{g.texto}</p>
          </div>
          <ul>
            {g.puntos.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}
