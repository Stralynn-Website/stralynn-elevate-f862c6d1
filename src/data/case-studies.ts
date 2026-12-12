export type CaseStudyCategory =
  "Technology" | "Healthcare" | "Private Equity" | "Financial Services";

export interface CaseStudyStat {
  value: string;
  label: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  category: CaseStudyCategory;
  title: string;
  clientDescriptor: string;
  cardDescription: string;
  image: string;
  stats: CaseStudyStat[];
  challenge: {
    overview: string;
    points: string[];
  };
  approach: {
    overview: string;
    points: string[];
  };
  implementation: {
    overview: string;
    points: string[];
  };
  outcomes: {
    overview: string;
    points: string[];
  };
  technologies: string[];
  keyTakeaways: string[];
}

export const CASE_STUDY_CATEGORIES: CaseStudyCategory[] = [
  "Technology",
  "Healthcare",
  "Private Equity",
  "Financial Services",
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "scm-automation-sap-managed-services",
    slug: "scm-automation-sap-managed-services",
    category: "Technology",
    title: "SCM Automation & SAP Managed Services for a Leading Telecommunications Provider",
    clientDescriptor: "Leading Telecommunications Provider",
    cardDescription:
      "Transitioned the entire SAP landscape in under 5 months across multiple global vendors, automating recurring tickets and supply chain workflows to deliver year-over-year cost reduction.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "< 5 Mo", label: "Full SAP landscape transition across multiple vendors" },
      { value: "100+", label: "Business and IT solution projects delivered" },
      { value: "Day 1", label: "SLAs met from transition completion" },
      { value: "YoY", label: "Consistent cost reduction and ticket automation" },
    ],
    challenge: {
      overview:
        "The client—a leading telecommunications provider operating complex multi-channel communications across nationwide retail and digital channels—faced operational bottlenecks caused by manual execution, high ticket volumes, and fragmented vendor management.",
      points: [
        "Extensive manual scripts and recurring operational tickets creating continuous bottlenecks in core business operations.",
        "A fragmented multi-vendor landscape across multiple global locations and time zones with lack of centralized accountability.",
        "Need for Root Cause Analysis (RCA) and focused service improvements to elevate internal business and customer satisfaction.",
        "Strict requirement to maintain stringent SLAs and supply chain business continuity without operational disruption during vendor handover.",
      ],
    },
    approach: {
      overview:
        "Stralynn designed a tool-based transition framework and an integrated global delivery model that transferred operations smoothly while instituting continuous delivery from Day 1.",
      points: [
        "Executed an end-to-end transition of the entire SAP landscape in less than 5 months, transitioning from multiple vendors and diverse global locations in parallel.",
        "Mobilized coordinated onsite and offshore delivery teams simultaneously to ensure uninterrupted business continuity.",
        "Introduced Agile and DevOps methodologies to establish a continuous delivery pipeline for ongoing digital and SAP enhancements.",
        "Rolled out an ITIL-based operational excellence framework and structured demand management process while the transition was actively in progress.",
      ],
    },
    implementation: {
      overview:
        "Stralynn assumed operational ownership across the client's enterprise SAP supply chain and digital integration architecture.",
      points: [
        "Automated manual operational scripts and scheduled batch jobs into reliable, unattended execution routines.",
        "Engineered automation workflows for recurring support tickets, resolving repetitive issues at root-cause level.",
        "Managed comprehensive SAP services covering SAP ECC 6 Basis, SCM, APO, eWM, FI, CO, SD, MM, OTC, P2P, and BI/BO.",
        "Integrated digital technologies directly with core SAP backbones to execute immediate enhancements to the supply chain roadmap from Day 1.",
        "Implemented landscape optimization, business and technical archiving, and continuous testing regimes across multi-channel environments.",
      ],
    },
    outcomes: {
      overview:
        "The engagement established a high-performing managed services ecosystem that reduced operating costs, elevated system performance, and improved customer satisfaction.",
      points: [
        "Transitioned the entire SAP landscape in under 5 months across multiple incumbent vendors and locations.",
        "Achieved 100% SLA compliance from Day 1 of transition completion.",
        "Delivered 100+ business and IT solution projects through continuous Agile releases.",
        "Realized sustainable Year-over-Year (YoY) operational cost reductions.",
        "Significantly increased customer and partner satisfaction through automated ticket resolution and systemic RCA.",
        "Transformed the client's supply chain roadmap starting from Day 1 of engagement.",
      ],
    },
    technologies: [
      "SAP SCM",
      "SAP ECC 6",
      "SAP APO & eWM",
      "SAP FI/CO & MM/SD",
      "DevOps & CI/CD",
      "ITIL Automation",
    ],
    keyTakeaways: [
      "Tool-based transition methodologies allow enterprise organizations to consolidate multi-vendor SAP environments in under five months without business interruption.",
      "Coupling managed support with Agile and DevOps continuous delivery transforms standard operations into an ongoing driver of digital innovation.",
    ],
  },
  {
    id: "managed-services-it-infrastructure",
    slug: "managed-services-it-infrastructure",
    category: "Healthcare",
    title: "Managed Services for IT Infrastructure for a Leading Healthcare Organization",
    clientDescriptor: "Leading European Health Technology Firm",
    cardDescription:
      "Centralized global IT infrastructure and 24x7 application support for a healthcare technology leader, cutting downtime by 50% and sustaining 99% customer satisfaction.",
    image:
      "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "50%", label: "Reduction in system downtime globally" },
      { value: "99%", label: "Customer satisfaction rating achieved" },
      { value: "24x7", label: "Dedicated offshore Service Desk operations" },
      { value: "100%", label: "Support ownership of global network & telecom" },
    ],
    challenge: {
      overview:
        "A leading European health technology organization operating across global markets faced elevated outage risks and escalating operating expenses due to a fragmented, non-centralized IT infrastructure.",
      points: [
        "Complex global IT infrastructure distributed across international facilities lacking a centrally managed operational architecture.",
        "High operational and support costs driven by fragmented local support models and lack of global economies of scale.",
        "Absence of an integrated application support model across core enterprise healthcare and business applications.",
        "Lack of centralized real-time monitoring to detect, track, and mitigate global network and application outages.",
      ],
    },
    approach: {
      overview:
        "Stralynn established a centralized, ITIL-driven managed services delivery engine backed by a dedicated 24x7 offshore service desk center of excellence.",
      points: [
        "Deployed a dedicated 24x7 offshore Service Desk Center to centrally manage and support the client's global IT infrastructure and applications.",
        "Implemented a process-efficiency-driven ITIL framework to standardize incident, problem, change, and escalation management.",
        "Architected and deployed an automated global monitoring system to proactively track, alert, and resolve network outages worldwide.",
        "Assumed full operational ownership of global network and telecommunications services.",
      ],
    },
    implementation: {
      overview:
        "Stralynn consolidated infrastructure management and enterprise application operations under unified governance and continuous monitoring.",
      points: [
        "Centralized 24x7 multi-tier service desk operations handling global incident logging, triage, and resolution.",
        "Integrated monitoring tools across global network backbones, data centers, and enterprise SAP application layers.",
        "Standardized ITIL service workflows, creating clear service-level agreements and rapid escalation paths across international divisions.",
        "Instituted proactive problem management and infrastructure hygiene routines to eliminate chronic incident triggers.",
      ],
    },
    outcomes: {
      overview:
        "The centralized managed services model delivered dramatic improvements in operational stability, cost efficiency, and end-user satisfaction.",
      points: [
        "Achieved a 50% reduction in system downtime across global operations.",
        "Sustained a 99% customer satisfaction rate from end users and clinical/corporate stakeholders.",
        "Assumed 100% support ownership of global network and telecom services with zero handover gaps.",
        "Delivered substantial, measurable reductions in ongoing IT infrastructure operational costs.",
      ],
    },
    technologies: [
      "Global IT Infrastructure",
      "Enterprise SAP Support",
      "ITIL Framework",
      "Network & Telecom Monitoring",
      "24x7 Service Desk",
    ],
    keyTakeaways: [
      "Consolidating global IT infrastructure under an ITIL-aligned 24x7 service desk model eliminates regional silos and cuts downtime by half.",
      "In mission-critical health technology environments, proactive global monitoring is essential for maintaining compliance, uptime, and high stakeholder trust.",
    ],
  },
  {
    id: "business-process-transformation",
    slug: "business-process-transformation",
    category: "Financial Services",
    title: "Business Process Transformation for a Leading Mortgage Technology Provider",
    clientDescriptor: "Leading Mortgage Technology Provider",
    cardDescription:
      "Modernized end-to-end Lead-to-Cash and automated ASC 606 revenue recognition across 12 disparate enterprise systems with monthly Agile releases.",
    image:
      "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "12", label: "Monthly Agile releases delivered" },
      { value: "12 Systems", label: "Disparate applications unified into Quote-to-Cash" },
      { value: "ASC 606", label: "Automated revenue recognition replacing manual spreadsheets" },
      { value: "Faster", label: "Month-end & quarter-end financial closing cycle times" },
    ],
    challenge: {
      overview:
        "A leading mortgage technology provider experienced rapid business growth that outpaced its core enterprise processes and application landscape, leading to operational friction and reporting delays.",
      points: [
        "Processes were not flexible or scalable, inhibiting corporate expansion, product innovation, and partner integration.",
        "Lack of integrated processes and systems across the Lead-to-Cash lifecycle; approximately 12 systems required significant maintenance.",
        "Severe reporting constraints, including reliance on manual spreadsheets to perform ASC 606 allocations and recognize revenue.",
        "Data fragmentation with 3 separate sources of billing data and approximately 40 billing process variants.",
        "Persistent difficulties in delivering accurate, timely customer and financial reporting.",
      ],
    },
    approach: {
      overview:
        "Stralynn was engaged to direct the multi-partner transformation program, establishing unified governance, architectural standards, and predictable Agile delivery.",
      points: [
        "Defined an overarching program framework and operating model to support multi-vendor collaboration and clear accountability.",
        "Developed a governance structure enabling continuous stakeholder alignment and expedited executive decision-making.",
        "Enforced rigorous controls to streamline governance, escalation management, and cross-functional dependency tracking.",
        "Structured execution across a 12-month program cadence anchored by monthly Agile software releases.",
      ],
    },
    implementation: {
      overview:
        "The program harmonized front-office CRM, quoting, contract management, and back-office ERP platforms into a unified architecture.",
      points: [
        "Standardized Lead & Account Management and Opportunity Workflows using Salesforce CRM.",
        "Automated Product, Pricing, and Quoting workflows through Salesforce CPQ and Conga.",
        "Integrated contract lifecycle management (CLM) and digital signatures via DocuSign.",
        "Unified billing, revenue recognition, and financial accounting within Oracle NetSuite.",
        "Deployed Talend data pipelines to orchestrate automated data flows across 12 connected systems, eliminating manual data re-entry.",
      ],
    },
    outcomes: {
      overview:
        "The transformation delivered an automated, audit-ready Quote-to-Cash foundation that accelerated financial closes and improved partner experience.",
      points: [
        "Established a scalable, enterprise-wide Quote-to-Cash process ready for ongoing growth.",
        "Substantially reduced month-end and quarter-end financial closing cycle times.",
        "Streamlined and automated the ASC 606 revenue recognition process, eliminating error-prone manual spreadsheets.",
        "Maintained strict execution discipline with 12 consecutive monthly Agile releases delivered on schedule.",
        "Measurably elevated customer and partner experience across quoting, contracting, and invoicing.",
      ],
    },
    technologies: [
      "Salesforce CRM & CPQ",
      "Oracle NetSuite",
      "Talend Data Integration",
      "Conga",
      "DocuSign",
      "Workday",
    ],
    keyTakeaways: [
      "Scaling financial technology providers require an integrated Quote-to-Cash backbone that bridges front-office sales with compliant back-office revenue recognition.",
      "Establishing clear multi-vendor governance and monthly Agile releases ensures complex enterprise transformations deliver continuous value without stalling.",
    ],
  },
  {
    id: "lead-to-cash-reseller-portal-transformation",
    slug: "lead-to-cash-reseller-portal-transformation",
    category: "Technology",
    title:
      "Lead-to-Cash & Reseller Portal Transformation for a Leading Process Automation Software Company",
    clientDescriptor: "Leading Process Automation Software Company",
    cardDescription:
      "Unified post-M&A Lead-to-Cash operations and automated partner onboarding across Salesforce and NetSuite, cutting operational costs by $9M annually.",
    image:
      "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "$9M", label: "Yearly OpEx Saved" },
      { value: "95%", label: "Record Reduction (40,000 → 2,000)" },
      { value: "18", label: "Monthly Agile Releases" },
    ],
    challenge: {
      overview:
        "Multiple mergers and acquisitions left the enterprise process automation software organization with disparate systems, heavy manual touchpoints across Sales and Lead-to-Cash (L2C), and costly operational workarounds. Simultaneously, its reseller program suffered from manual partner enrollment, inaccurate revenue mapping, and fragmented renewal pipeline and contract management.",
      points: [
        "Disparate post-M&A enterprise systems creating heavy manual touchpoints across Sales and Lead-to-Cash (L2C) operations.",
        "Costly operational workarounds and data duplication across 40,000 unstandardized records.",
        "Manual partner enrollment workflows and inaccurate revenue mapping across the reseller channel.",
        "Fragmented renewal pipeline tracking and contract management across partner agreements.",
      ],
    },
    approach: {
      overview:
        "Conducted a comprehensive business process gap analysis alongside a data analysis and transformation review. Designed a hybrid Agile/Waterfall solution architecture backed by cross-functional PMO and steering committee governance while aligning partner engagement to support a streamlined go-to-market (GTM) strategy.",
      points: [
        "Performed end-to-end business process gap analysis paired with structured data analysis and transformation planning.",
        "Established cross-functional PMO governance, executive steering oversight, and a structured reset plan to recover from stalled prior-vendor implementations.",
        "Architected a hybrid Agile/Waterfall solution framework balancing enterprise governance with iterative delivery speed.",
        "Aligned partner engagement processes directly with a streamlined direct and channel go-to-market (GTM) strategy.",
      ],
    },
    implementation: {
      overview:
        "Delivered across 18 monthly Agile releases integrating a single instance of Salesforce (Sales Cloud, Service Cloud, and CPQ) with Oracle NetSuite (Order Management, Billing, and Revenue Recognition), Dell Boomi, and Oracle Hyperion. Standardized core L2C workflows—covering renewals, e-commerce, licensing, entitlement, and RMA/cancellations—while launching an enhanced Reseller Portal.",
      points: [
        "Executed 18 consecutive monthly Agile releases uniting Salesforce CRM & CPQ, Oracle NetSuite, Dell Boomi, and Oracle Hyperion.",
        "Standardized end-to-end Lead-to-Cash workflows across renewals, e-commerce, licensing, entitlement, and cancellations, eliminating manual workarounds.",
        "Consolidated 40,000 legacy records down to 2,000 unified enterprise records, achieving a 95% record reduction.",
        "Launched an enhanced Reseller Portal with automated partner onboarding, self-service enablement resources, and structured renewal management.",
      ],
    },
    outcomes: {
      overview:
        "The unified L2C architecture and automated reseller portal delivered immediate operational cost savings, faster deal velocity, and elevated partner alignment.",
      points: [
        "$9M in yearly OpEx saved",
        "95% reduction in unique records (consolidated from 40,000 to 2,000)",
        "Drastic reduction in manual touchpoints and reduced friction across stakeholders",
        "Automated partner enrollment with faster deal cycles and a stronger partner experience",
        "Faster, timed rollout of new product and campaign updates to channel partners",
      ],
    },
    technologies: ["Salesforce", "Oracle NetSuite", "Dell Boomi", "Oracle Hyperion"],
    keyTakeaways: [
      "Post-M&A data consolidation and process standardization unlock immediate multi-million-dollar OpEx savings.",
      "Pairing internal L2C modernization with an automated reseller portal accelerates both direct and channel GTM velocity.",
    ],
  },
  {
    id: "integration-disparate-crm-systems-erp-saas",
    slug: "integration-disparate-crm-systems-erp-saas",
    category: "Technology",
    title: "Integration of Disparate CRM Systems for a Leading ERP SaaS Provider",
    clientDescriptor: "Leading ERP SaaS Provider",
    cardDescription:
      "Consolidated multiple CRM platforms into a unified Salesforce Sales Cloud and CPQ foundation built for 10x growth, lifting CSAT by 50%.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "50%", label: "CSAT Improvement" },
      { value: "10x", label: "Growth Readiness" },
      { value: "7", label: "Monthly Agile Releases" },
    ],
    challenge: {
      overview:
        "Operating across multiple disconnected CRM systems left the enterprise ERP SaaS provider without a single source of truth, driving up operational costs and constraining its ability to scale for 10x future growth.",
      points: [
        "Multiple disconnected CRM platforms preventing a unified, enterprise-wide single source of truth.",
        "Elevated operational costs resulting from redundant systems, manual reconciliation, and siloed workflows.",
        "Architectural constraints limiting sales velocity and readiness to scale for 10x future growth.",
      ],
    },
    approach: {
      overview:
        "Architected a unified CRM strategy centered on Salesforce Sales Cloud as a revenue growth catalyst and Salesforce CPQ for quoting automation and accuracy, combined with Lean methodology to streamline the channel Partner Portal.",
      points: [
        "Designed a consolidated CRM architecture positioning Salesforce Sales Cloud as the primary revenue growth catalyst.",
        "Embedded Salesforce CPQ to standardize pricing, automate quoting, and ensure commercial accuracy.",
        "Applied Lean methodology to eliminate friction and streamline workflows across the channel Partner Portal.",
      ],
    },
    implementation: {
      overview:
        "Executed across 7 monthly Agile releases integrating Salesforce (Sales Cloud and CPQ), Oracle NetSuite, and FinancialForce. Established a single source of truth across sales and channel operations while modernizing partner go-to-market workflows.",
      points: [
        "Delivered across 7 consecutive monthly Agile releases integrating Salesforce Sales Cloud, Salesforce CPQ, Oracle NetSuite, and FinancialForce.",
        "Established a unified single source of truth connecting direct sales, channel operations, and back-office finance.",
        "Modernized Partner Portal go-to-market workflows using Lean principles to accelerate channel execution.",
      ],
    },
    outcomes: {
      overview:
        "The consolidated CRM and CPQ foundation elevated customer satisfaction, accelerated revenue cycles, and established scalable architecture for rapid growth.",
      points: [
        "50% improvement in Customer Satisfaction (CSAT)",
        "Significant improvement in sales cycle velocity",
        "Measurable reduction in operational costs",
        "Scalable CRM architecture engineered to support 10x future growth",
      ],
    },
    technologies: ["Salesforce", "Salesforce CPQ", "Oracle NetSuite", "FinancialForce"],
    keyTakeaways: [
      "Consolidating fragmented CRM instances into a single source of truth directly improves both sales velocity and customer satisfaction.",
      "Embedding CPQ automation and Lean partner-portal workflows prepares enterprise SaaS teams for rapid, scalable growth.",
    ],
  },
  {
    id: "billing-operations-command-center-transformation",
    slug: "billing-operations-command-center-transformation",
    category: "Technology",
    title:
      "Billing Operations & Command Center Transformation for a Leading Communications Provider",
    clientDescriptor: "Leading Communications Provider",
    cardDescription:
      "Transforming telecommunications billing operations through continuous managed services, database modernization and automated service delivery.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "100%", label: "Ownership of support and application development" },
      { value: "100+", label: "Continuous improvement innovations delivered" },
      { value: "24x7", label: "Emergency command and control response" },
      { value: "12", label: "Monthly Agile releases executed" },
    ],
    challenge: {
      overview:
        "A leading communications provider managing high-volume recurring billing amid rapidly increasing operational demands faced slow response times for critical provisioning and billing incidents alongside high recurring costs and strict regulatory compliance requirements.",
      points: [
        "Slow response to critical provisioning and billing issues.",
        "Complex recurring billing operations spanning 30 billing cycles per month.",
        "High recurring operational costs amid rapidly increasing operational demands.",
        "Stringent service-level agreements (SLAs) and regulatory requirements.",
      ],
    },
    approach: {
      overview:
        "Stralynn established a 24x7 command and control center under a global onshore/offshore managed services model, paired with an integrated database transformation strategy.",
      points: [
        "Established a 24x7 command and control center for managed Business Support Systems (BSS) operations.",
        "Adopted a global onshore/offshore managed services model for continuous service delivery.",
        "Enhanced delivery team capabilities continuously to support future operational scale.",
        "Developed an integrated database transformation strategy across legacy applications.",
      ],
    },
    implementation: {
      overview:
        "Stralynn assumed full operational ownership of telecommunications Business Support Systems while modernizing the database landscape and automating service launches across 12 monthly Agile releases.",
      points: [
        "Managed telecommunications Business Support Systems (BSS) operations.",
        "Transformed the database landscape to consolidate multiple underlying applications.",
        "Automated go-to-market (GTM) processes for new services.",
        "Delivered operational improvements across 12 monthly Agile releases.",
      ],
    },
    outcomes: {
      overview:
        "The command-center model delivered end-to-end support accountability, continuous service innovation, and resilient around-the-clock response for critical billing operations.",
      points: [
        "100% ownership of support and application development services",
        "100+ continuous improvement innovations",
        "24x7 emergency response to critical issues",
        "Automated go-to-market processes for new services",
      ],
    },
    technologies: [
      "Amdocs",
      "Oracle",
      "Business Support Systems",
      "Database Transformation",
      "Managed Services",
    ],
    keyTakeaways: [
      "Pairing a 24x7 command and control operating model with database consolidation strengthens reliability across high-frequency billing cycles.",
      "Automating go-to-market service workflows within monthly Agile releases accelerates new product delivery while protecting SLA compliance.",
    ],
  },
  {
    id: "telecom-customer-lifetime-value-optimization",
    slug: "telecom-customer-lifetime-value-optimization",
    category: "Technology",
    title: "Customer Lifetime Value Optimization for a Leading Telecommunications Provider",
    clientDescriptor: "Leading Telecommunications Provider",
    cardDescription:
      "Optimizing subscription lifecycle management through billing modernization, master data management and integrated business processes to reduce churn and improve customer lifetime value.",
    image:
      "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "Higher CLV", label: "Improved subscriber customer lifetime value" },
      { value: "MDM", label: "Master data management across billing ecosystems" },
      { value: "Agile Promos", label: "Robust billing alignment for promotional offers" },
    ],
    challenge: {
      overview:
        "A leading telecommunications provider managing subscription lifecycle operations faced subscriber attrition and revenue leakage driven by misaligned promotional offers and disconnected downstream billing systems.",
      points: [
        "Subscriber attrition driven by price sensitivity across competitive telecom offerings.",
        "Marketing campaigns and promotional offers misaligned with downstream billing and provisioning systems.",
        "Data reconciliation issues across subscriber and billing records.",
        "Revenue leakage and write-offs caused by billing and reconciliation gaps.",
      ],
    },
    approach: {
      overview:
        "Stralynn conducted an end-to-end review of subscription lifecycle processes, introduced master data management governance, and mapped system modernization opportunities across provisioning and billing.",
      points: [
        "Conducted a comprehensive review of end-to-end business processes across marketing, provisioning, and billing.",
        "Introduced master data management (MDM) services to resolve data reconciliation gaps.",
        "Identified opportunities to modernize provisioning and billing systems for promotional agility.",
      ],
    },
    implementation: {
      overview:
        "The team modernized provisioning and billing capabilities on Amdocs software while tightly aligning promotional offer execution with downstream billing operations.",
      points: [
        "Modernized subscriber provisioning and billing capabilities.",
        "Implemented Amdocs software to unify subscription lifecycle management.",
        "Improved end-to-end alignment between marketing promotional offers and billing operations.",
      ],
    },
    outcomes: {
      overview:
        "Modernized subscription lifecycle and billing operations strengthened promotional agility, curbed churn, and protected recurring subscriber revenue.",
      points: [
        "More robust billing capabilities supporting agile promotional offers",
        "Reduced customer churn across price-sensitive subscriber segments",
        "Captured additional revenue by addressing leakage and write-offs",
        "Improved overall customer lifetime value (CLV)",
      ],
    },
    technologies: [
      "Amdocs",
      "Master Data Management",
      "Billing Systems",
      "Provisioning Systems",
      "Subscription Lifecycle Management",
    ],
    keyTakeaways: [
      "Aligning promotional marketing workflows directly with downstream provisioning and billing eliminates revenue leakage at the source.",
      "Master data management provides the clean subscriber foundation required to reduce churn and sustain customer lifetime value.",
    ],
  },
  {
    id: "data-intelligence-lead-to-cash-transformation",
    slug: "data-intelligence-lead-to-cash-transformation",
    category: "Technology",
    title: "Lead-to-Cash Transformation for a Leading Data Intelligence Provider",
    clientDescriptor: "Leading Data Intelligence Provider",
    cardDescription:
      "Consolidating enterprise finance, CRM and professional services platforms to accelerate Order-to-Cash operations and improve invoicing accuracy through automation.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "40%", label: "Reduction in Order-to-Cash time-cycle" },
      { value: "12 Days", label: "Working days saved per month in Order-to-Cash" },
      { value: "On-Time", label: "Delivered on schedule and within budget" },
    ],
    challenge: {
      overview:
        "Following prior acquisitions and carve-out transitions, a leading data intelligence provider operated across fragmented finance, CRM, and professional services platforms, creating manual bottlenecks across its Lead-to-Cash and Order-to-Cash operations.",
      points: [
        "Fragmented finance, accounting, and FP&A processes across separate operating units.",
        "Multiple disconnected Salesforce environments lacking unified commercial visibility.",
        "Disconnected professional services systems requiring alignment onto a single platform.",
        "Manual invoicing and supporting documentation workflows delaying cash collection.",
      ],
    },
    approach: {
      overview:
        "Stralynn provided program governance, CRM and finance best practices, user acceptance testing, and Agile readiness support under a fully remote, cross-functional delivery model to meet aggressive post-carve-out timelines.",
      points: [
        "Conducted comprehensive business process gap analysis across CRM, finance, and professional services.",
        "Provided CRM, finance, and accounting best practices alongside PMO and organizational change management leadership.",
        "Conducted structured user acceptance testing (UAT) on behalf of business stakeholders.",
        "Supported implementation through Agile readiness activities, targeted communications, and role-based training.",
      ],
    },
    implementation: {
      overview:
        "The program unified finance, CRM, and professional services systems across Oracle NetSuite, Salesforce, and FinancialForce while automating Order-to-Cash invoicing and contract workflows.",
      points: [
        "Consolidated finance, accounting, and FP&A processes within a single instance of Oracle NetSuite integrated with Salesforce.",
        "Consolidated multiple legacy Salesforce environments into one unified CRM instance.",
        "Aligned professional services groups around an upgraded FinancialForce environment.",
        "Improved automation and integration across Order-to-Cash invoicing and documentation workflows.",
      ],
    },
    outcomes: {
      overview:
        "The integrated Lead-to-Cash platform delivered substantial Order-to-Cash cycle acceleration, higher invoicing accuracy, and digitized contract visibility—completed on time and within budget.",
      points: [
        "40% reduction in Order-to-Cash cycle time",
        "Order-to-Cash process shortened by 12 full working days per month",
        "Improved invoicing accuracy through automation and reduced manual intervention",
        "Digitization of supporting documentation and contracts for improved visibility and retrieval",
        "Implementation and deployment completed on time and within budget",
      ],
    },
    technologies: [
      "Salesforce",
      "Oracle NetSuite",
      "FinancialForce",
      "Enterprise Process Automation",
    ],
    keyTakeaways: [
      "Unifying CRM, ERP, and professional services platforms onto an integrated backbone drives measurable reductions in monthly Order-to-Cash cycle times.",
      "Embedding UAT, PMO clarity, and Agile change management enables distributed teams to complete complex post-M&A cutovers on time and within budget.",
    ],
  },
  {
    id: "enterprise-architecture-ma-transformation",
    slug: "enterprise-architecture-ma-transformation",
    category: "Private Equity",
    title: "Enterprise Architecture Transformation Following Mergers & Acquisitions",
    clientDescriptor: "Leading SaaS Provider",
    cardDescription:
      "Defining an integrated future-state enterprise architecture following mergers and acquisitions, aligning business systems and enabling scalable growth.",
    image:
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "100%", label: "On-time and on-budget completion" },
      { value: "3 Months", label: "Future-state architecture defined & accepted" },
      { value: "Single Org", label: "Consolidated Salesforce target architecture" },
    ],
    challenge: {
      overview:
        "Following mergers and acquisitions, a leading SaaS provider operated across multiple overlapping application landscapes and needed an integrated future-state architecture aligned with its strategic growth direction.",
      points: [
        "Multiple application landscapes inherited following mergers and acquisitions.",
        "Fragmented business systems across commercial, financial, and banking operations.",
        "Need for a unified future-state architecture aligned with strategic business direction.",
      ],
    },
    approach: {
      overview:
        "Stralynn conducted a structured As-Is and To-Be architecture assessment, mapped cross-system dependencies with stakeholders, and established an executable roadmap and resource plan.",
      points: [
        "Conducted gap analysis of current-state and future-state business requirements.",
        "Analyzed the existing architecture map and inter-application dependencies.",
        "Engaged business and technology stakeholders across functional streams.",
        "Formulated a future-state architecture blueprint and obtained stakeholder acceptance.",
        "Established resource allocations and project plans for subsequent execution.",
      ],
    },
    implementation: {
      overview:
        "Within three months, Stralynn defined and gained executive acceptance for a unified target architecture spanning CRM, Lead-to-Cash, contract management, and banking integrations.",
      points: [
        "Defined an integrated target architecture spanning Oracle NetSuite Lead-to-Cash, Salesforce CRM, DocuSign contract workflows, and required banking application integrations.",
        "Established a consolidated single-Salesforce architectural blueprint.",
        "Aligned future-state system specifications with long-term growth agility objectives.",
      ],
    },
    outcomes: {
      overview:
        "The engagement delivered an accepted, enterprise-wide architectural blueprint on schedule and within budget, positioning the organization for disciplined future execution.",
      points: [
        "100% on-time and on-budget project completion",
        "Completed architecture definition within three months",
        "Formal stakeholder acceptance of the future-state architecture",
        "Improved organizational readiness and agility for future growth",
      ],
    },
    technologies: [
      "Salesforce",
      "Oracle NetSuite",
      "DocuSign",
      "Banking Application Integrations",
      "Enterprise Architecture",
    ],
    keyTakeaways: [
      "Establishing an agreed future-state architecture blueprint before launching post-M&A system merges prevents costly rework downstream.",
      "Cross-stakeholder alignment across CRM, Lead-to-Cash, and banking integrations accelerates executive buy-in within a 90-day planning window.",
    ],
  },
  {
    id: "enterprise-technology-separation-corporate-spin-off",
    slug: "enterprise-technology-separation-corporate-spin-off",
    category: "Private Equity",
    title: "Enterprise Technology Separation Following a Corporate Spin-Off",
    clientDescriptor: "Enterprise Software Provider",
    cardDescription:
      "Separating interconnected business applications and employee technology environments during a corporate spin-off while prioritizing operational continuity and independent enterprise capabilities.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "12 Months", label: "Delivered across two 6-month releases" },
      { value: "2 Releases", label: "Business application & employee service cutovers" },
      { value: "Zero Gap", label: "Operational continuity prioritized throughout separation" },
    ],
    challenge: {
      overview:
        "During a corporate spin-off, an enterprise software provider needed to disentangle shared business applications and employee technology services from its parent organization while maintaining uninterrupted daily operations.",
      points: [
        "Shared enterprise business applications operating between the parent organization and the separated business.",
        "Shared employee collaboration, identity, and IT service environments.",
        "Complex enterprise data and cross-application integration dependencies.",
        "Strict requirement to establish independent technology environments without disrupting business or employee services.",
      ],
    },
    approach: {
      overview:
        "Stralynn designed parallel separation architectures for business applications and employee services, executing data integrity checks and iterative cutovers through Agile sprints.",
      points: [
        "Designed independent enterprise technology architectures for both organizations.",
        "Identified application, infrastructure, and data dependencies across business and employee domains.",
        "Planned rigorous data integrity validation and structured migration sequences.",
        "Adopted Agile delivery through manageable, customer-involved execution sprints.",
      ],
    },
    implementation: {
      overview:
        "Delivered over 12 months in two six-month releases, the program established fully independent commercial, financial, integration, and workplace technology environments.",
      points: [
        "Separated enterprise business applications spanning Salesforce, Oracle NetSuite, Xactly, Marketo, Apttus, and Dell Boomi.",
        "Separated employee collaboration and support environments across Microsoft 365, Single Sign-On (SSO), Freshservice, Slack, and Zoom.",
        "Executed comprehensive data integrity checks and controlled migration activities across both environments.",
        "Delivered the transformation through two six-month releases over a 12-month period.",
      ],
    },
    outcomes: {
      overview:
        "The spin-off achieved clean operational and technical independence across core business applications and workplace systems without business discontinuity.",
      points: [
        "Successful separation of enterprise technology environments",
        "Successful delivery of the required systems transformation on schedule",
        "Independent business application and employee service capabilities",
      ],
    },
    technologies: [
      "Salesforce",
      "Oracle NetSuite",
      "Xactly",
      "Marketo",
      "Apttus",
      "Dell Boomi",
      "Microsoft 365",
      "Single Sign-On",
      "Freshservice",
      "Slack",
      "Zoom",
    ],
    keyTakeaways: [
      "Structuring corporate spin-off separations into phased releases for business applications and employee services protects day-to-day continuity.",
      "Rigorous dependency mapping and data integrity checks across CRM, ERP, identity, and collaboration stacks ensure clean operational independence.",
    ],
  },
  {
    id: "enterprise-collaboration-migration",
    slug: "enterprise-collaboration-migration",
    category: "Private Equity",
    title: "Enterprise Collaboration Migration Following a PE Acquisition",
    clientDescriptor: "Fast-Growing Consumer Payment Services Company",
    cardDescription:
      "Executed an on-time 3-month transition from Google Suite to Microsoft 365 following PE acquisition, deploying centralized identity and data governance.",
    image:
      "https://images.unsplash.com/photo-1554260570-9140fd3b7614?auto=format&fit=crop&w=1600&q=80",
    stats: [
      { value: "3 Months", label: "100% on-time delivery from project inception" },
      { value: "Zero Loss", label: "Seamless migration of user & organizational files" },
      { value: "100+", label: "Business and IT solution projects delivered" },
      { value: "M365", label: "Enterprise tenant, SharePoint & Teams deployed" },
    ],
    challenge: {
      overview:
        "Following acquisition by a private equity firm, a fast-growing consumer payment services company was mandated to transition its entire collaboration and IT infrastructure to Microsoft 365 on an accelerated timeline.",
      points: [
        "PE acquisition initiated the mandatory switch to Microsoft 365 to align with institutional enterprise IT policies.",
        "Incumbent Google Suite environment could not accommodate the acquiring PE firm's required data policies, security classifications, and permission controls.",
        "Complex conversion required across proprietary Google file formats into native Microsoft Office applications without data loss or downtime.",
        "Need to preserve organizational and personal files while restructuring department-level access permissions.",
      ],
    },
    approach: {
      overview:
        "Stralynn adopted a 'Data-First Approach,' architecting a centralized identity framework and engaging department stakeholders directly to ensure rapid, seamless migration.",
      points: [
        "Laid down centralized identity infrastructure for the newly subscribed Microsoft 365 enterprise tenant.",
        "Adopted a Data-First Approach that ensured seamless, lossless migration of files and user data across personal and organizational repositories.",
        "Engaged department stakeholders to map out permissions, information architecture, and collaboration requirements for each business unit.",
        "Designed custom role-based SharePoint sites and Teams collaboration channels aligned with PE governance.",
      ],
    },
    implementation: {
      overview:
        "The migration converted all user mailboxes, calendars, drives, and permissions to Microsoft 365 within an aggressive 90-day window.",
      points: [
        "Provisioned and secured the enterprise Microsoft 365 tenant with centralized single sign-on (SSO) and multi-factor authentication (MFA).",
        "Migrated and converted legacy Google Docs, Sheets, and Slides into native Microsoft 365 formats with full data fidelity.",
        "Custom-built departmental SharePoint intranet portals and Microsoft Teams channels configured with granular permission policies.",
        "Executed comprehensive user communication, change management, and role-based training to ensure seamless day-one adoption.",
      ],
    },
    outcomes: {
      overview:
        "Stralynn delivered the migration on schedule in exactly three months, establishing full compliance with PE data standards while enhancing workforce productivity.",
      points: [
        "Completed the enterprise-wide migration on time in exactly 3 months.",
        "Successfully leveraged Microsoft's enterprise office application suite across all business units.",
        "Deployed custom-built SharePoint sites and Teams channels with enterprise-grade permission governance.",
        "Demonstrated measurable increases in customer and workforce productivity.",
        "Delivered 100+ business and IT solution projects within the broader transformation roadmap.",
      ],
    },
    technologies: [
      "Microsoft 365",
      "SharePoint Online",
      "Microsoft Teams",
      "Azure Active Directory / Entra ID",
      "Data Migration Tooling",
    ],
    keyTakeaways: [
      "Private equity carve-outs and post-acquisition platform migrations require a Data-First approach that establishes identity governance before moving content.",
      "Collaborative stakeholder engagement combined with structured Agile migration sprints enables complete platform transitions within 90 days.",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((cs) => cs.slug === slug);
}
