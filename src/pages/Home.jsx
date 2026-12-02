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

export default function Home() {
  return (
    <div className="relative overflow-hidden text-[#F8FAFC]">
      {/* 1. CENTERED HERO SECTION */}
      <section className="relative isolate min-h-[82vh] flex flex-col justify-between border-b border-[#60A5FA]/15 px-5 py-12 sm:px-8 lg:py-16">
        {/* Centered radial blue ambient glow behind the middle hero block */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[480px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[135px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.28) 0%, rgba(30, 58, 138, 0.16) 48%, transparent 75%)",
          }}
        />

        {/* Centered Hero Content */}
        <div className="relative z-10 mx-auto my-auto flex w-full max-w-5xl flex-col items-center text-center py-12">
          {/* Single-Line Hero Headline */}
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

          {/* Centered Description */}
          <ScrollReveal y={18} delay={0.2}>
            <p className="mt-6 max-w-xl text-sm sm:text-lg leading-relaxed text-[#F8FAFC]/70">
              {HERO_DATA.intro}
            </p>
          </ScrollReveal>

          {/* Dual Glassmorphism CTA Buttons */}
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

        {/* Bottom Metadata Strip */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-[#60A5FA]/15 pt-5 text-[11px] font-semibold tracking-[0.2em] text-[#F8FAFC]/55">
          <span>{HERO_DATA.bottomLeft}</span>
          <span>{HERO_DATA.bottomRight}</span>
        </div>
      </section>

      {/* 2. SPOTLIGHT SECTION BELOW HERO */}
      <ApproachSpotlightSection />

      {/* 3. LIQUID GLASS CARDS SHOWCASE (3D SLOT REMOVED, TEXT FILLS CARD) */}
      <section className="relative border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(30, 58, 138, 0.28) 0%, rgba(37, 99, 235, 0.12) 55%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
              CAPABILITIES &amp; PROCESS
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-medium text-[#F8FAFC]">
              From insight to deployed reality.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PILLARS.map((pillar) => (
              <div
                key={pillar.id}
                className="group min-h-[300px] flex flex-col justify-between rounded-3xl border border-[#60A5FA]/30 bg-gradient-to-b from-[#1E3A8A]/30 via-[#0F172A]/75 to-[#020617]/85 p-8 sm:p-10 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-12px_24px_rgba(37,99,235,0.12),0_20px_50px_rgba(2,6,23,0.75)] transition-colors duration-200 hover:border-[#60A5FA]/50"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-[#60A5FA]">
                    <span>{pillar.number}</span>
                    <Link
                      to={pillar.path}
                      aria-label={pillar.title}
                      className="rounded-full border border-[#60A5FA]/30 bg-[#0F172A]/70 p-2 text-[#F8FAFC] transition-colors duration-200 hover:bg-[#2563EB]"
                    >
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>

                  <h3 className="mt-8 text-2xl sm:text-3xl font-medium leading-snug text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/75">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-10 pt-5 border-t border-[#60A5FA]/15 flex items-center justify-between text-xs">
                  <span className="font-semibold tracking-[0.16em] text-[#F8FAFC]/45">
                    SOFSURE PILLAR
                  </span>
                  <Link
                    to={pillar.path}
                    className="inline-flex items-center gap-1 font-semibold text-[#60A5FA] hover:text-[#F8FAFC] transition-colors duration-200"
                  >
                    <span>Learn more</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CAREER BAND WITH SCROLL ZOOM & MAGNETIC CTA */}
      <section className="px-5 py-20 sm:px-8 lg:py-28">
        <ScrollZoomFrame fromScale={1.03} toScale={1} className="mx-auto max-w-7xl rounded-3xl">
          <div className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-14 lg:p-16 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-3 text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
              <span>{CAREER_BAND.index}</span> / {CAREER_BAND.label}
            </div>

            <div className="lg:col-span-6">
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

            <div className="lg:col-span-3 flex lg:justify-end">
              <div className="select-none text-7xl sm:text-8xl font-extrabold tracking-tighter text-[#F8FAFC]/15">
                S<span className="text-[#2563EB]">•</span>
              </div>
            </div>
          </div>
        </ScrollZoomFrame>
      </section>
    </div>
  );
}