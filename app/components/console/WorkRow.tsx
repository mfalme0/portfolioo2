import type { ReactElement } from "react";

type WorkRowProps = {
  index: string;
  name: string;
  outcome: string;
  stack?: readonly string[];
  href?: string;
  hrefLabel?: string;
};

function isExternalHref(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}

export function WorkRow({
  index,
  name,
  outcome,
  stack,
  href,
  hrefLabel,
}: WorkRowProps): ReactElement {
  const external = href ? isExternalHref(href) : false;

  return (
    <article className="work-row">
      <p className="work-row__index" aria-label={`Item ${index}`}>
        {index}
      </p>
      <div className="work-row__main">
        <div className="work-row__heading">
          <h3 className="work-row__name">{name}</h3>
          {href ? (
            <a
              className="work-row__link"
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              {hrefLabel ?? (external ? "Open external" : "Open")}
              {external ? <span className="sr-only"> (opens in new tab)</span> : null}
            </a>
          ) : null}
        </div>
        <p className="work-row__outcome">{outcome}</p>
        {stack && stack.length > 0 ? (
          <ul className="work-row__stack" aria-label={`${name} stack`}>
            {stack.map((item) => (
              <li key={item} className="work-row__stack-item">
                {item}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
