import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { BookPlatformLinks } from "./BookPlatformLinks";
import { getAuthorProfileBooks, getFullBookTitle } from "../../data/alpna-books";

export function BooksSection() {
  const publications = getAuthorProfileBooks();
  const portraitBooks = publications.filter((book) => book.artworkPresentation !== "promotional");
  const promotionalBooks = publications.filter(
    (book) => book.artworkPresentation === "promotional",
  );

  return (
    <div>
      {/* Section Header */}
      <div className="max-w-2xl mb-10 md:mb-12">
        <div className="font-sans inline-flex items-center gap-2 rounded-full border border-azure/20 bg-azure/5 px-3.5 py-1 text-xs uppercase tracking-wider text-azure font-semibold mb-3.5">
          <BookOpen className="h-3.5 w-3.5 text-azure" aria-hidden="true" />
          <span>Author Bibliography</span>
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-tight text-foreground leading-[1.15]">
          Books &amp;{" "}
          <span className="font-editorial italic font-normal text-azure">Publications</span>
        </h2>
        <p className="font-sans mt-3 text-base md:text-lg text-muted-foreground leading-relaxed">
          Exploring technology, leadership, humanity and compassion through the written word.
        </p>
      </div>

      {/* Unified Four-Book Responsive Grid: 1 col mobile, 2 cols tablet, 4 cols large desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
        {portraitBooks.map((book) => {
          const fullTitle = getFullBookTitle(book);
          const coverAltText = book.coverAlt ?? `${fullTitle} official book cover`;
          const seriesBadge =
            book.seriesSlug === "saving-animal"
              ? `${book.series} · Novel`
              : book.series
                ? `${book.series} · Book ${book.seriesNumber}`
                : book.publicationCategory;

          return (
            <div
              key={book.id}
              className="group flex flex-col p-6 rounded-3xl bg-card border border-border/80 shadow-soft hover-lift transition-all duration-300 h-full"
            >
              {/* Uniform Portrait Cover Container preserving authentic cover proportions */}
              <div className="w-36 mx-auto h-[216px] flex items-center justify-center shrink-0">
                <Link
                  to="/books/$slug"
                  params={{ slug: book.slug }}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="block w-full rounded-xl overflow-hidden shadow-elegant border border-border/80 bg-background"
                >
                  <img
                    src={book.coverImage}
                    alt={coverAltText}
                    className="block w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>
              </div>

              {/* Book Details */}
              <div className="flex-1 min-w-0 flex flex-col text-center mt-5">
                <div className="font-sans text-[11px] font-semibold uppercase tracking-wider text-azure mb-1.5">
                  {seriesBadge}
                </div>

                <h3 className="font-display text-lg font-semibold tracking-tight text-foreground leading-snug">
                  <Link
                    to="/books/$slug"
                    params={{ slug: book.slug }}
                    className="hover:text-azure transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {book.title}
                  </Link>
                </h3>

                {book.officialSubtitle && (
                  <p className="mt-1 font-sans text-xs sm:text-[13px] font-medium text-foreground/80 leading-snug">
                    {book.officialSubtitle}
                  </p>
                )}

                <p className="font-sans text-xs text-muted-foreground mt-1.5">by {book.author}</p>

                <p className="font-sans mt-3 text-sm text-muted-foreground font-normal leading-relaxed">
                  {book.shortDescription}
                </p>

                {/* Aligned View Book CTA & Consistent-Height Platform Row */}
                <div className="pt-5 mt-auto space-y-4">
                  <div className="flex justify-center">
                    <Link
                      to="/books/$slug"
                      params={{ slug: book.slug }}
                      className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      aria-label={`View ${fullTitle}`}
                    >
                      <span>View Book</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Link>
                  </div>

                  <div className="pt-3.5 border-t border-border/60 md:min-h-[136px] flex flex-col justify-start">
                    <BookPlatformLinks
                      bookTitle={fullTitle}
                      amazonUrl={book.amazonUrl}
                      amazonPaperbackUrl={book.amazonPaperbackUrl}
                      amazonHardcoverUrl={book.amazonHardcoverUrl}
                      books2ReadUrl={book.books2ReadUrl}
                      spotifyUrl={book.spotifyUrl}
                      align="center"
                      compact
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Featured Landscape Publication Card (preserves full 16:9 promotional artwork without cropping) */}
      {promotionalBooks.length > 0 && (
        <div className="mt-6 space-y-6">
          {promotionalBooks.map((book) => {
            const fullTitle = getFullBookTitle(book);
            const coverAltText = book.coverAlt ?? `${fullTitle} promotional artwork`;
            const categoryBadge =
              book.genres && book.genres.length > 0
                ? `${book.publicationCategory} · ${book.genres[0]}`
                : book.publicationCategory;

            return (
              <div
                key={book.id}
                className="group flex flex-col lg:flex-row gap-6 lg:gap-10 p-6 sm:p-7 rounded-3xl bg-card border border-border/80 shadow-soft hover-lift transition-all duration-300 items-center"
              >
                <div className="w-full lg:w-[46%] shrink-0">
                  <Link
                    to="/books/$slug"
                    params={{ slug: book.slug }}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="block w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-elegant border border-border/80 bg-secondary"
                  >
                    <img
                      src={book.coverImage}
                      alt={coverAltText}
                      width={book.coverWidth}
                      height={book.coverHeight}
                      className="block h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </Link>
                  {book.artworkLabel && (
                    <p className="mt-2 font-sans text-[11px] font-medium text-muted-foreground text-center lg:text-left">
                      {book.artworkLabel}
                    </p>
                  )}
                </div>

                <div className="flex-1 min-w-0 flex flex-col text-center lg:text-left w-full">
                  <div className="font-sans text-[11px] font-semibold uppercase tracking-wider text-azure mb-1.5">
                    {categoryBadge}
                  </div>

                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-foreground leading-snug">
                    <Link
                      to="/books/$slug"
                      params={{ slug: book.slug }}
                      className="hover:text-azure transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {book.title}
                    </Link>
                  </h3>

                  {book.officialSubtitle && (
                    <p className="mt-1 font-sans text-sm font-medium text-foreground/80 leading-snug">
                      {book.officialSubtitle}
                    </p>
                  )}

                  <p className="font-sans text-xs sm:text-sm text-muted-foreground mt-1.5">
                    by {book.author}
                  </p>

                  <p className="font-sans mt-3.5 text-sm sm:text-base text-muted-foreground font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    {book.shortDescription}
                  </p>

                  <div className="pt-6 mt-auto flex flex-col sm:flex-row lg:flex-row items-center lg:items-center justify-center lg:justify-start gap-5 sm:gap-7">
                    <Link
                      to="/books/$slug"
                      params={{ slug: book.slug }}
                      className="group/btn font-sans inline-flex shrink-0 items-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                      aria-label={`View ${fullTitle}`}
                    >
                      <span>View Book</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </Link>

                    <div className="sm:pl-6 sm:border-l sm:border-border/70">
                      <BookPlatformLinks
                        bookTitle={fullTitle}
                        amazonUrl={book.amazonUrl}
                        amazonPaperbackUrl={book.amazonPaperbackUrl}
                        amazonHardcoverUrl={book.amazonHardcoverUrl}
                        books2ReadUrl={book.books2ReadUrl}
                        spotifyUrl={book.spotifyUrl}
                        align="center"
                        compact
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
