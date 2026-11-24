"use client";

import { Tag } from "@/components/ui/Tag";
import { site } from "@/content/site";

export function Loadout() {
  return (
    <section className="bg-color-bg-alt border-y border-color-border py-6 lg:py-8">
      <div className="container-neon overflow-x-auto pb-2">
        <div className="inline-flex flex-nowrap gap-3 lg:gap-4">
          {site.loadout.map((tool) => (
            <Tag key={tool}>{tool}</Tag>
          ))}
        </div>
      </div>
    </section>
  );
}

Loadout.displayName = "Loadout";