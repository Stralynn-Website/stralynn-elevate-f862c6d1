import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Tag,
} from "lucide-react";
import { Fragment } from "react";
import {
  formatReadingTime,
  getRelatedIndustryTrends,
  type ArticleSection,
  type IndustryTrendArticle,
  type InsightRichText,
  type ResearchStatBlock,
} from "../../data/insights-content";
import { IndustryTrendCard } from "./IndustryTrendsSection";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";

function renderRichText(segments: InsightRichText) {
  return segments.map((segment, index) => {
    if (segment.type === "text") {
      return <Fragment key={index}>{segment.value}</Fragment>;
    }

    return (
      <span key={index} className="whitespace-nowrap">
        [
        {segment.ids.map((id, idIdx) => (
          <Fragment key={id}>
            {idIdx > 0 && ","}
            <a
              href={`#ref-${id}`}
              className="font-medium text-azure hover:text-navy underline decoration-azure/40 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:rounded-sm"
              aria-label={`Jump to reference ${id}`}
            >
              {id}
            </a>
          </Fragment>
        ))}
        ]
      </span>
    );
  });
}

function ResearchStatsGrid({ block }: { block: ResearchStatBlock }) {
  const isSingle = block.items.length === 1;
  const isThreeColumn = block.items.length === 3;

  return (
    <figure className="my-8 rounded-2xl border border-border bg-secondary/50 p-6 md:p-7">
      <div
        className={
          isSingle
            ? "grid grid-cols-1"
            : isThreeColumn
              ? "grid grid-cols-1 sm:grid-cols-3 gap-4"
              : "grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5"
        }
      >
        {block.items.map((stat) => (
          <div
            key={stat.value + stat.label}
            className={
              isThreeColumn
                ? "rounded-xl border border-border/80 bg-background p-5"
                : "rounded-xl border border-border/80 bg-background p-5 md:p-6"
            }
          >
            <div className="font-display text-4xl md:text-[42px] font-semibold leading-none tracking-[-0.03em] tabular-nums text-navy-deep">
              {stat.value}
            </div>
            <p className="mt-3 text-sm md:text-[15px] text-foreground/80 leading-relaxed">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
      <figcaption className="mt-4 pt-3.5 border-t border-border/80 text-xs sm:text-[13px] text-muted-foreground leading-relaxed">
        <span className="font-medium text-foreground/80">Source:</span> {block.sourceAttribution}
        {block.populationNote ? ` ${block.populationNote}` : null}
      </figcaption>
    </figure>
  );
}

function ArticleSectionView({ section }: { section: ArticleSection }) {
  return (
    <section
      id={section.id}
      className="pt-10 first:pt-0 scroll-mt-24"
      aria-labelledby={`${section.id}-heading`}
    >
      <h2
        id={`${section.id}-heading`}
        className="font-display text-[24px] md:text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground mb-4"
      >
        {section.heading}
      </h2>

      {section.paragraphs?.map((paragraph, index) => (
        <p
          key={index}
          className="text-[17px] md:text-[18px] text-foreground/85 leading-[1.72] mb-5 last:mb-0"
        >
          {renderRichText(paragraph)}
        </p>
      ))}

      {section.stats && <ResearchStatsGrid block={section.stats} />}

      {section.callout && (
        <aside
          aria-label={section.callout.label ?? section.heading}
          className="mt-5 rounded-2xl border border-border border-l-4 border-l-azure bg-secondary/50 p-6 md:p-7"
        >
          {section.callout.label && <div className="eyebrow mb-2.5">{section.callout.label}</div>}
          <p className="text-[16px] md:text-[17px] text-foreground/90 leading-[1.72]">
            {section.callout.text}
          </p>
        </aside>
      )}
    </section>
  );
}

export interface IndustryTrendArticleViewProps {
  article: IndustryTrendArticle;
}

export function IndustryTrendArticleView({ article }: IndustryTrendArticleViewProps) {
  const readingTime = formatReadingTime(article);
  const relatedArticles = getRelatedIndustryTrends(article.slug, 3);

  return (
    <>
      {/* A & B. BREADCRUMB + EDITORIAL HEADER */}
      <header className="relative pt-28 pb-14 md:pt-36 md:pb-20 gradient-hero text-cream overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-35 [background:radial-gradient(800px_420px_at_80%_0%,oklch(0.72_0.14_220/.42),transparent_60%),radial-gradient(600px_400px_at_5%_100%,oklch(0.55_0.16_240/.35),transparent_60%)]"
        />

        <div className="container-x relative max-w-4xl">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 md:mb-10">
            <Breadcrumb>
              <BreadcrumbList className="text-xs sm:text-[13px] text-cream/70">
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="text-cream/75 hover:text-cream">
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-cream/40" />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link
                      to="/insights"
                      hash="industry-trends"
                      className="text-cream/75 hover:text-cream"
                    >
                      Insights
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator className="text-cream/40" />
                <BreadcrumbItem>
                  <BreadcrumbPage className="text-cream font-medium">
                    {article.breadcrumbLabel}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <Link
              to="/insights"
              hash="industry-trends"
              className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-medium text-cream/80 hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:rounded-md"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Insights
            </Link>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-cream/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.1em] text-cyan-glow">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {article.series}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 bg-cream/5 px-3.5 py-1 text-xs font-medium tracking-[0.04em] text-cream/90">
              <Tag className="h-3 w-3 text-cyan-glow" aria-hidden="true" />
              {article.category}
            </span>
          </div>

          <h1 className="font-display text-[32px] sm:text-[40px] lg:text-[48px] font-semibold leading-[1.12] tracking-[-0.025em] text-cream">
            {article.title}
          </h1>

          <p className="mt-5 text-lg md:text-[21px] text-cream/85 leading-[1.55] font-normal max-w-3xl">
            {article.subtitle}
          </p>

          <div className="mt-7 pt-6 border-t border-cream/15 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-cream/75">
            {article.attribution && (
              <span className="font-medium text-cream">{article.attribution}</span>
            )}
            {article.publishedAt && (
              <>
                <span className="text-cream/35" aria-hidden="true">
                  •
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-cyan-glow" aria-hidden="true" />
                  <time dateTime={article.publishedAtIso ?? article.publishedAt}>
                    {article.publishedAt}
                  </time>
                </span>
              </>
            )}
            <span className="text-cream/35" aria-hidden="true">
              •
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-cyan-glow" aria-hidden="true" />
              {readingTime}
            </span>
          </div>
        </div>
      </header>

      {/* C. HERO IMAGE */}
      <div className="pt-10 md:pt-14 pb-2">
        <div className="container-x max-w-[820px]">
          <div className="overflow-hidden rounded-2xl border border-border bg-navy-deep shadow-soft aspect-[16/9] max-h-[440px]">
            <img
              src={article.heroImage}
              alt={article.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* D–H. EDITORIAL ARTICLE CONTENT */}
      <div className="py-12 md:py-16">
        <article className="container-x max-w-[780px]">
          <div className="space-y-2">
            {article.sections.map((section) => (
              <ArticleSectionView key={section.id} section={section} />
            ))}
          </div>

          {/* E. TURNING INSIGHT INTO ACTION */}
          {article.recommendations && (
            <section
              id="turning-insight-into-action"
              aria-labelledby="recommendations-heading"
              className="pt-12 mt-12 border-t border-border scroll-mt-24"
            >
              <h2
                id="recommendations-heading"
                className="font-display text-[24px] md:text-[30px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground mb-6"
              >
                {article.recommendations.heading}
              </h2>

              <ol className="space-y-4">
                {article.recommendations.items.map((item) => (
                  <li
                    key={item.number}
                    className="rounded-2xl border border-border bg-card p-6 md:p-7 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start shadow-xs"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-2xl md:text-[26px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-azure shrink-0 sm:w-10 pt-0.5"
                    >
                      {item.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg md:text-xl font-semibold leading-snug text-foreground">
                        <span className="sr-only">{item.number} — </span>
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[16px] md:text-[17px] text-muted-foreground leading-[1.7]">
                        {renderRichText(item.body)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* F. HOW STRALYNN COULD HELP */}
          {article.howStralynnHelps && (
            <section
              id="how-stralynn-could-help"
              aria-labelledby="how-stralynn-heading"
              className="mt-12 rounded-2xl border border-navy/15 bg-secondary/60 p-7 md:p-9 scroll-mt-24"
            >
              <h2
                id="how-stralynn-heading"
                className="font-display text-[24px] md:text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground mb-4"
              >
                {article.howStralynnHelps.heading}
              </h2>
              {article.howStralynnHelps.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[16px] md:text-[17px] text-foreground/85 leading-[1.72] mb-4 last:mb-0"
                >
                  {renderRichText(paragraph)}
                </p>
              ))}
            </section>
          )}

          {/* G. MEASURES OF SUCCESS */}
          {article.measuresOfSuccess && (
            <section
              id="measures-of-success"
              aria-labelledby="measures-heading"
              className="pt-12 mt-12 border-t border-border scroll-mt-24"
            >
              <h2
                id="measures-heading"
                className="font-display text-[24px] md:text-[28px] font-semibold leading-[1.2] tracking-[-0.02em] text-foreground"
              >
                {article.measuresOfSuccess.heading}
              </h2>
              {article.measuresOfSuccess.subtitle && (
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {article.measuresOfSuccess.subtitle}
                </p>
              )}

              <ul className="grid sm:grid-cols-2 gap-3.5 mt-6">
                {article.measuresOfSuccess.items.map((indicator) => (
                  <li
                    key={indicator}
                    className="rounded-xl border border-border bg-card px-5 py-4 flex items-start gap-3"
                  >
                    <CheckCircle2
                      className="h-5 w-5 text-azure shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-[15px] md:text-base font-medium text-foreground leading-snug">
                      {indicator}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* H. REFERENCES */}
          {article.references.length > 0 && (
            <section
              id="references"
              aria-labelledby="references-heading"
              className="pt-12 mt-12 border-t border-border scroll-mt-24"
            >
              <h2
                id="references-heading"
                className="font-display text-xl md:text-2xl font-semibold leading-snug text-foreground mb-5"
              >
                References
              </h2>

              <ul className="space-y-3.5 text-sm md:text-[15px] text-muted-foreground leading-relaxed">
                {article.references.map((ref) => (
                  <li
                    key={ref.number}
                    id={`ref-${ref.number}`}
                    className="scroll-mt-28 flex flex-col sm:flex-row sm:items-baseline gap-1.5 sm:gap-2.5"
                  >
                    <span className="font-mono text-xs font-semibold text-navy shrink-0">
                      [{ref.number}]
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span className="text-foreground/90">{ref.label}</span>
                      {ref.external ? (
                        <a
                          href={ref.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-azure hover:text-navy underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:rounded-sm"
                        >
                          {ref.linkLabel}
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <Link
                          to={ref.href}
                          className="inline-flex items-center gap-1 font-medium text-azure hover:text-navy underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:rounded-sm"
                        >
                          {ref.linkLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                      {ref.supportingLinks &&
                        ref.supportingLinks.map((supLink) => (
                          <Fragment key={supLink.to}>
                            <span aria-hidden="true" className="text-border">
                              |
                            </span>
                            <Link
                              to={supLink.to}
                              className="inline-flex items-center gap-1 font-medium text-azure hover:text-navy underline underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:rounded-sm"
                            >
                              {supLink.label}
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          </Fragment>
                        ))}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        {/* I. CLOSING BUSINESS CTA */}
        <section
          aria-labelledby="closing-cta-heading"
          className="container-x max-w-4xl mt-16 md:mt-20"
        >
          <div className="relative overflow-hidden rounded-2xl md:rounded-3xl gradient-hero p-8 sm:p-10 md:p-12 text-cream shadow-elegant">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30 [background:radial-gradient(700px_360px_at_90%_10%,oklch(0.72_0.14_220/.35),transparent_60%)]"
            />
            <div className="relative max-w-2xl">
              <h2
                id="closing-cta-heading"
                className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold leading-[1.15] tracking-[-0.02em]"
              >
                {article.closingCta.heading}
              </h2>
              <p className="mt-4 text-base md:text-[17px] text-cream/80 leading-relaxed">
                {article.closingCta.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to={article.closingCta.primaryTo}
                  className="group inline-flex items-center gap-2 rounded-full bg-cream text-navy-deep px-6 py-3.5 text-sm font-semibold hover:bg-cream/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                >
                  {article.closingCta.primaryLabel}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to={article.closingCta.secondaryTo}
                  className="group inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/5 text-cream px-6 py-3.5 text-sm font-semibold hover:bg-cream/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                >
                  {article.closingCta.secondaryLabel}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* J. RELATED ARTICLES (ONLY WHEN MULTIPLE ARTICLES EXIST) */}
        {relatedArticles.length > 0 && (
          <section
            aria-labelledby="related-articles-heading"
            className="container-x mt-20 pt-14 border-t border-border"
          >
            <h2
              id="related-articles-heading"
              className="font-display text-2xl md:text-3xl font-semibold text-foreground mb-8"
            >
              More from Industry Trends
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArticles.map((related) => (
                <IndustryTrendCard key={related.slug} article={related} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
