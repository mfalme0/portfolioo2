"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

interface ModeCardProps {
  title: string;
  subtitle: string;
  variant: "fill" | "outline";
  href: string;
  label: string;
}

export function ModeCard({ title, subtitle, variant, href, label }: ModeCardProps) {
  return (
    <Card className="p-8 flex flex-col gap-4" href={href}>
      <h3 className="text-card-heading text-color-text leading-none">{title}</h3>
      <p className="text-body text-color-muted">{subtitle}</p>
      <Button variant={variant} href={href}>
        {label}
      </Button>
    </Card>
  );
}

ModeCard.displayName = "ModeCard";

export function Modes() {
  return (
    <section className="split-layout lg:gap-12">
      <ModeCard
        title="Hire me"
        subtitle="Full-time backend engineering. Systems that stay up, shipping on time."
        variant="fill"
        href="/hire"
        label="Hire me"
      />
      <ModeCard
        title="Work with me"
        subtitle="Fractional and project work — infrastructure, distributed systems, automation."
        variant="outline"
        href="/services"
        label="Start a project"
      />
    </section>
  );
}

Modes.displayName = "Modes";