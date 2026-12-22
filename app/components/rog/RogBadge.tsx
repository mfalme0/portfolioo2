import styles from './RogBadge.module.css';

export type RogBadgeVariant = 'cyan' | 'red' | 'lime' | 'blue' | 'orange';

export interface RogBadgeProps {
  children: React.ReactNode;
  variant?: RogBadgeVariant;
  className?: string;
}

export function RogBadge({ children, variant = 'cyan', className = '' }: RogBadgeProps) {
  return (
    <span className={`${styles['rog-badge']} ${styles[`rog-badge--${variant}`]} ${className}`}>
      {children}
    </span>
  );
}