"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "@/components/Logo";
import { MEDICION_ACTIVA, leerConsentimiento } from "@/lib/medicion";

// Banner de la página principal: «Tu sistema. Tu marca.» con movimiento suave
// al entrar en pantalla, y una barra discreta en celular que aparece al bajar
// más de la mitad de la página, se oculta sola a los 8 s y no vuelve a salir
// en la misma visita. No es un pop-up: no tapa el contenido.

const CLAVE_BARRA = "lexyon-barra-sistema-vista";
const PASTILLAS = ["Tu marca", "Tus procesos", "Tus clientes"];

export function BannerTuSistema() {
  const bannerRef = useRef<HTMLElement>(null);
  const [enVista, setEnVista] = useState(false);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setEnVista(true);
      return;
    }
    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setEnVista(true);
          obs.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <section
        ref={bannerRef}
        aria-label="Construye tu propio sistema de clientes"
        className={`banner-tu-sistema mx-auto max-w-6xl px-5 pb-16 sm:px-8 ${enVista ? "en-vista" : ""}`}
      >
        <div className="overflow-hidden rounded-3xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] md:grid md:grid-cols-2">
          <div className="foto relative min-h-[260px] overflow-hidden md:min-h-[360px]">
            <Image
              src="/banner-tu-sistema.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover object-left"
            />
          </div>
          <div className="flex flex-col justify-center gap-5 p-7 sm:p-10">
            <Logo tamaño="sm" />
            <p className="texto-eyebrow text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-texto-mute)]">
              Tu propio sistema de clientes
            </p>
            <h2 className="titular text-4xl font-bold leading-tight text-[var(--color-texto)] sm:text-5xl">
              Tu sistema.
              <br />
              Tu marca.
            </h2>
            <p className="texto-cuerpo max-w-md text-[var(--color-texto-mute)]">
              Construye el sistema de tus clientes a tu medida y con tu propia marca.
            </p>
            <div className="flex flex-wrap gap-2">
              {PASTILLAS.map((p, i) => (
                <span
                  key={p}
                  className="pastilla rounded-full border-[1.5px] border-[var(--color-datos)] bg-[var(--color-bg)] px-4 py-1.5 text-sm font-semibold text-[var(--color-texto)]"
                  style={{ ["--i" as string]: i }}
                >
                  {p}
                </span>
              ))}
            </div>
            <Link
              href="/agenda"
              data-ubicacion="banner-tu-sistema"
              className="cta inline-flex w-fit rounded-xl bg-[var(--color-accion)] px-6 py-3 font-semibold text-[var(--color-accion-fg)]"
            >
              Agenda una demo
            </Link>
          </div>
        </div>
      </section>
      <BarraTuSistema />
    </>
  );
}

function BarraTuSistema() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ya = false;
    try {
      ya = sessionStorage.getItem(CLAVE_BARRA) === "1";
    } catch {
      ya = false;
    }
    if (ya) return;

    let temporizador: ReturnType<typeof setTimeout> | undefined;
    const alBajar = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0 || window.scrollY / total < 0.45) return;
      // Mientras el banner de cookies esté abierto (misma esquina), esperar.
      if (MEDICION_ACTIVA && leerConsentimiento() === null) return;
      window.removeEventListener("scroll", alBajar);
      try {
        sessionStorage.setItem(CLAVE_BARRA, "1");
      } catch {
        /* sin almacenamiento: se muestra igual, una vez por carga */
      }
      setVisible(true);
      temporizador = setTimeout(() => setVisible(false), 8000);
    };
    window.addEventListener("scroll", alBajar, { passive: true });
    return () => {
      window.removeEventListener("scroll", alBajar);
      if (temporizador) clearTimeout(temporizador);
    };
  }, []);

  return (
    <div
      role="region"
      aria-label="Agenda una demo"
      className="barra-tu-sistema fixed inset-x-3 bottom-3 z-50 md:hidden"
      style={{
        transform: visible ? "translateY(0)" : "translateY(calc(100% + 24px))",
        transition: "transform .5s cubic-bezier(.2,.8,.2,1)",
        visibility: visible ? "visible" : "hidden",
      }}
    >
      <div className="flex items-center gap-3 rounded-2xl border border-[var(--color-borde-alto)] bg-[var(--color-bg-elevada)] p-3 shadow-xl">
        <p className="flex-1 text-sm font-semibold leading-snug text-[var(--color-texto)]">Tu sistema. Tu marca.</p>
        <Link
          href="/agenda"
          data-ubicacion="barra-tu-sistema"
          className="rounded-xl bg-[var(--color-accion)] px-4 py-2 text-sm font-semibold text-[var(--color-accion-fg)]"
        >
          Agenda
        </Link>
        <button
          type="button"
          aria-label="Cerrar"
          onClick={() => setVisible(false)}
          className="rounded-full px-2 py-1 text-lg leading-none text-[var(--color-texto-mute)]"
        >
          ×
        </button>
      </div>
    </div>
  );
}
