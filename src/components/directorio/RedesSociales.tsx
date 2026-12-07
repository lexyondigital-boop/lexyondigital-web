// Iconos de redes sociales del perfil público. Inline en vez de una
// librería de iconos (el repo no trae ninguna) -- solo se muestran cuando
// redesVisibles() dice que el plan las habilita (ver lib/directorio.ts).

const ICONOS: Record<string, { etiqueta: string; path: string }> = {
  facebook: {
    etiqueta: "Facebook",
    path: "M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z",
  },
  instagram: {
    etiqueta: "Instagram",
    path: "M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.79.22 2.43.47.66.26 1.21.6 1.75 1.14.49.49.86 1.03 1.14 1.75.25.64.42 1.37.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.79-.47 2.43a4.66 4.66 0 0 1-1.14 1.75 4.66 4.66 0 0 1-1.75 1.14c-.64.25-1.37.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.79-.22-2.43-.47a4.66 4.66 0 0 1-1.75-1.14 4.66 4.66 0 0 1-1.14-1.75c-.25-.64-.42-1.37-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.79.47-2.43.26-.66.6-1.21 1.14-1.75a4.66 4.66 0 0 1 1.75-1.14c.64-.25 1.37-.42 2.43-.47C8.94 2.01 9.28 2 12 2Zm0 1.8c-2.67 0-2.99.01-4.04.06-.87.04-1.34.18-1.65.3-.42.16-.71.35-1.02.66-.31.31-.5.6-.66 1.02-.12.31-.26.78-.3 1.65C4.28 8.54 4.27 8.86 4.27 11.53v.94c0 2.67.01 2.99.06 4.04.04.87.18 1.34.3 1.65.16.42.35.71.66 1.02.31.31.6.5 1.02.66.31.12.78.26 1.65.3 1.05.05 1.37.06 4.04.06h.94c2.67 0 2.99-.01 4.04-.06.87-.04 1.34-.18 1.65-.3.42-.16.71-.35 1.02-.66.31-.31.5-.6.66-1.02.12-.31.26-.78.3-1.65.05-1.05.06-1.37.06-4.04v-.94c0-2.67-.01-2.99-.06-4.04-.04-.87-.18-1.34-.3-1.65a2.86 2.86 0 0 0-.66-1.02 2.86 2.86 0 0 0-1.02-.66c-.31-.12-.78-.26-1.65-.3C14.99 3.81 14.67 3.8 12 3.8ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4Zm5.15-2.9a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z",
  },
  linkedin: {
    etiqueta: "LinkedIn",
    path: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 9.6H5.7v8.6h2.64V9.6Zm6.78-.2c-1.3 0-2.1.7-2.45 1.33h-.03l-.12-1.13h-2.32c.03.73.06 1.6.06 2.62v5.98h2.64v-4.8c0-.26.02-.51.1-.7.22-.52.7-1.07 1.52-1.07 1.07 0 1.5.82 1.5 2v4.57h2.64v-4.88c0-2.44-1.3-3.92-3.54-3.92ZM7.04 5.3a1.37 1.37 0 1 0 .02 2.75 1.37 1.37 0 0 0-.02-2.75Z",
  },
};

export function RedesSociales({ redes, className }: { redes: { clave: string; url: string }[]; className?: string }) {
  if (redes.length === 0) return null;
  return (
    <div className={className ?? "flex gap-2"}>
      {redes.map(({ clave, url }) => {
        const icono = ICONOS[clave];
        if (!icono) return null;
        return (
          <a
            key={clave}
            href={url}
            target="_blank"
            rel="noreferrer noopener"
            aria-label={icono.etiqueta}
            title={icono.etiqueta}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-borde)] text-[var(--color-texto-mute)] transition-colors hover:border-[var(--color-marca)] hover:text-[var(--color-marca)]"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d={icono.path} />
            </svg>
          </a>
        );
      })}
    </div>
  );
}
