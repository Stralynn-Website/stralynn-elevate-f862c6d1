import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { CaseStudyCategoryCarousel } from "../components/site/CaseStudyCarousel";
import { IndustryTrendsSection } from "../components/site/IndustryTrendsSection";
import { AIReadinessCallout } from "../components/site/AIReadinessCallout";
import { PageHeader } from "../components/site/PageHeader";
import { Reveal } from "../components/site/Reveal";
import { CASE_STUDIES, CASE_STUDY_CATEGORIES } from "../data/case-studies";
import { getPublishedIndustryTrendsArticles } from "../data/insights-content";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title: "Insights — Stralynn" },
      {
        name: "description",
        content:
          "Case studies, executive perspectives, and research-backed Industry Trends from Stralynn on enterprise AI, transformation, and measurable business value.",
      },
      { property: "og:title", content: "Insights — Stralynn" },
      {
        property: "og:description",
        content:
          "Enterprise case studies and executive Industry Trends on AI transformation and measurable business value.",
      },
    ],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  const industryTrendsArticles = getPublishedIndustryTrendsArticles();

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title={
          <>
            Field notes from the <span className="font-editorial italic">front lines</span>
          </>
        }
        description="Research, frameworks and points of view from the partners and practitioners building inside our clients."
        image="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1800&q=80"
      />

      {/* CASE STUDIES */}
      <section className="py-20 md:py-28 bg-secondary/30 border-y border-border">
        <div className="container-x">
          <div className="mb-14">
            <Reveal>
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-azure/20 bg-azure/10 px-3.5 py-1 text-xs font-semibold tracking-[0.06em] text-azure mb-3.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Proven Client Impact
                </div>
                <h2 className="font-display text-3xl md:text-4xl lg:text-[42px] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground">
                  Case Studies
                </h2>
                <p className="mt-3.5 text-base md:text-[17px] text-muted-foreground max-w-2xl leading-[1.6] tracking-normal font-normal">
                  Proven digital transformation, managed services, and enterprise execution
                  delivered across industries.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="space-y-14 md:space-y-16">
            {CASE_STUDY_CATEGORIES.map((category, index) => {
              const categoryCaseStudies = CASE_STUDIES.filter((cs) => cs.category === category);
              if (categoryCaseStudies.length === 0) return null;

              return (
                <CaseStudyCategoryCarousel
                  key={category}
                  index={index}
                  category={category}
                  items={categoryCaseStudies}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRY TRENDS */}
      <IndustryTrendsSection articles={industryTrendsArticles} />

      {/* AI READINESS ASSESSMENT INVITATION */}
      <section className="py-14 md:py-16 bg-background border-t border-border">
        <div className="container-x">
          <AIReadinessCallout
            eyebrow="Executive Self-Assessment"
            heading="Turn Insight Into Readiness Clarity"
            description="Explore where your enterprise stands across AI strategy, data, technology, execution, governance, and workforce adaptability with the Stralynn AI Readiness Compass."
          />
        </div>
      </section>
    </>
  );
}
