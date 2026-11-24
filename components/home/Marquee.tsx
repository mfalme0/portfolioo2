"use client";

const ITEMS = [
  "Led four engineering teams",
  "Shipped a school ERP",
  "Built mobile-to-ERP integrations",
  "99.9% uptime",
];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {ITEMS.map((item, i) => (
          <span key={i} className="marquee__item">
            {item}
          </span>
        ))}
        {ITEMS.map((item, i) => (
          <span key={i + 100} className="marquee__item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

Marquee.displayName = "Marquee";
