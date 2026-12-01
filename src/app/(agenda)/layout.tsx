import { MedicionGoogle } from "@/components/MedicionGoogle";

// Agenda en línea: página independiente, solo el calendario para agendar
// (sin menú ni pie del sitio). Se llega desde los enlaces que la vinculan
// (servicios, Quiénes somos, Contacto, landing del agente). Conserva la
// medición y el aviso de cookies.
export default function AgendaLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Espacio al final: sin pie de página, el último botón quedaría debajo del aviso de cookies. */}
      <main className="flex-1 pb-48 sm:pb-36">{children}</main>
      <MedicionGoogle />
    </>
  );
}
