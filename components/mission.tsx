import React from "react";
import { Container } from "./container";

import { SubHeading } from "./subHeading";
import { Heading } from "./heading";
import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";

export const Mission = () => {
  return (
    <Container className="">
      <div className="flex items-baseline-last justify-between">
        <Heading className="">
          <Quote className="text-primary mr-auto mb-4 size-10" />
          Our Commitment to <br />
          Every <span className="text-primary">Child</span>&apos;s Future.
        </Heading>
        <SubHeading className="text-md max-w-xl font-normal">
          The spirit of Team CABATS INDIA stands as a beacon of hope, dedicated
          to building a safer, more inclusive, and compassionate society for the
          marginalized children of Karnataka.
        </SubHeading>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
        {/* Wide card — top left, spans 2 cols */}
        <div className="col-span-2 rounded-3xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-6">
          <GridHeading>Radical Accountability</GridHeading>
          <GridSubHeading>
            We believe real change starts with ownership. We mobilize action at
            every level of society to ensure that the security and well-being of
            children are never compromised. We don't just provide temporary
            relief.
          </GridSubHeading>
        </div>

        {/* Tall card — top right, spans 2 rows */}
        <div className="row-span-2 rounded-3xl bg-[var(--color-primary)] p-6">
          <GridHeading className="text-white">A Beacon of Hope</GridHeading>
          <GridSubHeading className="text-white/70">
            Hope is our greatest tool for transformation. By fostering
            inclusivity and collective action, we turn despair into opportunity,
            giving children the courage to dream. We don't just provide
            temporary relief — we spark long-term ripples of change rooted in
            unity and shared purpose.
          </GridSubHeading>
        </div>

        {/* Small card — bottom left */}
        <div className="col-span-1 rounded-3xl border border-[var(--color-card-border)] bg-[var(--color-cream)] p-6">
          <GridHeading>Systemic Transformation</GridHeading>
          <GridSubHeading>
            We don't just provide temporary relief — we spark long-term ripples
            of change rooted in unity and shared purpose.
          </GridSubHeading>
        </div>

        {/* Small card — bottom middle */}
        <div className="col-span-1 rounded-3xl border border-[var(--color-card-border)] bg-[var(--color-card-bg)] p-6">
          <GridHeading>Pillars of Growth</GridHeading>
          <GridSubHeading>
            Education is the key to freedom, and health is the foundation of
            life. We equip children to be physically strong and mentally ready.
          </GridSubHeading>
        </div>
      </div>
      <p className="text-md text-footer/80 mt-16 text-center tracking-widest">
        "Too many children grow up without the security of home, health, or even
        a chance to learn. But together, we can change that."
        <br /> — Your kindness, your voice, and your commitment can protect
        their childhoods.
      </p>
    </Container>
  );
};

const GridHeading = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <h3
      className={cn(
        "font-baloo mb-2 text-xl font-bold text-[var(--color-primary)]",
        className,
      )}
    >
      {children}
    </h3>
  );
};

const GridSubHeading = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <p
      className={cn(
        "font-hind text-sm leading-relaxed text-[var(--color-body)]",
        className,
      )}
    >
      {children}
    </p>
  );
};
