export const ASSESSMENT_ID = "stralynn-ai-readiness-compass";
export const ASSESSMENT_VERSION = "1.0";
export const ASSESSMENT_NAME = "Stralynn AI Readiness Compass";
export const ASSESSMENT_ROUTE = "/ai-readiness-assessment";
export const ASSESSMENT_CONTACT_TOPIC = "ai-readiness-assessment";

export type DimensionId =
  "strategy" | "data" | "technology" | "execution" | "governance" | "people";

export type RolePerspectiveId =
  | "board-ceo"
  | "cio-cto-tech"
  | "business-ops"
  | "investor-pe"
  | "public-sector"
  | "other"
  | "prefer-not-to-say";

export type BusinessObjectiveId =
  | "revenue-innovation"
  | "efficiency-productivity"
  | "risk-governance"
  | "customer-citizen"
  | "tech-modernization"
  | "exploring";

export type MaturityStageId = "discover" | "establish" | "accelerate" | "orchestrate";

export type ArchetypeId =
  | "governance-gap"
  | "data-constrained"
  | "visionary"
  | "fragmented-innovator"
  | "adoption-constrained"
  | "coordinated-transformer"
  | "foundation-builder"
  | "emerging-profile";

/**
 * Valid stored response for a scored question.
 * Numerical 0–3 reflect increasing maturity internally and are never shown in the UI.
 * "unknown" represents "Not sure / Insufficient visibility" and is excluded from denominators.
 */
export type ScoredResponseValue = 0 | 1 | 2 | 3 | "unknown";

export type AssessmentResponses = Partial<Record<string, ScoredResponseValue>>;

export interface DimensionDefinition {
  id: DimensionId;
  label: string;
  shortLabel: string;
  /** Proposed internal design weight (sums to 100 across all 6 dimensions). */
  weight: number;
  summary: string;
  relatedServiceRoute: string;
  relatedServiceLabel: string;
}

export interface ContextOption<T extends string> {
  id: T;
  label: string;
}

export interface ScoredQuestionOption {
  value: 0 | 1 | 2 | 3;
  label: string;
}

export interface ScoredQuestionDefinition {
  id: string;
  number: number;
  dimensionId: DimensionId;
  chapter: string;
  prompt: string;
  guidance?: string;
  options: [ScoredQuestionOption, ScoredQuestionOption, ScoredQuestionOption, ScoredQuestionOption];
}

export interface MaturityStageDefinition {
  id: MaturityStageId;
  label: string;
  minInclusive: number;
  maxExclusive?: number;
  description: string;
}

export interface ArchetypeDefinition {
  id: ArchetypeId;
  label: string;
  summary: string;
}

/**
 * Proposed internal thresholds stored centrally for straightforward revision
 * following CEO review and usability feedback.
 */
export const ASSESSMENT_THRESHOLDS = {
  minKnownQuestions: 9,
  minKnownPerDimension: 1,
  governanceCriticalBelow: 50,
  dataCriticalBelow: 35,
  technologyCriticalBelow: 35,
  ambitionExecutionGapPoints: 20,
  archetype: {
    governanceLowBelow: 50,
    establishedAtLeast: 65,
    dataLowBelow: 50,
    strategyHighAtLeast: 65,
    techHighAtLeast: 65,
    gapAtLeast: 25,
    coordinatedOverallAtLeast: 65,
    coordinatedMaxSpreadAtMost: 25,
    foundationOverallBelow: 50,
  },
  recommendationRanges: {
    lowBelow: 50,
    midBelow: 75,
  },
} as const;

export const UNKNOWN_OPTION_LABEL = "Not sure / Insufficient visibility";

export const ASSESSMENT_DIMENSIONS: readonly DimensionDefinition[] = [
  {
    id: "strategy",
    label: "Strategic Direction",
    shortLabel: "Strategy",
    weight: 20,
    summary:
      "Executive sponsorship, business priorities, investment alignment, and strategic accountability.",
    relatedServiceRoute: "/services/board-leadership-advisory",
    relatedServiceLabel: "Board & Leadership Advisory",
  },
  {
    id: "data",
    label: "Data Intelligence",
    shortLabel: "Data",
    weight: 20,
    summary: "Data ownership, quality, accessibility, integration, lineage, and reliability.",
    relatedServiceRoute: "/services/enterprise-implementations",
    relatedServiceLabel: "Enterprise Platform Implementations",
  },
  {
    id: "technology",
    label: "Technology Foundation",
    shortLabel: "Technology",
    weight: 15,
    summary:
      "Enterprise architecture, deployment readiness, integration, scalability, and resilience.",
    relatedServiceRoute: "/services/ai-digital-transformation",
    relatedServiceLabel: "AI & Digital Transformation",
  },
  {
    id: "execution",
    label: "Execution & Value",
    shortLabel: "Execution",
    weight: 20,
    summary:
      "Pilot-to-production capability, workflow transformation, adoption measurement, and business value realization.",
    relatedServiceRoute: "/services/ai-digital-transformation",
    relatedServiceLabel: "AI & Digital Transformation",
  },
  {
    id: "governance",
    label: "Governance & Trust",
    shortLabel: "Governance",
    weight: 15,
    summary:
      "Risk management, human accountability, oversight, AI inventory, and responsible deployment.",
    relatedServiceRoute: "/services/board-leadership-advisory",
    relatedServiceLabel: "Board & Leadership Advisory",
  },
  {
    id: "people",
    label: "People & Adaptability",
    shortLabel: "People",
    weight: 10,
    summary:
      "Workforce enablement, organizational change, leadership alignment, and continuous learning.",
    relatedServiceRoute: "/services/bpo-transformation",
    relatedServiceLabel: "BPO Transformation",
  },
] as const;

export const DIMENSION_BY_ID: Record<DimensionId, DimensionDefinition> =
  ASSESSMENT_DIMENSIONS.reduce(
    (acc, dim) => {
      acc[dim.id] = dim;
      return acc;
    },
    {} as Record<DimensionId, DimensionDefinition>,
  );

export const ROLE_CONTEXT_OPTIONS: readonly ContextOption<RolePerspectiveId>[] = [
  { id: "board-ceo", label: "Board director or CEO" },
  { id: "cio-cto-tech", label: "CIO, CTO, or technology leader" },
  { id: "business-ops", label: "Business or operations leader" },
  { id: "investor-pe", label: "Investor or private equity leader" },
  { id: "public-sector", label: "Public sector leader" },
  { id: "other", label: "Other professional" },
  { id: "prefer-not-to-say", label: "Prefer not to say" },
] as const;

export const OBJECTIVE_CONTEXT_OPTIONS: readonly ContextOption<BusinessObjectiveId>[] = [
  { id: "revenue-innovation", label: "Revenue growth and innovation" },
  { id: "efficiency-productivity", label: "Operational efficiency and productivity" },
  { id: "risk-governance", label: "Risk reduction and stronger governance" },
  { id: "customer-citizen", label: "Better customer or citizen experiences" },
  { id: "tech-modernization", label: "Enterprise technology modernization" },
  { id: "exploring", label: "Exploring where to begin" },
] as const;

export const SCORED_QUESTIONS: readonly ScoredQuestionDefinition[] = [
  {
    id: "q1",
    number: 1,
    dimensionId: "strategy",
    chapter: "Chapter 1 of 6",
    prompt: "Your board approves a significant AI investment tomorrow. What happens next?",
    guidance:
      "Select what best reflects current organizational reality, not a desired future state.",
    options: [
      { value: 0, label: "We would first need to determine where AI could help our organization." },
      { value: 1, label: "Individual departments would propose their own AI projects." },
      {
        value: 2,
        label: "Leadership would prioritize opportunities against defined business objectives.",
      },
      {
        value: 3,
        label:
          "We would activate an established roadmap with accountable owners, investment criteria, and measurable targets.",
      },
    ],
  },
  {
    id: "q2",
    number: 2,
    dimensionId: "strategy",
    chapter: "Chapter 1 of 6",
    prompt:
      "Three departments propose competing AI initiatives. How does leadership decide which receives funding?",
    options: [
      {
        value: 0,
        label:
          "Decisions would largely depend on individual executive preferences or available budgets.",
      },
      {
        value: 1,
        label:
          "Teams would present business cases, but evaluation criteria vary across departments.",
      },
      {
        value: 2,
        label:
          "Leadership uses shared criteria to evaluate business value, feasibility, and strategic alignment.",
      },
      {
        value: 3,
        label:
          "We manage AI investments as an enterprise portfolio, reviewing value, dependencies, risk, and realized outcomes.",
      },
    ],
  },
  {
    id: "q3",
    number: 3,
    dimensionId: "data",
    chapter: "Chapter 2 of 6",
    prompt:
      "An AI system produces two conflicting answers using your internal data. Can your team determine which is trustworthy?",
    options: [
      { value: 0, label: "We would struggle to identify the original data sources." },
      { value: 1, label: "Teams would manually investigate across different systems." },
      { value: 2, label: "Most critical data has documented ownership and quality controls." },
      {
        value: 3,
        label:
          "We can trace data lineage, validate quality, and resolve discrepancies systematically.",
      },
    ],
  },
  {
    id: "q4",
    number: 4,
    dimensionId: "data",
    chapter: "Chapter 2 of 6",
    prompt:
      "A critical AI use case requires data from five disconnected enterprise systems. How reliably can your organization assemble it?",
    options: [
      {
        value: 0,
        label: "Data would need to be collected manually, and its completeness would be uncertain.",
      },
      {
        value: 1,
        label: "Specialists could assemble the data through one-off integrations or extracts.",
      },
      {
        value: 2,
        label:
          "Established integration capabilities support most critical data requirements, although gaps remain.",
      },
      {
        value: 3,
        label:
          "Governed, reusable data services provide authorized access to reliable information across relevant systems.",
      },
    ],
  },
  {
    id: "q5",
    number: 5,
    dimensionId: "technology",
    chapter: "Chapter 3 of 6",
    prompt:
      "A successful AI pilot needs to serve thousands of employees next month. What stands in its way?",
    options: [
      { value: 0, label: "Our infrastructure and integration limitations are largely unknown." },
      { value: 1, label: "We would need substantial manual integration and new infrastructure." },
      {
        value: 2,
        label: "We have reusable platforms, but some scaling and deployment challenges remain.",
      },
      {
        value: 3,
        label:
          "Our architecture supports controlled deployment, monitoring, secure access, and scalable integration.",
      },
    ],
  },
  {
    id: "q6",
    number: 6,
    dimensionId: "technology",
    chapter: "Chapter 3 of 6",
    prompt:
      "Your AI provider unexpectedly changes its pricing, model capabilities, or availability. How resilient is your architecture?",
    options: [
      {
        value: 0,
        label:
          "Our organization would have limited alternatives and little understanding of the dependencies.",
      },
      {
        value: 1,
        label: "Teams could identify alternatives, but switching would require significant rework.",
      },
      {
        value: 2,
        label:
          "Important dependencies are documented, with contingency plans for critical workloads.",
      },
      {
        value: 3,
        label:
          "We use appropriate architectural flexibility, evaluation processes, and contingency mechanisms to manage provider-related risks.",
      },
    ],
  },
  {
    id: "q7",
    number: 7,
    dimensionId: "execution",
    chapter: "Chapter 4 of 6",
    prompt:
      "An AI pilot saves employees two hours each week. How does leadership determine its actual business value?",
    options: [
      { value: 0, label: "We celebrate the pilot's success without formal measurement." },
      { value: 1, label: "We estimate potential savings based on employee feedback." },
      {
        value: 2,
        label: "We compare results against defined operational baselines and adoption measures.",
      },
      {
        value: 3,
        label:
          "We evaluate realized outcomes, adoption, implementation costs, and opportunities to redirect capacity toward business priorities.",
      },
    ],
  },
  {
    id: "q8",
    number: 8,
    dimensionId: "execution",
    chapter: "Chapter 4 of 6",
    prompt:
      "An AI agent successfully automates a task. Can your organization redesign the surrounding workflow to capture the full benefit?",
    options: [
      { value: 0, label: "We would leave the existing workflow largely unchanged." },
      { value: 1, label: "Individual teams might adjust their processes independently." },
      {
        value: 2,
        label:
          "Process owners evaluate upstream and downstream changes before expanding automation.",
      },
      {
        value: 3,
        label:
          "Cross-functional teams redesign workflows, responsibilities, controls, and performance measures around the intended business outcome.",
      },
    ],
  },
  {
    id: "q9",
    number: 9,
    dimensionId: "governance",
    chapter: "Chapter 5 of 6",
    prompt:
      "An autonomous AI agent recommends an action with significant financial consequences. Who is accountable?",
    options: [
      { value: 0, label: "Accountability would likely be determined after an incident." },
      { value: 1, label: "The technology team would investigate and decide how to respond." },
      { value: 2, label: "Defined owners and approval processes exist for sensitive actions." },
      {
        value: 3,
        label:
          "Risk-based controls, human approvals, monitoring, escalation, and accountability are established before deployment.",
      },
    ],
  },
  {
    id: "q10",
    number: 10,
    dimensionId: "governance",
    chapter: "Chapter 5 of 6",
    prompt:
      "A new AI regulation or internal risk requirement affects your operations. Can you identify which AI systems need review?",
    options: [
      { value: 0, label: "We do not have a reliable view of AI systems currently in use." },
      { value: 1, label: "Individual departments maintain partial records of their AI tools." },
      {
        value: 2,
        label:
          "We maintain an inventory of important AI systems and review relevant risk requirements.",
      },
      {
        value: 3,
        label:
          "Our governance processes support system inventory, risk classification, documentation, and coordinated reassessment when requirements change.",
      },
    ],
  },
  {
    id: "q11",
    number: 11,
    dimensionId: "people",
    chapter: "Chapter 6 of 6",
    prompt:
      "Employees begin using AI tools faster than leadership can establish policies. How does the organization respond?",
    options: [
      { value: 0, label: "We have little visibility into employee AI usage." },
      { value: 1, label: "We restrict usage while leadership determines appropriate policies." },
      {
        value: 2,
        label: "We provide approved tools, practical guidelines, and targeted training.",
      },
      {
        value: 3,
        label:
          "We combine approved enablement, governance, employee feedback, and continuous workforce development.",
      },
    ],
  },
  {
    id: "q12",
    number: 12,
    dimensionId: "people",
    chapter: "Chapter 6 of 6",
    prompt:
      "AI changes the responsibilities of an entire department. How prepared are managers and employees to adapt?",
    options: [
      {
        value: 0,
        label: "Changes would be communicated after implementation decisions are made.",
      },
      {
        value: 1,
        label: "Managers would organize training and support as new requirements emerge.",
      },
      {
        value: 2,
        label:
          "Change plans, role-specific training, and leadership communication accompany major initiatives.",
      },
      {
        value: 3,
        label:
          "Workforce planning, employee engagement, capability development, and adoption measurement are integrated into transformation programs.",
      },
    ],
  },
] as const;

export const MATURITY_STAGES: readonly MaturityStageDefinition[] = [
  {
    id: "discover",
    label: "Discover",
    minInclusive: 0,
    maxExclusive: 25,
    description: "Build the foundational capabilities needed for responsible AI adoption.",
  },
  {
    id: "establish",
    label: "Establish",
    minInclusive: 25,
    maxExclusive: 50,
    description: "Turn fragmented capabilities into a coordinated enterprise foundation.",
  },
  {
    id: "accelerate",
    label: "Accelerate",
    minInclusive: 50,
    maxExclusive: 75,
    description: "Move from established capabilities toward scalable business value.",
  },
  {
    id: "orchestrate",
    label: "Orchestrate",
    minInclusive: 75,
    description:
      "Strengthen continuous improvement, enterprise oversight, and sustainable AI value.",
  },
] as const;

export const ARCHETYPE_DEFINITIONS: Record<ArchetypeId, ArchetypeDefinition> = {
  "governance-gap": {
    id: "governance-gap",
    label: "The Governance-Gap Enterprise",
    summary:
      "Technology or execution capabilities appear ahead of formal governance, accountability, and oversight controls.",
  },
  "data-constrained": {
    id: "data-constrained",
    label: "The Data-Constrained Enterprise",
    summary:
      "Data ownership, quality, or integration constraints represent one of the primary bottlenecks to reliable AI value.",
  },
  visionary: {
    id: "visionary",
    label: "The Visionary Enterprise",
    summary:
      "Strategic intent and executive direction are stronger than current workflow transformation and value realization.",
  },
  "fragmented-innovator": {
    id: "fragmented-innovator",
    label: "The Fragmented Innovator",
    summary:
      "Technical capability appears to outpace unified enterprise strategy, prioritization, and portfolio alignment.",
  },
  "adoption-constrained": {
    id: "adoption-constrained",
    label: "The Adoption-Constrained Enterprise",
    summary:
      "Technology readiness exceeds workforce enablement, change support, and organizational adaptability.",
  },
  "coordinated-transformer": {
    id: "coordinated-transformer",
    label: "The Coordinated Transformer",
    summary:
      "Capabilities appear relatively balanced across assessed dimensions without a single dominant structural gap.",
  },
  "foundation-builder": {
    id: "foundation-builder",
    label: "The Foundation Builder",
    summary:
      "Broad foundational capabilities across strategy, data, technology, execution, governance, and people require coordinated reinforcement.",
  },
  "emerging-profile": {
    id: "emerging-profile",
    label: "Emerging Readiness Profile",
    summary:
      "Your responses reflect a mixed readiness pattern across dimensions without fitting a single specialized archetype.",
  },
};

export const AI_ASSESSMENT_DISCLAIMERS = {
  landing:
    "This self-assessment provides indicative strategic guidance. It is not an independent audit, validated industry benchmark, regulatory certification, or guarantee of business outcomes.",
  privacy:
    "Your assessment responses remain within your browser unless you explicitly choose to share information through a business inquiry.",
  simulator:
    "This simulation illustrates how changes in dimension scores affect the assessment formula. It does not predict business performance, financial returns, or transformation outcomes.",
  roadmap:
    "Suggested 90-day planning horizon based on your self-assessed responses. It does not promise that enterprise transformation can be completed in 90 days.",
} as const;

export const INVITATION_CONFIG = {
  minActiveEngagementMs: 30_000,
  minScrollRatio: 0.4,
  sessionShownKey: "stralynn_ai_compass_invitation_shown",
  sessionDismissedKey: "stralynn_ai_compass_invitation_dismissed",
  sessionAssessmentEngagedKey: "stralynn_ai_compass_session_engaged",
  eligibleExactPaths: new Set([
    "/",
    "/services/ai-digital-transformation",
    "/services/board-leadership-advisory",
  ]),
  eligiblePathPrefixes: ["/industries/"],
  excludedPathPrefixes: [
    "/ai-readiness-assessment",
    "/contact",
    "/careers",
    "/privacy-notice",
    "/admin",
  ],
} as const;
