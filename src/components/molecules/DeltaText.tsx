import { ArrowDownRight, ArrowUpRight, Minus } from "lucide-react";
import styles from "./DeltaText.module.css";

interface DeltaTextProps {
  current: number;
  previous: number | null;
  previousLabel: string;
  noHistory: string;
}

/** Diferencia contra el periodo anterior. Con números chicos se muestra la resta, no un porcentaje engañoso. */
export const DeltaText = ({ current, previous, previousLabel, noHistory }: DeltaTextProps) => {
  if (previous === null) return <p className={styles.delta}>{noHistory}</p>;
  const diff = current - previous;
  const percent = previous >= 20 ? ` (${Math.round((Math.abs(diff) / previous) * 100)} %)` : "";
  const Arrow = diff > 0 ? ArrowUpRight : diff < 0 ? ArrowDownRight : Minus;
  return (
    <p className={styles.delta}>
      <span className={diff > 0 ? styles.up : diff < 0 ? styles.down : undefined}>
        <Arrow size={16} aria-hidden />
        {diff === 0 ? "Igual" : `${Math.abs(diff).toLocaleString("es-MX")} ${diff > 0 ? "más" : "menos"}${percent}`}
      </span>{" "}
      que {previousLabel}
    </p>
  );
};
