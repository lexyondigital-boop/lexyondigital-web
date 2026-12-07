import { AvisoClientes, metadataAvisoClientes } from "@/components/legal/AvisoClientes";

export const metadata = metadataAvisoClientes("salud");

export default function Page() {
  return <AvisoClientes tipo="salud" />;
}
