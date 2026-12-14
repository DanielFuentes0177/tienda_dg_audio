import { DashboardTemplate } from "@/components/templates/DashboardTemplate";
import { getDashboardData } from "@/lib/dashboard/getDashboardData";
import { parseRange } from "@/lib/dashboard/metrics";

// Consulta de métricas siempre en tiempo de solicitud, no durante el build.
export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

const matching = (value: string | string[] | undefined, re: RegExp) => (typeof value === "string" && re.test(value) ? value : null);

export default async function AdminIndexPage({ searchParams }: PageProps) {
  const q = await searchParams;
  const data = await getDashboardData({
    range: parseRange(q.rango),
    path: matching(q.pagina, /^\/[A-Za-z0-9\-_/]{0,150}$/),
    source: matching(q.boton, /^[a-z0-9_-]{1,40}$/),
  });
  return <DashboardTemplate data={data} />;
}
