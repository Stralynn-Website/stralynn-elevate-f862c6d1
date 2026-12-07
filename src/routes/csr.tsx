import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Heart, HeartHandshake } from "lucide-react";
import { BookPlatformLinks } from "../components/site/BookPlatformLinks";
import { Reveal } from "../components/site/Reveal";
import { getBookBySlug, getFullBookTitle } from "../data/alpna-books";
import kindnessRebellionCover from "../assets/books/the-kindness-rebellion.jpg";

const SITE_ORIGIN = "https://stralynn.com";
const CSR_CANONICAL_URL = `${SITE_ORIGIN}/csr`;
const CSR_TITLE = "Corporate Social Responsibility | Stralynn";
const CSR_DESCRIPTION =
  "Explore Stralynn's corporate social responsibility philosophy, highlighting compassion, awareness and The Kindness Rebellion by Alpna Jain Doshi.";

function toAbsoluteUrl(assetOrPath: string): string {
  if (/^https?:\/\//i.test(assetOrPath)) {
    return assetOrPath;
  }
  const normalizedPath = assetOrPath.startsWith("/") ? assetOrPath : `/${assetOrPath}`;
  return `${SITE_ORIGIN}${normalizedPath}`;
}

export const Route = createFileRoute("/csr")({
  head: () => {
    const ogImage = toAbsoluteUrl(kindnessRebellionCover);
    return {
      meta: [
        { title: CSR_TITLE },
        { name: "description", content: CSR_DESCRIPTION },
        { property: "og:title", content: CSR_TITLE },
        { property: "og:description", content: CSR_DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:url", content: CSR_CANONICAL_URL },
        { property: "og:image", content: ogImage },
        { name: "twitter:title", content: CSR_TITLE },
        { name: "twitter:description", content: CSR_DESCRIPTION },
        { name: "twitter:image", content: ogImage },
      ],
      links: [{ rel: "canonical", href: CSR_CANONICAL_URL }],
    };
  },
  component: CsrPage,
});

const CORE_THEMES = [
  {
    icon: Heart,
    title: "Compassion",
    description:
      "Encouraging empathy and recognizing the importance of kindness in everyday decisions.",
  },
  {
    icon: HeartHandshake,
    title: "Animal Welfare",
    description:
      "Promoting awareness of animal well-being and the importance of treating animals with respect.",
  },
  {
    icon: BookOpen,
    title: "Education and Awareness",
    description:
      "Using storytelling to encourage curiosity, responsibility and thoughtful action among younger generations.",
  },
];

function CsrPage() {
  const featuredBook = getBookBySlug("the-kindness-rebellion");

  return (
    <>
      {/* A. HERO SECTION */}
      <section className="relative pt-32 pb-16 md:pt-44 md:pb-24 gradient-hero text-cream overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-35 [background:radial-gradient(800px_420px_at_80%_0%,oklch(0.72_0.14_220/.42),transparent_60%),radial-gradient(600px_400px_at_5%_100%,oklch(0.55_0.16_240/.35),transparent_60%)]"
        />

        <div className="container-x relative max-w-4xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/8 backdrop-blur-xs px-4 py-1.5 eyebrow-light mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-glow" />
              BEYOND BUSINESS
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-[36px] sm:text-[46px] lg:text-[54px] font-semibold leading-[1.08] tracking-[-0.025em] text-cream">
              Corporate Social Responsibility
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-4 font-sans text-xl sm:text-2xl md:text-[28px] font-medium text-cyan-glow leading-snug tracking-tight">
              Meaningful Change Begins with Compassion.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-5 font-sans text-base sm:text-lg text-cream/85 leading-[1.68] max-w-2xl">
              Progress is not measured by innovation alone, but also by the positive difference we
              make in the world around us. Compassion, awareness and responsible leadership can help
              shape a more thoughtful future.
            </p>
          </Reveal>
        </div>
      </section>

      {/* B. CSR PHILOSOPHY */}
      <section className="py-16 md:py-22 bg-background border-b border-border">
        <div className="container-x max-w-4xl">
          <Reveal>
            <div className="eyebrow text-azure mb-3">Our Perspective</div>
            <h2 className="font-display text-2xl sm:text-[32px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
              Beyond Technology. Toward a Better World.
            </h2>
            <p className="mt-5 font-sans text-base sm:text-lg text-muted-foreground leading-[1.7] max-w-3xl">
              Technology can transform organizations, while empathy and thoughtful action can
              influence the communities around us. Through storytelling and awareness, we seek to
              encourage a broader conversation about kindness, responsibility and the importance of
              caring for others.
            </p>
          </Reveal>
        </div>
      </section>

      {/* C. CORE THEMES */}
      <section className="py-16 md:py-20 bg-secondary/35 border-b border-border">
        <div className="container-x">
          <div className="max-w-2xl mb-10 md:mb-12">
            <div className="eyebrow text-azure mb-2.5">Guiding Themes</div>
            <h2 className="font-display text-2xl sm:text-[30px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
              Values Explored Through Storytelling
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CORE_THEMES.map((theme) => (
              <div
                key={theme.title}
                className="rounded-2xl border border-border bg-card p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-azure/10 text-azure grid place-items-center mb-5">
                    <theme.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                    {theme.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-sm sm:text-base text-muted-foreground leading-[1.65]">
                    {theme.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D. FEATURED PUBLICATION */}
      {featuredBook && (
        <section className="py-16 md:py-24 bg-background border-b border-border">
          <div className="container-x">
            <div className="grid lg:grid-cols-[minmax(0,320px)_1fr] xl:grid-cols-[minmax(0,350px)_1fr] gap-10 lg:gap-14 xl:gap-16 items-center">
              {/* Authentic Book Cover */}
              <div className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-none mx-auto lg:mx-0">
                <Link
                  to="/books/$slug"
                  params={{ slug: featuredBook.slug }}
                  className="block rounded-2xl overflow-hidden border border-border shadow-elegant bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <img
                    src={featuredBook.coverImage}
                    alt={
                      featuredBook.coverAlt ?? `${getFullBookTitle(featuredBook)} official cover`
                    }
                    className="block w-full h-auto"
                  />
                </Link>
              </div>

              {/* Publication Story & Actions */}
              <div className="min-w-0">
                <div className="eyebrow text-azure mb-3">FEATURED PUBLICATION</div>

                <h2 className="font-display text-3xl sm:text-[36px] lg:text-[40px] font-semibold tracking-[-0.02em] text-foreground leading-[1.15]">
                  {featuredBook.title}
                </h2>

                {featuredBook.officialSubtitle && (
                  <p className="mt-1.5 font-sans text-xl sm:text-2xl font-medium text-foreground/85 tracking-tight">
                    {featuredBook.officialSubtitle}
                  </p>
                )}

                <p className="mt-2.5 font-sans text-sm sm:text-base text-muted-foreground">
                  By <span className="font-semibold text-foreground">{featuredBook.author}</span>
                </p>

                <p className="mt-4 pl-3.5 border-l-2 border-azure/70 font-sans text-sm sm:text-base font-medium text-navy leading-snug">
                  {featuredBook.editorialTagline}
                </p>

                <div className="mt-5 space-y-4 font-sans text-base sm:text-[17px] text-muted-foreground leading-[1.68] max-w-2xl">
                  <p>
                    Three young detectives embark on an adventure that challenges them to stand up
                    for animals and act on their compassion. Through friendship, mystery and
                    courage, The Kindness Rebellion explores how determined individuals can make a
                    meaningful difference.
                  </p>
                  <p>
                    As the first novel by Alpna Jain Doshi, the book offers a human-centered
                    perspective on kindness, responsibility and the power of collective action.
                  </p>
                </div>

                {/* Primary View Book Navigation */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link
                    to="/books/$slug"
                    params={{ slug: featuredBook.slug }}
                    className="group inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-3 text-sm font-semibold hover:opacity-95 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <span>View Book</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>

                {/* Purchase & Audiobook Links */}
                <div className="mt-7 pt-6 border-t border-border/80">
                  <BookPlatformLinks
                    bookTitle={getFullBookTitle(featuredBook)}
                    amazonPaperbackUrl={featuredBook.amazonPaperbackUrl}
                    amazonHardcoverUrl={featuredBook.amazonHardcoverUrl}
                    spotifyUrl={featuredBook.spotifyUrl}
                    align="start"
                    variant="detailed"
                    surface="light"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* E. CLOSING SECTION */}
      <section className="py-16 md:py-20 bg-secondary/40">
        <div className="container-x max-w-3xl text-center mx-auto">
          <h2 className="font-display text-2xl sm:text-[32px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
            Small Acts. Meaningful Change.
          </h2>
          <p className="mt-4 font-sans text-base sm:text-lg text-muted-foreground leading-[1.68]">
            Through storytelling, awareness and thoughtful action, we can encourage a culture of
            kindness that extends beyond the workplace.
          </p>
        </div>
      </section>
    </>
  );
}
