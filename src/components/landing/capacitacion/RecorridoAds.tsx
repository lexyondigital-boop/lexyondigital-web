"use client";

import Image from "next/image";
import { useState } from "react";

const PASOS = [
  { t: "Crea tu cuenta publicitaria", d: "La cuenta queda a tu nombre, no al nuestro.", img: "cuenta", w: 1000, h: 756, alt: "Ventana para añadir una cuenta publicitaria, con la opción Crear una cuenta publicitaria marcada" },
  { t: "Elige el objetivo de tu campaña", d: "Para que te escriban, por ejemplo, se usa Interacción.", img: "campana", w: 900, h: 1150, alt: "Ventana Crear campaña con el objetivo Interacción elegido" },
  { t: "Marca dónde está tu cliente", d: "Tu ciudad, tu colonia o los kilómetros que sí atiendes.", img: "lugar", w: 1000, h: 620, alt: "Selección de lugares con un mapa de México" },
  { t: "Define a tu cliente ideal", d: "Edad, intereses y datos para no pagar por mostrarlo a cualquiera.", img: "publico", w: 1000, h: 514, alt: "Segmentación por edad, género e intereses" },
];

export function RecorridoAds() {
  const [actual, setActual] = useState(0);
  const x = PASOS[actual];
  const pantalla = (
    <div className="marco"><Image key={x.img} src={`/landing/capacitacion/${x.img}.jpg`} alt={x.alt} width={x.w} height={x.h} sizes="(max-width: 860px) 100vw, 640px" /></div>
  );
  // En celular la pantalla se abre debajo de su paso; en pantallas anchas va al lado.
  return (
    <div className="recorrido">
      <ol>
        {PASOS.map((p, n) => (
          <li key={p.img}>
            <button type="button" aria-pressed={n === actual} onClick={() => setActual(n)}><i aria-hidden="true">{n + 1}</i><span><b>{p.t}</b><small>{p.d}</small></span></button>
            {n === actual && <div className="abajo">{pantalla}</div>}
          </li>
        ))}
      </ol>
      <figure>
        {pantalla}
        <figcaption className="pie">Pantallas de nuestro taller. Meta puede cambiarlas.</figcaption>
      </figure>
    </div>
  );
}
