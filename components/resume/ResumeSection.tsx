import type { ReactNode } from "react";

interface ResumeSectionProps {
  readonly id: string;
  readonly title: string;
  readonly eyebrow?: string;
  readonly className?: string;
  readonly children: ReactNode;
}

export function ResumeSection({
  id,
  title,
  eyebrow,
  className,
  children,
}: ResumeSectionProps) {
  const classes = [
    "resume-section section-acid border-t-4 border-color-ink",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={classes}>
      <div className="container-acid">
        {eyebrow ? (
          <p className="text-ui-acid text-color-ink uppercase tracking-[0.18em] mb-2">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={`${id}-heading`}
          className="text-section-headline text-color-ink mb-8"
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

ResumeSection.displayName = "ResumeSection";
