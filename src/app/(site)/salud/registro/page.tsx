import { metadataRegistro, PaginaRegistro } from "@/components/directorio/Paginas";

export const dynamic = "force-dynamic";
export const metadata = metadataRegistro("salud");

type Props = { searchParams: Promise<{ [k: string]: string | string[] | undefined }> };

export default function Page({ searchParams }: Props) {
  return <PaginaRegistro tipo="salud" searchParams={searchParams} />;
}
