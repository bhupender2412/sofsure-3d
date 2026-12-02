import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import {
  CAREER_BAND,
  HERO_DATA,
  SERVICE_PILLARS,
} from "../data/siteData";
import ApproachSpotlightSection from "../components/ApproachSpotlightSection";
import {
  MagneticButton,
  ScrollReveal,
  ScrollZoomFrame,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

const HERO_HIGHLIGHTS = [
  {
    label: "Core Disciplines",
    value: "Research, Design & Engineering",
    detail: "Unified product teams taking ideas from initial user discovery to production deployment.",
  },
  {
    label: "Focus Sectors",
    value: "Government, Education & Tech",
    detail: "Dependable digital infrastructure built for public trust, learning outcomes, and scale.",
  },
  {
    label: "Engineering Base",
    value: "HSIIDC IT Park, Panchkula",
    detail: "Collaborating with organizations and founders on high-craft web and cloud platforms.",
  },
];

const PILLAR_DELIVERABLES = [
  "User research, workflow mapping & technical feasibility audits",
  "Information architecture, wireframing & interactive design systems",
  "Full-stack web engineering, APIs & resilient cloud deployment",
];

const SECTOR_SNAPSHOT = [
  {
    tag: "01 / PUBLIC SYSTEMS",
    title: "Government & Civic",
    summary:
      "Accessible citizen portals, transparent reporting workflows, and resilient institutional software.",
  },
  {
    tag: "02 / LEARNING ECOSYSTEMS",
    title: "Education & EdTech",
    summary:
      "Intuitive academic platforms, assessment systems, and low-friction tools for students and educators.",
  },
  {
    tag: "03 / CORE PLATFORMS",
    title: "Modern Technology",
    summary:
      "Scalable SaaS products, full-stack web architectures, and refined interfaces built for growth.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden text-[#F8FAFC]">
      {/* 1. CENTERED HERO + HAIRLINE-DIVIDED SOFSURE SNAPSHOT */}
      <section className="relative isolate flex flex-col justify-between border-b border-[#60A5FA]/15 px-5 pt-14 pb-16 sm:px-8 lg:pt-20 lg:pb-24">
        {/* Centered radial blue ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[480px] w-[840px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, rgba(30, 58, 138, 0.16) 48%, transparent 75%)",
          }}
        />

        <div className="mx-auto w-full max-w-7xl">
          {/* Centered Hero Content */}
          <div className="mx-auto flex max-w-5xl flex-col items-center text-center py-8 sm:py-12">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.08] text-[#F8FAFC]">
              <TextMaskReveal immediate delay={0.08}>
                <span className="inline-block lg:whitespace-nowrap">
                  {HERO_DATA.headingLine1} {HERO_DATA.headingLine2}{" "}
                  <em className="not-italic bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                    {HERO_DATA.headingAccent}
                  </em>
                </span>
              </TextMaskReveal>
            </h1>

            <ScrollReveal y={18} delay={0.2}>
              <p className="mt-6 max-w-2xl text-sm sm:text-lg leading-relaxed text-[#F8FAFC]/70">
                {HERO_DATA.intro}
              </p>
            </ScrollReveal>

            <ScrollReveal y={20} delay={0.28}>
              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <MagneticButton to={HERO_DATA.primaryCta.path} variant="primary">
                  {HERO_DATA.primaryCta.label} <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton to={HERO_DATA.secondaryCta.path} variant="secondary">
                  {HERO_DATA.secondaryCta.label}
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>

          {/* Open 3-Column Sofsure Overview Strip */}
          <ScrollReveal y={20} delay={0.34}>
            <div className="mt-14 grid gap-8 border-t border-[#60A5FA]/15 pt-10 sm:grid-cols-3">
              {HERO_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="border-l border-[#60A5FA]/25 pl-5">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                    {item.label}
                  </span>
                  <p className="mt-2 text-lg font-medium text-[#F8FAFC]">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#F8FAFC]/65">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Bottom Metadata Strip */}
          <div className="mt-12 flex items-center justify-between border-t border-[#60A5FA]/15 pt-5 text-[11px] font-semibold tracking-[0.2em] text-[#F8FAFC]/50">
            <span>{HERO_DATA.bottomLeft}</span>
            <span>{HERO_DATA.bottomRight}</span>
          </div>
        </div>
      </section>

      {/* 2. SPOTLIGHT SECTION BELOW HERO */}
      <ApproachSpotlightSection />

      {/* 3. ASYMMETRIC CAPABILITIES & PROCESS SECTION */}
      <section className="relative border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-1/2 -z-10 h-[500px] w-[720px] -translate-y-1/2 rounded-full blur-[145px]"
          style={{
            background:
              "radial-gradient(circle, rgba(30, 58, 138, 0.26) 0%, rgba(37, 99, 235, 0.1) 55%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Column: Narrative & Studio Promise */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
              Capabilities &amp; Process
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12] text-[#F8FAFC]">
              From insight to{" "}
              <span className="text-[#60A5FA]">deployed reality.</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/70">
              We partner with organizations across every stage of the product lifecycle—combining grounded field research, thoughtful interface craft, and dependable engineering.
            </p>

            <div className="mt-8 border-t border-[#60A5FA]/15 pt-6">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA] hover:text-[#F8FAFC] transition-colors duration-200"
              >
                <span>Explore how we work</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Right Column: Hairline-Separated Pillar Rows */}
          <div className="lg:col-span-7 divide-y divide-[#60A5FA]/15 border-y border-[#60A5FA]/15">
            {SERVICE_PILLARS.map((pillar, idx) => (
              <ScrollReveal key={pillar.id} y={16} delay={idx * 0.06}>
                <div className="group py-8 sm:py-10 transition-colors duration-200">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
                        {pillar.number}
                      </span>
                      <h3 className="text-2xl sm:text-3xl font-medium text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors duration-200">
                        {pillar.title}
                      </h3>
                    </div>

                    <Link
                      to={pillar.path}
                      aria-label={pillar.title}
                      className="shrink-0 rounded-full border border-[#60A5FA]/30 bg-[#0F172A]/75 p-2.5 text-[#F8FAFC] transition-colors duration-200 hover:bg-[#2563EB]"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#F8FAFC]/75">
                    {pillar.description}
                  </p>

                  {PILLAR_DELIVERABLES[idx] && (
                    <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#60A5FA]/90">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
                      <span>{PILLAR_DELIVERABLES[idx]}</span>
                    </p>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DOMAINS SNAPSHOT (Open Editorial Grid Bridging to /industries) */}
      <section className="border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                Where We Contribute
              </span>
              <h2 className="mt-2 text-2xl sm:text-4xl font-medium text-[#F8FAFC]">
                Built for real-world environments.
              </h2>
            </div>

            <Link
              to="/industries"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-[#F8FAFC] transition-colors duration-200"
            >
              <span>View all industries</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {SECTOR_SNAPSHOT.map((sector) => (
              <div
                key={sector.tag}
                className="border-t border-[#60A5FA]/20 pt-6"
              >
                <span className="text-[11px] font-semibold tracking-[0.2em] text-[#60A5FA]">
                  {sector.tag}
                </span>
                <h3 className="mt-3 text-xl sm:text-2xl font-medium text-[#F8FAFC]">
                  {sector.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/70">
                  {sector.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LIQUID-GLASS CAREER BAND */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <ScrollZoomFrame fromScale={1.03} toScale={1} className="mx-auto max-w-7xl rounded-3xl">
          <div className="rounded-3xl border border-[#60A5FA]/30 bg-gradient-to-b from-[#1E3A8A]/30 via-[#0F172A]/75 to-[#020617]/85 p-8 sm:p-14 lg:p-16 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-12px_24px_rgba(37,99,235,0.12),0_20px_50px_rgba(2,6,23,0.75)]">
            <div className="max-w-3xl">
              <p className="text-sm font-medium text-[#60A5FA]">{CAREER_BAND.kicker}</p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-tight text-[#F8FAFC]">
                {CAREER_BAND.heading}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#F8FAFC]/75">
                {CAREER_BAND.copy}
              </p>
              <div className="mt-8">
                <MagneticButton to={CAREER_BAND.cta.path} variant="primary">
                  {CAREER_BAND.cta.label} <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </div>
          </div>
        </ScrollZoomFrame>
      </section>
    </div>
  );
}