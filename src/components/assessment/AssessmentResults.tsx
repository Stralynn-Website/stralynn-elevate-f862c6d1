import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowUpRight,
  Compass,
  Info,
  Printer,
  RotateCcw,
  ShieldAlert,
} from "lucide-react";
import { useEffect, useRef } from "react";
import stralynnLogo from "../../assets/stralynn-logo.avif";
import { trackAnalyticsEvent } from "../analytics/analytics-config";
import {
  AI_ASSESSMENT_DISCLAIMERS,
  ASSESSMENT_CONTACT_TOPIC,
  ASSESSMENT_NAME,
  ASSESSMENT_VERSION,
  MATURITY_STAGES,
  type BusinessObjectiveId,
  type RolePerspectiveId,
} from "../../data/ai-readiness-assessment";
import {
  generateRecommendations,
  generateRoadmap,
  getContextFramingNote,
  getRelevantServices,
} from "../../lib/ai-readiness-recommendations";
import { roundScore, type AssessmentResults } from "../../lib/ai-readiness-scoring";
import { CompassMark } from "./CompassMark";
import { ReadinessRadar } from "./ReadinessRadar";
import { ReadinessSimulator } from "./ReadinessSimulator";

interface AssessmentResultsProps {
  results: AssessmentResults;
  role?: RolePerspectiveId;
  objective?: BusinessObjectiveId;
  completedDateLabel: string;
  onRetake: () => void;
}

export function AssessmentResultsView({
  results,
  role,
  objective,
  completedDateLabel,
  onRetake,
}: AssessmentResultsProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const recommendations = generateRecommendations(results);
  const roadmap = generateRoadmap(results, recommendations);
  const relevantServices = getRelevantServices(results, role, objective);
  const framingNote = getContextFramingNote(role, objective);

  const handlePrint = () => {
    window.print();
  };

  const handleConsultationClick = () => {
    trackAnalyticsEvent("consultation_cta_click", {
      cta_location: "ai_readiness_results",
      cta_label: "Discuss Your AI Transformation",
    });
  };

  const displayOverall =
    results.hasMinimumCoverage && results.overallScore !== null
      ? roundScore(results.overallScore)
      : null;

  return (
    <div className="print-report-container space-y-10 lg:space-y-12">
      {/* Dedicated Print Header (hidden on screen, visible in print/PDF) */}
      <div className="print-only border-b-2 border-navy pb-5 mb-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img src={stralynnLogo} alt="Stralynn" className="h-10 w-10 object-contain" />
            <div>
              <div className="font-display text-lg font-bold tracking-[0.12em] text-navy-deep">
                STRALYNN
              </div>
              <div className="text-xs text-muted-foreground">{ASSESSMENT_NAME}</div>
            </div>
          </div>
          <div className="text-right text-xs text-muted-foreground">
            <div>Report Date: {completedDateLabel}</div>
            <div>Version {ASSESSMENT_VERSION}</div>
          </div>
        </div>
      </div>

      {/* 1. Executive Summary Hero Card */}
      <section className="rounded-3xl gradient-hero text-cream p-7 sm:p-10 lg:p-12 shadow-elegant print-hero-card">
        <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 lg:gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-cream/25 bg-navy-deep/40 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-glow mb-5">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ASSESSMENT_NAME}</span>
            </div>

            {results.hasMinimumCoverage && displayOverall !== null && results.stage ? (
              <>
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.1] focus:outline-none"
                >
                  Indicative Stage:{" "}
                  <span className="font-editorial italic font-normal text-cyan-glow">
                    {results.stage.label}
                  </span>
                </h2>
                <p className="mt-4 text-base sm:text-lg text-cream/85 leading-relaxed max-w-2xl">
                  {results.stage.description}
                </p>
              </>
            ) : (
              <>
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-3xl sm:text-4xl font-semibold tracking-tight leading-[1.12] focus:outline-none"
                >
                  Partial Readiness Profile
                </h2>
                <p className="mt-4 text-base sm:text-lg text-cream/85 leading-relaxed max-w-2xl">
                  Additional organizational information is needed before an overall readiness
                  estimate can be produced. At least 9 known responses and at least 1 known response
                  in every dimension are required.
                </p>
              </>
            )}

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-cream/80">
              <span className="font-semibold text-cream">
                Assessment coverage: {results.knownQuestionCount} of {results.totalQuestions}{" "}
                scenarios evaluated
              </span>
              {results.limitedCoverageDimensions.length > 0 && (
                <span>
                  Limited coverage:{" "}
                  {results.limitedCoverageDimensions.map((d) => d.shortLabel).join(", ")}
                </span>
              )}
              <span>Date: {completedDateLabel}</span>
            </div>

            {framingNote && (
              <p className="mt-4 text-xs sm:text-sm text-cyan-glow/90 leading-relaxed max-w-2xl">
                {framingNote}
              </p>
            )}
          </div>

          <div className="lg:justify-self-end flex flex-col items-start lg:items-center gap-3 rounded-2xl border border-cream/20 bg-navy-deep/45 p-6 sm:p-8 min-w-[240px]">
            {displayOverall !== null ? (
              <>
                <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-glow">
                  Overall Readiness
                </div>
                <div className="font-display text-6xl font-semibold tabular-nums leading-none text-cream">
                  {displayOverall}
                  <span className="text-xl font-normal text-cream/65"> / 100</span>
                </div>
                <div className="text-xs text-cream/70 text-left lg:text-center max-w-[200px]">
                  Weighted mean across assessed dimensions. Indicative only.
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center text-center gap-3">
                <CompassMark className="h-14 w-14" theme="dark" />
                <div className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan-glow">
                  Insufficient Coverage
                </div>
                <p className="text-xs text-cream/75 leading-relaxed max-w-[210px]">
                  No overall score or archetype is generated without sufficient visibility.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Action Controls (excluded from print) */}
        <div className="no-print mt-8 pt-6 border-t border-cream/15 flex flex-wrap items-center gap-3">
          <Link
            to="/contact"
            search={{ topic: ASSESSMENT_CONTACT_TOPIC }}
            onClick={handleConsultationClick}
            className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-cream text-navy-deep px-6 py-2.5 text-sm font-semibold hover:bg-white transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
          >
            <span>Discuss Your AI Transformation</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-cream/35 bg-navy-deep/30 text-cream px-5 py-2.5 text-sm font-semibold hover:bg-cream/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Save My Readiness Report</span>
          </button>

          <button
            type="button"
            onClick={onRetake}
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-cream/20 text-cream/85 px-5 py-2.5 text-sm font-medium hover:text-cream hover:bg-cream/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Retake Assessment</span>
          </button>
        </div>
      </section>

      {/* Maturity Band Legend (only when overall score is shown) */}
      {results.hasMinimumCoverage && results.stage && (
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {MATURITY_STAGES.map((stage) => {
            const isActive = stage.id === results.stage?.id;
            const rangeText =
              stage.maxExclusive !== undefined
                ? `${stage.minInclusive}–${stage.maxExclusive - 1}`
                : `${stage.minInclusive}–100`;
            return (
              <div
                key={stage.id}
                className={`rounded-2xl border p-4 transition-colors ${
                  isActive ? "border-azure bg-azure/[0.06]" : "border-border bg-card/70 opacity-80"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider">
                  <span className={isActive ? "text-azure" : "text-muted-foreground"}>
                    {stage.label}
                  </span>
                  <span className="tabular-nums text-muted-foreground">{rangeText}</span>
                </div>
                <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed">
                  {stage.description}
                </p>
              </div>
            );
          })}
        </section>
      )}

      {/* 2. Critical Governance & Foundation Safeguards (never suppressed by high overall score) */}
      {results.criticalConsiderations.length > 0 && (
        <section aria-labelledby="considerations-heading" className="space-y-4">
          <h3
            id="considerations-heading"
            className="font-display text-xl sm:text-2xl font-semibold text-foreground"
          >
            Governance &amp; Foundation Considerations
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {results.criticalConsiderations.map((item) => {
              const isAttention = item.severity === "attention";
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-5 sm:p-6 flex items-start gap-4 ${
                    isAttention
                      ? "border-amber-500/35 bg-amber-50/70 dark:bg-amber-950/25"
                      : "border-border bg-secondary/45"
                  }`}
                >
                  {isAttention ? (
                    <ShieldAlert
                      className="h-5 w-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                  ) : (
                    <Info className="h-5 w-5 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div>
                    <h4 className="font-display text-base font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Radar Visualization & Score Table + Profile Highlights */}
      <section className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 items-start">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-soft">
          <div className="eyebrow mb-2">Dimensional Profile</div>
          <h3 className="font-display text-2xl font-semibold text-foreground mb-5">
            Six-Dimension Readiness Breakdown
          </h3>
          <ReadinessRadar dimensions={results.dimensions} />
        </div>

        <div className="space-y-6">
          {/* Archetype Card */}
          {results.archetype && (
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-soft">
              <div className="eyebrow mb-2">Enterprise Readiness Archetype</div>
              <h3 className="font-display text-2xl font-semibold text-foreground leading-snug">
                {results.archetype.definition.label}
              </h3>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                {results.archetype.definition.summary}
              </p>
              <div className="mt-4 pt-4 border-t border-border text-xs text-foreground/80 leading-relaxed">
                <span className="font-semibold text-navy">Why this profile:</span>{" "}
                {results.archetype.reason}
              </div>
            </div>
          )}

          {/* Ambition–Execution Gap */}
          <div className="rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-soft">
            <div className="eyebrow mb-2">Ambition–Execution Gap</div>
            <h3 className="font-display text-xl font-semibold text-foreground leading-snug">
              {results.ambitionExecutionGap.headline}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              {results.ambitionExecutionGap.explanation}
            </p>
            {results.ambitionExecutionGap.available &&
              results.ambitionExecutionGap.difference !== null && (
                <div className="mt-4 pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                  <span>
                    Strategy ({roundScore(results.dimensionMap.strategy.score!)}) − Execution (
                    {roundScore(results.dimensionMap.execution.score!)}) ={" "}
                    <strong className="text-foreground tabular-nums">
                      {results.ambitionExecutionGap.difference > 0
                        ? `+${roundScore(results.ambitionExecutionGap.difference)}`
                        : roundScore(results.ambitionExecutionGap.difference)}{" "}
                      pts
                    </strong>
                  </span>
                  {results.ambitionExecutionGap.hasLimitedCoverage && (
                    <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400">
                      <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                      Limited coverage
                    </span>
                  )}
                </div>
              )}
          </div>

          {/* Strongest & Priority Gaps */}
          {results.strongestDimensions.length > 0 && (
            <div className="rounded-3xl border border-border bg-card p-6 sm:p-7 shadow-soft space-y-5">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-azure mb-2.5">
                  Strongest Assessed Capabilities
                </div>
                <ul className="space-y-2">
                  {results.strongestDimensions.map((d) => (
                    <li key={d.id} className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-foreground">{d.label}</span>
                      <span className="font-semibold tabular-nums text-navy">
                        {roundScore(d.score!)} / 100
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-border">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2.5">
                  Priority Areas to Strengthen
                </div>
                <ul className="space-y-2">
                  {results.priorityGapDimensions.map((d) => (
                    <li key={d.id} className="flex items-center justify-between gap-3 text-sm">
                      <span className="font-medium text-foreground">{d.label}</span>
                      <span className="font-semibold tabular-nums text-muted-foreground">
                        {roundScore(d.score!)} / 100
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Priority Recommendations */}
      <section aria-labelledby="recs-heading" className="space-y-6">
        <div>
          <div className="eyebrow mb-2">Priority Recommendations</div>
          <h2
            id="recs-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
          >
            Focused priorities for your next phase
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
          {recommendations.map((rec) => (
            <article
              key={rec.dimensionId}
              className="flex flex-col rounded-2xl border border-border bg-card p-6 sm:p-7 shadow-2xs"
            >
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-azure mb-2">
                {rec.dimensionLabel}
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                {rec.title}
              </h3>
              <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                {rec.rationale}
              </p>
              <ul className="mt-4 pt-4 border-t border-border/70 space-y-2 flex-1">
                {rec.actions.map((action) => (
                  <li
                    key={action}
                    className="flex items-start gap-2.5 text-sm text-foreground/85 leading-snug"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-azure shrink-0" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={rec.relatedServiceRoute}
                className="no-print mt-5 pt-4 border-t border-border/60 inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-azure transition-colors"
              >
                <span>Related: {rec.relatedServiceLabel}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 5. Suggested 90-Day Action Roadmap */}
      <section
        aria-labelledby="roadmap-heading"
        className="rounded-3xl border border-border bg-secondary/40 p-6 sm:p-8 lg:p-10"
      >
        <div className="max-w-3xl mb-8">
          <div className="eyebrow mb-2">Suggested Planning Horizon</div>
          <h2
            id="roadmap-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
          >
            Suggested 90-Day Action Roadmap
          </h2>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {AI_ASSESSMENT_DISCLAIMERS.roadmap}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {roadmap.map((phase) => (
            <div
              key={phase.window}
              className="rounded-2xl border border-border bg-card p-6 flex flex-col"
            >
              <div className="text-xs font-semibold uppercase tracking-[0.14em] text-azure tabular-nums">
                {phase.window}
              </div>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-foreground">
                {phase.title}
              </h3>
              <p className="mt-2 text-xs text-muted-foreground leading-relaxed">{phase.focus}</p>
              <ul className="mt-4 pt-4 border-t border-border/70 space-y-2.5">
                {phase.actions.map((action) => (
                  <li
                    key={action}
                    className="flex items-start gap-2.5 text-sm text-foreground/85 leading-snug"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-navy shrink-0" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Interactive Readiness Simulator (excluded from print & disabled for partial coverage) */}
      <ReadinessSimulator results={results} />

      {/* 7. Relevant Stralynn Services */}
      <section aria-labelledby="services-heading" className="space-y-6">
        <div>
          <div className="eyebrow mb-2">Relevant Capabilities</div>
          <h2
            id="services-heading"
            className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
          >
            How Stralynn can help
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {relevantServices.map((svc) => (
            <Link
              key={svc.route}
              to={svc.route}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 hover:border-azure/45 transition-colors"
            >
              <h3 className="font-display text-lg font-semibold text-foreground group-hover:text-azure transition-colors">
                {svc.label}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                {svc.description}
              </p>
              <span className="no-print mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-navy group-hover:text-azure transition-colors">
                Explore service
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 8. Final Conversion CTA (screen) */}
      <section className="no-print rounded-3xl bg-navy-deep text-cream p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <div className="eyebrow-light mb-2.5">Next Step</div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight">
            Discuss Your AI Transformation
          </h2>
          <p className="mt-3 text-sm sm:text-base text-cream/80 leading-relaxed">
            Explore how Stralynn can help your organization translate AI readiness insights into
            actionable transformation priorities.
          </p>
        </div>
        <Link
          to="/contact"
          search={{ topic: ASSESSMENT_CONTACT_TOPIC }}
          onClick={handleConsultationClick}
          className="group inline-flex shrink-0 min-h-[48px] items-center justify-center gap-2 rounded-full bg-cream text-navy-deep px-7 py-3.5 text-sm font-semibold hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
        >
          <span>Discuss Your AI Transformation</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </section>

      {/* Assessment Limitations Footer (shown in both screen & print report) */}
      <footer className="rounded-2xl border border-border bg-secondary/35 p-5 sm:p-6 text-xs text-muted-foreground leading-relaxed space-y-2">
        <p>
          <strong className="text-foreground">Limitations:</strong>{" "}
          {AI_ASSESSMENT_DISCLAIMERS.landing}
        </p>
        <p>
          <strong className="text-foreground">Privacy:</strong> {AI_ASSESSMENT_DISCLAIMERS.privacy}{" "}
          Simulated scenarios and individual question responses are excluded from printed reports.
        </p>
      </footer>
    </div>
  );
}
