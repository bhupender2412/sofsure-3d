import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { APPROACH_SLIDES } from "../data/siteData";
import { ScrollReveal } from "./motion/MotionPrimitives";

export default function ApproachSpotlightSection({ mediaSlot = null }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = APPROACH_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + APPROACH_SLIDES.length) % APPROACH_SLIDES.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % APPROACH_SLIDES.length);
  };

  return (
    <section className="relative isolate overflow-hidden border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28">
      {/* Subtle diagonal light streaks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-0 -z-10 h-[520px] w-[140px] -rotate-[28deg] bg-gradient-to-b from-[#60A5FA]/10 via-[#2563EB]/5 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 -z-10 h-[520px] w-[140px] rotate-[28deg] bg-gradient-to-b from-[#60A5FA]/10 via-[#2563EB]/5 to-transparent blur-2xl"
      />

      <div className="mx-auto max-w-7xl">
        {/* TOP ROW: Left Pill + Two-Line Heading | Right Circular Rotating Seal */}
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <ScrollReveal y={14}>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/25 bg-[#0F172A]/85 px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-[#F8FAFC]/90 backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" />
                <span>{current.eyebrow}</span>
              </div>
            </ScrollReveal>

            <h2 className="mt-5 text-3xl sm:text-5xl lg:text-[52px] font-medium tracking-tight leading-[1.1] text-[#F8FAFC]">
              <span className="block">{current.headingLine1}</span>
              <span className="block bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                {current.headingAccent}
              </span>
            </h2>
          </div>

          {/* Circular Rotating Text Badge (Top Right) */}
          <Link
            to="/industries"
            aria-label="Explore our approach"
            className="group relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full border border-[#60A5FA]/25 bg-[#0F172A]/80 backdrop-blur-md transition-transform duration-300 hover:scale-105"
          >
            <motion.svg
              viewBox="0 0 120 120"
              className="h-24 w-24 text-[#F8FAFC]/75"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 18, ease: "linear" }}
            >
              <defs>
                <path
                  id="sofsure-circle-path"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="currentColor"
                fontFamily="Montserrat, sans-serif"
                fontSize="8.8"
                fontWeight="600"
                letterSpacing="2.2"
              >
                <textPath href="#sofsure-circle-path" startOffset="0%">
                  BUILD WITH INTENT • SOFSURE •
                </textPath>
              </text>
            </motion.svg>

            <span className="absolute flex h-11 w-11 items-center justify-center rounded-full border border-[#60A5FA]/30 bg-[#1E3A8A]/40 text-[#F8FAFC] transition-colors group-hover:bg-[#2563EB]">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </div>

        {/* BOTTOM ROW: Left Open Media Slot | Right Statement + Controls */}
        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Open Slot (Ready for custom image/graphic later) */}
          <div className="lg:col-span-5 min-h-[220px] flex items-center justify-center">
            {mediaSlot}
          </div>

          {/* Right Quote Block + Attribution + Prev/Next Buttons */}
          <div className="lg:col-span-7">
            {/* Animated Statement Quote */}
            <div className="min-h-[120px] sm:min-h-[110px]">
              <AnimatePresence mode="wait">
                <motion.p
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="text-lg sm:text-2xl font-medium leading-relaxed text-[#F8FAFC]/90"
                >
                  &ldquo;{current.quote}&rdquo;
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Bottom Attribution + Circular Navigation Arrows */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#60A5FA]/15 pt-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#60A5FA]/40 bg-[#1E3A8A]/50 text-sm font-bold text-[#F8FAFC]">
                  S<span className="text-[#60A5FA]">•</span>
                </div>
                <div>
                  <div className="text-sm sm:text-base font-bold text-[#F8FAFC]">
                    {current.author}
                  </div>
                  <div className="text-xs text-[#60A5FA]">{current.role}</div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous statement"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-[#2563EB] hover:bg-[#1E3A8A] text-[#F8FAFC] border border-[#60A5FA]/40 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next statement"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#60A5FA]/25 bg-[#0F172A]/85 hover:bg-[#1E3A8A]/60 text-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
