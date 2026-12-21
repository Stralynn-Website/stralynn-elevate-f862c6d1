import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { AI_ASSESSMENT_DISCLAIMERS, type DimensionId } from "../../data/ai-readiness-assessment";
import {
  calculateSimulatedOverallScore,
  roundScore,
  type AssessmentResults,
} from "../../lib/ai-readiness-scoring";
import { ReadinessRadar } from "./ReadinessRadar";

interface ReadinessSimulatorProps {
  results: AssessmentResults;
}

/**
 * Interactive hypothetical score simulator.
 * Strictly client-side and decoupled from original responses, saved report, and analytics.
 */
export function ReadinessSimulator({ results }: ReadinessSimulatorProps) {
  const initialMap = useMemo(() => {
    const map: Record<DimensionId, number> = {
      strategy: 0,
      data: 0,
      technology: 0,
      execution: 0,
      governance: 0,
      people: 0,
    };
    for (const d of results.dimensions) {
      map[d.id] = d.score !== null ? roundScore(d.score) : 0;
    }
    return map;
  }, [results.dimensions]);

  const [simulated, setSimulated] = useState<Record<DimensionId, number>>(initialMap);

  // Only enable overall numerical simulation when minimum assessment coverage is satisfied.
  if (!results.hasMinimumCoverage || results.overallScore === null) {
    return null;
  }

  const simulatedOverall = calculateSimulatedOverallScore(results, simulated);
  const originalRounded = roundScore(results.overallScore);
  const simulatedRounded =
    simulatedOverall !== null ? roundScore(simulatedOverall) : originalRounded;
  const delta = simulatedRounded - originalRounded;
  const isModified = results.dimensions.some((d) => simulated[d.id] !== initialMap[d.id]);

  const handleReset = () => {
    setSimulated({ ...initialMap });
  };

  return (
    <section
      aria-labelledby="simulator-heading"
      className="no-print rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10 shadow-soft"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 eyebrow mb-2.5">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Interactive Readiness Simulator</span>
          </div>
          <h2
            id="simulator-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
          >
            What if your enterprise improved?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Adjust hypothetical dimension scores below to see how targeted improvements influence
            the weighted assessment formula. Your original assessment results remain unchanged.
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          disabled={!isModified}
          className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Reset Simulation</span>
        </button>
      </div>

      {/* Modeled Score Summary */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-2xl border border-border bg-secondary/35 p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Original Readiness
          </div>
          <div className="mt-1 font-display text-3xl font-semibold tabular-nums text-foreground">
            {originalRounded}
            <span className="text-base font-normal text-muted-foreground"> / 100</span>
          </div>
        </div>

        <div className="rounded-2xl border border-azure/30 bg-azure/5 p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-azure">
            Modeled Readiness
          </div>
          <div className="mt-1 font-display text-3xl font-semibold tabular-nums text-navy-deep">
            {simulatedRounded}
            <span className="text-base font-normal text-muted-foreground"> / 100</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-secondary/35 p-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Formula Difference
          </div>
          <div className="mt-1 font-display text-3xl font-semibold tabular-nums text-foreground">
            {delta > 0 ? `+${delta}` : delta}
            <span className="text-base font-normal text-muted-foreground"> pts</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-10 items-center">
        <div className="space-y-5">
          {results.dimensions.map((d) => {
            const value = simulated[d.id];
            const baseVal = initialMap[d.id];
            const dimDelta = value - baseVal;

            return (
              <div key={d.id} className="space-y-2.5">
                <div className="flex items-center justify-between gap-3 text-sm">
                  <label htmlFor={`sim-${d.id}`} className="font-medium text-foreground">
                    {d.label}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      ({d.weight}% weight)
                    </span>
                  </label>
                  <div className="flex items-center gap-2 tabular-nums">
                    <span className="font-semibold text-foreground">{value}</span>
                    {dimDelta !== 0 && (
                      <span
                        className={`text-xs font-semibold ${dimDelta > 0 ? "text-azure" : "text-muted-foreground"}`}
                      >
                        ({dimDelta > 0 ? `+${dimDelta}` : dimDelta})
                      </span>
                    )}
                  </div>
                </div>
                <Slider
                  id={`sim-${d.id}`}
                  aria-label={`Hypothetical score for ${d.label}`}
                  min={0}
                  max={100}
                  step={5}
                  value={[value]}
                  onValueChange={(vals) => {
                    const nextVal = vals[0];
                    if (typeof nextVal === "number") {
                      setSimulated((prev) => ({ ...prev, [d.id]: nextVal }));
                    }
                  }}
                />
              </div>
            );
          })}
        </div>

        <div>
          <ReadinessRadar
            dimensions={results.dimensions}
            simulatedScores={simulated}
            title="Original versus modeled readiness profile"
            showTable={false}
            compact
          />
          <div className="mt-3 flex flex-wrap items-center justify-center gap-5 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <span className="h-0.5 w-5 border-t-2 border-dashed border-navy" />
              Original Assessment
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-azure" />
              Modeled Scenario
            </span>
          </div>
        </div>
      </div>

      <p className="mt-8 pt-5 border-t border-border text-xs text-muted-foreground leading-relaxed">
        {AI_ASSESSMENT_DISCLAIMERS.simulator}
      </p>
    </section>
  );
}
