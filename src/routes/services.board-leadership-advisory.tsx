import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Check, ChevronRight, Mic } from "lucide-react";
import alpnaPortrait from "../assets/leadership/alpna-doshi.jpeg";
import { BookPlatformLinks } from "../components/site/BookPlatformLinks";
import { AIReadinessCallout } from "../components/site/AIReadinessCallout";
import { Reveal } from "../components/site/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";
import { getFullBookTitle, getSuperintelligenceBooks } from "../data/alpna-books";
import {
  ADVISOR_BIO_PARAGRAPHS,
  ADVISOR_CREDENTIALS,
  ADVISORY_AUDIENCES,
  ADVISORY_CAPABILITIES,
  ADVISORY_CONTACT_TOPIC,
  ADVISORY_ENGAGEMENT_APPROACH,
  ADVISORY_ENGAGEMENT_FORMATS,
  ADVISORY_FAQS,
  ADVISORY_SPEAKING_HIGHLIGHTS,
} from "../data/board-advisory";

const CANONICAL_URL = "https://www.stralynn.com/services/board-leadership-advisory";
const PAGE_TITLE = "Board & Leadership Advisory Services | Stralynn";
const PAGE_DESCRIPTION =
  "Strategic board, CEO, and CIO advisory services for AI governance, enterprise technology strategy, risk oversight, and business transformation.";

function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.stralynn.com/#organization",
        name: "Stralynn Consulting Services, Inc.",
        url: "https://www.stralynn.com",
        sameAs: ["https://www.linkedin.com/company/stralynn-consulting-services-inc/"],
      },
      {
        "@type": "Person",
        "@id": "https://www.stralynn.com/alpna#person",
        name: "Alpna J. Doshi, NACD.DC",
        jobTitle: "Founder, CEO & Board Chairwoman",
        url: "https://www.stralynn.com/alpna",
        worksFor: { "@id": "https://www.stralynn.com/#organization" },
      },
      {
        "@type": "Service",
        "@id": `${CANONICAL_URL}#service`,
        name: "Board & Leadership Advisory Services",
        serviceType: "Executive & Board Advisory",
        description: PAGE_DESCRIPTION,
        url: CANONICAL_URL,
        provider: { "@id": "https://www.stralynn.com/#organization" },
        audience: {
          "@type": "Audience",
          audienceType:
            "Board directors, CEOs, CIOs, executive leadership teams, private equity leaders, and public sector leaders",
        },
        areaServed: "United States",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.stralynn.com/" },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: "https://www.stralynn.com/#services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Board & Leadership Advisory",
            item: CANONICAL_URL,
          },
        ],
      },
    ],
  };
}

export const Route = createFileRoute("/services/board-leadership-advisory")({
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
  component: BoardLeadershipAdvisoryPage,
});

function BoardLeadershipAdvisoryPage() {
  const superintelligenceBooks = getSuperintelligenceBooks();

  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden gradient-hero text-cream pt-32 pb-20 md:pt-40 md:pb-24">
        <div
          aria-hidden="true"
          className="absolute inset-0 [background:radial-gradient(720px_380px_at_80%_18%,oklch(0.72_0.14_220/.18),transparent_65%)]"
        />
        <div className="relative container-x">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-cream/70">
              <li>
                <Link
                  to="/"
                  className="hover:text-cream transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-cream/45" />
              </li>
              <li>
                <a
                  href="/#services"
                  className="hover:text-cream transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
                >
                  Services
                </a>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="h-3.5 w-3.5 text-cream/45" />
              </li>
              <li aria-current="page" className="text-cream">
                Board &amp; Leadership Advisory
              </li>
            </ol>
          </nav>

          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-12 lg:gap-16 items-center">
            <div className="max-w-3xl">
              <p className="hero-enter inline-flex items-center rounded-2xl sm:rounded-full border border-cream/25 bg-navy-deep/45 px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-cyan-glow">
                EXECUTIVE PERSPECTIVE. STRATEGIC CLARITY.
              </p>

              <h1 className="hero-enter hero-enter-delay-1 mt-6 font-display text-[2.25rem] sm:text-5xl lg:text-[62px] xl:text-[68px] font-semibold leading-[1.06] tracking-[-0.028em] text-cream">
                <span className="block">Lead with foresight.</span>
                <span className="block mt-1.5 font-editorial italic font-normal text-cyan-glow tracking-[-0.01em]">
                  Govern with confidence.
                </span>
              </h1>

              <div className="hero-enter hero-enter-delay-2 mt-6 space-y-4 max-w-2xl font-sans text-base sm:text-lg text-cream/85 leading-[1.65]">
                <p>
                  In an era defined by artificial intelligence, technological disruption, and
                  evolving enterprise risk, leadership decisions matter more than ever.
                </p>
                <p>
                  Stralynn helps boards and executive teams navigate complexity, align technology
                  with business strategy, and translate strategic ambition into accountable action.
                </p>
              </div>

              <div className="hero-enter hero-enter-delay-3 mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  search={{ topic: ADVISORY_CONTACT_TOPIC }}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cream text-navy-deep px-7 py-3.5 text-sm font-semibold shadow-soft hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                >
                  <span>Request an Advisory Consultation</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href="#advisor"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-cream/35 bg-navy-deep/25 text-cream px-7 py-3.5 text-sm font-semibold hover:bg-cream/15 hover:border-cream/65 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                >
                  <span>Meet Your Advisor</span>
                  <ArrowDown
                    className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <p className="mt-8 pt-6 border-t border-cream/15 text-xs sm:text-sm text-cream/75 max-w-2xl leading-relaxed">
                Executive experience spanning global enterprises, public company boards, private
                equity, and digital transformation.
              </p>
            </div>

            {/* Restrained Advisor Portrait Frame */}
            <div className="hidden lg:block justify-self-end w-full max-w-[320px]">
              <div className="rounded-3xl overflow-hidden border border-cream/20 bg-navy-deep/50 shadow-elegant aspect-[4/5]">
                <img
                  src={alpnaPortrait}
                  alt="Alpna J. Doshi, NACD.DC — Founder, CEO & Board Chairwoman of Stralynn"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 text-left">
                <div className="font-display text-sm font-semibold text-cream">
                  Alpna J. Doshi, NACD.DC
                </div>
                <div className="text-xs text-cream/70 mt-0.5">
                  Founder, CEO &amp; Board Chairwoman — Stralynn
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICE INTRODUCTION */}
      <section className="py-20 md:py-28 border-b border-border bg-background">
        <div className="container-x grid lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-start">
          <Reveal>
            <div className="eyebrow mb-3.5">Strategic Leadership for a Changing World</div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-foreground">
              The decisions made today define the enterprise of{" "}
              <span className="font-editorial italic font-normal text-azure">tomorrow.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="space-y-5 font-sans text-base md:text-lg text-muted-foreground leading-[1.7]">
              <p>
                Boards and executive teams are navigating an increasingly complex environment where
                artificial intelligence, cybersecurity, digital disruption, and changing business
                models demand more than traditional technology oversight.
              </p>
              <p>
                Leaders must determine where to invest, how to manage emerging risks, and how to
                align innovation with sustainable business value.
              </p>
              <p>
                Stralynn&apos;s Board &amp; Leadership Advisory Services bring together executive
                leadership experience, technology expertise, and a governance-focused perspective to
                support informed decision-making.
              </p>
              <p>
                From the boardroom to the executive office, we help leaders connect strategic
                priorities with practical transformation objectives, strengthen organizational
                alignment, and establish clearer accountability for business outcomes.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. ADVISORY CAPABILITIES */}
      <section className="py-20 md:py-28 bg-secondary/40 border-b border-border">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <div className="eyebrow mb-3.5">Advisory Capabilities</div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-foreground">
                Advisory expertise across the{" "}
                <span className="font-editorial italic font-normal text-azure">
                  leadership agenda.
                </span>
              </h2>
              <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                Focused guidance for the strategic, operational, and technology decisions shaping
                modern enterprises.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {ADVISORY_CAPABILITIES.map((cap) => (
              <Reveal key={cap.id} className="h-full">
                <article className="h-full flex flex-col rounded-2xl border border-border bg-card p-7 shadow-2xs">
                  <div className="h-11 w-11 rounded-xl gradient-hero grid place-items-center mb-5 shrink-0">
                    <cap.icon className="h-5 w-5 text-cream" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-foreground leading-snug">
                    {cap.title}
                  </h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {cap.description}
                  </p>

                  <div className="mt-5 pt-5 border-t border-border/70 flex-1">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-azure mb-3">
                      Areas of Focus
                    </div>
                    <ul className="space-y-2">
                      {cap.focusAreas.map((area) => (
                        <li
                          key={area}
                          className="flex items-start gap-2.5 text-sm text-foreground/85 leading-snug"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-azure shrink-0" />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {cap.disclaimer && (
                    <p className="mt-5 pt-4 border-t border-border/60 text-xs text-muted-foreground leading-relaxed">
                      {cap.disclaimer}
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHO WE ADVISE */}
      <section className="py-20 md:py-28 border-b border-border bg-background">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <div className="eyebrow mb-3.5">Who We Advise</div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-foreground">
                Guidance for those shaping the future of their{" "}
                <span className="font-editorial italic font-normal text-azure">organizations.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADVISORY_AUDIENCES.map((audience) => (
              <Reveal key={audience.title} className="h-full">
                <div className="h-full rounded-2xl border border-border/80 bg-secondary/25 p-6 sm:p-7">
                  <audience.icon className="h-5 w-5 text-azure mb-4" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                    {audience.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                    {audience.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MEET YOUR ADVISOR */}
      <section
        id="advisor"
        className="py-20 md:py-28 bg-secondary/40 border-b border-border scroll-mt-24"
      >
        <div className="container-x grid lg:grid-cols-[minmax(0,360px)_1fr] gap-12 lg:gap-16 items-start">
          <div className="lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl overflow-hidden border border-border shadow-soft aspect-[4/5] bg-card">
              <img
                src={alpnaPortrait}
                alt="Alpna J. Doshi, NACD.DC — Founder, CEO & Board Chairwoman of Stralynn"
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-azure mb-4">
                Executive Credentials
              </div>
              <ul className="space-y-2.5">
                {ADVISOR_CREDENTIALS.map((credential) => (
                  <li
                    key={credential}
                    className="flex items-start gap-2.5 text-sm text-foreground/85 leading-snug"
                  >
                    <Check className="h-4 w-4 text-azure shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{credential}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-7 max-w-2xl">
            <div>
              <div className="eyebrow mb-3.5">Experience That Informs Every Decision</div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-foreground">
                From the boardroom to enterprise{" "}
                <span className="font-editorial italic font-normal text-azure">execution.</span>
              </h2>

              <div className="mt-6 pb-6 border-b border-border">
                <div className="font-display text-2xl font-semibold text-foreground">
                  Alpna J. Doshi, NACD.DC
                </div>
                <p className="mt-1 text-sm font-medium text-azure">
                  Founder, CEO &amp; Board Chairwoman — Stralynn
                </p>
              </div>
            </div>

            <div className="space-y-4 font-sans text-base text-muted-foreground leading-[1.7]">
              {ADVISOR_BIO_PARAGRAPHS.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div>
              <div className="pt-4 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  search={{ topic: ADVISORY_CONTACT_TOPIC }}
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full gradient-hero text-cream px-6 py-3 text-sm font-semibold hover:opacity-95 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span>Request an Advisory Conversation</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/alpna"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-navy/25 bg-card text-navy px-6 py-3 text-sm font-semibold hover:border-azure/50 hover:text-azure transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span>Explore Alpna&apos;s Professional Profile</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
              <p className="mt-4 text-xs text-muted-foreground leading-relaxed">
                Personal advisory participation is subject to availability and agreed engagement
                scope. Historical executive roles reflect prior career experience and do not imply
                current affiliation or client relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PROPOSED ENGAGEMENT APPROACH */}
      <section className="py-20 md:py-28 border-b border-border bg-background">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <div className="eyebrow mb-3.5">From Strategic Questions to Informed Action</div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-foreground">
                A focused approach to complex{" "}
                <span className="font-editorial italic font-normal text-azure">
                  leadership decisions.
                </span>
              </h2>
              <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                Every organization faces a different combination of strategic priorities, operating
                challenges, and emerging risks. Advisory engagements are shaped around the
                leadership questions that matter most.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADVISORY_ENGAGEMENT_APPROACH.map((step) => (
              <Reveal key={step.number} className="h-full">
                <div className="h-full border-t-2 border-azure/40 pt-6">
                  <div className="font-sans text-xs font-semibold tracking-[0.16em] text-azure tabular-nums mb-3">
                    {step.number}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ENGAGEMENT FORMATS */}
      <section className="py-20 md:py-24 bg-secondary/40 border-b border-border">
        <div className="container-x grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <div className="eyebrow mb-3.5">Engagement Formats</div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-[1.15] text-foreground">
              Advisory engagements shaped around your{" "}
              <span className="font-editorial italic font-normal text-azure">priorities.</span>
            </h2>
            <p className="mt-4 text-base text-muted-foreground leading-relaxed">
              Engagements are tailored to organizational priorities, leadership requirements, and
              the scope of strategic support needed.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {ADVISORY_ENGAGEMENT_FORMATS.map((format) => (
                <div
                  key={format}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card px-5 py-4"
                >
                  <span className="h-2 w-2 rounded-full bg-azure shrink-0" />
                  <span className="font-sans text-sm font-medium text-foreground">{format}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 8. BOOKS & THOUGHT LEADERSHIP */}
      <section className="py-20 md:py-28 border-b border-border bg-background">
        <div className="container-x">
          <Reveal>
            <div className="max-w-3xl mb-14">
              <div className="eyebrow mb-3.5">Perspectives for the Intelligent Enterprise</div>
              <h2 className="font-display text-3xl md:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-foreground">
                Ideas that challenge how leaders think about the{" "}
                <span className="font-editorial italic font-normal text-azure">future.</span>
              </h2>
              <p className="mt-4 text-base md:text-lg text-muted-foreground leading-relaxed">
                Alpna J. Doshi&apos;s Superintelligence trilogy explores the strategic, human, and
                cybersecurity dimensions of artificial intelligence. Together, these works provide
                perspectives for board directors and executive leaders navigating technological
                disruption.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {superintelligenceBooks.map((book) => {
              const fullTitle = getFullBookTitle(book);
              return (
                <Reveal key={book.id} className="h-full">
                  <div className="group h-full flex flex-col p-6 sm:p-7 rounded-3xl bg-card border border-border/80 shadow-soft">
                    <div className="w-32 mx-auto h-[192px] flex items-center justify-center shrink-0">
                      <Link
                        to="/books/$slug"
                        params={{ slug: book.slug }}
                        tabIndex={-1}
                        aria-hidden="true"
                        className="block w-full rounded-xl overflow-hidden shadow-elegant border border-border/80 bg-background"
                      >
                        <img
                          src={book.coverImage}
                          alt={book.coverAlt ?? `${fullTitle} official book cover`}
                          loading="lazy"
                          className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </Link>
                    </div>

                    <div className="flex-1 flex flex-col text-center mt-5">
                      <div className="font-sans text-[11px] font-semibold uppercase tracking-wider text-azure mb-1.5">
                        {book.series} · Book {book.seriesNumber}
                      </div>
                      <h3 className="font-display text-xl font-semibold text-foreground leading-snug">
                        <Link
                          to="/books/$slug"
                          params={{ slug: book.slug }}
                          className="hover:text-azure transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                          {book.title}
                        </Link>
                      </h3>
                      <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                        {book.shortDescription}
                      </p>

                      <div className="pt-5 mt-auto space-y-4">
                        <div className="flex justify-center">
                          <Link
                            to="/books/$slug"
                            params={{ slug: book.slug }}
                            aria-label={`View ${fullTitle}`}
                            className="group/btn inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            <span>View Book</span>
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>

                        <div className="pt-3.5 border-t border-border/60">
                          <BookPlatformLinks
                            bookTitle={fullTitle}
                            amazonUrl={book.amazonUrl}
                            books2ReadUrl={book.books2ReadUrl}
                            spotifyUrl={book.spotifyUrl}
                            align="center"
                            compact
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. EXECUTIVE SPEAKING & PROFESSIONAL PERSPECTIVES */}
      <section className="py-20 md:py-28 bg-secondary/40 border-b border-border">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-12">
            <Reveal>
              <div className="max-w-2xl">
                <div className="eyebrow mb-3.5">Executive Speaking &amp; Perspectives</div>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-[1.15] text-foreground">
                  Extending the conversation beyond the{" "}
                  <span className="font-editorial italic font-normal text-azure">boardroom.</span>
                </h2>
                <p className="mt-4 text-base text-muted-foreground leading-relaxed">
                  Through executive discussions, professional forums, and speaking engagements,
                  Alpna explores the leadership implications of artificial intelligence, digital
                  transformation, corporate governance, and enterprise risk.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <a
                href="/alpna#speaking"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-azure transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Explore Speaking &amp; Thought Leadership</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </Reveal>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {ADVISORY_SPEAKING_HIGHLIGHTS.map((item) => (
              <Reveal key={item.event}>
                <div className="h-full flex items-start gap-4 rounded-2xl border border-border bg-card p-6">
                  <div className="h-10 w-10 rounded-xl gradient-hero grid place-items-center shrink-0 mt-0.5">
                    <Mic className="h-4 w-4 text-cream" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold text-foreground leading-snug">
                      {item.event}
                    </h3>
                    <div className="text-xs uppercase tracking-[0.1em] text-muted-foreground mt-1">
                      {item.location} · {item.date}
                    </div>
                    <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-20 md:py-28 border-b border-border bg-background">
        <div className="container-x grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-start">
          <Reveal>
            <div className="eyebrow mb-3.5">Frequently Asked Questions</div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight leading-[1.15] text-foreground">
              Clear answers before you{" "}
              <span className="font-editorial italic font-normal text-azure">engage.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.08}>
            <Accordion type="single" collapsible className="border-t border-border">
              {ADVISORY_FAQS.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id} className="border-border">
                  <AccordionTrigger className="py-5 text-base font-display font-semibold text-foreground hover:no-underline hover:text-azure">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed pb-5">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      {/* 10B. AI READINESS ASSESSMENT INVITATION */}
      <section className="py-12 md:py-16 bg-secondary/30 border-b border-border">
        <div className="container-x">
          <AIReadinessCallout
            eyebrow="Boardroom & Executive Diagnostic"
            heading="Assess Your Enterprise AI Readiness"
            description="Support board-level AI oversight and executive alignment by evaluating where your organization stands across strategy, data, technology, execution, governance, and people."
            ctaLabel="Discover Your AI Readiness"
          />
        </div>
      </section>

      {/* 11. FINAL CONVERSION SECTION */}
      <section className="py-20 md:py-24 bg-background">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-3xl gradient-hero px-8 py-14 sm:px-12 sm:py-16 md:p-20 text-cream">
            <div
              aria-hidden="true"
              className="absolute inset-0 [background:radial-gradient(640px_320px_at_85%_20%,oklch(0.72_0.14_220/.2),transparent_65%)]"
            />
            <div className="relative max-w-2xl">
              <div className="eyebrow-light mb-4">The Next Strategic Decision Starts Here</div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.08]">
                <span className="block">Navigate complexity.</span>
                <span className="block mt-1 font-editorial italic font-normal text-cyan-glow">
                  Lead with clarity.
                </span>
              </h2>
              <p className="mt-5 text-base sm:text-lg text-cream/85 leading-relaxed">
                Whether your organization is evaluating AI opportunities, strengthening board-level
                governance, modernizing enterprise technology, or navigating a complex
                transformation, the right strategic conversation can help clarify the path forward.
              </p>

              <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <Link
                  to="/contact"
                  search={{ topic: ADVISORY_CONTACT_TOPIC }}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cream text-navy-deep px-7 py-3.5 text-sm font-semibold hover:bg-white transition-colors shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                >
                  <span>Request an Advisory Consultation</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  to="/alpna"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-cream/35 bg-navy-deep/25 text-cream px-7 py-3.5 text-sm font-semibold hover:bg-cream/15 hover:border-cream/65 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                >
                  <span>Connect With Our Leadership</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
