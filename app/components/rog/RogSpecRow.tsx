import styles from './RogSpecRow.module.css';

export interface RogSpecRowProps {
  label: string;
  value: React.ReactNode;
  className?: string;
}

export function RogSpecRow({ label, value, className = '' }: RogSpecRowProps) {
  return (
    <dl className={`${styles['rog-spec-row']} ${className}`}>
      <dt className={styles['rog-spec__label']}>{label}</dt>
      <dd className={styles['rog-spec__value']}>{value}</dd>
    </dl>
  );
}