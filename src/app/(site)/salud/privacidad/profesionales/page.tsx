import { AvisoProfesionales, metadataAvisoProfesionales } from "@/components/legal/AvisoProfesionales";

export const metadata = metadataAvisoProfesionales("salud");

export default function Page() {
  return <AvisoProfesionales tipo="salud" />;
}
