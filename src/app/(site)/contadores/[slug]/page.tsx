import type { Metadata } from "next";
import { metadataPerfil, PaginaPerfil } from "@/components/directorio/Paginas";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return metadataPerfil("contable", params);
}

export default function Page({ params }: Props) {
  return <PaginaPerfil tipo="contable" params={params} />;
}
