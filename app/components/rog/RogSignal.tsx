import styles from './RogSignal.module.css';

export type RogSignalVariant = 'cyan' | 'red' | 'lime';

export interface RogSignalProps {
  children: React.ReactNode;
  variant?: RogSignalVariant;
  className?: string;
}

export function RogSignal({ children, variant = 'cyan', className = '' }: RogSignalProps) {
  return (
    <span className={`${styles['rog-signal']} ${styles[`rog-signal--${variant}`]} ${className}`}>
      {children}
    </span>
  );
}