import type { ReactElement, ReactNode } from "react";

type ConsoleSectionProps = {
  id: string;
  label: string;
  kicker?: ReactNode;
  title: ReactNode;
  level?: 1 | 2;
  children: ReactNode;
  className?: string;
  full?: boolean;
};

export function ConsoleSection({
  id,
  label,
  kicker,
  title,
  level = 2,
  children,
  className,
  full = false,
}: ConsoleSectionProps): ReactElement {
  const HeadingTag = level === 1 ? "h1" : "h2";
  const sectionClassName = [
    "console-section",
    full ? "console-section--full" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section
      id={id}
      data-section-label={label}
      tabIndex={-1}
      className={sectionClassName}
      aria-labelledby={`${id}-title`}
    >
      <header className="console-section__head">
        {kicker ? <p className="section-kicker">{kicker}</p> : null}
        <HeadingTag id={`${id}-title`} className="section-heading console-section__title">
          {title}
        </HeadingTag>
      </header>
      <div className="console-section__body">{children}</div>
    </section>
  );
}
