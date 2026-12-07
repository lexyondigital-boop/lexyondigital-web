import { AvisoClientes, metadataAvisoClientes } from "@/components/legal/AvisoClientes";

export const metadata = metadataAvisoClientes("legal");

export default function Page() {
  return <AvisoClientes tipo="legal" />;
}
