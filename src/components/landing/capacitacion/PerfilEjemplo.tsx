"use client";

import { useState } from "react";

const ANTES = {
  nombre: "Lic. Ejemplo y Asociados",
  bio: "Despacho jurídico. Calidad, honestidad y compromiso. Más de 20 años de experiencia.",
  posts: [
    ["¡Feliz lunes!", "quitar", "No habla de tu cliente"],
    ["Artículo 1,295 del Código Civil", "cambiar", "Está en tu idioma, no en el suyo"],
    ["Foto de tu oficina", "conservar", "Da confianza"],
  ],
};
const DESPUES = {
  nombre: "Lic. Ejemplo, herencias y testamentos",
  bio: "Te ayudo a dejar tu casa en orden, sin pleitos en la familia. Mérida y en línea. Escríbeme para tu cita.",
  posts: [
    ["¿Qué pasa con la casa si no hay testamento?", "nuevo", "Responde una duda real"],
    ["Tres documentos para tu primera cita", "nuevo", "Prepara al cliente"],
    ["Así es mi oficina y así te recibo", "conservar", "Ahora invita a escribir"],
  ],
};
const ETIQUETAS: Record<string, string> = { quitar: "Dejar de hacer", cambiar: "Cambiar", conservar: "Conservar", nuevo: "Nuevo" };

export function PerfilEjemplo() {
  const [despues, setDespues] = useState(false);
  const p = despues ? DESPUES : ANTES;
  return (
    <div>
      <div className="tabs" role="group" aria-label="Ver el perfil de ejemplo">
        <button type="button" aria-pressed={!despues} onClick={() => setDespues(false)}>Antes</button>
        <button type="button" aria-pressed={despues} onClick={() => setDespues(true)}>Después</button>
      </div>
      <div className="perfil" aria-live="polite">
        <div className="pcab"><i aria-hidden="true">LE</i><div><b>{p.nombre}</b><p>{p.bio}</p></div></div>
        <ul>
          {p.posts.map(([t, e, n]) => (
            <li key={t} className={e}><b>{t}</b><span><em>{ETIQUETAS[e]}.</em> {n}.</span></li>
          ))}
        </ul>
      </div>
      <p className="pie">Perfil de ejemplo.</p>
    </div>
  );
}
