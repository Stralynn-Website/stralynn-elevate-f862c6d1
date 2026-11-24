import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./Reveal";
import { ALPNA_BOOKS } from "../../data/alpna-books";

const HOME_BOOKS = [
  {
    id: "the-superintelligence-code",
    title: "The Superintelligence Code",
    author: "Alpna J. Doshi",
    coverImage: ALPNA_BOOKS[0].coverImage,
    link: ALPNA_BOOKS[0].link || "https://books2read.com/u/bOQPRJ",
    eyebrow: "By Alpna J. Doshi",
    description:
      "The executive playbook for AI transformation: crack why enterprise programs fail, cross the chasm from pilot to production, and govern AI with boardroom confidence.",
  },
  {
    id: "the-superintelligence-reckoning",
    title: "The Superintelligence Reckoning",
    author: "Alpna Jain Doshi",
    coverImage: ALPNA_BOOKS[1].coverImage,
    link:
      ALPNA_BOOKS[1].link ||
      "https://www.amazon.in/Superintelligence-Reckoning-Human-Edge/dp/B0HPCNM44Z",
    eyebrow: "By Alpna J. Doshi",
    description:
      "A guide to navigating the new world being created by artificial intelligence — new economies, new institutions, new work, and new power.",
  },
  {
    id: "the-superintelligence-sentinel",
    title: "The Superintelligence Sentinel: Cyber Defense, a Double-Edged Sword",
    author: "Alpna J. Doshi",
    coverImage: ALPNA_BOOKS[2].coverImage,
    link: ALPNA_BOOKS[2].link,
    eyebrow: "By Alpna J. Doshi",
    description:
      "A boardroom and enterprise governance lighthouse for cyber defense in the age of superintelligence — defending against attacks at machine pace.",
  },
];

export function HomeBooksSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary/40 border-b border-border">
      <div className="container-x">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 mb-12 md:mb-14">
          <Reveal>
            <div>
              <div className="font-sans inline-flex items-center gap-2 rounded-full border border-azure/20 bg-azure/5 px-3.5 py-1 text-xs uppercase tracking-wider text-azure font-semibold mb-3.5">
                <BookOpen className="h-3.5 w-3.5 text-azure" />
                Publications & Thought Leadership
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
              Speaker profile & keynote talks <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        {/* Three-Column Desktop / Responsive Multi-Column Grid */}
        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {HOME_BOOKS.map((book) => (
            <StaggerItem key={book.id} className="h-full">
              <div className="group flex flex-col sm:flex-row md:flex-col items-center sm:items-start md:items-center gap-6 p-6 sm:p-7 md:p-7 rounded-3xl bg-card border border-border/80 shadow-soft hover-lift transition-all duration-300 h-full">
                {/* Book Cover Image (~2:3 Portrait Aspect Ratio) */}
                <div className="w-32 sm:w-36 md:w-36 lg:w-40 shrink-0 aspect-[2/3] rounded-2xl overflow-hidden shadow-elegant border border-border/80 bg-background relative">
                  {book.link ? (
                    <a
                      href={book.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="block h-full w-full"
                    >
                      <img
                        src={book.coverImage}
                        alt={`${book.title} official book cover`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </a>
                  ) : (
                    <div className="block h-full w-full" aria-hidden="true">
                      <img
                        src={book.coverImage}
                        alt={`${book.title} official book cover`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                  )}
                </div>

                {/* Book Details */}
                <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch text-center sm:text-left md:text-center">
                  <div>
                    <div className="font-sans text-xs uppercase tracking-wider font-medium text-azure mb-2 line-clamp-1">
                      {book.eyebrow}
                    </div>
                    <h3 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-foreground leading-snug">
                      {book.link ? (
                        <a
                          href={book.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-azure transition-colors"
                        >
                          {book.title}
                        </a>
                      ) : (
                        <span>{book.title}</span>
                      )}
                    </h3>
                    <p className="font-sans mt-3 text-sm text-muted-foreground font-normal leading-relaxed">
                      {book.description}
                    </p>
                  </div>

                  {/* View Book CTA Button */}
                  <div className="pt-6 mt-auto flex justify-center sm:justify-start md:justify-center">
                    {book.link ? (
                      <a
                        href={book.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold hover:opacity-95 transition-all shadow-sm"
                        aria-label={`View ${book.title} (opens in a new tab)`}
                      >
                        <span>View Book</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </a>
                    ) : (
                      <span
                        aria-disabled="true"
                        className="group/btn font-sans inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-2.5 text-xs sm:text-sm font-semibold cursor-default select-none shadow-sm"
                        aria-label={`View ${book.title}`}
                      >
                        <span>View Book</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
