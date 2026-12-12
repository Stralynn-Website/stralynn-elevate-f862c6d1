import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Layers,
  Sparkles,
  Tag,
  TrendingUp,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../components/site/Reveal";
import { CASE_STUDIES, getCaseStudyBySlug } from "../data/case-studies";

const SITE_ORIGIN = "https://stralynn.com";

export const Route = createFileRoute("/insights/case-studies/$slug")({
  loader: ({ params }) => {
    const caseStudy = getCaseStudyBySlug(params.slug);
    return { caseStudy };
  },
  head: ({ loaderData, params }) => {
    const caseStudy = loaderData?.caseStudy ?? getCaseStudyBySlug(params.slug);
    if (!caseStudy) {
      return {
        meta: [
          { title: "Case Study Not Found | Stralynn" },
          { name: "robots", content: "noindex" },
        ],
      };
    }

    const canonicalUrl = `${SITE_ORIGIN}/insights/case-studies/${caseStudy.slug}`;
    const seoTitle = `${caseStudy.title} | Stralynn`;

    return {
      meta: [
        { title: seoTitle },
        { name: "description", content: caseStudy.cardDescription },
        { property: "og:title", content: seoTitle },
        { property: "og:description", content: caseStudy.cardDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: caseStudy.image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: seoTitle },
        { name: "twitter:description", content: caseStudy.cardDescription },
        { name: "twitter:image", content: caseStudy.image },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
    };
  },
  component: CaseStudyDetailPage,
});

function CaseStudyNotFound() {
  return (
    <section className="py-32">
      <div className="container-x max-w-2xl text-center">
        <h1 className="font-display text-3xl font-semibold mb-4">Case Study Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The requested case study could not be located or may have been updated.
        </p>
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-3 text-sm font-semibold hover:opacity-95 transition-all"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Insights
        </Link>
      </div>
    </section>
  );
}

function CaseStudyDetailPage() {
  const { slug } = useParams({ from: "/insights/case-studies/$slug" });
  const caseStudy = getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return <CaseStudyNotFound />;
  }

  const related = CASE_STUDIES.filter((cs) => cs.slug !== caseStudy.slug)
    .sort((a, b) => {
      const aMatch = a.category === caseStudy.category ? 0 : 1;
      const bMatch = b.category === caseStudy.category ? 0 : 1;
      return aMatch - bMatch;
    })
    .slice(0, 2);

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 md:pt-48 md:pb-28 overflow-hidden gradient-hero text-cream">
        {/* Background Image & Overlay */}
        <img
          src={caseStudy.image}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-navy-deep/80 via-navy-deep/85 to-navy-deep"
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 [background:radial-gradient(900px_500px_at_75%_15%,oklch(0.72_0.14_220/.35),transparent_60%),radial-gradient(700px_500px_at_5%_100%,oklch(0.55_0.16_240/.4),transparent_60%)]"
        />

        <div className="container-x relative">
          <div className="max-w-4xl">
            <Reveal>
              <Link
                to="/insights"
                className="inline-flex items-center gap-2 text-sm font-medium text-cream/70 hover:text-cream transition-colors mb-8"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Insights
              </Link>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center gap-3 mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-glow/40 bg-cyan-glow/10 px-3.5 py-1 text-xs font-semibold text-cyan-glow tracking-[0.04em]">
                  <Tag className="h-3 w-3" />
                  {caseStudy.category}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-cream/10 backdrop-blur px-3.5 py-1 text-[13px] font-medium text-cream/90">
                  <Building2 className="h-3.5 w-3.5 text-azure" />
                  {caseStudy.clientDescriptor}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[48px] font-semibold leading-[1.16] tracking-[-0.025em] text-cream">
                {caseStudy.title}
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="mt-6 text-base md:text-lg text-cream/85 max-w-3xl leading-[1.65] tracking-normal font-normal">
                {caseStudy.cardDescription}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* METRICS / STATS BAR */}
      {caseStudy.stats && caseStudy.stats.length > 0 && (
        <section className="border-y border-border bg-card/60 backdrop-blur-sm py-10 md:py-12">
          <div className="container-x">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {caseStudy.stats.map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="font-display text-[32px] md:text-[38px] lg:text-[42px] font-semibold leading-[1.15] tracking-[-0.02em] tabular-nums text-azure">
                    {stat.value}
                  </span>
                  <span className="mt-2 text-[13px] md:text-[14px] font-medium text-muted-foreground leading-[1.45] tracking-normal">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* MAIN CONTENT SECTION */}
      <section className="py-20 md:py-28">
        <div className="container-x">
          <div className="grid lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">
            {/* Primary Narrative */}
            <div className="space-y-16">
              {/* The Challenge */}
              <Reveal>
                <div>
                  <div className="flex items-center gap-2 eyebrow text-azure mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-azure" />
                    Problem Context
                  </div>
                  <h2 className="font-display text-2xl md:text-[28px] font-semibold leading-[1.22] tracking-[-0.02em] text-foreground mb-5">
                    The Challenge
                  </h2>
                  <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65] tracking-normal font-normal mb-6">
                    {caseStudy.challenge.overview}
                  </p>
                  <div className="space-y-3.5 bg-secondary/30 rounded-2xl p-6 md:p-8 border border-border">
                    <div className="text-[13px] font-semibold tracking-normal text-foreground/80 mb-1">
                      Key Challenges Addressed
                    </div>
                    <ul className="space-y-3">
                      {caseStudy.challenge.points.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-base text-foreground/90 tracking-normal font-normal"
                        >
                          <span className="text-azure mt-1 shrink-0 font-semibold">•</span>
                          <span className="leading-[1.65]">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {/* Stralynn's Approach */}
              <Reveal>
                <div>
                  <div className="flex items-center gap-2 eyebrow text-azure mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-azure" />
                    Strategic Direction
                  </div>
                  <h2 className="font-display text-2xl md:text-[28px] font-semibold leading-[1.22] tracking-[-0.02em] text-foreground mb-5">
                    Stralynn&apos;s Approach
                  </h2>
                  <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65] tracking-normal font-normal mb-6">
                    {caseStudy.approach.overview}
                  </p>
                  <div className="space-y-3.5 bg-secondary/30 rounded-2xl p-6 md:p-8 border border-border">
                    <div className="text-[13px] font-semibold tracking-normal text-foreground/80 mb-1">
                      Strategic Pillars
                    </div>
                    <ul className="space-y-3">
                      {caseStudy.approach.points.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-base text-foreground/90 tracking-normal font-normal"
                        >
                          <CheckCircle2 className="h-4 w-4 text-azure mt-1.5 shrink-0" />
                          <span className="leading-[1.65]">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {/* Transformation & Implementation */}
              <Reveal>
                <div>
                  <div className="flex items-center gap-2 eyebrow text-azure mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-azure" />
                    Execution & Delivery
                  </div>
                  <h2 className="font-display text-2xl md:text-[28px] font-semibold leading-[1.22] tracking-[-0.02em] text-foreground mb-5">
                    Transformation & Implementation
                  </h2>
                  <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65] tracking-normal font-normal mb-6">
                    {caseStudy.implementation.overview}
                  </p>
                  <div className="space-y-3.5 bg-secondary/30 rounded-2xl p-6 md:p-8 border border-border">
                    <div className="text-[13px] font-semibold tracking-normal text-foreground/80 mb-1">
                      Execution Milestones
                    </div>
                    <ul className="space-y-3">
                      {caseStudy.implementation.points.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-base text-foreground/90 tracking-normal font-normal"
                        >
                          <span className="text-azure mt-1 shrink-0 font-semibold">•</span>
                          <span className="leading-[1.65]">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              {/* Outcomes & Value Delivered */}
              <Reveal>
                <div>
                  <div className="flex items-center gap-2 eyebrow text-azure mb-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-azure" />
                    Measurable Results
                  </div>
                  <h2 className="font-display text-2xl md:text-[28px] font-semibold leading-[1.22] tracking-[-0.02em] text-foreground mb-5">
                    Outcomes & Value Delivered
                  </h2>
                  <p className="text-base md:text-[17px] text-muted-foreground leading-[1.65] tracking-normal font-normal mb-6">
                    {caseStudy.outcomes.overview}
                  </p>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {caseStudy.outcomes.points.map((point, idx) => (
                      <div
                        key={idx}
                        className="p-5 rounded-2xl border border-border bg-card flex items-start gap-3"
                      >
                        <TrendingUp className="h-5 w-5 text-azure shrink-0 mt-0.5" />
                        <span className="text-[15px] font-medium text-foreground leading-[1.6] tracking-normal">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Key Takeaways */}
              {caseStudy.keyTakeaways && caseStudy.keyTakeaways.length > 0 && (
                <Reveal>
                  <div className="p-7 md:p-9 rounded-3xl border border-azure/20 bg-azure/5 relative overflow-hidden">
                    <div className="flex items-center gap-2 text-azure font-semibold text-sm mb-4">
                      <Sparkles className="h-4 w-4" />
                      <span>Key Takeaways for Enterprise Leaders</span>
                    </div>
                    <ul className="space-y-4">
                      {caseStudy.keyTakeaways.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-base text-foreground/90 tracking-normal font-normal"
                        >
                          <span className="text-azure mt-1 shrink-0 font-semibold">—</span>
                          <span className="leading-[1.65]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}
            </div>

            {/* Sticky Sidebar */}
            <aside className="space-y-8 lg:sticky lg:top-28">
              {/* Snapshot Card */}
              <div className="p-6 md:p-7 rounded-3xl border border-border bg-card">
                <h3 className="font-display text-lg font-semibold mb-4 text-foreground flex items-center gap-2">
                  <Layers className="h-4 w-4 text-azure" />
                  Case Snapshot
                </h3>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold text-muted-foreground tracking-normal">
                      Category
                    </dt>
                    <dd className="mt-1 text-[15px] font-medium text-foreground">
                      {caseStudy.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-muted-foreground tracking-normal">
                      Client Profile
                    </dt>
                    <dd className="mt-1 text-[15px] font-medium text-foreground">
                      {caseStudy.clientDescriptor}
                    </dd>
                  </div>
                  {caseStudy.technologies && caseStudy.technologies.length > 0 && (
                    <div>
                      <dt className="text-xs font-semibold text-muted-foreground tracking-normal mb-2">
                        Technologies & Domains
                      </dt>
                      <dd className="flex flex-wrap gap-2">
                        {caseStudy.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="inline-flex items-center px-3 py-1 rounded-full text-[13px] font-medium bg-secondary text-foreground/90 border border-border"
                          >
                            {tech}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Consultation Card */}
              <div className="p-6 md:p-7 rounded-3xl gradient-hero text-cream relative overflow-hidden">
                <h3 className="font-display text-xl font-semibold mb-2">Drive Similar Outcomes</h3>
                <p className="text-sm text-cream/80 leading-relaxed mb-6">
                  Learn how Stralynn can architect and execute your organization&apos;s digital
                  transformation roadmap.
                </p>
                <div className="space-y-3">
                  <Link
                    to="https://calendar.app.google/8MA2wV1iHwWdNoHB9"
                    className="group flex items-center justify-between w-full px-5 py-3 rounded-xl bg-cream text-navy-deep font-semibold text-sm hover:bg-cream/95 transition-colors"
                  >
                    <span>Schedule Consultation</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/contact"
                    className="flex items-center justify-between w-full px-5 py-3 rounded-xl border border-cream/30 bg-cream/5 text-cream font-semibold text-sm backdrop-blur hover:bg-cream/10 transition-colors"
                  >
                    <span>Contact Our Practice</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Back to Insights */}
              <div className="pt-2">
                <Link
                  to="/insights"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-azure transition-colors"
                >
                  <ArrowLeft className="h-4 w-4" /> Back to all Insights
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* STRATEGIC CONSULTATION CTA BLOCK */}
      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl gradient-hero p-10 md:p-14 text-cream">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/10 px-3.5 py-1 text-xs font-semibold tracking-[0.04em] text-cyan-glow mb-4">
                Strategic Advisory & Execution
              </div>
              <h3 className="font-display text-2xl md:text-[32px] font-semibold leading-[1.2] tracking-[-0.02em]">
                Ready to accelerate your enterprise roadmap?
              </h3>
              <p className="mt-4 text-cream/85 leading-[1.65] tracking-normal text-base md:text-[17px] font-normal">
                Connect with our senior partners to explore tailored enterprise implementations,
                managed services, and transformation programs.
              </p>
            </div>
            <div className="mt-8 grid sm:grid-cols-2 gap-4 max-w-xl">
              <Link
                to="https://calendar.app.google/8MA2wV1iHwWdNoHB9"
                className="group inline-flex items-center justify-between gap-3 rounded-2xl bg-cream text-navy-deep px-6 py-5 text-[15px] font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                <span>
                  <span className="block text-xs font-medium text-navy-deep/65 mb-1">
                    Discovery
                  </span>
                  Schedule a Consultation
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/contact"
                className="group inline-flex items-center justify-between gap-3 rounded-2xl border border-cream/30 bg-cream/5 text-cream px-6 py-5 text-[15px] font-semibold backdrop-blur hover:bg-cream/10 transition-all"
              >
                <span>
                  <span className="block text-xs font-medium text-cream/70 mb-1">Inquiries</span>
                  Contact Stralynn
                </span>
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* MORE CASE STUDIES */}
      {related.length > 0 && (
        <section className="pb-28 md:pb-36 border-t border-border pt-20">
          <div className="container-x">
            <div className="flex items-center justify-between mb-10">
              <h3 className="font-display text-2xl md:text-[28px] font-semibold leading-[1.22] tracking-[-0.02em]">
                More Case Studies
              </h3>
              <Link
                to="/insights"
                className="inline-flex items-center gap-1.5 text-sm md:text-[15px] font-semibold text-navy hover:text-azure transition-colors"
              >
                View all <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-7">
              {related.map((cs) => (
                <Link
                  key={cs.slug}
                  to="/insights/case-studies/$slug"
                  params={{ slug: cs.slug }}
                  className="group block rounded-2xl border border-border bg-card p-6 hover:border-azure/40 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <div className="overflow-hidden rounded-xl aspect-[16/9] bg-secondary mb-5">
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium mb-2.5">
                    <span className="text-azure font-semibold">{cs.category}</span>
                    <span className="text-muted-foreground/60">•</span>
                    <span className="text-muted-foreground">{cs.clientDescriptor}</span>
                  </div>
                  <h4 className="font-display text-lg md:text-[19px] font-semibold leading-[1.3] tracking-[-0.01em] group-hover:text-azure transition-colors">
                    {cs.title}
                  </h4>
                  <p className="mt-3 text-sm md:text-[15px] text-muted-foreground leading-[1.6] tracking-normal font-normal">
                    {cs.cardDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
