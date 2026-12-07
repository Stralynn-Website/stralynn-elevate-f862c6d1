import { BookOpen } from "lucide-react";

export interface BookPlatformLinksProps {
  bookTitle: string;
  amazonUrl?: string;
  amazonPaperbackUrl?: string;
  amazonHardcoverUrl?: string;
  books2ReadUrl?: string;
  spotifyUrl?: string;
  align?: "start" | "center" | "responsiveHome";
  compact?: boolean;
  variant?: "compact" | "detailed";
  surface?: "light" | "dark";
}

function AmazonBrandIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} className={className} aria-hidden="true">
      {/* Lowercase 'a' glyph */}
      <path
        fill="currentColor"
        d="M14.88 12.78c-.65.54-1.6.83-2.42.83-1.14 0-2.16-.42-2.16-1.46 0-1.15 1.03-1.56 2.98-1.56.47 0 1.02.06 1.6.17v2.02zm2.17 1.38V9.25c0-1.92-.14-3.68-1.56-4.74-.9-.67-2.2-.96-3.36-.96-2.06 0-4.15.77-4.7 3.06-.05.24.13.38.31.42l2.03.22c.2-.01.34-.2.38-.4.2-.93.95-1.38 1.85-1.38.51 0 1.09.19 1.39.65.35.53.3 1.25.3 1.84v.34c-1.4.16-3.25.27-4.57.88-1.52.66-2.55 1.98-2.55 3.84 0 2.38 1.5 3.57 3.43 3.57 1.63 0 2.52-.38 3.77-1.65.42.6.56.9 1.31 1.53.17.09.38.08.53-.05l1.39-1.2c.16-.14.15-.38-.01-.52-.3-.27-.65-.61-.94-1.05z"
      />
      {/* Signature Amazon curved smile arrow */}
      <path
        fill="#FF9900"
        d="M20.67 17.85c-2.52 1.86-6.18 2.85-9.33 2.85-4.42 0-8.4-1.63-11.41-4.35-.24-.21-.03-.5.26-.34 3.25 1.89 7.26 3.03 11.41 3.03 2.8 0 5.88-.58 8.71-1.78.43-.18.79.28.36.59z"
      />
      <path
        fill="#FF9900"
        d="M21.72 16.65c-.32-.41-2.13-.19-2.94-.1-.25.03-.29-.19-.06-.35 1.44-1.01 3.81-.72 4.08-.38.28.34-.07 2.71-1.42 3.84-.21.18-.41.08-.31-.15.3-.76.98-2.45.65-2.86z"
      />
    </svg>
  );
}

function SpotifyBrandIcon({ className = "h-[22px] w-[22px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#1DB954" />
      <path
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
        d="M7.2 9.8c3.2-.95 7.15-.7 9.9.72"
      />
      <path
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.75"
        strokeLinecap="round"
        d="M8.1 12.85c2.6-.75 5.85-.55 8.15.62"
      />
      <path
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
        d="M9.1 15.75c2.05-.55 4.55-.4 6.35.48"
      />
    </svg>
  );
}

export function BookPlatformLinks({
  bookTitle,
  amazonUrl,
  amazonPaperbackUrl,
  amazonHardcoverUrl,
  books2ReadUrl,
  spotifyUrl,
  align = "start",
  compact = false,
  variant = "compact",
  surface = "light",
}: BookPlatformLinksProps) {
  const hasAnyLink = Boolean(
    amazonUrl || amazonPaperbackUrl || amazonHardcoverUrl || books2ReadUrl || spotifyUrl,
  );

  if (!hasAnyLink) {
    return null;
  }

  const alignmentClasses =
    align === "responsiveHome"
      ? "items-center sm:items-start md:items-center"
      : align === "center"
        ? "items-center"
        : "items-start";

  const rowJustifyClasses =
    align === "responsiveHome"
      ? "justify-center sm:justify-start md:justify-center"
      : align === "center"
        ? "justify-center"
        : "justify-start";

  if (variant === "detailed") {
    const labelCls =
      surface === "dark"
        ? "font-sans text-xs font-semibold uppercase tracking-[0.06em] text-cream/70"
        : "font-sans text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground";
    const buttonCls =
      surface === "dark"
        ? "inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-xl border border-cream/25 bg-cream/10 backdrop-blur-xs px-4 py-2.5 text-sm font-semibold text-cream hover:bg-cream/20 hover:border-cyan-glow/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
        : "inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-xl border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground hover:border-azure/50 hover:bg-secondary/60 transition-colors shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
    const books2ReadIconCls =
      surface === "dark"
        ? "h-[18px] w-[18px] shrink-0 text-cyan-glow"
        : "h-[18px] w-[18px] shrink-0 text-azure";

    return (
      <div className={`flex flex-col ${alignmentClasses} gap-3`}>
        <span className={labelCls}>Available formats &amp; retailers</span>

        <div className={`flex flex-wrap items-center gap-3 ${rowJustifyClasses}`}>
          {amazonUrl && (
            <a
              href={amazonUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Buy on Amazon"
              aria-label={`Buy ${bookTitle} on Amazon (opens in a new tab)`}
              className={buttonCls}
            >
              <AmazonBrandIcon className="h-5 w-5 shrink-0" />
              <span>Buy on Amazon</span>
            </a>
          )}

          {amazonPaperbackUrl && (
            <a
              href={amazonPaperbackUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Amazon — Paperback"
              aria-label={`Buy ${bookTitle} Paperback on Amazon (opens in a new tab)`}
              className={buttonCls}
            >
              <AmazonBrandIcon className="h-5 w-5 shrink-0" />
              <span>Amazon — Paperback</span>
            </a>
          )}

          {amazonHardcoverUrl && (
            <a
              href={amazonHardcoverUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Amazon — Hardcover"
              aria-label={`Buy ${bookTitle} Hardcover on Amazon (opens in a new tab)`}
              className={buttonCls}
            >
              <AmazonBrandIcon className="h-5 w-5 shrink-0" />
              <span>Amazon — Hardcover</span>
            </a>
          )}

          {books2ReadUrl && (
            <a
              href={books2ReadUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Find all bookstores on Books2Read"
              aria-label={`Find all stores for ${bookTitle} on Books2Read (opens in a new tab)`}
              className={buttonCls}
            >
              <BookOpen className={books2ReadIconCls} aria-hidden="true" />
              <span>Find All Stores</span>
            </a>
          )}

          {spotifyUrl && (
            <a
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Listen on Spotify"
              aria-label={`Listen to ${bookTitle} audiobook on Spotify (opens in a new tab)`}
              className={buttonCls}
            >
              <SpotifyBrandIcon className="h-5 w-5 shrink-0" />
              <span>Listen on Spotify</span>
            </a>
          )}
        </div>
      </div>
    );
  }

  const compactPillCls =
    "inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-border/70 bg-background/80 px-2.5 text-xs font-medium text-foreground/85 hover:text-azure hover:border-azure/40 hover:bg-secondary/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <div className={`flex flex-col ${alignmentClasses} ${compact ? "gap-1.5" : "gap-2"}`}>
      <span className="font-sans text-[11px] font-medium tracking-[0.04em] text-muted-foreground">
        Available on
      </span>

      <div className={`flex flex-wrap items-center gap-1.5 ${rowJustifyClasses}`}>
        {amazonUrl && (
          <a
            href={amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Buy on Amazon"
            aria-label={`Buy ${bookTitle} on Amazon (opens in a new tab)`}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-foreground/85 hover:text-foreground hover:bg-secondary/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <AmazonBrandIcon className="h-[22px] w-[22px]" />
          </a>
        )}

        {amazonPaperbackUrl && (
          <a
            href={amazonPaperbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Amazon Paperback"
            aria-label={`Buy ${bookTitle} Paperback on Amazon (opens in a new tab)`}
            className={compactPillCls}
          >
            <AmazonBrandIcon className="h-4 w-4 shrink-0" />
            <span>Paperback</span>
          </a>
        )}

        {amazonHardcoverUrl && (
          <a
            href={amazonHardcoverUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Amazon Hardcover"
            aria-label={`Buy ${bookTitle} Hardcover on Amazon (opens in a new tab)`}
            className={compactPillCls}
          >
            <AmazonBrandIcon className="h-4 w-4 shrink-0" />
            <span>Hardcover</span>
          </a>
        )}

        {books2ReadUrl && (
          <a
            href={books2ReadUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Find all bookstores on Books2Read"
            aria-label={`Find all bookstores for ${bookTitle} on Books2Read (opens in a new tab)`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2.5 text-foreground/80 hover:text-azure hover:bg-secondary/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <BookOpen className="h-4 w-4 shrink-0 text-azure" aria-hidden="true" />
            <span className="font-sans text-xs font-medium tracking-tight">Books2Read</span>
          </a>
        )}

        {spotifyUrl &&
          (amazonPaperbackUrl || amazonHardcoverUrl ? (
            <a
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Listen on Spotify Audiobook"
              aria-label={`Listen to ${bookTitle} audiobook on Spotify (opens in a new tab)`}
              className={compactPillCls}
            >
              <SpotifyBrandIcon className="h-4 w-4 shrink-0" />
              <span>Audiobook</span>
            </a>
          ) : (
            <a
              href={spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Listen on Spotify"
              aria-label={`Listen to ${bookTitle} audiobook on Spotify (opens in a new tab)`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-foreground/85 hover:bg-secondary/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <SpotifyBrandIcon className="h-[22px] w-[22px]" />
            </a>
          ))}
      </div>
    </div>
  );
}
