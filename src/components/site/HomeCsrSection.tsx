import { Link } from "@tanstack/react-router";
import { ArrowUpRight, HeartHandshake } from "lucide-react";
import { Reveal } from "./Reveal";

export function HomeCsrSection() {
  return (
    <section className="py-16 md:py-20 bg-secondary/45 border-b border-border">
      <div className="container-x">
        <Reveal>
          <div className="rounded-3xl border border-border/80 bg-card p-8 sm:p-10 md:p-12 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="font-sans inline-flex items-center gap-2 rounded-full border border-azure/20 bg-azure/5 px-3.5 py-1 text-xs uppercase tracking-wider text-azure font-semibold mb-4">
                <HeartHandshake className="h-3.5 w-3.5 text-azure" aria-hidden="true" />
                <span>Corporate Social Responsibility</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight text-foreground leading-[1.18]">
                Meaningful Change Begins{" "}
                <span className="font-editorial italic font-normal text-azure">
                  with Compassion.
                </span>
              </h2>

              <p className="font-sans mt-3.5 text-base sm:text-[17px] text-muted-foreground leading-[1.65]">
                Progress extends beyond technology and business transformation. Compassion,
                awareness and responsible leadership can help shape a more thoughtful future.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/csr"
                className="group inline-flex items-center gap-2 rounded-full gradient-hero text-cream px-6 py-3.5 text-sm font-semibold hover:opacity-95 transition-opacity shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span>Explore Our CSR Commitment</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
