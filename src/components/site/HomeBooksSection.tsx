import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { BookPlatformLinks } from "./BookPlatformLinks";
import { getFullBookTitle, getSuperintelligenceBooks } from "../../data/alpna-books";

const HOME_SUMMARY_BY_SLUG: Record<string, string> = {
  "the-superintelligence-code":
    "The executive playbook for AI transformation: crack why enterprise programs fail, cross the chasm from pilot to production, and govern AI with boardroom confidence.",
  "the-superintelligence-reckoning":
    "A guide to navigating the new world being created by artificial intelligence — new economies, new institutions, new work, and new power.",
  "the-superintelligence-sentinel":
    "A boardroom and enterprise governance lighthouse for cyber defense in the age of superintelligence — defending against attacks at machine pace.",
};

export function HomeBooksSection() {
  const superintelligenceBooks = getSuperintelligenceBooks();
  return (
    <section className="py-20 md:py-28 bg-secondary/40 border-b border-border">
      <div className="container-x">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12 md:mb-14">
          <Reveal>
            <div>
              <div className="font-sans inline-flex items-center gap-2 rounded-full border border-azure/20 bg-azure/5 px-3.5 py-1 text-xs uppercase tracking-wider text-azure font-semibold mb-3.5">
                <BookOpen className="h-3.5 w-3.5 text-azure" />
                Publications &amp; Thought Leadership
              </div>
              <h2 className="font-sans text-3xl md:text-4xl lg:text-[42px] font-semibold tracking-tight text-foreground leading-[1.15]">
                Books by{" "}
                <span className="font-editorial italic font-normal text-azure">
                  Alpna Jain Doshi
                </span>
              </h2>
              <p className="font-sans mt-3 text-base md:text-lg text-muted-foreground max-w-2xl font-normal leading-relaxed">
                Exploring AI transformation, superintelligence, and the human future.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              to="/alpna"
              className="font-sans text-sm font-semibold inline-flex items-center gap-1.5 text-navy hover:text-azure transition-colors"
            >
              Speaker profile &amp; keynote talks <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Three-Column Desktop / Responsive Multi-Column Grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {superintelligenceBooks.map((book) => {
            const displayTitle =
              book.slug === "the-superintelligence-sentinel" ? getFullBookTitle(book) : book.title;
            const summary = HOME_SUMMARY_BY_SLUG[book.slug] ?? book.shortDescription;

            return (
              <StaggerItem key={book.id} className="h-full">
                <div className="group flex flex-col sm:flex-row md:flex-col items-center sm:items-start md:items-center gap-6 p-6 sm:p-7 md:p-7 rounded-3xl bg-card border border-border/80 shadow-soft hover-lift transition-all duration-300 h-full">
                  {/* Book Cover Image (~2:3 Portrait Aspect Ratio) */}
                  <div className="w-32 sm:w-36 md:w-36 lg:w-40 shrink-0 aspect-[2/3] rounded-2xl overflow-hidden shadow-elegant border border-border/80 bg-background relative">
                    <Link
                      to="/books/$slug"
                      params={{ slug: book.slug }}
                      tabIndex={-1}
                      aria-hidden="true"
                      className="block h-full w-full"
                    >
                      <img
                        src={book.coverImage}
                        alt={`${displayTitle} official book cover`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </Link>
                  </div>

                  {/* Book Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch text-center sm:text-left md:text-center">
                    <div>
                      <div className="font-sans text-xs uppercase tracking-wider font-medium text-azure mb-2 line-clamp-1">
                        By Alpna J. Doshi
                      </div>
                      <h3 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-foreground leading-snug">
                        <Link
                          to="/books/$slug"
                          params={{ slug: book.slug }}
                          className="hover:text-azure transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
                        >
                          {displayTitle}
                        </Link>
                      </h3>
                      <p className="font-sans mt-3 text-sm text-muted-foreground font-normal leading-relaxed">
                        {summary}
                      </p>
                    </div>

                    {/* View Book CTA Button & Platform Links */}
                    <div className="pt-6 mt-auto space-y-4">
                      <div className="flex justify-center sm:justify-start md:justify-center">
                        <Link
                          to="/books/$slug"
                          params={{ slug: book.slug }}
                          className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          aria-label={`View ${displayTitle}`}
                        >
                          <span>View Book</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </Link>
                      </div>

                      <div className="pt-3.5 border-t border-border/60">
                        <BookPlatformLinks
                          bookTitle={displayTitle}
                          amazonUrl={book.amazonUrl}
                          books2ReadUrl={book.books2ReadUrl}
                          spotifyUrl={book.spotifyUrl}
                          align="responsiveHome"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
