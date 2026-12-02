import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_DATA } from "../data/pagesData";
import {
  MagneticButton,
  ScrollReveal,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

const STUDIO_METRICS = [
  {
    value: "Panchkula",
    label: "HSIIDC IT Park Studio",
  },
  {
    value: "Research → Ship",
    label: "Unified Product Lifecycle",
  },
  {
    value: "3 Sectors",
    label: "Civic, Education & Tech",
  },
];

const PRINCIPLE_PRACTICES = [
  "Stripping away unnecessary complexity so teams and users can act with confidence.",
  "Validating ideas through working software and real evidence rather than slide decks.",
  "Co-designing directly with the people who rely on the system every day.",
];

const COLLABORATION_MODES = [
  {
    title: "Discovery & Framing",
    detail:
      "Focused research sprints to map user workflows, uncover technical bottlenecks, and define a clear product roadmap.",
  },
  {
    title: "Dedicated Product Teams",
    detail:
      "Designers and full-stack engineers working in tight weekly cycles from initial wireframes to production deployment.",
  },
  {
    title: "Systems Modernization",
    detail:
      "Refining legacy workflows and interfaces into fast, accessible, maintainable web platforms built to last.",
  },
];

export default function About() {
  const [activePrinciple, setActivePrinciple] = useState(0);

  return (
    <div className="text-[#F8FAFC]">
      {/* 1. HERO SECTION — Clean 2-Line Display Lockup + Metrics Strip */}
      <section className="relative isolate border-b border-[#60A5FA]/15 px-5 pt-16 pb-20 sm:px-8 lg:pt-24 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[460px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, rgba(30, 58, 138, 0.14) 50%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-5xl text-center">
          <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-medium tracking-tight leading-[1.1] text-[#F8FAFC]">
            <TextMaskReveal immediate delay={0.05}>
              <span className="block lg:whitespace-nowrap">
                {ABOUT_DATA.headingLine1} {ABOUT_DATA.headingLine2}
              </span>
            </TextMaskReveal>
            <TextMaskReveal immediate delay={0.15}>
              <span className="mt-1 block bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                {ABOUT_DATA.headingAccent}
              </span>
            </TextMaskReveal>
          </h1>

          <ScrollReveal y={18} delay={0.24}>
            <p className="mx-auto mt-7 max-w-2xl text-base sm:text-xl leading-relaxed text-[#F8FAFC]/75">
              {ABOUT_DATA.intro}
            </p>
          </ScrollReveal>

          {/* Centered Studio Metrics Bar */}
          <ScrollReveal y={20} delay={0.32}>
            <div className="mt-14 grid grid-cols-1 gap-6 border-y border-[#60A5FA]/15 py-8 sm:grid-cols-3">
              {STUDIO_METRICS.map((metric) => (
                <div key={metric.label} className="text-center">
                  <div className="text-xl sm:text-2xl font-medium text-[#F8FAFC]">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs font-semibold tracking-[0.16em] text-[#60A5FA] uppercase">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. POINT OF VIEW — Open Oversized Pull-Quote */}
      <section className="relative border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-3 pt-1">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
              {ABOUT_DATA.statement.label}
            </span>
          </div>

          <div className="lg:col-span-9 border-l-2 border-[#2563EB] pl-6 sm:pl-10">
            <h2 className="text-3xl sm:text-5xl lg:text-[52px] font-medium tracking-tight leading-[1.12] text-[#F8FAFC]">
              &ldquo;{ABOUT_DATA.statement.heading}&rdquo;
            </h2>

            <div className="mt-8 grid gap-8 sm:grid-cols-2 text-base sm:text-lg leading-relaxed text-[#F8FAFC]/75">
              <p>{ABOUT_DATA.statement.body}</p>
              <p>
                At Sofsure, technology is never treated as decoration. Every interface, data model, and workflow is shaped around clarity, accessibility, and measurable usefulness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRINCIPLES TRIO — Horizontally Aligned 3-Column Liquid-Glass Cards */}
      <section className="relative isolate border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[145px]"
          style={{
            background:
              "radial-gradient(circle, rgba(30, 58, 138, 0.28) 0%, rgba(37, 99, 235, 0.12) 55%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
              What Guides Our Work
            </span>
            <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-tight text-[#F8FAFC]">
              Three principles behind every build.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3 items-stretch">
            {ABOUT_DATA.principles.map((principle, idx) => {
              const isSelected = activePrinciple === idx;
              return (
                <ScrollReveal key={principle.num} delay={idx * 0.08} className="h-full">
                  <div
                    onMouseEnter={() => setActivePrinciple(idx)}
                    onClick={() => setActivePrinciple(idx)}
                    className={`h-full flex flex-col justify-between rounded-3xl border p-8 sm:p-10 backdrop-blur-2xl transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "border-[#60A5FA]/55 bg-gradient-to-b from-[#1E3A8A]/40 via-[#0F172A]/80 to-[#020617]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.26),0_22px_50px_rgba(2,6,23,0.8)]"
                        : "border-[#60A5FA]/25 bg-gradient-to-b from-[#1E3A8A]/20 via-[#0F172A]/70 to-[#020617]/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_40px_rgba(2,6,23,0.7)] hover:border-[#60A5FA]/45"
                    }`}
                  >
                    <div>
                      <h3 className="min-h-[3.75rem] text-2xl sm:text-3xl font-medium leading-snug text-[#F8FAFC]">
                        {principle.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-[#F8FAFC]/80">
                        {principle.body}
                      </p>
                      {PRINCIPLE_PRACTICES[idx] && (
                        <p className="mt-6 border-t border-[#60A5FA]/15 pt-5 text-xs sm:text-sm leading-relaxed text-[#60A5FA]/90">
                          {PRINCIPLE_PRACTICES[idx]}
                        </p>
                      )}
                    </div>

                    <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-[#1E3A8A]/50">
                      <div
                        className={`h-full bg-[#2563EB] transition-all duration-300 ${
                          isSelected ? "w-full" : "w-1/3"
                        }`}
                      />
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. COLLABORATION MODES + CAREERS CTA */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="pb-20 border-b border-[#60A5FA]/15">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
              How We Partner
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-medium text-[#F8FAFC]">
              Ways we work with organizations.
            </h2>

            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {COLLABORATION_MODES.map((mode) => (
                <div key={mode.title} className="border-t border-[#60A5FA]/20 pt-6">
                  <h3 className="text-xl font-medium text-[#F8FAFC]">
                    {mode.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/70">
                    {mode.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Closing CTA */}
          <div className="pt-20 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-sm font-medium text-[#60A5FA]">
                {ABOUT_DATA.ctaPanel.kicker}
              </p>
              <h2 className="mt-3 text-3xl sm:text-5xl font-medium tracking-tight text-[#F8FAFC]">
                {ABOUT_DATA.ctaPanel.headingLine1}{" "}
                <span className="text-[#60A5FA]">
                  {ABOUT_DATA.ctaPanel.headingLine2}
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5 shrink-0">
              <MagneticButton to={ABOUT_DATA.ctaPanel.path} variant="primary">
                {ABOUT_DATA.ctaPanel.buttonLabel}{" "}
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>

              <Link
                to="/contact"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[#60A5FA]/30 bg-[#0F172A]/70 px-6 py-3.5 text-sm font-medium text-[#F8FAFC]/85 hover:border-[#60A5FA]/60 hover:text-[#F8FAFC] transition-colors duration-200"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4 text-[#60A5FA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}