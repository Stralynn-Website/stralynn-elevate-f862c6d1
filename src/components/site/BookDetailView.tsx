import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen, Shield, Users } from "lucide-react";
import { BookPlatformLinks } from "./BookPlatformLinks";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../ui/breadcrumb";
import {
  getFullBookTitle,
  getRelatedBooks,
  getSavingAnimalBooks,
  getSuperintelligenceBooks,
  type Book,
} from "../../data/alpna-books";
import alpnaPortrait from "../../assets/leadership/alpna-doshi.jpeg";

export interface BookDetailViewProps {
  book: Book;
}

interface PublicationDetailItem {
  label: string;
  value: string;
  mono?: boolean;
}

function buildPublicationDetails(book: Book): PublicationDetailItem[] {
  const items: PublicationDetailItem[] = [{ label: "Author", value: book.author }];

  if (book.series && book.seriesNumber !== undefined) {
    const seriesDisplay =
      book.seriesSlug === "saving-animal"
        ? `${book.series} — Book ${book.seriesNumber} (${book.publicationCategory})`
        : `${book.series} — Book ${book.seriesNumber} (${book.seriesLabel})`;
    items.push({ label: "Series", value: seriesDisplay });
  }

  items.push({ label: "Category", value: book.publicationCategory });

  if (book.ebookFormat) {
    items.push({ label: "Format", value: book.ebookFormat });
  }

  items.push({ label: book.publicationDateLabel, value: book.publicationDate });

  if (book.ebookReleaseDate && book.publicationDateLabel !== "eBook Release Date") {
    items.push({ label: "eBook Release Date", value: book.ebookReleaseDate });
  }

  items.push(
    { label: "Publisher", value: book.publisher },
    { label: "Language", value: book.language },
  );

  if (book.paperbackPages !== undefined) {
    items.push({ label: "Paperback Length", value: `${book.paperbackPages} pages` });
  }

  if (book.paperbackIsbn13) {
    items.push({ label: "Paperback ISBN-13", value: book.paperbackIsbn13, mono: true });
  }

  if (book.ebookIsbn13) {
    items.push({ label: "eBook ISBN-13", value: book.ebookIsbn13, mono: true });
  }

  if (book.genres && book.genres.length > 0) {
    items.push({ label: "Genres", value: book.genres.join(", ") });
  }

  items.push({ label: "Subject", value: book.subject });

  return items;
}

export function BookDetailView({ book }: BookDetailViewProps) {
  const fullTitle = getFullBookTitle(book);
  const relatedBooks = getRelatedBooks(book.slug);
  const superintelligenceBooks = getSuperintelligenceBooks();
  const savingAnimalBooks = getSavingAnimalBooks();
  const isSavingAnimal = book.seriesSlug === "saving-animal";
  const isStandalone = book.seriesSlug === "standalone";
  const hasPromotionalArtwork = book.artworkPresentation === "promotional";
  const publicationDetails = buildPublicationDetails(book);
  const coverAltText = book.coverAlt ?? `${fullTitle} official book cover`;
  const seriesBadgeCount = isSavingAnimal ? "Book 1" : `Book ${book.seriesNumber} of 3`;
  const seriesBadgeSuffix = isSavingAnimal ? book.publicationCategory : book.seriesLabel;
  const moreFromAuthorBooks = isStandalone
    ? [...superintelligenceBooks, ...savingAnimalBooks]
    : superintelligenceBooks;

  return (
    <>
      {/* A & B. BREADCRUMB + HERO */}
      <section className="relative pt-28 pb-16 md:pt-36 md:pb-24 gradient-hero text-cream overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-35 [background:radial-gradient(800px_420px_at_80%_0%,oklch(0.72_0.14_220/.42),transparent_60%),radial-gradient(600px_400px_at_5%_100%,oklch(0.55_0.16_240/.35),transparent_60%)]"
        />

        <div className="container-x relative">
          {/* Compact Breadcrumb */}
          <Breadcrumb className="mb-8 md:mb-10">
            <BreadcrumbList className="text-xs sm:text-[13px] text-cream/70">
              <BreadcrumbItem>
                <BreadcrumbLink asChild className="text-cream/70 hover:text-cream">
                  <Link
                    to="/"
                    className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
                  >
                    Home
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-cream/40" />
              <BreadcrumbItem>
                <BreadcrumbLink asChild className="text-cream/70 hover:text-cream">
                  <Link
                    to={isSavingAnimal ? "/csr" : "/alpna"}
                    hash={isSavingAnimal ? undefined : "books"}
                    className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
                  >
                    {isSavingAnimal ? "Corporate Social Responsibility" : "Books"}
                  </Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="text-cream/40" />
              <BreadcrumbItem>
                <BreadcrumbPage className="text-cream font-medium">{book.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          {/* Two-Column Editorial Hero (or Single-Column Typographic Hero for Promotional-Only Titles) */}
          <div
            className={
              hasPromotionalArtwork
                ? "max-w-3xl"
                : "grid lg:grid-cols-[minmax(0,320px)_1fr] xl:grid-cols-[minmax(0,350px)_1fr] gap-10 lg:gap-14 xl:gap-16 items-center"
            }
          >
            {/* Left: Authentic Book Cover (omitted when only seasonal multi-book artwork exists) */}
            {!hasPromotionalArtwork && (
              <div className="w-full max-w-[260px] sm:max-w-[300px] lg:max-w-none mx-auto lg:mx-0">
                <div className="rounded-2xl overflow-hidden border border-cream/20 shadow-elegant bg-navy-deep/40">
                  <img src={book.coverImage} alt={coverAltText} className="block w-full h-auto" />
                </div>
              </div>
            )}

            {/* Right: Title, Subtitle, Author, Tagline, Summary, Actions & Key Metadata */}
            <div className="min-w-0">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-cream/20 bg-cream/8 backdrop-blur-xs px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-cyan-glow mb-5">
                {book.series && book.seriesNumber !== undefined ? (
                  <>
                    <span>
                      {book.series} {isSavingAnimal ? "Series" : "Trilogy"} · {seriesBadgeCount}
                    </span>
                    <span aria-hidden="true" className="text-cream/35">
                      |
                    </span>
                    <span className="text-cream">{seriesBadgeSuffix}</span>
                  </>
                ) : (
                  <>
                    <span>{book.publicationCategory}</span>
                    {book.genres && book.genres.length > 0 && (
                      <>
                        <span aria-hidden="true" className="text-cream/35">
                          |
                        </span>
                        <span className="text-cream">{book.genres[0]}</span>
                      </>
                    )}
                  </>
                )}
              </div>

              <h1
                className={
                  isStandalone
                    ? "font-editorial text-[42px] sm:text-[54px] lg:text-[62px] font-normal leading-[1.06] tracking-[-0.01em] text-cream"
                    : "font-display text-[32px] sm:text-[40px] lg:text-[46px] font-semibold leading-[1.12] tracking-[-0.025em] text-cream"
                }
              >
                {book.title}
              </h1>

              {book.officialSubtitle && (
                <p className="mt-2 font-sans text-xl sm:text-2xl font-medium text-cream/90 tracking-tight leading-snug">
                  {book.officialSubtitle}
                </p>
              )}

              <p className="mt-3 font-sans text-sm sm:text-base text-cream/75">
                By <span className="font-semibold text-cream">{book.author}</span>
                {book.notableDistinction && (
                  <span className="text-cream/65"> · {book.notableDistinction}</span>
                )}
              </p>

              {/* Editorial Tagline — kept distinct from official subtitle */}
              {book.editorialTagline && (
                <p className="mt-4 pl-3.5 border-l-2 border-cyan-glow/75 font-sans text-sm sm:text-base font-medium text-cyan-glow leading-snug">
                  {book.editorialTagline}
                </p>
              )}

              <p className="mt-5 font-sans text-base sm:text-lg text-cream/85 leading-[1.65] max-w-2xl">
                {book.shortDescription}
              </p>

              <div className="mt-7">
                <BookPlatformLinks
                  bookTitle={fullTitle}
                  amazonUrl={book.amazonUrl}
                  amazonPaperbackUrl={book.amazonPaperbackUrl}
                  amazonHardcoverUrl={book.amazonHardcoverUrl}
                  books2ReadUrl={book.books2ReadUrl}
                  spotifyUrl={book.spotifyUrl}
                  align="start"
                  variant="detailed"
                  surface="dark"
                />
              </div>

              {/* Compact Verified Metadata Strip */}
              <div className="mt-7 pt-5 border-t border-cream/15 flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-cream/80 font-sans">
                <span>
                  <strong className="font-medium text-cream">{book.publicationDateLabel}:</strong>{" "}
                  {book.publicationDate}
                </span>
                {book.ebookReleaseDate && book.publicationDateLabel !== "eBook Release Date" && (
                  <span>
                    <strong className="font-medium text-cream">eBook Release:</strong>{" "}
                    {book.ebookReleaseDate}
                  </span>
                )}
                {book.ebookFormat && (
                  <span>
                    <strong className="font-medium text-cream">Format:</strong> {book.ebookFormat}
                  </span>
                )}
                {book.paperbackPages !== undefined && (
                  <span>
                    <strong className="font-medium text-cream">Paperback:</strong>{" "}
                    {book.paperbackPages} pages
                  </span>
                )}
                <span>
                  <strong className="font-medium text-cream">Publisher:</strong> {book.publisher}
                </span>
                <span>
                  <strong className="font-medium text-cream">Language:</strong> {book.language}
                </span>
                {isStandalone && book.ebookIsbn13 && (
                  <span>
                    <strong className="font-medium text-cream">eBook ISBN-13:</strong>{" "}
                    <span className="tabular-nums">{book.ebookIsbn13}</span>
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C & E. ABOUT THE BOOK + WHO SHOULD READ THIS BOOK */}
      <section className="py-16 md:py-22 border-b border-border bg-background">
        <div className="container-x grid lg:grid-cols-[minmax(0,1fr)_360px] gap-12 lg:gap-16 items-start">
          {/* Editorial Overview */}
          <div className="max-w-3xl">
            <div className="eyebrow text-azure mb-3">Overview</div>
            <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
              {isStandalone ? "About the Novel" : "About the Book"}
            </h2>
            <div className="mt-6 space-y-5 font-sans text-base sm:text-[17px] text-muted-foreground leading-[1.68]">
              {book.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Intended Audience & Subject Brief */}
          <aside className="rounded-2xl border border-border bg-secondary/40 p-6 sm:p-7 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-azure mb-2.5">
                <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Audience</span>
              </div>
              <h2 className="font-display text-lg font-semibold tracking-tight text-foreground">
                Who Should Read This Book
              </h2>
              <p className="mt-2.5 font-sans text-sm sm:text-base text-muted-foreground leading-[1.65]">
                {book.intendedAudience}
              </p>
            </div>

            <div className="pt-5 border-t border-border/80">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                <Shield className="h-3.5 w-3.5 text-azure shrink-0" aria-hidden="true" />
                <span>Subject Categories</span>
              </div>
              <p className="font-sans text-sm text-foreground font-medium leading-relaxed">
                {book.subject}
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* D. KEY THEMES */}
      <section className="py-16 md:py-20 bg-secondary/35 border-b border-border">
        <div className="container-x">
          <div className="max-w-2xl mb-10 md:mb-12">
            <div className="eyebrow text-azure mb-2.5">Core Concepts</div>
            <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
              Key Themes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {book.keyThemes.map((theme, idx) => (
              <div
                key={theme.title}
                className="rounded-2xl border border-border bg-card p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="font-sans text-xs font-semibold tracking-wider text-azure tabular-nums mb-3">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground leading-snug">
                    {theme.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-sm sm:text-[15px] text-muted-foreground leading-[1.65]">
                    {theme.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. PUBLICATION DETAILS */}
      <section className="py-16 md:py-20 border-b border-border bg-background">
        <div className="container-x">
          <div className="max-w-2xl mb-8 md:mb-10">
            <div className="eyebrow text-azure mb-2.5">Edition Record</div>
            <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
              Publication Details
            </h2>
          </div>

          <dl className="rounded-2xl border border-border bg-card p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {publicationDetails.map((item) => (
              <div key={item.label} className="space-y-1">
                <dt className="font-sans text-[13px] font-medium text-muted-foreground">
                  {item.label}
                </dt>
                <dd
                  className={`font-sans text-sm sm:text-base font-medium text-foreground ${
                    item.mono ? "tabular-nums" : ""
                  }`}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* F2. SECONDARY PROMOTIONAL ARTWORK (when standalone cover is not yet available) */}
      {hasPromotionalArtwork && (
        <section className="py-16 md:py-20 border-b border-border bg-background">
          <div className="container-x max-w-4xl">
            <div className="mb-6">
              <div className="eyebrow text-azure mb-2">Promotional Artwork</div>
              <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
                {book.artworkLabel ?? "Featured Publication Artwork"}
              </h2>
            </div>

            <figure className="rounded-2xl border border-border bg-secondary/40 p-3 sm:p-4 shadow-soft">
              <div className="w-full aspect-[16/9] overflow-hidden rounded-xl bg-navy-deep/5">
                <img
                  src={book.coverImage}
                  alt={coverAltText}
                  width={book.coverWidth}
                  height={book.coverHeight}
                  className="block h-full w-full object-contain"
                  loading="lazy"
                />
              </div>
              {book.artworkCaption && (
                <figcaption className="mt-3 px-1 font-sans text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {book.artworkCaption}
                </figcaption>
              )}
            </figure>
          </div>
        </section>
      )}

      {/* G. ABOUT THE AUTHOR */}
      <section className="py-16 md:py-20 bg-secondary/35 border-b border-border">
        <div className="container-x">
          <div className="grid md:grid-cols-[minmax(0,220px)_1fr] lg:grid-cols-[minmax(0,250px)_1fr] gap-8 md:gap-12 items-center max-w-5xl">
            <div className="w-44 sm:w-52 md:w-full mx-auto md:mx-0">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] border border-border shadow-soft bg-card">
                <img
                  src={alpnaPortrait}
                  alt="Alpna J. Doshi, NACD.DC — Founder CEO & Board Chairwoman of Stralynn"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div>
              <div className="eyebrow text-azure mb-2.5">Author</div>
              <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
                About the Author
              </h2>
              <p className="mt-1.5 font-sans text-sm font-semibold text-navy">
                Alpna J. Doshi, NACD.DC — Founder CEO &amp; Board Chairwoman, Stralynn
              </p>
              <p className="mt-4 font-sans text-base text-muted-foreground leading-[1.68]">
                Alpna J. Doshi is Board Chairwoman and Founder CEO of Stralynn Consulting Services,
                Inc, an AI-powered digital transformation hi-tech organization for enterprise and US
                government sector with Headquarters in Nashville, TN, and coverage for the entire
                US. A former Fortune 500 CIO at Royal Philips and Reliance Group, Alpna has led some
                of the industry&apos;s most complex transformations and is considered to have left a
                legacy. A Thoma Bravo Operating Partner alumna, a former board member at Mimecast
                and Private entities, and an NACD-Certified director, Alpna speaks on agentic AI,
                data strategy, and human-centric transformation, board governance, and women
                leadership.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/alpna"
                  className="group inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-3 text-sm font-semibold hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span>Explore Author Profile</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                {isSavingAnimal && (
                  <Link
                    to="/csr"
                    className="group inline-flex items-center gap-2 rounded-full border border-navy/25 bg-card text-navy px-6 py-3 text-sm font-semibold hover:bg-navy hover:text-cream transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <span>Explore Corporate Social Responsibility</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. SERIES NAVIGATION: TRILOGY RELATED BOOKS OR INDEPENDENT AUTHOR NONFICTION */}
      {relatedBooks.length > 0 ? (
        <section className="py-16 md:py-24 bg-background">
          <div className="container-x">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-12">
              <div>
                <div className="eyebrow text-azure mb-2.5">Build. Reckon. Defend.</div>
                <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
                  Explore the Series
                </h2>
              </div>

              {/* Compact Trilogy Progression Navigation (Superintelligence Series Only) */}
              <nav
                aria-label="The Superintelligence Trilogy progression"
                className="flex flex-wrap items-center gap-2"
              >
                {superintelligenceBooks.map((seriesBook) => {
                  const isCurrent = seriesBook.slug === book.slug;
                  const badgeText = `0${seriesBook.seriesNumber} ${seriesBook.seriesLabel}`;

                  if (isCurrent) {
                    return (
                      <span
                        key={seriesBook.slug}
                        aria-current="page"
                        className="inline-flex items-center gap-2 rounded-full bg-navy-deep text-cream px-4 py-2 text-xs font-semibold"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-cyan-glow" aria-hidden="true" />
                        <span>{badgeText}</span>
                      </span>
                    );
                  }

                  return (
                    <Link
                      key={seriesBook.slug}
                      to="/books/$slug"
                      params={{ slug: seriesBook.slug }}
                      title={`${seriesBook.title}: ${seriesBook.seriesFocus}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground/80 hover:border-azure/50 hover:text-azure transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span>{badgeText}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
              {relatedBooks.map((rel) => {
                const relDisplayTitle = getFullBookTitle(rel);

                return (
                  <div
                    key={rel.slug}
                    className="group flex flex-col sm:flex-row gap-6 p-6 rounded-2xl border border-border bg-card shadow-soft hover:border-azure/40 transition-colors h-full"
                  >
                    <div className="w-28 sm:w-32 shrink-0 mx-auto sm:mx-0">
                      <Link
                        to="/books/$slug"
                        params={{ slug: rel.slug }}
                        tabIndex={-1}
                        aria-hidden="true"
                        className="block rounded-xl overflow-hidden border border-border bg-background shadow-xs"
                      >
                        <img
                          src={rel.coverImage}
                          alt={rel.coverAlt ?? `${relDisplayTitle} cover`}
                          className="block w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      </Link>
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="font-sans text-xs font-semibold uppercase tracking-wider text-azure mb-1.5">
                          Book {rel.seriesNumber} · {rel.seriesLabel} — {rel.seriesFocus}
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-foreground leading-snug">
                          <Link
                            to="/books/$slug"
                            params={{ slug: rel.slug }}
                            className="hover:text-azure transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {rel.title}
                          </Link>
                        </h3>
                        {rel.officialSubtitle && (
                          <p className="mt-0.5 font-sans text-sm font-medium text-foreground/80">
                            {rel.officialSubtitle}
                          </p>
                        )}
                        <p className="mt-2.5 font-sans text-sm text-muted-foreground leading-[1.6]">
                          {rel.shortDescription}
                        </p>
                      </div>

                      <div className="pt-5 mt-auto space-y-3.5">
                        <div>
                          <Link
                            to="/books/$slug"
                            params={{ slug: rel.slug }}
                            className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-5 py-2 text-xs sm:text-sm font-semibold hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            aria-label={`View ${relDisplayTitle}`}
                          >
                            <span>View Book</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                          </Link>
                        </div>

                        <div className="pt-3 border-t border-border/60">
                          <BookPlatformLinks
                            bookTitle={relDisplayTitle}
                            amazonUrl={rel.amazonUrl}
                            books2ReadUrl={rel.books2ReadUrl}
                            spotifyUrl={rel.spotifyUrl}
                            align="start"
                            compact
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ) : (
        <section className="py-16 md:py-24 bg-background">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6 mb-10 md:mb-12">
              <div>
                <div className="eyebrow text-azure mb-2.5">
                  {isStandalone
                    ? "Nonfiction Trilogy & Fiction · Explore the Catalog"
                    : "Separate Nonfiction Trilogy · AI & Executive Governance"}
                </div>
                <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-foreground leading-[1.2]">
                  {isStandalone ? "Explore More Publications" : "More from the Author"}
                </h2>
                <p className="mt-2 font-sans text-sm sm:text-base text-muted-foreground max-w-2xl">
                  {isStandalone
                    ? "Explore Alpna Jain Doshi's other published works, including The Superintelligence nonfiction trilogy and The Kindness Rebellion."
                    : "In addition to her fiction debut, Alpna Jain Doshi is the author of The Superintelligence nonfiction trilogy on enterprise AI, work, and cybersecurity."}
                </p>
              </div>
              <Link
                to="/alpna"
                hash="books"
                className="font-sans text-sm font-semibold inline-flex items-center gap-1.5 text-navy hover:text-azure transition-colors"
              >
                <span>View all publications</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div
              className={
                isStandalone
                  ? "grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch"
                  : "grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
              }
            >
              {moreFromAuthorBooks.map((otherBook) => {
                const otherDisplayTitle = getFullBookTitle(otherBook);
                const otherBadge =
                  otherBook.seriesSlug === "saving-animal"
                    ? `${otherBook.series} · Novel`
                    : otherBook.series
                      ? `${otherBook.series} · Book ${otherBook.seriesNumber}`
                      : otherBook.publicationCategory;

                return (
                  <div
                    key={otherBook.slug}
                    className="group flex flex-col p-6 rounded-2xl border border-border bg-card shadow-soft hover:border-azure/40 transition-colors h-full"
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <Link
                        to="/books/$slug"
                        params={{ slug: otherBook.slug }}
                        tabIndex={-1}
                        aria-hidden="true"
                        className="w-20 shrink-0 rounded-lg overflow-hidden border border-border bg-background shadow-xs"
                      >
                        <img
                          src={otherBook.coverImage}
                          alt={otherBook.coverAlt ?? `${otherDisplayTitle} cover`}
                          className="block w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]"
                          loading="lazy"
                        />
                      </Link>
                      <div className="min-w-0">
                        <div className="font-sans text-[11px] font-semibold uppercase tracking-wider text-azure mb-1">
                          {otherBadge}
                        </div>
                        <h3 className="font-display text-base font-semibold tracking-tight text-foreground leading-snug">
                          <Link
                            to="/books/$slug"
                            params={{ slug: otherBook.slug }}
                            className="hover:text-azure transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {otherBook.title}
                          </Link>
                        </h3>
                        {otherBook.officialSubtitle && (
                          <p className="mt-0.5 font-sans text-xs font-medium text-foreground/75">
                            {otherBook.officialSubtitle}
                          </p>
                        )}
                      </div>
                    </div>

                    <p className="font-sans text-sm text-muted-foreground leading-[1.6] mb-5">
                      {otherBook.shortDescription}
                    </p>

                    <div className="mt-auto">
                      <Link
                        to="/books/$slug"
                        params={{ slug: otherBook.slug }}
                        className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-5 py-2 text-xs font-semibold hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        aria-label={`View ${otherDisplayTitle}`}
                      >
                        <span>View Book</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
