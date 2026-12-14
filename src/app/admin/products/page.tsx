import { ProductsAdmin } from "@/components/containers/ProductsAdmin";
import { filtersFromParams } from "@/lib/products/filters";

interface PageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function AdminProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return <ProductsAdmin initialFilters={filtersFromParams(params)} initialView={params.vista === "fotos" ? "fotos" : "lista"} />;
}
