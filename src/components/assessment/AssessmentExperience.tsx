import { ArrowRight, Check, Clock, Layers, Lock, RotateCcw, ShieldCheck } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { trackAnalyticsEvent } from "../analytics/analytics-config";
import { markAssessmentSessionEngaged } from "../site/AIReadinessInvitation";
import {
  AI_ASSESSMENT_DISCLAIMERS,
  ASSESSMENT_DIMENSIONS,
  ASSESSMENT_ID,
  ASSESSMENT_NAME,
  OBJECTIVE_CONTEXT_OPTIONS,
  ROLE_CONTEXT_OPTIONS,
  SCORED_QUESTIONS,
  type AssessmentResponses,
  type BusinessObjectiveId,
  type RolePerspectiveId,
} from "../../data/ai-readiness-assessment";
import { calculateAssessmentResults } from "../../lib/ai-readiness-scoring";
import {
  AssessmentQuestion,
  buildScoredQuestionOptions,
  parseScoredOptionKey,
} from "./AssessmentQuestion";
import { AssessmentResultsView } from "./AssessmentResults";
import { CompassMark } from "./CompassMark";

type Phase = "landing" | "context-role" | "context-objective" | "question" | "results";

interface AssessmentExperienceProps {
  entrySource?: string;
}

const TOTAL_STEPS = 2 + SCORED_QUESTIONS.length; // 14 interactive steps

/**
 * Stateful orchestrator for the Stralynn AI Readiness Compass.
 * All questionnaire responses are kept strictly in React memory for the active session
 * and are never persisted to storage, cookies, URLs, or backend services.
 */
export function AssessmentExperience({ entrySource = "direct" }: AssessmentExperienceProps) {
  const [phase, setPhase] = useState<Phase>("landing");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [role, setRole] = useState<RolePerspectiveId | undefined>(undefined);
  const [objective, setObjective] = useState<BusinessObjectiveId | undefined>(undefined);
  const [responses, setResponses] = useState<AssessmentResponses>({});
  const [completedDateLabel, setCompletedDateLabel] = useState<string>("");
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // Single-fire guards preventing duplicate analytics events on rerender/navigation/print.
  const startTrackedRef = useRef(false);
  const completeTrackedRef = useRef(false);

  const results = useMemo(() => {
    if (phase !== "results") return null;
    return calculateAssessmentResults(responses);
  }, [phase, responses]);

  const handleStart = () => {
    markAssessmentSessionEngaged();
    if (!startTrackedRef.current) {
      startTrackedRef.current = true;
      trackAnalyticsEvent("ai_assessment_start", {
        assessment_id: ASSESSMENT_ID,
        source_page: entrySource,
      });
    }
    setPhase("context-role");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleComplete = () => {
    markAssessmentSessionEngaged();
    const computed = calculateAssessmentResults(responses);
    const dateLabel = new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(new Date());
    setCompletedDateLabel(dateLabel);
    setPhase("results");

    if (!completeTrackedRef.current) {
      completeTrackedRef.current = true;
      trackAnalyticsEvent("ai_assessment_complete", {
        assessment_id: ASSESSMENT_ID,
        completion_status: computed.hasMinimumCoverage ? "completed" : "partial",
      });
    }
  };

  const performReset = () => {
    setResponses({});
    setRole(undefined);
    setObjective(undefined);
    setQuestionIndex(0);
    setCompletedDateLabel("");
    setConfirmResetOpen(false);
    // Allow tracking a fresh intentional retake if the visitor restarts from the beginning.
    startTrackedRef.current = false;
    completeTrackedRef.current = false;
    setPhase("landing");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const currentStepNumber =
    phase === "context-role" ? 1 : phase === "context-objective" ? 2 : 3 + questionIndex;

  const progressPercent =
    phase === "results"
      ? 100
      : phase === "landing"
        ? 0
        : Math.round(((currentStepNumber - 1) / TOTAL_STEPS) * 100);

  const currentQuestion = SCORED_QUESTIONS[questionIndex];
  const activeDimensionId = phase === "question" ? currentQuestion.dimensionId : null;

  const hasProgress =
    role !== undefined || objective !== undefined || Object.keys(responses).length > 0;

  return (
    <>
      {phase === "landing" && (
        <>
          {/* Hero / Landing */}
          <section className="relative overflow-hidden gradient-hero text-cream pt-32 pb-20 md:pt-40 md:pb-28">
            <div
              aria-hidden="true"
              className="absolute inset-0 [background:radial-gradient(760px_420px_at_80%_20%,oklch(0.72_0.14_220/.2),transparent_65%)]"
            />
            <div className="relative container-x">
              <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-center">
                <div className="max-w-3xl">
                  <p className="hero-enter inline-flex items-center rounded-2xl sm:rounded-full border border-cream/25 bg-navy-deep/45 px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-cyan-glow">
                    STRALYNN | EXECUTIVE ASSESSMENT
                  </p>

                  <h1 className="hero-enter hero-enter-delay-1 mt-6 font-display text-[2.25rem] sm:text-5xl lg:text-[60px] font-semibold leading-[1.07] tracking-[-0.028em] text-cream">
                    Is your enterprise ready for{" "}
                    <span className="font-editorial italic font-normal text-cyan-glow">
                      what comes next?
                    </span>
                  </h1>

                  <div className="hero-enter hero-enter-delay-2 mt-6 space-y-4 max-w-2xl font-sans text-base sm:text-lg text-cream/85 leading-[1.65]">
                    <p>
                      Artificial intelligence is reshaping how organizations operate, compete, and
                      create value. But successful AI transformation requires more than technology.
                    </p>
                    <p>
                      Discover where your organization stands across strategy, data, technology,
                      execution, governance, and people — and identify the priorities that could
                      help move your enterprise forward.
                    </p>
                  </div>

                  <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={handleStart}
                      className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full bg-cream text-navy-deep px-8 py-3.5 text-sm sm:text-[15px] font-semibold shadow-soft hover:bg-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                    >
                      <span>Discover Your AI Readiness</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <ul className="mt-8 pt-6 border-t border-cream/15 grid sm:grid-cols-2 gap-3 text-xs sm:text-sm text-cream/80 max-w-xl">
                    <li className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-cyan-glow shrink-0" aria-hidden="true" />
                      <span>Approximately 4–6 minutes</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Layers className="h-4 w-4 text-cyan-glow shrink-0" aria-hidden="true" />
                      <span>Six readiness dimensions</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="h-4 w-4 text-cyan-glow shrink-0" aria-hidden="true" />
                      <span>Personalized recommendations</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Lock className="h-4 w-4 text-cyan-glow shrink-0" aria-hidden="true" />
                      <span>No registration required</span>
                    </li>
                  </ul>
                </div>

                {/* Original Compass Visual */}
                <div className="hidden lg:flex justify-center">
                  <div className="relative rounded-3xl border border-cream/15 bg-navy-deep/35 backdrop-blur-sm p-10 flex flex-col items-center text-center max-w-sm w-full shadow-elegant">
                    <CompassMark className="h-44 w-44" theme="dark" />
                    <div className="mt-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cyan-glow">
                      {ASSESSMENT_NAME}
                    </div>
                    <p className="mt-2 text-xs text-cream/70 leading-relaxed">
                      Twelve realistic executive scenarios evaluating enterprise readiness without
                      collecting sensitive company data.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Six Dimensions Overview */}
          <section className="py-16 md:py-24 bg-background border-b border-border">
            <div className="container-x">
              <div className="max-w-2xl mb-12">
                <div className="eyebrow mb-3">Six Readiness Dimensions</div>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground">
                  A balanced view of enterprise{" "}
                  <span className="font-editorial italic font-normal text-azure">readiness.</span>
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {ASSESSMENT_DIMENSIONS.map((dim) => (
                  <div
                    key={dim.id}
                    className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <h3 className="font-display text-lg font-semibold text-foreground">
                          {dim.label}
                        </h3>
                        <span className="text-xs font-semibold text-azure tabular-nums">
                          {dim.weight}%
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{dim.summary}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-border bg-secondary/40 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3 max-w-3xl">
                  <ShieldCheck className="h-5 w-5 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    <p className="text-foreground font-medium">
                      {AI_ASSESSMENT_DISCLAIMERS.privacy}
                    </p>
                    <p>{AI_ASSESSMENT_DISCLAIMERS.landing}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleStart}
                  className="inline-flex shrink-0 min-h-[44px] items-center justify-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-sm font-semibold hover:opacity-95 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Begin Assessment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Questionnaire Shell */}
      {(phase === "context-role" || phase === "context-objective" || phase === "question") && (
        <>
          <div className="gradient-hero text-cream pt-28 pb-8 md:pt-32 md:pb-10">
            <div className="container-x">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h1 className="font-display text-2xl sm:text-3xl font-semibold text-cream">
                    {ASSESSMENT_NAME}
                  </h1>
                  <p className="text-xs sm:text-sm text-cream/75 mt-1">
                    Step {currentStepNumber} of {TOTAL_STEPS} · {progressPercent}% complete
                  </p>
                </div>

                {hasProgress && (
                  <button
                    type="button"
                    onClick={() => setConfirmResetOpen(true)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-cream/30 bg-navy-deep/35 px-4 py-1.5 text-xs font-medium text-cream/90 hover:text-cream hover:bg-cream/15 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Assessment</span>
                  </button>
                )}
              </div>

              {/* Linear Progress Bar */}
              <div
                className="mt-5 h-2 w-full rounded-full bg-cream/20 overflow-hidden"
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={progressPercent}
                aria-label="Assessment progress"
              >
                <div
                  className="h-full rounded-full bg-cyan-glow transition-all duration-300"
                  style={{ width: `${Math.max(4, progressPercent)}%` }}
                />
              </div>
            </div>
          </div>

          <section className="py-10 md:py-14 min-h-[75vh] bg-secondary/30">
            <div className="container-x">
              <div className="grid lg:grid-cols-[1fr_290px] gap-8 items-start">
                <div>
                  {phase === "context-role" && (
                    <AssessmentQuestion
                      stepNumber={1}
                      totalSteps={TOTAL_STEPS}
                      eyebrow="Context · Unscored"
                      prompt="Which perspective best represents your role?"
                      guidance="Used only to tailor recommendation phrasing and relevant service links. Does not affect your readiness score."
                      options={ROLE_CONTEXT_OPTIONS.map((o) => ({ key: o.id, label: o.label }))}
                      selectedKey={role}
                      onSelect={(k) => setRole(k as RolePerspectiveId)}
                      onBack={() => setPhase("landing")}
                      onContinue={() => setPhase("context-objective")}
                      canGoBack
                      required={false}
                      continueLabel={role ? "Continue" : "Skip & Continue"}
                    />
                  )}

                  {phase === "context-objective" && (
                    <AssessmentQuestion
                      stepNumber={2}
                      totalSteps={TOTAL_STEPS}
                      eyebrow="Context · Unscored"
                      prompt="What would make AI a meaningful success for your organization?"
                      guidance="Used only to tailor contextual recommendations. Does not affect your readiness score."
                      options={OBJECTIVE_CONTEXT_OPTIONS.map((o) => ({
                        key: o.id,
                        label: o.label,
                      }))}
                      selectedKey={objective}
                      onSelect={(k) => setObjective(k as BusinessObjectiveId)}
                      onBack={() => setPhase("context-role")}
                      onContinue={() => {
                        setQuestionIndex(0);
                        setPhase("question");
                      }}
                      canGoBack
                      required={false}
                      continueLabel={objective ? "Start Scenarios" : "Skip & Start Scenarios"}
                    />
                  )}

                  {phase === "question" && currentQuestion && (
                    <AssessmentQuestion
                      stepNumber={3 + questionIndex}
                      totalSteps={TOTAL_STEPS}
                      eyebrow={`Scenario ${currentQuestion.number} of ${SCORED_QUESTIONS.length}`}
                      dimensionLabel={
                        ASSESSMENT_DIMENSIONS.find((d) => d.id === currentQuestion.dimensionId)
                          ?.label
                      }
                      prompt={currentQuestion.prompt}
                      guidance={
                        currentQuestion.guidance ??
                        "Select what best reflects current organizational reality, not a desired future state."
                      }
                      options={buildScoredQuestionOptions(currentQuestion.options)}
                      selectedKey={
                        responses[currentQuestion.id] !== undefined
                          ? String(responses[currentQuestion.id])
                          : undefined
                      }
                      onSelect={(key) => {
                        const val = parseScoredOptionKey(key);
                        setResponses((prev) => ({ ...prev, [currentQuestion.id]: val }));
                      }}
                      onBack={() => {
                        if (questionIndex === 0) {
                          setPhase("context-objective");
                        } else {
                          setQuestionIndex((i) => i - 1);
                        }
                      }}
                      onContinue={() => {
                        if (questionIndex < SCORED_QUESTIONS.length - 1) {
                          setQuestionIndex((i) => i + 1);
                        } else {
                          handleComplete();
                        }
                      }}
                      canGoBack
                      continueLabel={
                        questionIndex < SCORED_QUESTIONS.length - 1 ? "Continue" : "View Results"
                      }
                    />
                  )}
                </div>

                {/* Restrained Dimension Progress Side Panel (Desktop) */}
                <aside className="hidden lg:block rounded-2xl border border-border bg-card p-6 sticky top-28 space-y-5">
                  <div className="flex items-center gap-3 pb-4 border-b border-border">
                    <CompassMark className="h-9 w-9 shrink-0" theme="light" />
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-azure">
                        Assessment Map
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {Object.keys(responses).length} of {SCORED_QUESTIONS.length} scenarios
                        answered
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-3">
                    {ASSESSMENT_DIMENSIONS.map((dim) => {
                      const dimQs = SCORED_QUESTIONS.filter((q) => q.dimensionId === dim.id);
                      const answeredCount = dimQs.filter(
                        (q) => responses[q.id] !== undefined,
                      ).length;
                      const isActive = activeDimensionId === dim.id;
                      const isDone = answeredCount === dimQs.length;

                      return (
                        <li
                          key={dim.id}
                          className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition-colors ${
                            isActive
                              ? "bg-azure/10 text-navy font-semibold"
                              : isDone
                                ? "text-foreground"
                                : "text-muted-foreground"
                          }`}
                        >
                          <span>{dim.label}</span>
                          <span className="text-xs tabular-nums">
                            {isDone ? (
                              <Check className="h-4 w-4 text-azure" aria-label="Completed" />
                            ) : (
                              `${answeredCount}/${dimQs.length}`
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>

                  <p className="pt-4 border-t border-border text-[11px] text-muted-foreground leading-relaxed">
                    Responses remain in memory for this session only and are never saved to browser
                    storage or external servers.
                  </p>
                </aside>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Results View */}
      {phase === "results" && results && (
        <>
          <div className="no-print gradient-hero text-cream pt-28 pb-8 md:pt-32 md:pb-10">
            <div className="container-x">
              <div className="eyebrow-light mb-2">Diagnostic Summary</div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-cream">
                Your AI Readiness Results
              </h1>
            </div>
          </div>
          <section className="py-10 md:py-14 bg-background print-section">
            <div className="container-x">
              <AssessmentResultsView
                results={results}
                role={role}
                objective={objective}
                completedDateLabel={completedDateLabel}
                onRetake={() => setConfirmResetOpen(true)}
              />
            </div>
          </section>
        </>
      )}

      {/* Reset Confirmation Dialog */}
      <Dialog open={confirmResetOpen} onOpenChange={setConfirmResetOpen}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Reset this assessment?</DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground leading-relaxed">
              This will clear your current session responses and return you to the start of the
              Stralynn AI Readiness Compass.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-2">
            <button
              type="button"
              onClick={() => setConfirmResetOpen(false)}
              className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors cursor-pointer"
            >
              Keep Working
            </button>
            <button
              type="button"
              onClick={performReset}
              className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-navy-deep px-5 py-2 text-sm font-semibold text-cream hover:bg-navy transition-colors cursor-pointer"
            >
              Reset Assessment
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
