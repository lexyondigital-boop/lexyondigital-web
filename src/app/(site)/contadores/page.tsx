import type { Metadata } from "next";
import { metadataListado, PaginaListado } from "@/components/directorio/Paginas";

type Props = { searchParams: Promise<{ [k: string]: string | string[] | undefined }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  return metadataListado("contable", searchParams);
}

export default function Page({ searchParams }: Props) {
  return <PaginaListado tipo="contable" searchParams={searchParams} />;
}
