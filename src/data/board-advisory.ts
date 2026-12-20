import type { LucideIcon } from "lucide-react";
import {
  BrainCircuit,
  Building2,
  Compass,
  Cpu,
  Landmark,
  ShieldAlert,
  TrendingUp,
  Users,
  Briefcase,
} from "lucide-react";

export const ADVISORY_ROUTE = "/services/board-leadership-advisory" as const;
export const ADVISORY_CONTACT_TOPIC = "board-leadership-advisory" as const;

export interface AdvisoryCapability {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
  focusAreas: string[];
  disclaimer?: string;
}

export interface AdvisoryAudience {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface AdvisoryApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface AdvisoryFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface SpeakingHighlight {
  event: string;
  date: string;
  location: string;
  summary: string;
}

export const ADVISORY_CAPABILITIES: AdvisoryCapability[] = [
  {
    id: "board-governance",
    icon: Landmark,
    title: "Board Advisory & Corporate Governance",
    description:
      "Support board directors and committees in evaluating enterprise technology strategy, emerging risks, and transformation priorities. Strengthen oversight through clearer alignment between strategic investments, governance responsibilities, and organizational objectives.",
    focusAreas: [
      "Board-level technology and AI oversight",
      "Strategic risk evaluation",
      "Governance and accountability frameworks",
      "Technology investment oversight",
      "Board and management alignment",
    ],
  },
  {
    id: "ceo-executive",
    icon: Compass,
    title: "CEO & Executive Advisory",
    description:
      "Provide strategic perspectives to CEOs and executive leadership teams navigating growth, business transformation, and organizational change. Connect enterprise ambition with practical priorities and informed leadership decisions.",
    focusAreas: [
      "Enterprise strategy and transformation",
      "Executive decision-making",
      "Organizational alignment",
      "Business and technology integration",
      "Sustainable value creation",
    ],
  },
  {
    id: "cio-technology",
    icon: Cpu,
    title: "CIO & Technology Leadership Advisory",
    description:
      "Help technology leaders shape modernization strategies that support business objectives, operational resilience, and long-term enterprise competitiveness.",
    focusAreas: [
      "Enterprise technology strategy",
      "Digital modernization roadmaps",
      "Technology investment prioritization",
      "IT operating models",
      "Enterprise architecture and platform strategy",
      "Technology leadership and transformation governance",
    ],
  },
  {
    id: "ai-strategy-governance",
    icon: BrainCircuit,
    title: "AI Strategy & Responsible Governance",
    description:
      "Help boards and executive teams evaluate the opportunities and risks associated with artificial intelligence. Establish a leadership perspective that connects AI adoption with organizational readiness, responsible governance, and business value.",
    focusAreas: [
      "Enterprise AI strategy",
      "AI readiness and investment prioritization",
      "Responsible AI governance",
      "Agentic AI opportunities and oversight",
      "Human accountability and decision-making",
      "AI value measurement",
    ],
  },
  {
    id: "cybersecurity-risk",
    icon: ShieldAlert,
    title: "Cybersecurity & Enterprise Risk Advisory",
    description:
      "Translate complex cybersecurity and technology risks into actionable leadership priorities. Support executive teams in evaluating resilience, governance responsibilities, and the business implications of emerging threats.",
    focusAreas: [
      "Board-level cybersecurity oversight",
      "Enterprise technology risk",
      "Cyber resilience strategy",
      "AI-related security considerations",
      "Risk reporting and executive communication",
    ],
    disclaimer:
      "Advisory guidance supports leadership oversight and risk prioritization; it does not constitute legal advice, regulatory certification, or a guarantee of cybersecurity protection.",
  },
  {
    id: "transformation-value-creation",
    icon: TrendingUp,
    title: "Transformation & Value Creation Advisory",
    description:
      "Support leaders in shaping transformation initiatives that connect technology investment with enterprise value. Bring strategic perspective to modernization, operating model evolution, and complex organizational transitions.",
    focusAreas: [
      "Enterprise transformation strategy",
      "M&A technology considerations",
      "Post-acquisition transformation priorities",
      "Operational modernization",
      "Technology-enabled value creation",
      "Transformation performance measurement",
    ],
  },
];

export const ADVISORY_AUDIENCES: AdvisoryAudience[] = [
  {
    icon: Landmark,
    title: "Boards & Corporate Directors",
    description:
      "Strategic oversight, technology governance, AI accountability, and emerging enterprise risks.",
  },
  {
    icon: Users,
    title: "CEOs & Executive Leadership Teams",
    description:
      "Business transformation, leadership alignment, strategic investment, and organizational growth.",
  },
  {
    icon: Cpu,
    title: "CIOs, CTOs & Technology Leaders",
    description:
      "Technology modernization, enterprise architecture, innovation strategy, and operational resilience.",
  },
  {
    icon: Briefcase,
    title: "Private Equity & Portfolio Leadership",
    description:
      "Technology-enabled value creation, transformation priorities, and M&A-related technology considerations.",
  },
  {
    icon: Building2,
    title: "Public Sector Leadership",
    description:
      "Digital modernization, responsible innovation, technology governance, and mission-oriented transformation.",
  },
];

export const ADVISOR_BIO_PARAGRAPHS = [
  "Alpna J. Doshi brings decades of global executive experience to the intersection of corporate governance, business strategy, and enterprise technology.",
  "As Founder, CEO, and Board Chairwoman of Stralynn, she combines strategic leadership with an understanding of the operational realities of complex enterprise transformations.",
  "Her professional background includes serving as Global Chief Information Officer at Royal Philips, Chief Digital Officer at Riverbed Technology, Chief Information Officer at Reliance Communications, Chief Executive Officer at Reliance Tech Services, and Operating Partner at Thoma Bravo.",
  "A former board director of Mimecast and an NACD Directorship Certified leader, Alpna brings perspectives informed by corporate governance, global technology leadership, and private equity operations.",
  "Her advisory approach connects board-level priorities with executive decision-making, technology strategy, and transformation execution.",
  "Through her published work and professional speaking engagements, she explores the leadership, governance, and cybersecurity challenges emerging in the age of artificial intelligence.",
];

export const ADVISOR_CREDENTIALS = [
  "Former Global CIO — Royal Philips",
  "Former Operating Partner — Thoma Bravo",
  "Former Board Director — Mimecast",
  "Former Chief Digital Officer — Riverbed Technology",
  "Former CIO — Reliance Communications",
  "Former CEO — Reliance Tech Services",
  "NACD Directorship Certified (NACD.DC)",
];

/**
 * Proposed advisory engagement sequence (not labeled as STRABASE methodology).
 */
export const ADVISORY_ENGAGEMENT_APPROACH: AdvisoryApproachStep[] = [
  {
    number: "01",
    title: "Understand the Context",
    description:
      "Explore organizational objectives, leadership priorities, current capabilities, and the decisions requiring strategic guidance.",
  },
  {
    number: "02",
    title: "Evaluate Opportunities & Risks",
    description:
      "Examine relevant technology, governance, business, and transformation considerations to identify opportunities and potential challenges.",
  },
  {
    number: "03",
    title: "Establish Strategic Direction",
    description:
      "Develop actionable recommendations, clarify priorities, and align leadership decisions with organizational objectives.",
  },
  {
    number: "04",
    title: "Support Accountable Progress",
    description:
      "Where included in the engagement scope, support leadership alignment, progress reviews, and evaluation of transformation priorities.",
  },
];

/**
 * Proposed engagement formats subject to CEO approval prior to commercial publication.
 */
export const ADVISORY_ENGAGEMENT_FORMATS = [
  "Board advisory sessions",
  "CEO and executive strategic advisory",
  "CIO and technology leadership advisory",
  "Board and executive workshops",
  "Transformation advisory",
  "Ongoing strategic advisory relationships",
];

/**
 * Verified historical speaking engagements and recent executive program participation
 * sourced from the existing repository (`src/routes/alpna.tsx` and `src/data/events.ts`).
 */
export const ADVISORY_SPEAKING_HIGHLIGHTS: SpeakingHighlight[] = [
  {
    event: "Google Cloud Next 2019",
    date: "Apr 9, 2019",
    location: "California, US",
    summary:
      "Main keynote stage presentation on cloud, AI, and machine learning in global healthcare transformation.",
  },
  {
    event: "CIODAY 2018",
    date: "Nov 27, 2018",
    location: "Amsterdam, Netherlands",
    summary:
      "Featured remarks on leading enterprise digital transformation and reframing IT as a strategic business partner.",
  },
  {
    event: "NASSCOM India Leadership Forum 2017",
    date: "Feb 15, 2017",
    location: "Mumbai, India",
    summary:
      "Featured panel discussion on digital transformation, predictive analytics, and scalable innovation models.",
  },
  {
    event: "NACD Nashville Executive Program",
    date: "Nov 3, 2026",
    location: "Virtual",
    summary:
      "Executive panel examining board composition, AI governance, cybersecurity oversight, and technology criticality.",
  },
];

export const ADVISORY_FAQS: AdvisoryFaqItem[] = [
  {
    id: "who-designed-for",
    question: "Who are these advisory services designed for?",
    answer:
      "Stralynn's advisory services are designed for board directors, CEOs, CIOs, senior executives, investors, and organizational leaders seeking strategic guidance on technology, governance, and enterprise transformation.",
  },
  {
    id: "ai-governance-advisory",
    question: "Can organizations engage Stralynn for AI governance advisory?",
    answer:
      "Yes. Advisory discussions can address AI strategy, organizational readiness, governance priorities, risk considerations, and leadership accountability.",
  },
  {
    id: "advisory-vs-implementation",
    question: "How does advisory differ from technology implementation?",
    answer:
      "Advisory focuses on strategic direction, informed decision-making, and leadership alignment. Technology implementation focuses on designing and delivering the systems and capabilities required to execute those decisions.",
  },
  {
    id: "support-existing-leadership",
    question: "Can advisory engagements support an existing technology leadership team?",
    answer:
      "Yes. Advisory support can complement existing executive and technology leadership teams by providing additional strategic perspectives and helping clarify transformation priorities.",
  },
  {
    id: "request-conversation-alpna",
    question: "Can we request an advisory conversation with Alpna J. Doshi?",
    answer:
      "Organizations can submit an advisory inquiry outlining their priorities and requirements. Engagement scope, advisor participation, and availability are discussed during the initial conversation.",
  },
  {
    id: "how-to-begin",
    question: "How do we begin?",
    answer:
      "Submit an advisory inquiry describing your organization's priorities and the leadership or technology decisions you are navigating. Stralynn will follow up to discuss the appropriate next steps.",
  },
];
