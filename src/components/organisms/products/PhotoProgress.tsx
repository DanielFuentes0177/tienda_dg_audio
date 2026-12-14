import styles from "./PhotoProgress.module.css";

interface PhotoProgressProps {
  withPhoto: number;
  total: number;
  /** Productos sin foto que los clientes todavía ven. */
  visibleWithout: number;
  /** Productos recién quitados de la tienda con este botón (0 si no hay nada que deshacer). */
  undoCount: number;
  busy: boolean;
  onStart: () => void;
  onHide: () => void;
  onUndo: () => void;
}

const n = (v: number) => v.toLocaleString("es-MX");

/** Avance de fotos del catálogo, con atajos para completarlo o quitar de la tienda lo que no tiene. */
export const PhotoProgress = ({ withPhoto, total, visibleWithout, undoCount, busy, onStart, onHide, onUndo }: PhotoProgressProps) => (
  <section className={styles.box} aria-label="Avance de fotos">
    <div className={styles.text}>
      <strong>Faltan {n(total - withPhoto)} fotos</strong>
      <span>{n(withPhoto)} de {n(total)} productos ya tienen la suya.{visibleWithout === 0 && " Los que faltan están ocultos."}</span>
    </div>
    <div className={styles.meter} aria-hidden><span style={{ width: `${(withPhoto / total) * 100}%` }} /></div>
    <div className={styles.actions}>
      {undoCount > 0 ? (
        <button type="button" className={styles.secondary} disabled={busy} onClick={onUndo}>Deshacer: mostrar {n(undoCount)}</button>
      ) : visibleWithout > 0 && (
        <button type="button" className={styles.secondary} disabled={busy} onClick={onHide}>{busy ? "Guardando…" : "Quitar de la tienda los sin foto"}</button>
      )}
      <button type="button" className={styles.btn} onClick={onStart}>Subir fotos</button>
    </div>
  </section>
);
