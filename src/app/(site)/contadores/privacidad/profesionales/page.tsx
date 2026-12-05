import { AvisoProfesionales, metadataAvisoProfesionales } from "@/components/legal/AvisoProfesionales";

export const metadata = metadataAvisoProfesionales("contable");

export default function Page() {
  return <AvisoProfesionales tipo="contable" />;
}
