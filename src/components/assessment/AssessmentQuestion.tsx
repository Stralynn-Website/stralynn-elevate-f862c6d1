import { ArrowLeft, ArrowRight, Check, HelpCircle } from "lucide-react";
import { useEffect, useRef } from "react";
import { UNKNOWN_OPTION_LABEL, type ScoredResponseValue } from "../../data/ai-readiness-assessment";

export interface QuestionCardOption {
  key: string;
  label: string;
  isUnknown?: boolean;
}

interface AssessmentQuestionProps {
  stepNumber: number;
  totalSteps: number;
  eyebrow: string;
  dimensionLabel?: string;
  prompt: string;
  guidance?: string;
  options: QuestionCardOption[];
  selectedKey: string | undefined;
  onSelect: (key: string) => void;
  onBack: () => void;
  onContinue: () => void;
  canGoBack: boolean;
  continueLabel?: string;
  required?: boolean;
}

/**
 * Accessible one-question-at-a-time diagnostic card.
 * Never auto-advances upon selection, never exposes numerical maturity scores,
 * supports keyboard arrow navigation, and manages heading focus on step changes.
 */
export function AssessmentQuestion({
  stepNumber,
  totalSteps,
  eyebrow,
  dimensionLabel,
  prompt,
  guidance,
  options,
  selectedKey,
  onSelect,
  onBack,
  onContinue,
  canGoBack,
  continueLabel = "Continue",
  required = true,
}: AssessmentQuestionProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [prompt]);

  const handleRadioKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = options.findIndex((o) => o.key === selectedKey);
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = options[(idx + 1) % options.length];
      onSelect(next.key);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = options[(idx - 1 + options.length) % options.length];
      onSelect(prev.key);
    }
  };

  const canContinue = !required || selectedKey !== undefined;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10 shadow-soft">
      {/* Screen-reader step announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Step {stepNumber} of {totalSteps}. {dimensionLabel ? `${dimensionLabel}. ` : ""}
        {prompt}
      </div>

      <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-azure mb-4">
        <span>{eyebrow}</span>
        {dimensionLabel && (
          <>
            <span className="text-border" aria-hidden="true">
              /
            </span>
            <span className="text-navy">{dimensionLabel}</span>
          </>
        )}
      </div>

      <h2
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-2xl sm:text-[28px] lg:text-[32px] font-semibold tracking-tight leading-[1.2] text-foreground focus:outline-none"
      >
        {prompt}
      </h2>

      {guidance && (
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-2xl">{guidance}</p>
      )}

      <div
        role="radiogroup"
        aria-label={prompt}
        onKeyDown={handleRadioKeyDown}
        className="mt-7 space-y-3"
      >
        {options.map((opt, index) => {
          const isSelected = selectedKey === opt.key;
          const isUnknown = Boolean(opt.isUnknown);

          return (
            <button
              key={opt.key}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={isSelected || (selectedKey === undefined && index === 0) ? 0 : -1}
              onClick={() => onSelect(opt.key)}
              className={`w-full text-left rounded-2xl border p-4 sm:p-5 flex items-start gap-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2 ${
                isSelected
                  ? "border-azure bg-azure/[0.06] shadow-xs"
                  : isUnknown
                    ? "border-dashed border-border bg-secondary/25 hover:border-azure/45 hover:bg-secondary/50"
                    : "border-border bg-background hover:border-azure/45 hover:bg-secondary/30"
              }`}
            >
              <span
                className={`mt-0.5 h-5 w-5 shrink-0 rounded-full border grid place-items-center transition-colors ${
                  isSelected
                    ? "border-azure bg-azure text-cream"
                    : "border-muted-foreground/40 bg-background"
                }`}
                aria-hidden="true"
              >
                {isSelected ? (
                  <Check className="h-3 w-3" />
                ) : isUnknown ? (
                  <HelpCircle className="h-3 w-3 text-muted-foreground" />
                ) : null}
              </span>
              <span
                className={`text-sm sm:text-[15px] leading-relaxed ${
                  isSelected
                    ? "font-medium text-foreground"
                    : isUnknown
                      ? "text-muted-foreground"
                      : "text-foreground/90"
                }`}
              >
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          disabled={!canGoBack}
          className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:bg-secondary transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Previous</span>
        </button>

        <button
          type="button"
          onClick={onContinue}
          disabled={!canContinue}
          className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full gradient-hero px-7 py-2.5 text-sm font-semibold text-cream shadow-sm hover:opacity-95 transition-opacity disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <span>{continueLabel}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
}

/** Helper to map scored question options including the explicit unknown option. */
export function buildScoredQuestionOptions(
  options: readonly { value: 0 | 1 | 2 | 3; label: string }[],
): QuestionCardOption[] {
  return [
    ...options.map((o) => ({ key: String(o.value), label: o.label })),
    { key: "unknown", label: UNKNOWN_OPTION_LABEL, isUnknown: true },
  ];
}

export function parseScoredOptionKey(key: string): ScoredResponseValue {
  if (key === "0") return 0;
  if (key === "1") return 1;
  if (key === "2") return 2;
  if (key === "3") return 3;
  return "unknown";
}
