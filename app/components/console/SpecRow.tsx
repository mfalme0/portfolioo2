import type { ReactElement, ReactNode } from "react";

type SpecRowProps = {
  label: string;
  value: ReactNode;
};

export function SpecRow({ label, value }: SpecRowProps): ReactElement {
  return (
    <div className="spec-row">
      <dt className="spec-row__label">{label}</dt>
      <dd className="spec-row__value">{value}</dd>
    </div>
  );
}
