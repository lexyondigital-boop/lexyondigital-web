import type { Metadata } from "next";
import { metadataPagina } from "@/lib/metadata-pagina";
import { AgendaReservas } from "@/components/AgendaReservas";

export const metadata: Metadata = metadataPagina({
  titulo: "Agenda una sesión — LexyonDigital",
  descripcion: "Elige el tipo de sesión, el día y la hora con LexyonDigital. Ves los horarios libres al momento y recibes la confirmación por WhatsApp.",
  ruta: "/agenda",
});

export default async function AgendaPage({ searchParams }: { searchParams: Promise<{ tipo?: string }> }) {
  const { tipo } = await searchParams;
  return (
    <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
      <div className="mb-8 text-center">
        <span className="mb-3 inline-block rounded-full border border-[var(--color-borde)] px-3 py-1 text-xs font-medium uppercase tracking-wide text-[var(--color-texto-mute)]">
          Agenda
        </span>
        <h1 className="text-3xl font-bold text-[var(--color-texto)] sm:text-4xl">Agenda una sesión con LexyonDigital</h1>
        <p className="mx-auto mt-3 max-w-2xl text-[var(--color-texto-mute)]">
          Elige el tipo de sesión, el día y la hora. Te confirmamos al momento por WhatsApp.
        </p>
      </div>
      <AgendaReservas tipoBuscado={typeof tipo === "string" ? tipo.slice(0, 40) : undefined} />
    </section>
  );
}
