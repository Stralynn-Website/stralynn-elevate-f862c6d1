import { createFileRoute } from "@tanstack/react-router";
import { AssessmentExperience } from "../components/assessment/AssessmentExperience";
import { ASSESSMENT_NAME } from "../data/ai-readiness-assessment";

const CANONICAL_URL = "https://www.stralynn.com/ai-readiness-assessment";
const PAGE_TITLE = "AI Readiness Assessment | Stralynn";
const PAGE_DESCRIPTION =
  "Evaluate your enterprise AI readiness across strategy, data, technology, execution, governance, and people. Discover personalized transformation priorities with Stralynn.";

function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${CANONICAL_URL}#webpage`,
        url: CANONICAL_URL,
        name: `${PAGE_TITLE} — ${ASSESSMENT_NAME}`,
        description: PAGE_DESCRIPTION,
        isPartOf: {
          "@type": "WebSite",
          url: "https://www.stralynn.com",
          name: "Stralynn",
        },
        publisher: {
          "@type": "Organization",
          name: "Stralynn Consulting Services, Inc.",
          url: "https://www.stralynn.com",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.stralynn.com/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "AI Readiness Assessment",
            item: CANONICAL_URL,
          },
        ],
      },
    ],
  };
}

export const Route = createFileRoute("/ai-readiness-assessment")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: CANONICAL_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: CANONICAL_URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(buildStructuredData()),
      },
    ],
  }),
  component: AIReadinessAssessmentPage,
});

function AIReadinessAssessmentPage() {
  return <AssessmentExperience entrySource="assessment_page" />;
}
