import { Eye, EyeOff, X } from "lucide-react";
import styles from "./BulkBar.module.css";

interface BulkBarProps {
  selected: number;
  total: number;
  onSelectAll: () => void;
  onShow: () => void;
  onHide: () => void;
  onClear: () => void;
}

const n = (v: number) => v.toLocaleString("es-MX");

/** Acciones sobre los productos marcados. */
export const BulkBar = ({ selected, total, onSelectAll, onShow, onHide, onClear }: BulkBarProps) => (
  <div className={styles.bar} role="region" aria-label="Acciones en grupo">
    <strong>{n(selected)} {selected === 1 ? "seleccionado" : "seleccionados"}</strong>
    {selected < total && <button type="button" className={styles.link} onClick={onSelectAll}>Seleccionar los {n(total)}</button>}
    <span className={styles.space} />
    <button type="button" onClick={onShow}><Eye size={16} aria-hidden /> Mostrar</button>
    <button type="button" onClick={onHide}><EyeOff size={16} aria-hidden /> Ocultar</button>
    <button type="button" onClick={onClear} aria-label="Quitar selección" title="Quitar selección"><X size={17} /></button>
  </div>
);
