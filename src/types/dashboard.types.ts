export type RangeKey = "7d" | "30d" | "13s" | "12m";

export interface DetailCount {
  label: string;
  count: number;
}

/** Una columna de la gráfica principal (un día, una semana o un mes). */
export interface ActivityBucket {
  key: string;
  axisLabel: string;
  title: string;
  count: number;
  /** null cuando el periodo anterior no es comparable (aún no se medía). */
  prev: number | null;
  prevTitle: string;
  details: DetailCount[];
  /** false si el periodo completo es anterior al primer registro. */
  measured: boolean;
}

export interface MetricSeries {
  total: number;
  prevTotal: number | null;
  buckets: ActivityBucket[];
  best: { title: string; count: number } | null;
  /** Ritmo en palabras: "2.4 al día" o "1 cada 3 días". */
  pace: string;
  firstLabel: string | null;
  lastLabel: string | null;
}

export interface RankItem {
  value: string;
  label: string;
  section: string;
  count: number;
  share: number;
  prev: number | null;
  /** Desglose por la otra dimensión (botones de una página, o páginas de un botón). */
  details: DetailCount[];
  lastLabel: string;
  href: string;
  selected: boolean;
}

export interface HourCell {
  count: number;
  details: DetailCount[];
}

export interface HourGrid {
  days: string[];
  blocks: string[];
  cells: HourCell[][];
  max: number;
  best: { day: string; block: string; count: number } | null;
}

export interface FeedItem {
  id: string;
  title: string;
  detail: string;
  ago: string;
  exact: string;
}

export interface QuoteSummary {
  id: string;
  customer: string;
  products: string;
  pending: boolean;
  ago: string;
  exact: string;
}

export interface CategoryPhotos {
  name: string;
  total: number;
  withPhoto: number;
}

export interface FilterOption {
  label: string;
  href: string;
  selected: boolean;
}

export interface DashboardData {
  rangeLabel: string;
  previousLabel: string;
  updatedLabel: string;
  ranges: FilterOption[];
  activeFilters: { kind: string; label: string; clearHref: string }[];
  whatsapp: MetricSeries;
  quotes: MetricSeries;
  pages: RankItem[];
  sources: RankItem[];
  hours: HourGrid;
  feed: FeedItem[];
  pending: { count: number; oldestDays: number };
  recentQuotes: QuoteSummary[];
  catalog: { active: number; withPhoto: number; categories: CategoryPhotos[] };
  blog: { published: number; scheduled: number; drafts: number };
}
