"use client";

import Link, { useLinkStatus } from "next/link";
import { X } from "lucide-react";
import type { FilterOption } from "@/types/dashboard.types";
import styles from "./DashboardFilters.module.css";

const Pending = ({ children }: { children: React.ReactNode }) => {
  const { pending } = useLinkStatus();
  return <span className={pending ? styles.pending : undefined}>{children}</span>;
};

interface DashboardFiltersProps {
  ranges: FilterOption[];
  active: { kind: string; label: string; clearHref: string }[];
}

/** Única fila de filtros: aplica a todo lo que está debajo. */
export const DashboardFilters = ({ ranges, active }: DashboardFiltersProps) => (
  <div className={styles.bar}>
    <nav className={styles.ranges} aria-label="Periodo">
      {ranges.map((r) => (
        <Link key={r.label} href={r.href} scroll={false} prefetch={false} className={styles.range} aria-current={r.selected ? "true" : undefined}>
          <Pending>{r.label}</Pending>
        </Link>
      ))}
    </nav>
    {active.map((f) => (
      <Link key={f.kind} href={f.clearHref} scroll={false} prefetch={false} className={styles.chip} aria-label={`Quitar filtro ${f.kind}: ${f.label}`}>
        <Pending>{f.kind}: <strong>{f.label}</strong></Pending>
        <X size={14} aria-hidden />
      </Link>
    ))}
  </div>
);
