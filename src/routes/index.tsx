import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Workflow,
  Brain,
  Handshake,
  Stethoscope,
  Banknote,
  Cpu,
  Building2,
  ShieldCheck,
  Landmark,
  Database,
  Server,
  CalendarCheck,
  FileText,
  GaugeCircle,
  ClipboardCheck,
  BookOpen,
  Compass,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../components/site/Reveal";
import { EventsSection } from "../components/site/EventsSection";
import { HomeBooksSection } from "../components/site/HomeBooksSection";
import { HomeCsrSection } from "../components/site/HomeCsrSection";
import { CompassMark } from "../components/assessment/CompassMark";
import { ASSESSMENT_NAME, ASSESSMENT_ROUTE } from "../data/ai-readiness-assessment";
import { ADVISORY_ROUTE } from "../data/board-advisory";
import { usePageContent } from "../hooks/use-page-content";
import alpnaPortrait from "../assets/leadership/alpna-doshi.jpeg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Stralynn — Enterprise AI Transformation" },
      {
        name: "description",
        content:
          "Stralynn delivers specialized IT consulting — ERP modernizations, Salesforce implementations, and data migrations for private equity-backed enterprises and public sector agencies.",
      },
    ],
  }),
  component: Home,
});

const services = [
  {
    icon: Brain,
    title: "AI Transformation",
    desc: "Architecting enterprise AI agent frameworks, custom LLM integrations, and intelligent process automation layers.",
    outcome:
      "Reclaims executive and operational bandwidth, accelerates decision speed, and drives high-margin operational efficiency.",
    to: "/services/ai-digital-transformation",
  },
  {
    icon: Handshake,
    title: "M&A Technical Integration",
    desc: "Conducting technical due diligence, carve-out data separations, and post-acquisition tech stack consolidations.",
    outcome:
      "Protects deal timelines, eliminates post-close transition risk, and captures portfolio synergies within 60–90 day windows.",
    to: "/services/ma-advisory",
  },
  {
    icon: Workflow,
    title: "BPO Transformation",
    desc: "Re-engineering legacy outsourcing stacks through autonomous workflow automation and straight-through processing.",
    outcome:
      "Shrinks operational overhead, reduces manual error rates, and elevates delivery speed across enterprise workflows.",
    to: "/services/bpo-transformation",
  },
  {
    icon: Building2,
    title: "Enterprise Implementations",
    desc: "Executing complex architectures across Salesforce, ERP platforms, and Certinia enterprise environments.",
    outcome:
      "Guarantees zero-downtime platform cutovers, complete data integrity, and unified real-time visibility across global operations.",
    to: "/services/enterprise-implementations",
  },
];

const industries = [
  {
    icon: Banknote,
    name: "Private Equity",
    to: "/industries/private-equity",
    desc: "Accelerating 100-day execution plans, complex carve-out data separations, and system consolidations to drive measurable EBITDA growth and portfolio visibility.",
  },
  {
    icon: Stethoscope,
    name: "Healthcare",
    to: "/industries/healthcare",
    desc: "Engineering resilient, zero-downtime cloud infrastructure that guarantees absolute data integrity and secure compliance for scaling healthcare organizations.",
  },
  {
    icon: ShieldCheck,
    name: "Financial Services",
    to: "/industries/financial-services",
    desc: "Modernizing legacy platform stacks through automated workflows and secure database transitions to reduce operational overhead.",
  },
  {
    icon: Cpu,
    name: "Technology",
    to: "/industries/technology",
    desc: "Building scalable cloud architectures, AI agent layers, and unified Salesforce and ERP implementations to increase enterprise speed-to-market.",
  },
  {
    icon: Landmark,
    name: "Public Sector",
    to: "/industries/public-sector",
    desc: "Delivering Next-Gen Portal Development and legacy mainframe migrations fully compliant with NIST 800-53, FISMA standards, and ADA accessibility requirements.",
  },
];

const stats = [
  {
    kpi: "42 TB",
    label: "Core data assets successfully migrated and validated within a compressed 90 day window",
  },
  {
    kpi: "800 GB",
    label:
      "Multi-cloud database transition executed with total schema integrity and zero business disruption",
  },
  {
    kpi: "90 Days",
    label:
      "Complete enterprise content platform cutover finalized post-close with zero operational data loss",
  },
];

const leadershipSignals = [
  "Former - Group CIO Royal Philips, Thoma Bravo Operating Partner",
  "NACD.DC Certified Director",
  "Former Board Director (Mimecast)",
];

function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const shouldReduceMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 96]);
  const parallaxOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (shouldReduceMotion) {
      video.pause();
      video.currentTime = 0;
    } else {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Autoplay may be blocked by browser policy; poster remains visible.
        });
      }
    }
  }, [shouldReduceMotion]);

  return (
    <>
      {/* HERO */}
      <section
        ref={heroRef}
        className="relative min-h-[640px] lg:min-h-[90vh] flex flex-col justify-center overflow-hidden gradient-hero text-cream"
      >
        <video
          ref={heroVideoRef}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
          src="https://videos.pexels.com/video-files/3252919/3252919-hd_1920_1080_25fps.mp4"
          poster="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=2000&q=80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy-deep/62 via-navy-deep/58 to-navy-deep/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-deep/68 via-navy-deep/30 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 [background:radial-gradient(760px_420px_at_75%_24%,oklch(0.72_0.14_220/.2),transparent_65%)]"
        />

        <motion.div
          style={shouldReduceMotion ? undefined : { y: parallaxY, opacity: parallaxOpacity }}
          className="relative container-x pt-36 pb-24 sm:pt-40 sm:pb-28 lg:pt-36 lg:pb-24"
        >
          <div className="max-w-5xl">
            <p className="hero-enter inline-flex items-center rounded-full border border-cream/25 bg-navy-deep/45 backdrop-blur-sm px-4 py-1.5 font-sans text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-cyan-glow">
              STRATEGY. TECHNOLOGY. EXECUTION.
            </p>

            <h1 className="hero-enter hero-enter-delay-1 mt-6 sm:mt-7 font-display text-[2.15rem] sm:text-[2.75rem] md:text-[3.15rem] lg:text-[4.15rem] xl:text-[4.5rem] font-semibold leading-[1.06] tracking-[-0.028em] text-cream">
              <span className="block">Transform with confidence.</span>
              <span className="block mt-1.5 sm:mt-2 font-editorial italic font-normal text-cyan-glow tracking-[-0.01em]">
                Deliver measurable impact.
              </span>
            </h1>

            <p className="hero-enter hero-enter-delay-2 mt-6 sm:mt-7 max-w-2xl font-sans text-base sm:text-lg md:text-[19px] text-cream/90 leading-[1.65] font-normal">
              We help enterprises and public sector organizations navigate complex transformations
              through enterprise AI, digital modernization, strategic advisory, and technology
              execution.
            </p>

            <div className="hero-enter hero-enter-delay-3 mt-9 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Link
                to="/contact"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-cream text-navy-deep px-7 py-3.5 text-sm font-semibold shadow-soft hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
              >
                <span>Schedule a Conversation</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              <a
                href="#services"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-cream/35 bg-navy-deep/25 backdrop-blur-xs text-cream px-7 py-3.5 text-sm font-semibold hover:bg-cream/15 hover:border-cream/65 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
              >
                <span>Explore Our Services</span>
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>

        <a
          href="#services"
          aria-label="Scroll to services"
          className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-cream/75 hover:text-cream transition-colors rounded-md p-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow"
        >
          <span className="text-[10px] font-medium uppercase tracking-[0.25em]">Scroll</span>
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
            transition={
              shouldReduceMotion
                ? undefined
                : { repeat: Infinity, duration: 2.2, ease: "easeInOut" }
            }
          >
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </motion.div>
        </a>
      </section>

      {/* MARQUEE / TRUST */}
      <section className="border-y border-border bg-background py-10">
        <div className="container-x">
          <div className="eyebrow text-center mb-6">
            Trusted across Private Equity, Healthcare, Financial Services & the Public Sector
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-foreground/45 font-display text-lg md:text-xl font-medium tracking-tight">
            {[
              "Salesforce",
              "Certinia",
              "NetSuite",
              "SAP",
              "Oracle",
              "Google Cloud",
              "AWS",
              "Azure",
            ].map((b) => (
              <span key={b} className="hover:text-foreground transition-colors">
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 md:py-32 bg-secondary/50">
        <div className="container-x">
          <Reveal>
            <div className="eyebrow mb-6">About Stralynn</div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-semibold leading-[1.15]">
              Stralynn Consulting Services is an enterprise technology consultancy that delivers{" "}
              <span className="font-editorial italic text-azure">
                AI transformation, M&A technical due diligence, and ERP and Salesforce
                implementations
              </span>{" "}
              for private equity, healthcare, financial services, and public sector organizations.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-3xl">
              We move fast, protect data integrity, and deliver at scale without the risk of a slow,
              generic transformation partner.
            </p>
          </Reveal>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-navy-deep text-cream">
        <div
          aria-hidden
          className="absolute inset-0 [background:radial-gradient(800px_450px_at_20%_20%,oklch(0.72_0.14_220/.22),transparent_60%)]"
        />
        <div className="relative container-x grid lg:grid-cols-[1fr_1.3fr] gap-12 lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <div className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 backdrop-blur px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-cream/85 mb-5">
                <ShieldCheck className="h-3.5 w-3.5 text-cyan-glow" /> Leadership
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
                Executive leadership &{" "}
                <span className="font-editorial italic gradient-accent-text">
                  methodological governance
                </span>
              </h2>
              <div className="mt-8 rounded-2xl overflow-hidden aspect-[4/5] max-w-xs">
                <img
                  src={alpnaPortrait}
                  alt="Alpna J. Doshi, NACD.DC — Founder CEO & Board Chairwoman of Stralynn"
                  className="h-full w-full object-cover"
                />
              </div>
              <ul className="mt-8 space-y-3">
                {leadershipSignals.map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-cream/75">
                    <ClipboardCheck className="h-4 w-4 mt-0.5 shrink-0 text-cyan-glow" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <div className="space-y-8">
            <Reveal>
              <p className="text-lg text-cream/80 leading-relaxed">
                Stralynn operates under the strategic leadership of{" "}
                <strong className="text-cream font-semibold">Alpna J. Doshi, NACD.DC</strong>,
                Founder CEO, and Board Chairwoman. A former Fortune 500 technology executive and
                board director, she has led enterprise transformations across regulated, high-risk,
                and mission-critical environments.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-cream/70 leading-relaxed">
                As an NACD-certified director and globally recognized thought leader on agentic AI,
                data strategy, and enterprise risk management, Alpna has spearheaded some of the IT
                industry's most complex digital transformations. In her book,{" "}
                <a
                  href="https://books2read.com/u/bOQPRJ"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 px-3 py-1 my-0.5 rounded-full border border-cyan-glow/40 bg-cyan-glow/10 hover:bg-cyan-glow/20 hover:border-cyan-glow/80 text-cyan-glow hover:text-white font-medium transition-all shadow-[0_0_14px_oklch(0.72_0.14_220/0.15)] align-middle cursor-pointer"
                  title="Open 'The Superintelligence Code' (external link)"
                >
                  <BookOpen className="h-3.5 w-3.5 text-cyan-glow group-hover:text-white transition-colors shrink-0" />
                  <span className="font-editorial italic font-normal text-cream group-hover:text-white transition-colors">
                    The Superintelligence Code
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-cyan-glow group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
                {", "}
                she delivers execution frameworks that bridge the gap between complex core
                architectures and high-velocity AI automation.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <blockquote className="rounded-2xl border border-cream/10 bg-cream/[0.04] backdrop-blur p-8 md:p-10">
                <p className="font-editorial italic text-2xl md:text-3xl leading-snug text-cream">
                  “In high-stakes enterprise transformation, speed without governance creates
                  unacceptable risk. We engineer resilient technical architectures that allow
                  boardrooms, private equity sponsors, and public sector leaders to move with
                  confidence.”
                </p>
                <footer className="mt-6 text-sm text-cyan-glow">
                  Alpna J. Doshi, NACD.DC — Founder CEO & Board Chairwoman
                </footer>
              </blockquote>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/alpna"
                  className="group inline-flex items-center gap-2 rounded-full bg-cream text-navy-deep px-6 py-3.5 text-sm font-semibold hover:bg-cream/90 transition-all shadow-lg hover:shadow-cyan-glow/20"
                >
                  Schedule a meeting
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to={ADVISORY_ROUTE}
                  className="group inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/5 px-6 py-3.5 text-sm font-semibold text-cream hover:bg-cream/10 hover:border-cream/50 transition-all"
                >
                  Explore Board &amp; Leadership Advisory
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* UPCOMING & RECENT EVENTS */}
      <EventsSection />

      {/* FEATURED BOOKS */}
      <HomeBooksSection />

      {/* AI READINESS COMPASS */}
      <section className="py-20 md:py-24 bg-navy-deep text-cream relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 [background:radial-gradient(680px_380px_at_85%_50%,oklch(0.72_0.14_220/.18),transparent_65%)]"
        />
        <div className="relative container-x">
          <div className="grid lg:grid-cols-[1.25fr_0.75fr] gap-10 lg:gap-14 items-center">
            <Reveal>
              <div>
                <div className="eyebrow-light mb-3.5">Your Transformation Starts With Clarity</div>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-semibold tracking-tight leading-[1.1]">
                  AI ambition is only the beginning.{" "}
                  <span className="font-editorial italic font-normal text-cyan-glow">
                    How ready is your enterprise?
                  </span>
                </h2>
                <p className="mt-5 text-base md:text-lg text-cream/80 max-w-2xl leading-relaxed">
                  Evaluate your organization&apos;s readiness across six critical dimensions and
                  discover practical priorities for your next phase of AI transformation.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    to={ASSESSMENT_ROUTE}
                    className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-cream text-navy-deep px-7 py-3 text-sm font-semibold hover:bg-white transition-colors shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-glow focus-visible:ring-offset-2 focus-visible:ring-offset-navy-deep"
                  >
                    <span>Discover Your AI Readiness</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <span className="text-xs text-cream/65">
                    Complimentary · Six dimensions · No registration required
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="hidden lg:flex flex-col items-center justify-center rounded-3xl border border-cream/15 bg-cream/[0.04] backdrop-blur-sm p-8 text-center">
                <CompassMark className="h-36 w-36" theme="dark" />
                <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-cyan-glow">
                  {ASSESSMENT_NAME}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-end mb-16">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
                Documented scale metrics{" "}
                <span className="font-editorial italic text-azure">& operational outcomes</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Stralynn tracks precise operational milestones across data integrity, migration
                velocity, and post-acquisition system integration to eliminate delivery risk.
              </p>
            </Reveal>
          </div>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-2xl overflow-hidden shadow-soft">
            {stats.map((s) => (
              <StaggerItem key={s.label} className="bg-background p-8 md:p-10">
                <div className="font-display text-4xl md:text-5xl font-semibold tracking-tight tabular-nums text-navy-deep">
                  {s.kpi}
                </div>
                <div className="mt-3 text-sm text-muted-foreground leading-relaxed">{s.label}</div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 md:py-32 scroll-mt-24">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <Reveal>
              <div>
                <div className="eyebrow mb-3">What we do</div>
                <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight max-w-3xl">
                  Enterprise technical consulting services &{" "}
                  <span className="font-editorial italic text-azure">value delivery</span>
                </h2>
                <p className="mt-5 text-muted-foreground max-w-2xl leading-relaxed">
                  Stralynn delivers specialized IT consulting services engineered to modernize core
                  enterprise systems, eliminate integration risk, and deploy high margin AI
                  automation workflows.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <Link
                to="/services/ai-digital-transformation"
                className="text-sm font-semibold inline-flex items-center gap-2 text-navy hover:text-azure transition-colors"
              >
                All services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <Stagger className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s) => (
              <StaggerItem key={s.title} className="h-full">
                <Link
                  to={s.to}
                  className="flex flex-col h-full p-7 rounded-2xl bg-card border border-border hover-lift group"
                >
                  <div className="h-12 w-12 rounded-xl gradient-hero grid place-items-center mb-6">
                    <s.icon className="h-5 w-5 text-cream" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  <div className="mt-5 pt-5 border-t border-border">
                    <div className="eyebrow mb-2">Business outcome</div>
                    <p className="text-sm text-foreground/80 leading-relaxed">{s.outcome}</p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-navy group-hover:text-azure transition-colors">
                    Learn more <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <Link
              to={ADVISORY_ROUTE}
              className="group mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6 p-7 md:p-8 rounded-2xl bg-card border border-border hover:border-azure/40 hover-lift transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-5 max-w-3xl">
                <div className="h-12 w-12 rounded-xl gradient-hero grid place-items-center shrink-0">
                  <Compass className="h-5 w-5 text-cream" aria-hidden="true" />
                </div>
                <div>
                  <div className="eyebrow mb-1.5">Executive &amp; Board Offering</div>
                  <h3 className="font-display text-xl md:text-2xl font-semibold text-foreground">
                    Board &amp; Leadership Advisory
                  </h3>
                  <p className="mt-2 text-sm md:text-base text-muted-foreground leading-relaxed">
                    Strategic guidance for boards and executive leaders navigating AI governance,
                    technology investment, enterprise risk, and business transformation.
                  </p>
                </div>
              </div>
              <div className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy group-hover:text-azure transition-colors">
                Explore Advisory Services
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="py-24 md:py-32 bg-secondary/50">
        <div className="container-x grid lg:grid-cols-[1fr_1.4fr] gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <div className="eyebrow mb-3">Industries</div>
              <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
                Vertical IT consulting capabilities &{" "}
                <span className="font-editorial italic">sector boundaries</span>
              </h2>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                Stralynn aligns enterprise technology implementations with industry specific
                regulatory standards and operational business models across five distinct sectors.
              </p>
            </div>
          </Reveal>
          <Stagger className="grid sm:grid-cols-2 gap-5">
            {industries.map((i) => (
              <StaggerItem key={i.name} className="h-full">
                <Link
                  to={i.to}
                  className="group flex flex-col h-full p-8 rounded-2xl bg-card border border-border hover-lift"
                >
                  <div className="h-11 w-11 rounded-xl bg-secondary grid place-items-center mb-5 group-hover:gradient-hero transition-all">
                    <i.icon className="h-5 w-5 text-navy group-hover:text-cream transition-colors" />
                  </div>
                  <h3 className="font-display text-xl font-semibold mb-3">{i.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{i.desc}</p>
                  <div className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-navy group-hover:text-azure transition-colors">
                    Explore sector <ArrowUpRight className="h-4 w-4" />
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* INSIGHTS */}
      <InsightsSection />

      {/* CORPORATE SOCIAL RESPONSIBILITY */}
      <HomeCsrSection />

      {/* CTA — Pathways */}
      <section className="py-24 md:py-32 bg-background">
        <div className="container-x">
          <div className="max-w-3xl mb-14">
            <Reveal>
              <div className="eyebrow mb-3">Get started</div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
                Initiate a strategic engagement{" "}
                <span className="font-editorial italic">or consultation</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                Stralynn provides direct engagement pathways tailored to your active deal timelines,
                enterprise rollouts, or public agency procurement requirements.
              </p>
            </Reveal>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl gradient-hero p-10 md:p-12 text-cream h-full">
                <div
                  aria-hidden
                  className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-glow/20 blur-3xl"
                />
                <div className="relative">
                  <div className="inline-flex items-center gap-2 eyebrow-light mb-5">
                    <CalendarCheck className="h-3.5 w-3.5" /> Commercial & Private Equity
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-semibold leading-tight">
                    Schedule a 30 minute strategic consultation
                  </h3>
                  <p className="mt-4 text-cream/75 max-w-md">
                    Review active M&A integration deadlines, Salesforce deployments, or ERP cutover
                    schedules with a senior partner.
                  </p>
                  <Link
                    to="https://calendar.app.google/8MA2wV1iHwWdNoHB9"
                    className="mt-8 group inline-flex items-center gap-2 rounded-full bg-cream text-navy-deep px-6 py-3.5 text-sm font-semibold hover:bg-cream/90 transition-all"
                  >
                    Schedule a conversation
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl bg-card border border-border p-10 md:p-12 h-full">
                <div className="inline-flex items-center gap-2 eyebrow mb-5">
                  <ClipboardCheck className="h-3.5 w-3.5" /> Public Sector Procurement
                </div>
                <h3 className="font-display text-3xl md:text-4xl font-semibold leading-tight">
                  Public sector procurement pathway
                </h3>
                <p className="mt-4 text-muted-foreground max-w-md">
                  Access Stralynn's official Capability Statement, request a technical security
                  briefing, or submit an agency RFI/RFP requirement.
                </p>
                <Link
                  to="/contact"
                  className="mt-8 group inline-flex items-center gap-2 rounded-full border border-navy/20 text-navy px-6 py-3.5 text-sm font-semibold hover:bg-navy hover:text-cream transition-all"
                >
                  Contact public sector team
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

const insights = [
  {
    icon: "Database",
    tag: "Technical Brief",
    title: "42 TB Infrastructure Migration",
    description:
      "Technical timeline data, scale metrics, and validation methodologies used to move core enterprise assets in 90 days.",
  },
  {
    icon: "GaugeCircle",
    tag: "Diligence Insight",
    title: "Technical Due Diligence",
    description:
      "Risk evaluation parameters used to identify post-close transition risks and secure operational continuity for PE-backed acquisitions.",
  },
  {
    icon: "Server",
    tag: "Cutover Playbook",
    title: "800 GB Cloud Database Cutover",
    description:
      "Structural cloud deployment completed with documented sub-10% error rates and validated rollback checkpoints.",
  },
];

const INSIGHT_ICON_MAP: Record<string, typeof FileText> = {
  FileText,
  Database,
  GaugeCircle,
  Server,
};

function InsightsSection() {
  const { items } = usePageContent("home", insights);
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-navy-deep text-cream">
      <div
        aria-hidden
        className="absolute inset-0 [background:radial-gradient(700px_400px_at_85%_15%,oklch(0.72_0.14_220/.25),transparent_60%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06] [background-image:repeating-linear-gradient(0deg,transparent_0_38px,oklch(0.95_0_0)_38px_39px),repeating-linear-gradient(90deg,transparent_0_38px,oklch(0.95_0_0)_38px_39px)]"
      />

      <div className="relative container-x">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-16 items-end mb-14">
          <Reveal>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-cream/5 backdrop-blur px-4 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-cream/85 mb-5">
                <FileText className="h-3.5 w-3.5 text-cyan-glow" />
                Insights
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-semibold leading-tight">
                Verified case studies &{" "}
                <span className="font-editorial italic gradient-accent-text">
                  evidence-rich technical material
                </span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-lg text-cream/75 leading-relaxed">
              Documented case studies, structured technical briefs, and source material
              demonstrating past engineering performance across regulated and high stakes
              environments.
            </p>
          </Reveal>
        </div>

        <Stagger className="grid md:grid-cols-2 gap-5">
          {items.map((item, idx) => {
            const IconComp = INSIGHT_ICON_MAP[item.icon || ""] || FileText;
            return (
              <StaggerItem key={item._id || item.title || idx}>
                <Link
                  to="/insights"
                  className="group block h-full p-7 md:p-8 rounded-2xl border border-cream/10 bg-cream/[0.03] backdrop-blur hover:bg-cream/[0.06] hover:border-cream/20 transition-all"
                >
                  <div className="flex items-start gap-5">
                    <div className="h-12 w-12 rounded-xl bg-cream/10 grid place-items-center shrink-0 group-hover:bg-cyan-glow/20 transition-colors">
                      <IconComp className="h-5 w-5 text-cyan-glow" />
                    </div>
                    <div className="flex-1 min-w-0">
                      {item.tag && <div className="eyebrow-light mb-2">{item.tag}</div>}
                      <h3 className="font-display text-xl md:text-2xl font-semibold leading-snug text-cream">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm text-cream/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
