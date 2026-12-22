import styles from './RogHero.module.css';

export interface RogHeroProps {
  kicker: string;
  title: string | React.ReactNode;
  subtitle: string;
  signals: Array<{ label: string; variant?: 'cyan' | 'red' | 'lime' }>;
  className?: string;
  children?: React.ReactNode;
}

export function RogHero({
  kicker,
  title,
  subtitle,
  signals,
  className = '',
  children,
}: RogHeroProps) {
  return (
    <section className={`${styles['rog-hero']} ${className}`}>
      <div className={styles['rog-hero__content']}>
        <p className={styles['rog-hero__kicker']}>{kicker}</p>
        <h1 className={styles['rog-hero__title']}>{title}</h1>
        <p className={styles['rog-hero__sub']}>{subtitle}</p>
        <div className={styles['rog-hero__signals']}>
          {signals.map((signal, index) => (
            <span
              key={index}
              className={`${styles['rog-signal']} ${styles[`rog-signal--${signal.variant || 'cyan'}`]}`}
            >
              {signal.label}
            </span>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}