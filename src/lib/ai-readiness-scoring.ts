import {
  ARCHETYPE_DEFINITIONS,
  ASSESSMENT_DIMENSIONS,
  ASSESSMENT_THRESHOLDS,
  MATURITY_STAGES,
  SCORED_QUESTIONS,
  type ArchetypeDefinition,
  type AssessmentResponses,
  type DimensionId,
  type MaturityStageDefinition,
} from "../data/ai-readiness-assessment";

export type DimensionCoverageStatus = "full" | "limited" | "unassessed";

export interface DimensionResult {
  id: DimensionId;
  label: string;
  shortLabel: string;
  weight: number;
  knownCount: number;
  totalCount: number;
  coverageStatus: DimensionCoverageStatus;
  /** Internal unrounded score in [0, 100], or null if unassessed. */
  score: number | null;
}

export interface CriticalConsideration {
  id:
    | "governance-gap"
    | "governance-unassessed"
    | "data-gap"
    | "data-unassessed"
    | "technology-gap"
    | "technology-unassessed";
  dimensionId: "governance" | "data" | "technology";
  severity: "attention" | "information-gap";
  title: string;
  description: string;
}

export interface AmbitionExecutionGap {
  available: boolean;
  /** Strategic Direction minus Execution & Value, unrounded. */
  difference: number | null;
  status: "ambition-ahead" | "execution-ahead" | "aligned" | "unavailable";
  headline: string;
  explanation: string;
  hasLimitedCoverage: boolean;
}

export interface ArchetypeResult {
  definition: ArchetypeDefinition;
  reason: string;
}

export interface AssessmentResults {
  totalQuestions: number;
  knownQuestionCount: number;
  unknownQuestionCount: number;
  hasMinimumCoverage: boolean;
  /** Full unrounded weighted mean of assessed dimensions when coverage passes; otherwise null. */
  overallScore: number | null;
  stage: MaturityStageDefinition | null;
  archetype: ArchetypeResult | null;
  dimensions: DimensionResult[];
  dimensionMap: Record<DimensionId, DimensionResult>;
  strongestDimensions: DimensionResult[];
  priorityGapDimensions: DimensionResult[];
  unassessedDimensions: DimensionResult[];
  limitedCoverageDimensions: DimensionResult[];
  criticalConsiderations: CriticalConsideration[];
  ambitionExecutionGap: AmbitionExecutionGap;
}

export function roundScore(score: number): number {
  return Math.round(score);
}

export function getMaturityStage(score: number): MaturityStageDefinition {
  const clamped = Math.max(0, Math.min(100, score));
  for (const stage of MATURITY_STAGES) {
    const aboveMin = clamped >= stage.minInclusive;
    const belowMax = stage.maxExclusive === undefined ? true : clamped < stage.maxExclusive;
    if (aboveMin && belowMax) {
      return stage;
    }
  }
  return MATURITY_STAGES[MATURITY_STAGES.length - 1];
}

function evaluateArchetype(
  overallScore: number,
  dimensionMap: Record<DimensionId, DimensionResult>,
  assessedDimensions: DimensionResult[],
): ArchetypeResult {
  const t = ASSESSMENT_THRESHOLDS.archetype;
  const strategy = dimensionMap.strategy.score!;
  const data = dimensionMap.data.score!;
  const technology = dimensionMap.technology.score!;
  const execution = dimensionMap.execution.score!;
  const governance = dimensionMap.governance.score!;
  const people = dimensionMap.people.score!;

  const scores = assessedDimensions.map((d) => d.score!);
  const minScore = Math.min(...scores);
  const maxScore = Math.max(...scores);
  const spread = maxScore - minScore;

  // Rule 1: Governance gap
  if (
    governance < t.governanceLowBelow &&
    (technology >= t.establishedAtLeast || execution >= t.establishedAtLeast)
  ) {
    const higherDrivers: string[] = [];
    if (technology >= t.establishedAtLeast) higherDrivers.push("Technology Foundation");
    if (execution >= t.establishedAtLeast) higherDrivers.push("Execution & Value");
    return {
      definition: ARCHETYPE_DEFINITIONS["governance-gap"],
      reason: `Governance & Trust scored ${roundScore(governance)}/100 (below ${t.governanceLowBelow}), while ${higherDrivers.join(" and ")} scored at or above ${t.establishedAtLeast}/100.`,
    };
  }

  // Rule 2: Data constrained (below 50 and among the lowest assessed dimensions)
  const isAmongLowest = Math.abs(data - minScore) < 1e-9;
  if (data < t.dataLowBelow && isAmongLowest) {
    return {
      definition: ARCHETYPE_DEFINITIONS["data-constrained"],
      reason: `Data Intelligence scored ${roundScore(data)}/100 (below ${t.dataLowBelow}) and is among the lowest assessed dimensions.`,
    };
  }

  // Rule 3: Visionary
  if (strategy >= t.strategyHighAtLeast && strategy - execution >= t.gapAtLeast) {
    return {
      definition: ARCHETYPE_DEFINITIONS.visionary,
      reason: `Strategic Direction (${roundScore(strategy)}/100) exceeds Execution & Value (${roundScore(execution)}/100) by ${roundScore(strategy - execution)} points.`,
    };
  }

  // Rule 4: Fragmented innovator
  if (technology >= t.techHighAtLeast && technology - strategy >= t.gapAtLeast) {
    return {
      definition: ARCHETYPE_DEFINITIONS["fragmented-innovator"],
      reason: `Technology Foundation (${roundScore(technology)}/100) exceeds Strategic Direction (${roundScore(strategy)}/100) by ${roundScore(technology - strategy)} points.`,
    };
  }

  // Rule 5: Adoption constrained
  if (technology >= t.techHighAtLeast && technology - people >= t.gapAtLeast) {
    return {
      definition: ARCHETYPE_DEFINITIONS["adoption-constrained"],
      reason: `Technology Foundation (${roundScore(technology)}/100) exceeds People & Adaptability (${roundScore(people)}/100) by ${roundScore(technology - people)} points.`,
    };
  }

  // Rule 6: Coordinated transformer
  if (overallScore >= t.coordinatedOverallAtLeast && spread <= t.coordinatedMaxSpreadAtMost) {
    return {
      definition: ARCHETYPE_DEFINITIONS["coordinated-transformer"],
      reason: `Overall readiness is ${roundScore(overallScore)}/100 with a ${roundScore(spread)}-point spread across all six dimensions (within ${t.coordinatedMaxSpreadAtMost} points).`,
    };
  }

  // Rule 7: Foundation builder
  if (overallScore < t.foundationOverallBelow) {
    return {
      definition: ARCHETYPE_DEFINITIONS["foundation-builder"],
      reason: `Overall readiness is ${roundScore(overallScore)}/100 (below ${t.foundationOverallBelow}), indicating broad foundational opportunities across dimensions.`,
    };
  }

  // Default: Emerging Readiness Profile
  return {
    definition: ARCHETYPE_DEFINITIONS["emerging-profile"],
    reason: `Overall readiness is ${roundScore(overallScore)}/100 with a ${roundScore(spread)}-point spread across assessed dimensions, reflecting a mixed readiness profile.`,
  };
}

function evaluateCriticalConsiderations(
  dimensionMap: Record<DimensionId, DimensionResult>,
): CriticalConsideration[] {
  const considerations: CriticalConsideration[] = [];
  const t = ASSESSMENT_THRESHOLDS;

  const governance = dimensionMap.governance;
  if (governance.score === null) {
    considerations.push({
      id: "governance-unassessed",
      dimensionId: "governance",
      severity: "information-gap",
      title: "Governance & Trust — Information Gap",
      description:
        "This dimension does not yet have sufficient visibility. Clarify accountability, AI system inventory, and oversight practices before expanding high-impact deployments.",
    });
  } else if (governance.score < t.governanceCriticalBelow) {
    considerations.push({
      id: "governance-gap",
      dimensionId: "governance",
      severity: "attention",
      title: "Governance Consideration",
      description:
        "Your responses indicate potential gaps in oversight, accountability, or AI inventory. Consider establishing appropriate risk-based governance before expanding high-impact or autonomous AI deployments.",
    });
  }

  const data = dimensionMap.data;
  if (data.score === null) {
    considerations.push({
      id: "data-unassessed",
      dimensionId: "data",
      severity: "information-gap",
      title: "Data Intelligence — Information Gap",
      description:
        "This dimension does not yet have sufficient visibility. Review data ownership, quality controls, and cross-system access before relying on enterprise AI outputs.",
    });
  } else if (data.score < t.dataCriticalBelow) {
    considerations.push({
      id: "data-gap",
      dimensionId: "data",
      severity: "attention",
      title: "Data Foundation Consideration",
      description:
        "Your responses indicate foundational data constraints. Strengthening data ownership, quality validation, and reliable system integration may help reduce rework and unreliable outputs.",
    });
  }

  const technology = dimensionMap.technology;
  if (technology.score === null) {
    considerations.push({
      id: "technology-unassessed",
      dimensionId: "technology",
      severity: "information-gap",
      title: "Technology Foundation — Information Gap",
      description:
        "This dimension does not yet have sufficient visibility. Evaluate deployment readiness, integration constraints, and provider dependencies before scaling pilots.",
    });
  } else if (technology.score < t.technologyCriticalBelow) {
    considerations.push({
      id: "technology-gap",
      dimensionId: "technology",
      severity: "attention",
      title: "Deployment Readiness Consideration",
      description:
        "Your responses indicate infrastructure, scaling, or resilience constraints. Assessing enterprise architecture and controlled deployment requirements is advisable before broad rollout.",
    });
  }

  return considerations;
}

function evaluateAmbitionExecutionGap(
  strategy: DimensionResult,
  execution: DimensionResult,
): AmbitionExecutionGap {
  if (strategy.score === null || execution.score === null) {
    return {
      available: false,
      difference: null,
      status: "unavailable",
      headline: "Ambition–Execution Comparison Unavailable",
      explanation:
        "At least one known response in both Strategic Direction and Execution & Value is required to compare strategic intent with execution readiness.",
      hasLimitedCoverage: false,
    };
  }

  const difference = strategy.score - execution.score;
  const threshold = ASSESSMENT_THRESHOLDS.ambitionExecutionGapPoints;
  const hasLimitedCoverage =
    strategy.coverageStatus === "limited" || execution.coverageStatus === "limited";

  if (difference >= threshold) {
    return {
      available: true,
      difference,
      status: "ambition-ahead",
      headline: "Your ambition is ahead of your execution.",
      explanation:
        "Strategic direction currently scores higher than delivery and value realization. Stronger strategic intent may need to be supported by improved workflow redesign, baselines, and operational execution.",
      hasLimitedCoverage,
    };
  }

  if (difference <= -threshold) {
    return {
      available: true,
      difference,
      status: "execution-ahead",
      headline: "Your execution capability may be ahead of your strategic alignment.",
      explanation:
        "Delivery capabilities appear ahead of enterprise-wide prioritization. Established execution practices could benefit from clearer shared priorities and investment accountability.",
      hasLimitedCoverage,
    };
  }

  return {
    available: true,
    difference,
    status: "aligned",
    headline: "Strategic direction and execution appear relatively aligned.",
    explanation:
      "Your responses do not indicate a wide gap between strategic clarity and delivery capability. Continue balancing investment discipline with measurable adoption.",
    hasLimitedCoverage,
  };
}

/**
 * Pure deterministic scoring engine for Stralynn AI Readiness Compass.
 * Never mutates input responses and maintains full floating-point precision internally.
 */
export function calculateAssessmentResults(responses: AssessmentResponses): AssessmentResults {
  const totalQuestions = SCORED_QUESTIONS.length;
  let knownQuestionCount = 0;

  const dimensions: DimensionResult[] = ASSESSMENT_DIMENSIONS.map((dim) => {
    const questions = SCORED_QUESTIONS.filter((q) => q.dimensionId === dim.id);
    let scoreSum = 0;
    let knownCount = 0;

    for (const q of questions) {
      const value = responses[q.id];
      if (value === 0 || value === 1 || value === 2 || value === 3) {
        scoreSum += value;
        knownCount += 1;
        knownQuestionCount += 1;
      }
    }

    const totalCount = questions.length;
    const coverageStatus: DimensionCoverageStatus =
      knownCount === 0 ? "unassessed" : knownCount < totalCount ? "limited" : "full";
    const score = knownCount > 0 ? (scoreSum / (3 * knownCount)) * 100 : null;

    return {
      id: dim.id,
      label: dim.label,
      shortLabel: dim.shortLabel,
      weight: dim.weight,
      knownCount,
      totalCount,
      coverageStatus,
      score,
    };
  });

  const dimensionMap = dimensions.reduce(
    (acc, dim) => {
      acc[dim.id] = dim;
      return acc;
    },
    {} as Record<DimensionId, DimensionResult>,
  );

  const assessedDimensions = dimensions.filter((d) => d.score !== null);
  const unassessedDimensions = dimensions.filter((d) => d.score === null);
  const limitedCoverageDimensions = dimensions.filter((d) => d.coverageStatus === "limited");

  const hasMinimumCoverage =
    knownQuestionCount >= ASSESSMENT_THRESHOLDS.minKnownQuestions &&
    dimensions.every((d) => d.knownCount >= ASSESSMENT_THRESHOLDS.minKnownPerDimension);

  let overallScore: number | null = null;
  let stage: MaturityStageDefinition | null = null;
  let archetype: ArchetypeResult | null = null;

  if (hasMinimumCoverage && assessedDimensions.length > 0) {
    const weightSum = assessedDimensions.reduce((sum, d) => sum + d.weight, 0);
    const weightedSum = assessedDimensions.reduce((sum, d) => sum + d.score! * d.weight, 0);
    overallScore = weightSum > 0 ? weightedSum / weightSum : null;

    if (overallScore !== null) {
      stage = getMaturityStage(overallScore);
      archetype = evaluateArchetype(overallScore, dimensionMap, assessedDimensions);
    }
  }

  const sortedDesc = [...assessedDimensions].sort((a, b) => b.score! - a.score!);
  const sortedAsc = [...assessedDimensions].sort((a, b) => a.score! - b.score!);

  const strongestDimensions = sortedDesc.slice(0, 2);
  const priorityGapDimensions = sortedAsc.slice(0, 3);

  return {
    totalQuestions,
    knownQuestionCount,
    unknownQuestionCount: totalQuestions - knownQuestionCount,
    hasMinimumCoverage,
    overallScore,
    stage,
    archetype,
    dimensions,
    dimensionMap,
    strongestDimensions,
    priorityGapDimensions,
    unassessedDimensions,
    limitedCoverageDimensions,
    criticalConsiderations: evaluateCriticalConsiderations(dimensionMap),
    ambitionExecutionGap: evaluateAmbitionExecutionGap(
      dimensionMap.strategy,
      dimensionMap.execution,
    ),
  };
}

/**
 * Computes a hypothetical weighted score using the identical formula and weights
 * without mutating original assessment results.
 */
export function calculateSimulatedOverallScore(
  baseResults: AssessmentResults,
  simulatedScores: Partial<Record<DimensionId, number>>,
): number | null {
  if (!baseResults.hasMinimumCoverage) {
    return null;
  }

  const weightSum = baseResults.dimensions.reduce((sum, d) => sum + d.weight, 0);
  if (weightSum <= 0) {
    return null;
  }

  const weightedSum = baseResults.dimensions.reduce((sum, d) => {
    const value = simulatedScores[d.id] ?? d.score ?? 0;
    const clamped = Math.max(0, Math.min(100, value));
    return sum + clamped * d.weight;
  }, 0);

  return weightedSum / weightSum;
}
