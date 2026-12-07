import { AvisoClientes, metadataAvisoClientes } from "@/components/legal/AvisoClientes";

export const metadata = metadataAvisoClientes("contable");

export default function Page() {
  return <AvisoClientes tipo="contable" />;
}
