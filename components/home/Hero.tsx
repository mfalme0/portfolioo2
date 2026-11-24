"use client";

import { useEffect, useRef } from "react";
import { resume } from "@/content/resume";
import { whatsappLink } from "@/lib/site-config";
import { Marquee } from "@/components/home/Marquee";

const H1_LINES = ["SENIOR", "ENGINEER &", "TECH LEAD.", "systems that stay up."];

function highlightValue(id: string): string {
  return resume.highlights.find((item) => item.id === id)?.value ?? "";
}

export function Hero() {
  const h1Ref = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const filterEl = document.querySelector("#warp-scale");
    const freqEl = document.querySelector("#warp-freq");
    const h1El = h1Ref.current;
    if (!filterEl || !freqEl || !h1El) return;

    let scale = 140;
    let scaleTarget = 10;
    let freqX = 0.006;
    let freqXTarget = 0.006;
    let raf: number;

    const ease = (current: number, target: number, factor: number) =>
      current + (target - current) * factor;

    const setFilter = () => {
      filterEl.setAttribute("scale", String(scale));
      freqEl.setAttribute("baseFrequency", `${freqX} 0.018`);
      h1El.style.filter = `url(#warp)`;
    };

    const loop = () => {
      if (prefersReduced) {
        filterEl.setAttribute("scale", "4");
        freqEl.setAttribute("baseFrequency", "0.006 0.018");
        setFilter();
        return;
      }

      scale = ease(scale, scaleTarget, 0.06);
      freqX = ease(freqX, freqXTarget, 0.08);

      setFilter();
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = h1El.getBoundingClientRect();
      const pointerX = e.clientX - rect.left;
      const width = rect.width;
      freqXTarget = 0.004 + (pointerX / width) * 0.014;
      scaleTarget = 34;
    };

    const handlePointerLeave = () => {
      if (prefersReduced) return;
      freqXTarget = 0.006;
      scaleTarget = 10;
    };

    h1El.addEventListener("pointermove", handlePointerMove);
    h1El.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      h1El.removeEventListener("pointermove", handlePointerMove);
      h1El.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <>
      {/* Warp filter SVG (hidden, decorative) */}
      <svg
        aria-hidden="true"
        focusable="false"
        style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      >
        <filter id="warp" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence
            id="warp-freq"
            type="fractalNoise"
            baseFrequency="0.006 0.018"
            numOctaves="2"
            seed="7"
          />
          <feDisplacementMap
            id="warp-scale"
            in="SourceGraphic"
            scale="140"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>

      <section className="relative flex flex-col items-start gap-6 min-h-[70vh] py-24 lg:py-32">
        {/* Tag pill */}
        <span className="tag-pill-acid">
          {resume.identity.title} · Nairobi, Kenya
        </span>

        {/* Warped H1 */}
        <h1
          ref={h1Ref}
          className="text-hero-line text-color-ink leading-none"
          style={{ filter: "url(#warp)" }}
        >
          <span style={{ display: "block" }}>{H1_LINES[0]}</span>
          <span
            style={{
              display: "block",
              marginLeft: "clamp(0, 6vw, 5rem)",
            }}
          >
            {H1_LINES[1]}
          </span>
          <span
            style={{
              display: "block",
              marginLeft: "clamp(0, 2vw, 1.5rem)",
            }}
          >
            {H1_LINES[2]}
          </span>
          <span
            style={{
              display: "block",
              marginLeft: "clamp(0, 10vw, 9rem)",
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontWeight: 400,
              textTransform: "lowercase",
              fontSize: "clamp(2.6rem, 12.5vw, 8.6rem)",
              lineHeight: 0.92,
              letterSpacing: "-0.02em",
              color: "var(--mag)",
              textWrap: "balance",
            }}
          >
            {H1_LINES[3]}
          </span>
        </h1>

        {/* Two-column row */}
        <div className="split-layout w-full mt-[clamp(2rem,5vw,4rem)]">
          <div>
            <p className="text-body-acid text-color-ink mb-6">
              {resume.identity.intro}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="/hire"
                className="btn-acid btn-hot-acid"
              >
                Hire me
              </a>
              <a
                href={resume.identity.pdfPath}
                className="btn-acid btn-outline-acid"
              >
                Download résumé
              </a>
              <a
                href={whatsappLink("Hi Joseph, I saw your site and would like to work together.")}
                className="btn-acid btn-fill-acid btn-acid-sm"
              >
                WhatsApp
              </a>
            </div>
          </div>
          <div>
            <div className="delivery-panel-acid">
              <div className="delivery-panel__header">
                <span className="delivery-panel__title">Delivery snapshot</span>
                <span className="delivery-panel__title">2026</span>
              </div>
              <div className="delivery-panel__grid">
                <div className="delivery-panel__cell">
                  <span className="text-stat-numeral">
                    {highlightValue("teams")}
                  </span>
                  <span className="delivery-panel__caption">Teams led</span>
                </div>
                <div className="delivery-panel__cell">
                  <span className="text-stat-numeral">
                    {highlightValue("uptime")}
                  </span>
                  <span className="delivery-panel__caption">Uptime</span>
                </div>
                <div className="delivery-panel__cell">
                  <span className="text-stat-numeral">
                    {highlightValue("hours")} hrs
                  </span>
                  <span className="delivery-panel__caption">Saved per week</span>
                </div>
                <div className="delivery-panel__cell">
                  <span className="text-stat-numeral">
                    {resume.identity.careerStart}
                  </span>
                  <span className="delivery-panel__caption">Career start</span>
                </div>
              </div>
              <div className="delivery-panel__divider" />
              <div className="delivery-panel__bullets">
                <div className="delivery-panel__bullet">
                  <span
                    className="delivery-panel__shape"
                    style={{
                      background: "var(--logo-circle)",
                      borderRadius: "50%",
                    }}
                    aria-hidden="true"
                  />
                  ERP, workflow automation and internal business systems
                </div>
                <div className="delivery-panel__bullet">
                  <span
                    className="delivery-panel__shape"
                    style={{ background: "var(--logo-square)" }}
                    aria-hidden="true"
                  />
                  Cloud infrastructure, observability and incident response
                </div>
                <div className="delivery-panel__bullet">
                  <span
                    className="delivery-panel__shape"
                    style={{ background: "var(--logo-triangle)" }}
                    aria-hidden="true"
                  />
                  System architecture and technical leadership
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee band */}
        <Marquee />
      </section>

      {/* Closing CTA block */}
      <section
        className="mt-[clamp(2rem,5vw,4rem)]"
        style={{
          background: "var(--blue)",
          border: "3px solid var(--ink)",
          boxShadow: "10px 10px 0 var(--ink)",
          padding: "clamp(1.4rem, 4vw, 3rem)",
        }}
      >
        <div className="container-acid">
          <h2 className="text-section-headline text-color-ink mb-4">
            Need a backend lead who keeps things running?
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="/hire" className="btn-acid btn-hot-acid">
              Hire me
            </a>
            <a
              href={whatsappLink("Hi Joseph, I saw your site and would like to work together.")}
              className="btn-acid btn-fill-acid"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

Hero.displayName = "Hero";
