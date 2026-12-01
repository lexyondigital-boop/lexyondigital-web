"use client";

import Image from "next/image";
import { useState } from "react";
import { VIDEO_PROPIO, VIDEO_YOUTUBE } from "@/lib/landing-agentes-ia";
import { evento } from "@/lib/medicion";
import { embedYoutube } from "@/lib/youtube";

// El video (YouTube o propio) se carga hasta que la persona pulsa play. Sin
// ninguno de los dos muestra solo la imagen.
export function VideoLanding() {
  const [activo, setActivo] = useState(false);
  const imagen = <Image src="/landing/agentes-ia/escena.jpg" alt="Presentador de LexyonDigital en su escritorio" width={1600} height={900} sizes="(max-width: 860px) 100vw, 640px" preload />;

  if (!VIDEO_YOUTUBE && !VIDEO_PROPIO) return <div className="video">{imagen}</div>;
  return (
    <div className="video">
      {!activo ? (
        <button
          className="play"
          type="button"
          aria-label="Reproducir video: cómo trabaja el agente de IA"
          onClick={() => {
            setActivo(true);
            evento("video_play", { pagina: window.location.pathname });
          }}
        >
          {imagen}
          <span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 3l16 9-16 9z" fill="#0c0710" />
            </svg>
          </span>
        </button>
      ) : VIDEO_YOUTUBE ? (
        <iframe src={`${embedYoutube(VIDEO_YOUTUBE)}&autoplay=1`} title="Video del agente de IA" allow="autoplay; encrypted-media; fullscreen" allowFullScreen />
      ) : (
        <video src={VIDEO_PROPIO} controls autoPlay playsInline />
      )}
    </div>
  );
}
