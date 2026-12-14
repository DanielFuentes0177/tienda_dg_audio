"use client";

import { useEffect, useRef } from "react";
import styles from "./ConfirmDialog.module.css";

interface ConfirmDialogProps {
  title: string;
  text: string;
  confirmLabel: string;
  danger?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

/** Confirmación modal. Se monta cuando hace falta y se cierra con Esc, Cancelar o al confirmar. */
export const ConfirmDialog = ({ title, text, confirmLabel, danger, onConfirm, onClose }: ConfirmDialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);
  return (
    <dialog ref={ref} className={styles.dialog} onClose={onClose} aria-labelledby="confirm-title">
      <h2 id="confirm-title" className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
      <div className={styles.actions}>
        <button type="button" className={styles.btn} onClick={() => ref.current?.close()}>Cancelar</button>
        <button type="button" className={`${styles.btn} ${danger ? styles.danger : styles.primary}`} onClick={() => { onConfirm(); ref.current?.close(); }}>{confirmLabel}</button>
      </div>
    </dialog>
  );
};
