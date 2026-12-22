import type { ReactElement } from "react";

type StatBlockProps = {
  value: string;
  label: string;
  note?: string;
  tone?: "accent" | "signal" | "muted";
};

export function StatBlock({
  value,
  label,
  note,
  tone = "accent",
}: StatBlockProps): ReactElement {
  return (
    <div className={`stat-block stat-block--${tone}`}>
      <p className="stat-block__value">{value}</p>
      <p className="stat-block__label">{label}</p>
      {note ? <p className="stat-block__note">{note}</p> : null}
    </div>
  );
}
