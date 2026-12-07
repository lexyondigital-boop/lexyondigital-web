import { metadataRegistro, PaginaRegistro } from "@/components/directorio/Paginas";

export const dynamic = "force-dynamic";
export const metadata = metadataRegistro("contable");

type Props = { searchParams: Promise<{ [k: string]: string | string[] | undefined }> };

export default function Page({ searchParams }: Props) {
  return <PaginaRegistro tipo="contable" searchParams={searchParams} />;
}
