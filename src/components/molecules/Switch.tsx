import styles from "./Switch.module.css";

interface SwitchProps {
  checked: boolean;
  label: string;
  disabled?: boolean;
  onChange: () => void;
}

export const Switch = ({ checked, label, disabled, onChange }: SwitchProps) => (
  <button type="button" role="switch" aria-checked={checked} aria-label={label} title={label} disabled={disabled} className={styles.switch} onClick={onChange}>
    <span className={styles.thumb} />
  </button>
);
