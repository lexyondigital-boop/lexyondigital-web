"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Solo en celular: aparece cuando no hay otro botón de registro a la vista.
export function BotonFijo({ href = "/registro", texto = "Empezar prueba gratis" }: { href?: string; texto?: string }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const enVista = new Map<Element, boolean>();
    const obs = new IntersectionObserver((es) => {
      es.forEach((e) => enVista.set(e.target, e.isIntersecting));
      setVisible(![...enVista.values()].some(Boolean));
    });
    document.querySelectorAll(".landing .hero .btn, .landing .cierre .btn, .landing #planes, .landing #agendar").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div className={visible ? "fijo ve" : "fijo"}>
      <Link className="btn" data-ubicacion="cta_fijo" href={href}>
        {texto}
      </Link>
    </div>
  );
}
