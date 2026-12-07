"use client";

import { useState } from "react";

const PS = [
  { p: "Producto", pregunta: "¿Qué problema le resuelves a tu cliente, dicho con sus palabras?", ejemplo: "No vende «consulta nutricional». Ayuda a comer bien a quien no tiene tiempo de cocinar." },
  { p: "Precio", pregunta: "¿Tu cliente entiende por qué cuesta lo que cuesta?", ejemplo: "Si dices qué incluye la primera cita, el precio deja de ser un número suelto." },
  { p: "Plaza", pregunta: "¿Dónde te encuentra y qué tan fácil es llegar a ti?", ejemplo: "Consultorio, en línea, mapa y un botón que abra tu WhatsApp." },
  { p: "Promoción", pregunta: "¿Qué dices, a quién y por qué medio?", ejemplo: "Una publicación que responde una duda y un anuncio que la lleva a quien la tiene." },
];

export function CuatroP() {
  const [actual, setActual] = useState(0);
  const x = PS[actual];
  return (
    <div className="cuatro">
      <div className="ps" role="group" aria-label="Las cuatro P del marketing">
        {PS.map((q, n) => (
          <button key={q.p} type="button" aria-pressed={n === actual} onClick={() => setActual(n)}><b aria-hidden="true">P</b><span>{q.p}</span></button>
        ))}
      </div>
      <div className="preg" aria-live="polite">
        <h3>{x.pregunta}</h3>
        <p>{x.ejemplo}</p>
      </div>
    </div>
  );
}
