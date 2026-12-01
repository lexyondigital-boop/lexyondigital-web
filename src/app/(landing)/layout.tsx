import { MedicionGoogle } from "@/components/MedicionGoogle";
import "./landing.css";
import "./capacitacion.css";

// Páginas de venta: sin menú ni pie del sitio, con medición y aviso de cookies.
export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <MedicionGoogle />
    </>
  );
}
