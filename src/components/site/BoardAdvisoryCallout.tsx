import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Compass } from "lucide-react";
import { ADVISORY_ROUTE } from "../../data/board-advisory";

interface BoardAdvisoryCalloutProps {
  heading?: string;
  description: string;
  ctaLabel?: string;
  className?: string;
}

/**
 * Restrained inline contextual callout linking relevant service, industry,
 * and leadership pages to Board & Leadership Advisory Services.
 */
export function BoardAdvisoryCallout({
  heading = "Board & Leadership Advisory",
  description,
  ctaLabel = "Explore Advisory Services",
  className = "",
}: BoardAdvisoryCalloutProps) {
  return (
    <div
      className={`rounded-2xl border border-border bg-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 ${className}`}
    >
      <div className="flex items-start gap-4 max-w-2xl">
        <div className="h-10 w-10 rounded-xl gradient-hero grid place-items-center shrink-0 mt-0.5">
          <Compass className="h-5 w-5 text-cream" aria-hidden="true" />
        </div>
        <div>
          <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
            {heading}
          </h3>
          <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>
      </div>

      <Link
        to={ADVISORY_ROUTE}
        className="group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-navy/25 bg-background px-5 py-2.5 text-sm font-semibold text-navy hover:border-azure/50 hover:text-azure transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
