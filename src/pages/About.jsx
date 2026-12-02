import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_DATA } from "../data/pagesData";
import {
  MagneticButton,
  ScrollReveal,
  ScrollZoomFrame,
  TextMaskReveal,
  TiltSpotlightCard,
} from "../components/motion/MotionPrimitives";

export default function About() {
  const [selectedPrinciple, setSelectedPrinciple] = useState(0);

  return (
    <div className="text-[#F8FAFC] px-5 py-12 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Hero */}
        <section className="relative isolate border-b border-[#60A5FA]/15 pb-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[360px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
            style={{
              background:
                "radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(30, 58, 138, 0.12) 55%, transparent 75%)",
            }}
          />

          <div className="flex items-center justify-between text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-[#60A5FA]/20 bg-[#0F172A]/75 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-2 w-2 rounded-full bg-[#2563EB] shadow-[0_0_12px_#60A5FA]" />
              {ABOUT_DATA.eyebrow}
            </span>
            <span className="text-[#F8FAFC]/60">{ABOUT_DATA.index}</span>
          </div>

          <ScrollReveal y={16} className="mt-8">
            <p className="text-sm font-medium text-[#60A5FA]">{ABOUT_DATA.kicker}</p>
          </ScrollReveal>

          <h1 className="mt-3 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] text-[#F8FAFC]">
            <TextMaskReveal immediate delay={0.05}>{ABOUT_DATA.headingLine1}</TextMaskReveal>
            <TextMaskReveal immediate delay={0.14}>{ABOUT_DATA.headingLine2}</TextMaskReveal>
            <TextMaskReveal immediate delay={0.22}>
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                {ABOUT_DATA.headingAccent}
              </span>
            </TextMaskReveal>
          </h1>

          <ScrollReveal y={20} delay={0.28} className="mt-8 max-w-2xl">
            <p className="text-base sm:text-lg leading-relaxed text-[#F8FAFC]/75">
              {ABOUT_DATA.intro}
            </p>
          </ScrollReveal>
        </section>

        {/* Point of View Statement */}
        <section className="border-b border-[#60A5FA]/15 py-20">
          <ScrollZoomFrame fromScale={1.03} toScale={1} className="rounded-3xl">
            <div className="glass-card rounded-3xl p-8 sm:p-12 grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-3 text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
                <span>{ABOUT_DATA.statement.index}</span> / {ABOUT_DATA.statement.label}
              </div>
              <div className="lg:col-span-7">
                <h2 className="text-2xl sm:text-4xl font-bold leading-tight text-[#F8FAFC]">
                  {ABOUT_DATA.statement.heading}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#F8FAFC]/75">
                  {ABOUT_DATA.statement.body}
                </p>
              </div>
              <div className="lg:col-span-2 flex lg:justify-end">
                <div className="text-7xl font-extrabold text-[#F8FAFC]/15 select-none">
                  S<span className="text-[#2563EB]">•</span>
                </div>
              </div>
            </div>
          </ScrollZoomFrame>
        </section>

        {/* Interactive Timeline & Principles */}
        <section className="py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
              <span>02</span> / OUR PRINCIPLES &amp; PROGRESSION
            </div>
            <div className="flex gap-2">
              {ABOUT_DATA.principles.map((p, idx) => (
                <button
                  key={p.num}
                  type="button"
                  onClick={() => setSelectedPrinciple(idx)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedPrinciple === idx
                      ? "bg-[#2563EB] text-[#F8FAFC]"
                      : "border border-[#60A5FA]/25 text-[#F8FAFC]/70 hover:text-[#F8FAFC]"
                  }`}
                >
                  Phase {p.num}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {ABOUT_DATA.principles.map((principle, idx) => {
              const highlighted = selectedPrinciple === idx;
              return (
                <ScrollReveal key={principle.num} delay={idx * 0.08}>
                  <TiltSpotlightCard
                    spotlightColor="rgba(96, 165, 250, 0.24)"
                    className={`glass-card p-7 h-full transition-colors ${
                      highlighted ? "border-[#60A5FA]/60 ring-1 ring-[#2563EB]" : ""
                    }`}
                  >
                    <div
                      onClick={() => setSelectedPrinciple(idx)}
                      className="h-full flex flex-col justify-between cursor-pointer"
                    >
                      <div>
                        <span className="text-xs font-bold tracking-[0.2em] text-[#60A5FA]">
                          {principle.num}
                        </span>
                        <h3 className="mt-4 text-2xl font-bold text-[#F8FAFC]">
                          {principle.title}
                        </h3>
                        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/75">
                          {principle.body}
                        </p>
                      </div>
                      <div className="mt-6 h-1 w-full rounded-full bg-[#1E3A8A]/60 overflow-hidden">
                        <div
                          className={`h-full bg-[#2563EB] transition-all duration-500 ${
                            highlighted ? "w-full" : "w-1/4"
                          }`}
                        />
                      </div>
                    </div>
                  </TiltSpotlightCard>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* CTA Panel */}
        <section className="glass-card rounded-3xl p-8 sm:p-14">
          <p className="text-sm font-medium text-[#60A5FA]">{ABOUT_DATA.ctaPanel.kicker}</p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC]">
            {ABOUT_DATA.ctaPanel.headingLine1}
            <br />
            {ABOUT_DATA.ctaPanel.headingLine2}
          </h2>
          <div className="mt-8">
            <MagneticButton to={ABOUT_DATA.ctaPanel.path} variant="primary">
              {ABOUT_DATA.ctaPanel.buttonLabel} <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </section>
      </div>
    </div>
  );
}