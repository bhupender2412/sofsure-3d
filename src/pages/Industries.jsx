import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES_DATA } from "../data/pagesData";
import {
  MagneticButton,
  ScrollReveal,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

const SECTOR_ENRICHMENT = {
  government: {
    deliverables: [
      "Unified citizen service portals & digital workflows",
      "Transparent data dashboards & audit-ready reporting",
      "Accessible, multilingual interfaces built for public scale",
    ],
    outcome: "Streamlining public operations with clarity, security, and long-term reliability.",
  },
  education: {
    deliverables: [
      "Interactive learning & assessment platforms",
      "Student & faculty lifecycle management tools",
      "Low-bandwidth, mobile-first academic experiences",
    ],
    outcome: "Helping institutions and learners focus on outcomes rather than administrative friction.",
  },
  technology: {
    deliverables: [
      "Full-stack web applications & modular API systems",
      "Cohesive design systems & high-craft user interfaces",
      "Cloud-ready architectures engineered for steady growth",
    ],
    outcome: "Turning complex product roadmaps into dependable, production-grade software.",
  },
};

const ENGAGEMENT_MODEL = [
  {
    step: "01",
    title: "Context & Discovery",
    copy: "Before writing a line of code, we map operational constraints, stakeholder workflows, and real user friction points.",
  },
  {
    step: "02",
    title: "Structured Design",
    copy: "We translate complex domain rules into clean information architecture, intuitive interfaces, and validated prototypes.",
  },
  {
    step: "03",
    title: "Resilient Engineering",
    copy: "Our engineering team builds maintainable, well-documented systems designed to perform reliably in production.",
  },
];

export default function Industries() {
  const [activeId, setActiveId] = useState(
    INDUSTRIES_DATA.items[0]?.id || ""
  );

  const activeItem =
    INDUSTRIES_DATA.items.find((item) => item.id === activeId) ||
    INDUSTRIES_DATA.items[0];

  const activeExtra =
    SECTOR_ENRICHMENT[activeItem?.id?.toLowerCase()] ||
    SECTOR_ENRICHMENT[activeItem?.titleLine1?.toLowerCase()] || {
      deliverables: [
        "Domain-aligned product research & system architecture",
        "Accessible, user-tested interface design",
        "Scalable full-stack engineering & deployment",
      ],
      outcome: "Thoughtful technology tailored around real people and operational needs.",
    };

  return (
    <div className="text-[#F8FAFC]">
      {/* 1. HERO SECTION — Open Editorial Layout (No outer card) */}
      <section className="relative isolate border-b border-[#60A5FA]/15 px-5 pt-16 pb-20 sm:px-8 lg:pt-24 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[440px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, rgba(30, 58, 138, 0.14) 50%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.06] text-[#F8FAFC]">
                <TextMaskReveal immediate delay={0.05}>
                  {INDUSTRIES_DATA.headingLine1}
                </TextMaskReveal>
                <TextMaskReveal immediate delay={0.14}>
                  {INDUSTRIES_DATA.headingLine2}
                </TextMaskReveal>
                <TextMaskReveal immediate delay={0.22}>
                  <span className="bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                    {INDUSTRIES_DATA.headingAccent}
                  </span>
                </TextMaskReveal>
              </h1>
            </div>

            <div className="lg:col-span-4">
              <ScrollReveal y={18} delay={0.26}>
                <p className="text-base sm:text-lg leading-relaxed text-[#F8FAFC]/75">
                  {INDUSTRIES_DATA.intro}
                </p>
                <Link
                  to={INDUSTRIES_DATA.cta.path}
                  className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#60A5FA] hover:text-[#F8FAFC] transition-colors duration-200"
                >
                  <span>{INDUSTRIES_DATA.cta.label}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </ScrollReveal>
            </div>
          </div>

          {/* Open Hairline-Divided Highlights Strip */}
          <ScrollReveal y={20} delay={0.32}>
            <div className="mt-16 grid gap-8 border-t border-[#60A5FA]/15 pt-10 sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                  Research-Led
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]/65">
                  Every engagement starts by understanding the people, policies, and workflows behind the software.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                  Cross-Domain Craft
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]/65">
                  From civic infrastructure and academic ecosystems to high-growth software platforms.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                  End-to-End Execution
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]/65">
                  Discovery, product design, and systems engineering delivered under one roof in Panchkula.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. INTERACTIVE DOMAIN EXPLORER — Single Liquid-Glass Feature Surface */}
      <section className="relative border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[880px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[145px]"
          style={{
            background:
              "radial-gradient(circle, rgba(30, 58, 138, 0.28) 0%, rgba(37, 99, 235, 0.12) 55%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-[#60A5FA]/30 bg-gradient-to-b from-[#1E3A8A]/30 via-[#0F172A]/75 to-[#020617]/85 p-8 sm:p-12 lg:p-14 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-12px_24px_rgba(37,99,235,0.12),0_20px_50px_rgba(2,6,23,0.75)]">
            {/* Top Bar: Section Label & Sector Selector Pills */}
            <div className="flex flex-col gap-6 border-b border-[#60A5FA]/15 pb-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                  <span>{INDUSTRIES_DATA.sectionLabel.num}</span> /{" "}
                  {INDUSTRIES_DATA.sectionLabel.text}
                </div>
                <h2 className="mt-2 text-2xl sm:text-4xl font-medium text-[#F8FAFC]">
                  Domains &amp; Capabilities
                </h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {INDUSTRIES_DATA.items.map((item) => {
                  const selected = activeItem?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                        selected
                          ? "border border-[#60A5FA]/50 bg-[#2563EB] text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_20px_rgba(37,99,235,0.35)]"
                          : "border border-[#60A5FA]/25 bg-[#0F172A]/70 text-[#F8FAFC]/75 hover:border-[#60A5FA]/45 hover:text-[#F8FAFC]"
                      }`}
                    >
                      {item.titleLine1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Domain Full-Width Split Content */}
            {activeItem && (
              <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-4 text-xs font-semibold tracking-[0.18em] text-[#60A5FA]">
                    <span>{activeItem.tag}</span>
                    <span className="text-lg text-[#F8FAFC]/50">
                      {activeItem.symbol}
                    </span>
                  </div>

                  <h3 className="mt-5 text-3xl sm:text-5xl font-medium leading-tight text-[#F8FAFC]">
                    {activeItem.titleLine1}{" "}
                    <span className="text-[#60A5FA]">{activeItem.titleLine2}</span>
                  </h3>

                  <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#F8FAFC]/75">
                    {activeItem.description}
                  </p>

                  <p className="mt-4 text-sm italic text-[#60A5FA]/90">
                    {activeExtra.outcome}
                  </p>
                </div>

                {/* Right Column: Enriched Sector Deliverables List */}
                <div className="lg:col-span-5 lg:border-l lg:border-[#60A5FA]/15 lg:pl-10">
                  <h4 className="text-xs font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                    What We Deliver
                  </h4>
                  <ul className="mt-5 space-y-4 text-sm sm:text-base text-[#F8FAFC]/80">
                    {activeExtra.deliverables.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-6 border-t border-[#60A5FA]/15">
                    <Link
                      to={INDUSTRIES_DATA.cta.path}
                      className="group inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-[#F8FAFC] transition-colors duration-200"
                    >
                      <span>Start a {activeItem.titleLine1.toLowerCase()} project</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. HOW WE WORK + CLOSING CTA — Open Divided Band (No card box) */}
      <section className="relative isolate px-5 py-20 sm:px-8 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-1/4 bottom-0 -z-10 h-[360px] w-[620px] rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, transparent 72%)",
          }}
        />

        <div className="mx-auto max-w-7xl">
          {/* Open 3-Column Process Row */}
          <div className="pb-20 border-b border-[#60A5FA]/15">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
              Our Approach Across Sectors
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-medium text-[#F8FAFC]">
              Built around clarity, not guesswork.
            </h2>

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {ENGAGEMENT_MODEL.map((item) => (
                <div
                  key={item.step}
                  className="border-l border-[#60A5FA]/25 pl-6"
                >
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-xl font-medium text-[#F8FAFC]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/70">
                    {item.copy}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Open Centered Closing CTA */}
          <div className="pt-20 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-medium text-[#60A5FA]">
                {INDUSTRIES_DATA.ctaPanel.kicker}
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-tight text-[#F8FAFC]">
                {INDUSTRIES_DATA.ctaPanel.headingLine1}{" "}
                <span className="text-[#60A5FA]">
                  {INDUSTRIES_DATA.ctaPanel.headingLine2}
                </span>
              </h2>
            </div>

            <div className="shrink-0">
              <MagneticButton to={INDUSTRIES_DATA.ctaPanel.path} variant="primary">
                {INDUSTRIES_DATA.ctaPanel.buttonLabel}{" "}
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}