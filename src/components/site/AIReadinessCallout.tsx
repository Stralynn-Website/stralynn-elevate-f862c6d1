import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass } from "lucide-react";
import { ASSESSMENT_ROUTE } from "../../data/ai-readiness-assessment";

interface AIReadinessCalloutProps {
  eyebrow?: string;
  heading?: string;
  description: string;
  ctaLabel?: string;
  className?: string;
}

/**
 * Restrained reusable inline invitation linking relevant service, industry,
 * and insight pages to the Stralynn AI Readiness Compass.
 */
export function AIReadinessCallout({
  eyebrow = "Complimentary Self-Assessment",
  heading = "Stralynn AI Readiness Compass",
  description,
  ctaLabel = "Discover Your AI Readiness",
  className = "",
}: AIReadinessCalloutProps) {
  return (
    <div
      className={`rounded-2xl border border-azure/25 bg-azure/[0.04] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${className}`}
    >
      <div className="flex items-start gap-4 max-w-2xl">
        <div className="h-10 w-10 rounded-xl gradient-hero grid place-items-center shrink-0 mt-0.5">
          <Compass className="h-5 w-5 text-cream" aria-hidden="true" />
        </div>
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-azure mb-1">
            {eyebrow}
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
            {heading}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>

      <Link
        to={ASSESSMENT_ROUTE}
        className="group inline-flex shrink-0 min-h-[44px] items-center justify-center gap-1.5 rounded-full gradient-hero px-5 py-2.5 text-sm font-semibold text-cream hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <span>{ctaLabel}</span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </Link>
    </div>
  );
}
