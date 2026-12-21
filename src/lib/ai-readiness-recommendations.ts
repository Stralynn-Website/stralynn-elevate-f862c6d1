import {
  ASSESSMENT_THRESHOLDS,
  DIMENSION_BY_ID,
  type BusinessObjectiveId,
  type DimensionId,
  type RolePerspectiveId,
} from "../data/ai-readiness-assessment";
import type { AssessmentResults, DimensionResult } from "./ai-readiness-scoring";

export interface RecommendationItem {
  dimensionId: DimensionId;
  dimensionLabel: string;
  tier: "foundational" | "developing" | "optimization" | "information-gap";
  title: string;
  rationale: string;
  actions: string[];
  relatedServiceRoute: string;
  relatedServiceLabel: string;
}

export interface RoadmapPhase {
  window: string;
  title: string;
  focus: string;
  actions: string[];
}

export interface RelevantServiceSuggestion {
  route: string;
  label: string;
  description: string;
}

interface DimensionTemplate {
  low: { title: string; rationale: string; actions: string[] };
  high: { title: string; rationale: string; actions: string[] };
  unassessed: { title: string; rationale: string; actions: string[] };
  roadmap: {
    d30: string;
    d60: string;
    d90: string;
    d30High: string;
    d60High: string;
    d90High: string;
  };
}

const TEMPLATES: Record<DimensionId, DimensionTemplate> = {
  strategy: {
    low: {
      title: "Clarify enterprise AI priorities and ownership",
      rationale:
        "Clear executive sponsorship and shared evaluation criteria help prevent fragmented AI initiatives.",
      actions: [
        "Establish executive sponsorship across business and technology leadership.",
        "Define priority business outcomes before funding standalone AI pilots.",
        "Identify accountable executive owners for candidate initiatives.",
        "Create shared AI investment criteria weighing value, feasibility, and risk.",
      ],
    },
    high: {
      title: "Strengthen AI portfolio discipline and realized value review",
      rationale:
        "With strategic direction established, ongoing value validation keeps the portfolio aligned to evolving priorities.",
      actions: [
        "Review cross-initiative portfolio dependencies and sequencing.",
        "Evaluate realized business value against original investment assumptions.",
        "Refine strategic prioritization as market and operating conditions shift.",
      ],
    },
    unassessed: {
      title: "Confirm visibility into AI strategy and funding criteria",
      rationale:
        "Limited visibility makes it difficult to evaluate strategic alignment across departments.",
      actions: [
        "Meet with executive sponsors to document active AI priorities and decision owners.",
        "Verify whether shared criteria govern competing AI funding requests.",
      ],
    },
    roadmap: {
      d30: "Confirm executive sponsors, priority business outcomes, and decision owners for AI investments.",
      d60: "Establish shared evaluation criteria and consolidate competing proposals into a prioritized shortlist.",
      d90: "Review shortlist readiness, resource needs, and accountability before committing to broader investment.",
      d30High:
        "Audit current portfolio dependencies and verify alignment with annual strategic priorities.",
      d60High:
        "Rebalance investments based on verified outcomes, risk profile, and operating constraints.",
      d90High:
        "Present an updated portfolio value review and next-quarter prioritization to leadership.",
    },
  },
  data: {
    low: {
      title: "Establish reliable data foundations for priority use cases",
      rationale:
        "AI systems depend on trustworthy, accessible, and properly owned enterprise records.",
      actions: [
        "Identify critical data sources supporting priority business workflows.",
        "Establish clear data ownership and stewardship responsibilities.",
        "Evaluate data quality, completeness, and cross-system integration gaps.",
      ],
    },
    high: {
      title: "Advance data lineage and reusable information services",
      rationale:
        "Mature data practices benefit from automated quality monitoring and governed reuse across platforms.",
      actions: [
        "Strengthen end-to-end data lineage and discrepancy resolution workflows.",
        "Expand continuous quality monitoring across critical enterprise datasets.",
        "Mature governed, reusable data services to reduce point-to-point integration.",
      ],
    },
    unassessed: {
      title: "Assess visibility into data ownership and integration readiness",
      rationale:
        "Data reliability cannot be assumed without confirming source ownership and cross-system access.",
      actions: [
        "Inventory core systems and confirm who owns data quality for priority workflows.",
        "Document key integration bottlenecks affecting cross-functional reporting or AI pilots.",
      ],
    },
    roadmap: {
      d30: "Identify authoritative data sources and owners for the highest-priority business use cases.",
      d60: "Assess data quality, lineage, and integration gaps across disconnected enterprise systems.",
      d90: "Validate targeted remediation steps and authorized data-access controls for a controlled pilot.",
      d30High:
        "Review data lineage coverage and unresolved discrepancy trends across key AI inputs.",
      d60High: "Expand automated quality checks and standardize reusable data interfaces.",
      d90High:
        "Validate monitoring effectiveness and prioritize next-phase data service consolidation.",
    },
  },
  technology: {
    low: {
      title: "Strengthen architecture and controlled deployment readiness",
      rationale:
        "Scaling AI safely requires predictable integration, security, and operational resilience.",
      actions: [
        "Evaluate existing enterprise architecture and integration constraints.",
        "Document security, access-control, and operational monitoring requirements.",
        "Establish controlled deployment criteria before moving pilots into broad use.",
      ],
    },
    high: {
      title: "Optimize scalability, monitoring, and architectural resilience",
      rationale:
        "Established platforms benefit from disciplined dependency tracking and ongoing operational validation.",
      actions: [
        "Refine operational monitoring, latency, and cost tracking across production workloads.",
        "Review critical model and provider dependencies alongside contingency options.",
        "Stress-test scaling patterns before expanding high-volume enterprise adoption.",
      ],
    },
    unassessed: {
      title: "Verify infrastructure and deployment readiness",
      rationale:
        "Additional architectural clarity is needed before estimating scaling risk or provider dependencies.",
      actions: [
        "Consult architecture leaders to map current AI hosting, integration, and security controls.",
        "Document key third-party provider dependencies and fallback options.",
      ],
    },
    roadmap: {
      d30: "Baseline current architecture, integration constraints, and third-party AI dependencies.",
      d60: "Define controlled deployment standards covering access, monitoring, and fallback plans.",
      d90: "Validate readiness against realistic workload volumes before expanding production access.",
      d30High:
        "Review production telemetry, unit operating costs, and provider contingency coverage.",
      d60High: "Run targeted resilience and model-change evaluation checks on critical workloads.",
      d90High: "Update architectural guardrails and multi-year scalability assumptions.",
    },
  },
  execution: {
    low: {
      title: "Connect pilots to measurable baselines and workflows",
      rationale:
        "Measurable business value requires defined baselines and surrounding workflow redesign.",
      actions: [
        "Define measurable pilot objectives and success indicators upfront.",
        "Establish operational baselines before evaluating time savings or productivity claims.",
        "Identify workflow owners responsible for upstream and downstream adjustments.",
      ],
    },
    high: {
      title: "Scale realized outcomes through disciplined workflow redesign",
      rationale:
        "Sustained impact depends on tracking full operating costs and redirecting capacity effectively.",
      actions: [
        "Evaluate realized business outcomes net of implementation and operating costs.",
        "Redesign cross-functional workflows around intended end-to-end outcomes.",
        "Standardize repeatable pilot-to-production handover criteria.",
      ],
    },
    unassessed: {
      title: "Clarify how AI outcomes and workflow impact are measured",
      rationale:
        "Visibility into measurement practices is needed to separate promising pilots from verified results.",
      actions: [
        "Confirm which operational baselines and adoption metrics exist for active pilots.",
        "Identify process owners accountable for workflow changes after task automation.",
      ],
    },
    roadmap: {
      d30: "Select priority workflows, assign process owners, and establish current-state baselines.",
      d60: "Map upstream and downstream workflow changes and define realistic adoption measures.",
      d90: "Evaluate pilot results against baselines, operating costs, and capacity reallocation plans.",
      d30High: "Audit active AI initiatives to verify net value after run-rate operating expenses.",
      d60High: "Standardize cross-functional workflow redesign playbooks for scaling teams.",
      d90High:
        "Refine pilot-to-production gates and report verified adoption outcomes to leadership.",
    },
  },
  governance: {
    low: {
      title: "Establish AI inventory, accountability, and risk-based oversight",
      rationale: "Appropriate oversight should precede high-impact or autonomous AI deployments.",
      actions: [
        "Establish an inventory of AI systems and tools in active use.",
        "Assign accountable business and risk owners for high-impact workflows.",
        "Define risk-based human oversight, approval gates, and escalation paths.",
      ],
    },
    high: {
      title: "Validate governance effectiveness and ongoing reassessment",
      rationale:
        "Mature oversight requires continuous review as AI capabilities and regulatory expectations evolve.",
      actions: [
        "Review the effectiveness of existing controls, approvals, and escalation drills.",
        "Strengthen monitoring for model drift, unauthorized actions, and policy changes.",
        "Coordinate periodic risk reclassification as requirements evolve.",
      ],
    },
    unassessed: {
      title: "Gather visibility into AI governance and accountability",
      rationale:
        "Governance maturity should be verified before expanding autonomous or high-consequence use cases.",
      actions: [
        "Confirm whether an enterprise inventory tracks AI systems and vendor tools.",
        "Verify approval authority and escalation responsibilities for sensitive automated actions.",
      ],
    },
    roadmap: {
      d30: "Compile an initial inventory of active AI tools and assign accountable review owners.",
      d60: "Establish risk-based approval boundaries, human oversight, and escalation mechanisms.",
      d90: "Review governance readiness before authorizing expanded high-impact or autonomous deployments.",
      d30High:
        "Assess inventory completeness and test escalation readiness for material AI scenarios.",
      d60High:
        "Update risk classifications and monitoring thresholds for evolving regulatory guidance.",
      d90High:
        "Deliver a concise oversight review to executive leadership or the relevant board committee.",
    },
  },
  people: {
    low: {
      title: "Build workforce enablement and structured change support",
      rationale:
        "Adoption and safe usage improve when employees have approved tools, clarity, and training.",
      actions: [
        "Identify priority workforce capability gaps across affected teams.",
        "Provide approved AI tools alongside practical usage guidelines.",
        "Develop role-specific training and assign visible change leadership.",
      ],
    },
    high: {
      title: "Embed continuous learning and adoption review into transformation",
      rationale:
        "Sustained capability depends on reinforcing feedback loops and evolving role alignment.",
      actions: [
        "Strengthen continuous learning paths tied to redesigned job responsibilities.",
        "Evaluate adoption outcomes and gather structured employee feedback.",
        "Refine workforce planning alongside evolving operating models.",
      ],
    },
    unassessed: {
      title: "Assess visibility into employee AI usage and change readiness",
      rationale:
        "Understanding informal tool usage and team readiness helps avoid hidden risks and slow adoption.",
      actions: [
        "Check whether leaders have visibility into current employee AI tool usage.",
        "Confirm what training and communication support accompany workflow changes.",
      ],
    },
    roadmap: {
      d30: "Gain visibility into current employee AI usage and identify priority capability gaps.",
      d60: "Publish practical usage guidelines, approved tool guidance, and role-specific training plans.",
      d90: "Collect early feedback, measure adoption progress, and refine manager enablement support.",
      d30High:
        "Review adoption trends, skill evolution, and feedback from recently transformed teams.",
      d60High: "Expand peer learning and verification-skill development for critical roles.",
      d90High: "Align ongoing workforce planning with the next phase of workflow transformation.",
    },
  },
};

const ROLE_FRAMING: Record<RolePerspectiveId, string> = {
  "board-ceo":
    "Framed for boardroom oversight, enterprise accountability, and strategic investment discipline.",
  "cio-cto-tech":
    "Framed for enterprise architecture, platform scalability, operational reliability, and delivery governance.",
  "business-ops":
    "Framed for operational workflow impact, measurable adoption, and day-to-day execution readiness.",
  "investor-pe":
    "Framed for portfolio visibility, repeatable execution discipline, and risk-aware value creation.",
  "public-sector":
    "Framed for accountable modernization, citizen-service reliability, and responsible oversight.",
  other: "Framed around practical cross-functional readiness priorities.",
  "prefer-not-to-say": "Framed around practical enterprise-wide readiness priorities.",
};

const OBJECTIVE_FRAMING: Record<BusinessObjectiveId, string> = {
  "revenue-innovation": "Connects priorities to scalable revenue and innovation opportunities.",
  "efficiency-productivity":
    "Emphasizes workflow redesign and realized capacity rather than unverified time savings.",
  "risk-governance": "Highlights accountability, visibility, and proportional risk oversight.",
  "customer-citizen":
    "Focuses on reliable data and service execution supporting customer or citizen experiences.",
  "tech-modernization":
    "Aligns recommendations with platform integration, resilience, and modernization sequencing.",
  exploring: "Focuses on establishing clarity and practical foundations before broad commitment.",
};

export function getContextFramingNote(
  role?: RolePerspectiveId,
  objective?: BusinessObjectiveId,
): string | null {
  const parts: string[] = [];
  if (role && ROLE_FRAMING[role]) parts.push(ROLE_FRAMING[role]);
  if (objective && OBJECTIVE_FRAMING[objective]) parts.push(OBJECTIVE_FRAMING[objective]);
  return parts.length > 0 ? parts.join(" ") : null;
}

function buildRecommendation(dim: DimensionResult): RecommendationItem {
  const def = DIMENSION_BY_ID[dim.id];
  const tpl = TEMPLATES[dim.id];
  const lowBelow = ASSESSMENT_THRESHOLDS.recommendationRanges.lowBelow;
  const midBelow = ASSESSMENT_THRESHOLDS.recommendationRanges.midBelow;

  if (dim.score === null) {
    return {
      dimensionId: dim.id,
      dimensionLabel: dim.label,
      tier: "information-gap",
      title: tpl.unassessed.title,
      rationale: tpl.unassessed.rationale,
      actions: tpl.unassessed.actions,
      relatedServiceRoute: def.relatedServiceRoute,
      relatedServiceLabel: def.relatedServiceLabel,
    };
  }

  if (dim.score < lowBelow) {
    return {
      dimensionId: dim.id,
      dimensionLabel: dim.label,
      tier: "foundational",
      title: tpl.low.title,
      rationale: tpl.low.rationale,
      actions: tpl.low.actions,
      relatedServiceRoute: def.relatedServiceRoute,
      relatedServiceLabel: def.relatedServiceLabel,
    };
  }

  if (dim.score < midBelow) {
    return {
      dimensionId: dim.id,
      dimensionLabel: dim.label,
      tier: "developing",
      title: tpl.low.title,
      rationale: tpl.low.rationale,
      actions: tpl.low.actions.slice(0, 3),
      relatedServiceRoute: def.relatedServiceRoute,
      relatedServiceLabel: def.relatedServiceLabel,
    };
  }

  return {
    dimensionId: dim.id,
    dimensionLabel: dim.label,
    tier: "optimization",
    title: tpl.high.title,
    rationale: tpl.high.rationale,
    actions: tpl.high.actions,
    relatedServiceRoute: def.relatedServiceRoute,
    relatedServiceLabel: def.relatedServiceLabel,
  };
}

export function generateRecommendations(results: AssessmentResults): RecommendationItem[] {
  // Partial coverage: surface information-gathering items for unassessed dimensions first
  if (!results.hasMinimumCoverage) {
    const targets: DimensionResult[] = [
      ...results.unassessedDimensions,
      ...results.dimensions.filter(
        (d) => d.score !== null && d.score < ASSESSMENT_THRESHOLDS.recommendationRanges.lowBelow,
      ),
    ];
    const selected = targets.length > 0 ? targets.slice(0, 3) : results.dimensions.slice(0, 3);
    return selected.map(buildRecommendation);
  }

  const assessed = results.dimensions.filter((d) => d.score !== null);
  const allMature = assessed.every(
    (d) => d.score! >= ASSESSMENT_THRESHOLDS.recommendationRanges.midBelow,
  );

  // If all dimensions are mature, recommend optimization and ongoing validation (no manufactured weaknesses)
  if (allMature) {
    const sorted = [...assessed].sort((a, b) => a.score! - b.score!);
    return sorted.slice(0, 2).map(buildRecommendation);
  }

  // Otherwise prioritize up to 3 lowest-scoring dimensions, keeping critical governance gap visible
  const sortedAsc = [...assessed].sort((a, b) => a.score! - b.score!);
  const picked: DimensionResult[] = [];
  const governance = results.dimensionMap.governance;

  if (
    governance.score !== null &&
    governance.score < ASSESSMENT_THRESHOLDS.governanceCriticalBelow
  ) {
    picked.push(governance);
  }

  for (const dim of sortedAsc) {
    if (picked.length >= 3) break;
    if (!picked.some((p) => p.id === dim.id)) {
      picked.push(dim);
    }
  }

  return picked.map(buildRecommendation);
}

export function generateRoadmap(
  results: AssessmentResults,
  recommendations: RecommendationItem[],
): RoadmapPhase[] {
  if (!results.hasMinimumCoverage) {
    return [
      {
        window: "Days 1–30",
        title: "Establish Clarity",
        focus: "Close key visibility gaps across unassessed dimensions.",
        actions: [
          "Identify stakeholders who can clarify unknown areas in strategy, data, technology, execution, governance, or people.",
          "Catalog active AI tools, pilots, and funding requests currently underway.",
          "Align on the primary business objective driving AI exploration.",
        ],
      },
      {
        window: "Days 31–60",
        title: "Build the Foundation",
        focus: "Complete your internal readiness picture with factual evidence.",
        actions: [
          "Review data ownership, integration readiness, and risk-oversight responsibilities.",
          "Retake the Stralynn AI Readiness Compass once key internal visibility gaps are addressed.",
        ],
      },
      {
        window: "Days 61–90",
        title: "Validate and Advance",
        focus: "Prioritize scoped next steps backed by validated internal readiness.",
        actions: [
          "Confirm accountable owners and baseline measures before launching larger initiatives.",
          "Define a controlled governance and execution scope for priority opportunities.",
        ],
      },
    ];
  }

  const allMature = recommendations.every((r) => r.tier === "optimization");
  const focusIds = recommendations.map((r) => r.dimensionId);

  const d30 = focusIds.map((id) => {
    const dim = results.dimensionMap[id];
    const tpl = TEMPLATES[id].roadmap;
    return dim.score !== null && dim.score >= ASSESSMENT_THRESHOLDS.recommendationRanges.midBelow
      ? tpl.d30High
      : tpl.d30;
  });

  const d60 = focusIds.map((id) => {
    const dim = results.dimensionMap[id];
    const tpl = TEMPLATES[id].roadmap;
    return dim.score !== null && dim.score >= ASSESSMENT_THRESHOLDS.recommendationRanges.midBelow
      ? tpl.d60High
      : tpl.d60;
  });

  const d90 = focusIds.map((id) => {
    const dim = results.dimensionMap[id];
    const tpl = TEMPLATES[id].roadmap;
    return dim.score !== null && dim.score >= ASSESSMENT_THRESHOLDS.recommendationRanges.midBelow
      ? tpl.d90High
      : tpl.d90;
  });

  return [
    {
      window: "Days 1–30",
      title: "Establish Clarity",
      focus: allMature
        ? "Validate portfolio optimization, resilience, and oversight signals."
        : "Identify priorities, accountable owners, information gaps, and relevant business objectives.",
      actions: d30,
    },
    {
      window: "Days 31–60",
      title: "Build the Foundation",
      focus: allMature
        ? "Strengthen continuous monitoring, governance reassessment, and reusable capabilities."
        : "Address selected capability gaps and establish necessary controls, processes, or technical foundations.",
      actions: d60,
    },
    {
      window: "Days 61–90",
      title: "Validate and Advance",
      focus: allMature
        ? "Review realized outcomes and refine next-quarter strategic priorities."
        : "Evaluate progress, establish measurement, and identify appropriate controlled next steps.",
      actions: d90,
    },
  ];
}

export function getRelevantServices(
  results: AssessmentResults,
  role?: RolePerspectiveId,
  objective?: BusinessObjectiveId,
): RelevantServiceSuggestion[] {
  const pool: RelevantServiceSuggestion[] = [];
  const addUnique = (item: RelevantServiceSuggestion) => {
    if (!pool.some((p) => p.route === item.route)) {
      pool.push(item);
    }
  };

  if (
    role === "board-ceo" ||
    objective === "risk-governance" ||
    (results.dimensionMap.governance.score !== null &&
      results.dimensionMap.governance.score < 50) ||
    (results.dimensionMap.strategy.score !== null && results.dimensionMap.strategy.score < 50)
  ) {
    addUnique({
      route: "/services/board-leadership-advisory",
      label: "Board & Leadership Advisory",
      description:
        "Executive and board-level guidance on AI governance, technology investment priorities, and enterprise risk oversight.",
    });
  }

  addUnique({
    route: "/services/ai-digital-transformation",
    label: "AI & Digital Transformation",
    description:
      "Assessment-to-execution support for workflow automation, agentic AI deployment, and enterprise platform integration.",
  });

  if (role === "investor-pe" || objective === "tech-modernization") {
    addUnique({
      route: "/services/ma-advisory",
      label: "M&A Advisory",
      description:
        "Technology due diligence, carve-out separation, and post-close platform consolidation aligned to value creation.",
    });
  }

  if (results.dimensionMap.data.score !== null && results.dimensionMap.data.score < 55) {
    addUnique({
      route: "/services/enterprise-implementations",
      label: "Enterprise Platform Implementations",
      description:
        "Salesforce, NetSuite, and Certinia architecture, data migration, and cross-system integration foundations.",
    });
  }

  if (
    objective === "efficiency-productivity" ||
    (results.dimensionMap.people.score !== null && results.dimensionMap.people.score < 55)
  ) {
    addUnique({
      route: "/services/bpo-transformation",
      label: "BPO Transformation",
      description:
        "Operating model redesign, workflow modernization, and human-in-the-loop automation for outsourced processes.",
    });
  }

  return pool.slice(0, 3);
}
