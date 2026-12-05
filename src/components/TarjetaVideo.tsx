"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { evento } from "@/lib/medicion";

// Tarjeta de servicio con video: se reproduce sola y sin sonido al entrar en
// pantalla; al tocarla empieza desde el principio con sonido y controles.
// externo: el enlace "Saber más" lleva a otro sitio y se abre en otra pestaña.
export function TarjetaVideo({ href, nombre, video, mudo, portada, externo = false }: { href: string; nombre: string; video: string; mudo: string; portada: string; externo?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [conSonido, setConSonido] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v || conSonido) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.4 });
    obs.observe(v);
    return () => obs.disconnect();
  }, [conSonido]);

  const verConSonido = () => {
    setConSonido(true);
    evento("video_play", { pagina: window.location.pathname, video: nombre });
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-[var(--color-borde)] bg-[var(--color-tarjeta)] transition-colors hover:border-[var(--color-borde-alto)]">
      <div className="relative aspect-video bg-black">
        {conSonido ? (
          <video key="sonido" src={video} poster={portada} controls autoPlay playsInline onPlay={(e) => document.querySelectorAll<HTMLVideoElement>("#servicios video").forEach((v) => v !== e.currentTarget && !v.muted && v.pause())} className="absolute inset-0 h-full w-full" />
        ) : (
          <>
            <video key="mudo" ref={ref} src={mudo} poster={portada} muted loop playsInline preload="none" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" />
            <button type="button" aria-label={`Ver con sonido el video de ${nombre}`} onClick={verConSonido} className="absolute inset-0 cursor-pointer" />
          </>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold text-[var(--color-texto)]">{nombre}</h3>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
          {!conSonido && (
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={verConSonido}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ background: "var(--color-accion)", color: "var(--color-accion-fg)" }}
            >
              <svg width="12" height="12" viewBox="0 0 24 24">
                <path d="M5 3l16 9-16 9z" fill="currentColor" />
              </svg>
              Ver con sonido
            </button>
          )}
          {externo ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 py-2 text-sm font-medium text-[var(--color-marca)]">
              Saber más<span className="sr-only"> sobre {nombre} (se abre en otra pestaña)</span>
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
          ) : (
            <Link href={href} className="group inline-flex items-center gap-1 py-2 text-sm font-medium text-[var(--color-marca)]">
              Saber más<span className="sr-only"> sobre {nombre}</span>
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </Link>
          )}
        </div>
        <p className="mt-auto pt-2 text-xs text-[var(--color-texto-mute)]">Imagen y voz generadas con IA.</p>
      </div>
    </div>
  );
}
