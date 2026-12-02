import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { APPROACH_SLIDES } from "../data/siteData";

const stripPrefix = (text = "") => text.replace(/^\d+\s*\/\s*/, "");

export default function ApproachSpotlightSection({ mediaSlot = null }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = APPROACH_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + APPROACH_SLIDES.length) % APPROACH_SLIDES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % APPROACH_SLIDES.length);
  };

  return (
    <section className="relative isolate overflow-hidden border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28">
      {/* Subtle radial glow behind the spotlight container */}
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
          {/* Top Bar: Clean Eyebrow Label + Slide Switcher Tabs (Numbers removed) */}
          <div className="flex flex-col gap-5 border-b border-[#60A5FA]/15 pb-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
              {stripPrefix(current.eyebrow)}
            </div>

            {/* Direct Slide Selector Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {APPROACH_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? "border border-[#60A5FA]/50 bg-[#2563EB] text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                        : "border border-[#60A5FA]/20 bg-[#0F172A]/70 text-[#F8FAFC]/70 hover:border-[#60A5FA]/45 hover:text-[#F8FAFC]"
                    }`}
                  >
                    {stripPrefix(slide.eyebrow)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Animated Content Area */}
          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={
                  mediaSlot
                    ? "grid gap-10 lg:grid-cols-12 lg:items-center"
                    : "grid gap-8 lg:grid-cols-12 lg:items-start"
                }
              >
                {mediaSlot ? (
                  <>
                    <div className="lg:col-span-5">{mediaSlot}</div>
                    <div className="lg:col-span-7">
                      <h2 className="text-3xl sm:text-5xl font-medium tracking-tight leading-[1.1] text-[#F8FAFC]">
                        <span className="block">{current.headingLine1}</span>
                        <span className="block bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                          {current.headingAccent}
                        </span>
                      </h2>
                      <p className="mt-6 text-lg sm:text-xl font-medium leading-relaxed text-[#F8FAFC]/85">
                        &ldquo;{current.quote}&rdquo;
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="lg:col-span-6">
                      <h2 className="text-3xl sm:text-5xl font-medium tracking-tight leading-[1.1] text-[#F8FAFC]">
                        <span className="block">{current.headingLine1}</span>
                        <span className="block bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                          {current.headingAccent}
                        </span>
                      </h2>
                    </div>

                    <div className="lg:col-span-6 lg:border-l lg:border-[#60A5FA]/15 lg:pl-10">
                      <p className="text-lg sm:text-2xl font-medium leading-relaxed text-[#F8FAFC]/85">
                        &ldquo;{current.quote}&rdquo;
                      </p>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Controls Bar */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#60A5FA]/15 pt-6">
            <Link
              to="/industries"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#60A5FA] uppercase hover:text-[#F8FAFC] transition-colors duration-200"
            >
              <span>See our domains</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <div className="flex items-center gap-2.5 ml-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous statement"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#60A5FA]/25 bg-[#0F172A]/85 hover:bg-[#1E3A8A]/60 text-[#F8FAFC] transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next statement"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#60A5FA]/45 bg-[#2563EB] hover:bg-[#1E3A8A] text-[#F8FAFC] transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}