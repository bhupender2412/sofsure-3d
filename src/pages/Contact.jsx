import { ArrowUpRight, Mail } from "lucide-react";
import { CONTACT_DATA } from "../data/pagesData";
import {
  MagneticButton,
  ScrollReveal,
  TextMaskReveal,
  TiltSpotlightCard,
} from "../components/motion/MotionPrimitives";

export default function Contact() {
  return (
    <div className="text-[#F8FAFC] px-5 py-12 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Hero */}
        <section className="relative isolate grid gap-10 border-b border-[#60A5FA]/15 pb-16 lg:grid-cols-12 lg:items-end">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[360px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px]"
            style={{
              background:
                "radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(30, 58, 138, 0.12) 55%, transparent 75%)",
            }}
          />

          <div className="lg:col-span-7">
            <div className="flex items-center justify-between text-xs font-semibold tracking-[0.2em] text-[#60A5FA] mb-6">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#60A5FA]/20 bg-[#0F172A]/75 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-[#2563EB] shadow-[0_0_12px_#60A5FA]" />
                {CONTACT_DATA.eyebrow}
              </span>
              <span className="text-[#F8FAFC]/60">{CONTACT_DATA.index}</span>
            </div>

            <p className="text-sm font-medium text-[#60A5FA]">{CONTACT_DATA.kicker}</p>
            <h1 className="mt-3 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] text-[#F8FAFC]">
              <TextMaskReveal immediate delay={0.05}>{CONTACT_DATA.headingLine1}</TextMaskReveal>
              <TextMaskReveal immediate delay={0.14}>
                <span>
                  {CONTACT_DATA.headingLine2}{" "}
                  <span className="bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                    {CONTACT_DATA.headingAccent}
                  </span>
                </span>
              </TextMaskReveal>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <ScrollReveal>
              <p className="text-base leading-relaxed text-[#F8FAFC]/75">
                {CONTACT_DATA.asideBody}
              </p>
              <div className="mt-6">
                <MagneticButton
                  href={`mailto:${CONTACT_DATA.primaryEmail}?subject=Hello%20Sofsure`}
                  variant="primary"
                >
                  {CONTACT_DATA.ctaLabel} <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Contact Cards */}
        <section className="grid gap-8 border-b border-[#60A5FA]/15 py-20 lg:grid-cols-12">
          <div className="lg:col-span-3 text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
            <span>01</span> / GET IN TOUCH
          </div>

          <div className="lg:col-span-9 grid gap-6 md:grid-cols-2">
            <ScrollReveal>
              <a href={`mailto:${CONTACT_DATA.primaryEmail}`} className="block h-full">
                <TiltSpotlightCard
                  className="glass-card p-7 h-full flex flex-col justify-between"
                  spotlightColor="rgba(96, 165, 250, 0.24)"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold tracking-[0.18em] text-[#60A5FA]">
                      <span>GENERAL ENQUIRIES</span>
                      <Mail className="h-4 w-4" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-[#F8FAFC] break-all">
                      {CONTACT_DATA.primaryEmail}
                    </h2>
                  </div>
                  <div className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA]">
                    Send email <ArrowUpRight className="h-4 w-4" />
                  </div>
                </TiltSpotlightCard>
              </a>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <a href={`mailto:${CONTACT_DATA.careersEmail}`} className="block h-full">
                <TiltSpotlightCard
                  className="glass-card p-7 h-full flex flex-col justify-between"
                  spotlightColor="rgba(96, 165, 250, 0.24)"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-bold tracking-[0.18em] text-[#60A5FA]">
                      <span>CAREERS &amp; OPPORTUNITIES</span>
                      <Mail className="h-4 w-4" />
                    </div>
                    <h2 className="mt-5 text-2xl font-bold text-[#F8FAFC] break-all">
                      {CONTACT_DATA.careersEmail}
                    </h2>
                  </div>
                  <div className="mt-8 inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA]">
                    Send email <ArrowUpRight className="h-4 w-4" />
                  </div>
                </TiltSpotlightCard>
              </a>
            </ScrollReveal>

            <div className="glass-card md:col-span-2 rounded-2xl p-5 text-xs text-[#F8FAFC]/65">
              <strong className="tracking-[0.18em] text-[#60A5FA] block mb-1">
                PLEASE NOTE
              </strong>
              {CONTACT_DATA.note}
            </div>
          </div>
        </section>

        {/* Closing Band */}
        <section className="py-16 flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <p className="text-sm font-medium text-[#60A5FA]">{CONTACT_DATA.endKicker}</p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-[#F8FAFC]">
              {CONTACT_DATA.endHeadingLine1}
              <br />
              {CONTACT_DATA.endHeadingLine2}
            </h2>
          </div>
          <div className="text-8xl font-extrabold text-[#F8FAFC]/15 select-none">
            S<span className="text-[#2563EB]">+</span>
          </div>
        </section>
      </div>
    </div>
  );
}