import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { IndustryTrendArticleView } from "../components/site/IndustryTrendArticleView";
import { getIndustryTrendBySlug, type IndustryTrendArticle } from "../data/insights-content";

const SITE_ORIGIN = "https://stralynn.com";

function toAbsoluteUrl(assetOrPath: string): string {
  if (/^https?:\/\//i.test(assetOrPath)) {
    return assetOrPath;
  }
  const normalizedPath = assetOrPath.startsWith("/") ? assetOrPath : `/${assetOrPath}`;
  return `${SITE_ORIGIN}${normalizedPath}`;
}

function buildArticleJsonLd(article: IndustryTrendArticle): string {
  const canonicalUrl = `${SITE_ORIGIN}/insights/${article.slug}`;
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription,
    image: toAbsoluteUrl(article.socialImage),
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Stralynn",
      url: SITE_ORIGIN,
    },
    articleSection: article.category,
    isPartOf: {
      "@type": "CreativeWorkSeries",
      name: article.series,
    },
  };

  if (article.attribution) {
    jsonLd.author = {
      "@type": "Organization",
      name: article.attribution,
    };
  }

  if (article.publishedAtIso) {
    jsonLd.datePublished = article.publishedAtIso;
  }

  return JSON.stringify(jsonLd);
}

function ArticleNotFound() {
  return (
    <>
      <div className="pt-28 pb-12 gradient-hero text-cream">
        <div className="container-x max-w-2xl text-center">
          <div className="eyebrow-light mb-3">Insights</div>
          <h1 className="font-display text-3xl md:text-4xl font-semibold">Article not found</h1>
        </div>
      </div>
      <section className="py-20 md:py-28">
        <div className="container-x max-w-2xl text-center">
          <p className="text-muted-foreground mb-8 text-base md:text-lg leading-relaxed">
            This report may have been moved or is no longer published.
          </p>
          <Link
            to="/insights"
            hash="industry-trends"
            className="inline-flex items-center gap-2 rounded-full bg-navy-deep text-cream px-6 py-3 text-sm font-semibold hover:bg-navy transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Insights
          </Link>
        </div>
      </section>
    </>
  );
}

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const article = getIndustryTrendBySlug(params.slug);
    if (!article) {
      throw notFound();
    }
    return { article };
  },
  head: ({ loaderData, params }) => {
    const article = loaderData?.article ?? getIndustryTrendBySlug(params.slug);
    if (!article) {
      return {
        meta: [{ title: "Article Not Found | Stralynn" }, { name: "robots", content: "noindex" }],
      };
    }

    const canonicalUrl = `${SITE_ORIGIN}/insights/${article.slug}`;
    const ogImageUrl = toAbsoluteUrl(article.socialImage);

    return {
      meta: [
        { title: article.seoTitle },
        { name: "description", content: article.seoDescription },
        { property: "og:title", content: article.seoTitle },
        { property: "og:description", content: article.seoDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: canonicalUrl },
        { property: "og:image", content: ogImageUrl },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: article.seoTitle },
        { name: "twitter:description", content: article.seoDescription },
        { name: "twitter:image", content: ogImageUrl },
      ],
      links: [{ rel: "canonical", href: canonicalUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: buildArticleJsonLd(article),
        },
      ],
    };
  },
  notFoundComponent: ArticleNotFound,
  component: ArticlePage,
});

function ArticlePage() {
  const { article } = Route.useLoaderData();
  return <IndustryTrendArticleView article={article} />;
}
