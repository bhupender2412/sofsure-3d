import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { INDUSTRIES_DATA } from "../data/pagesData";
import ServiceModel3D from "../components/3d/ServiceModel3D";
import {
  MagneticButton,
  ScrambleText,
  ScrollReveal,
  TextMaskReveal,
  TiltSpotlightCard,
} from "../components/motion/MotionPrimitives";

export default function Industries() {
  const [activeModel, setActiveModel] = useState(
    INDUSTRIES_DATA.items[0]?.modelType || "icosahedron"
  );

  return (
    <div className="text-[#F8FAFC] px-5 py-12 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Hero Header */}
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
              {INDUSTRIES_DATA.eyebrow}
            </span>
            <span className="text-[#F8FAFC]/60">{INDUSTRIES_DATA.index}</span>
          </div>

          <ScrollReveal y={16} className="mt-8">
            <p className="text-sm font-medium text-[#60A5FA]">{INDUSTRIES_DATA.kicker}</p>
          </ScrollReveal>

          <h1 className="mt-3 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] text-[#F8FAFC]">
            <TextMaskReveal immediate delay={0.05}>{INDUSTRIES_DATA.headingLine1}</TextMaskReveal>
            <TextMaskReveal immediate delay={0.14}>{INDUSTRIES_DATA.headingLine2}</TextMaskReveal>
            <TextMaskReveal immediate delay={0.22}>
              <span className="bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                {INDUSTRIES_DATA.headingAccent}
              </span>
            </TextMaskReveal>
          </h1>

          <ScrollReveal y={20} delay={0.28} className="mt-8 max-w-2xl">
            <p className="text-base sm:text-lg leading-relaxed text-[#F8FAFC]/75">
              {INDUSTRIES_DATA.intro}
            </p>
            <Link
              to={INDUSTRIES_DATA.cta.path}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#60A5FA] hover:text-[#F8FAFC] transition-colors"
            >
              <ScrambleText text={INDUSTRIES_DATA.cta.label} />
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </section>

        {/* Sticky 3D Model + Industry Cards */}
        <section className="grid gap-12 py-20 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <div className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
                <span>{INDUSTRIES_DATA.sectionLabel.num}</span> /{" "}
                {INDUSTRIES_DATA.sectionLabel.text}
              </div>
              <h2 className="mt-3 text-2xl font-bold text-[#F8FAFC]">
                Interactive Domain Geometry
              </h2>
              <p className="mt-2 text-xs sm:text-sm text-[#F8FAFC]/65">
                Hover or focus an industry card to morph the 3D specimen, or drag directly to orbit.
              </p>

              <div className="mt-5 rounded-2xl border border-[#60A5FA]/15 bg-[#020617]/75">
                <ServiceModel3D modelType={activeModel} />
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {INDUSTRIES_DATA.items.map((item) => {
                  const selected = activeModel === item.modelType;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveModel(item.modelType)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? "bg-[#2563EB] text-[#F8FAFC]"
                          : "border border-[#60A5FA]/25 text-[#F8FAFC]/75 hover:text-[#F8FAFC]"
                      }`}
                    >
                      {item.titleLine1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-8">
            {INDUSTRIES_DATA.items.map((item) => (
              <ScrollReveal key={item.id}>
                <TiltSpotlightCard
                  className="glass-card p-7 sm:p-9"
                  spotlightColor="rgba(96, 165, 250, 0.24)"
                >
                  <div
                    onMouseEnter={() => setActiveModel(item.modelType)}
                    onFocus={() => setActiveModel(item.modelType)}
                    tabIndex={0}
                    className="outline-none"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-[#60A5FA]">
                      <span>{item.tag}</span>
                      <span className="text-xl text-[#F8FAFC]/60">{item.symbol}</span>
                    </div>

                    <h3 className="mt-4 text-2xl sm:text-4xl font-bold leading-tight text-[#F8FAFC]">
                      {item.titleLine1}
                      <br />
                      <span className="text-[#60A5FA]">{item.titleLine2}</span>
                    </h3>

                    <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/75">
                      {item.description}
                    </p>
                  </div>
                </TiltSpotlightCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-[#60A5FA]/15 py-8 text-xs text-[#F8FAFC]/60 flex flex-col sm:flex-row sm:items-center gap-3">
          <span className="font-bold tracking-[0.2em] text-[#60A5FA]">NOTE</span>
          <p>{INDUSTRIES_DATA.disclaimer}</p>
        </section>

        {/* CTA Panel */}
        <section className="glass-card mt-8 rounded-3xl p-8 sm:p-14">
          <p className="text-sm font-medium text-[#60A5FA]">{INDUSTRIES_DATA.ctaPanel.kicker}</p>
          <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-[#F8FAFC]">
            {INDUSTRIES_DATA.ctaPanel.headingLine1}
            <br />
            {INDUSTRIES_DATA.ctaPanel.headingLine2}
          </h2>
          <div className="mt-8">
            <MagneticButton to={INDUSTRIES_DATA.ctaPanel.path} variant="primary">
              {INDUSTRIES_DATA.ctaPanel.buttonLabel} <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </section>
      </div>
    </div>
  );
}