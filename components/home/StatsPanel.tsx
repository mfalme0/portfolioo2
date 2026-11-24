"use client";

/**
 * StatsPanel — StatRing for uptime, StatBars for teams led, cloud cut, deploy errors.
 */
import { StatBar } from "@/components/ui/StatBar";
import { StatRing } from "@/components/ui/StatRing";
import { site } from "@/content/site";

export function StatsPanel() {
  const { uptime, teamsLed, cloudCut, deployErrors } = site.stats;

  return (
    <section className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-start">
      <div className="col-span-2 lg:col-span-1">
        <StatRing
          label={uptime.label}
          value={uptime.value}
          unit={uptime.unit}
          max={100}
        />
      </div>
      <div className="col-span-2 lg:col-span-1 flex flex-col gap-6">
        <StatBar
          label={teamsLed.label}
          value={teamsLed.value}
          max={teamsLed.max}
          unit=""
        />
        <StatBar
          label={cloudCut.label}
          value={cloudCut.value}
          unit={cloudCut.unit}
        />
        <StatBar
          label={deployErrors.label}
          value={deployErrors.value}
          unit={deployErrors.unit}
        />
      </div>
    </section>
  );
}

StatsPanel.displayName = "StatsPanel";