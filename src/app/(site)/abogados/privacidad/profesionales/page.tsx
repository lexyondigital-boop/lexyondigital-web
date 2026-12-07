import { AvisoProfesionales, metadataAvisoProfesionales } from "@/components/legal/AvisoProfesionales";

export const metadata = metadataAvisoProfesionales("legal");

export default function Page() {
  return <AvisoProfesionales tipo="legal" />;
}
