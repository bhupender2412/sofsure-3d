import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Globe, Mail, MapPin, Menu, X } from "lucide-react";
import { BRAND, FOOTER_CONTACT, MARQUEE_ITEMS, NAV_LINKS } from "../data/siteData";
import { InfiniteMarquee, MagneticButton } from "./motion/MotionPrimitives";

const GLASS_BAR_STYLE =
  "border-[#60A5FA]/35 bg-[#0F172A]/75 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.2),inset_0_-1px_0_rgba(96,165,250,0.12),0_18px_44px_rgba(2,6,23,0.78)]";

export default function LayoutShell({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="flowra-ambient-bg min-h-screen flex flex-col text-[#F8FAFC] selection:bg-[#2563EB] selection:text-[#F8FAFC]">
      {/* Scroll-Reactive Navbar: Same Liquid-Glass Effect Full & Shrunk */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ease-out ${
          scrolled ? "px-4 pt-3 sm:px-8" : "px-0 pt-0"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ease-out ${GLASS_BAR_STYLE} ${
            scrolled
              ? "max-w-5xl rounded-full px-5 py-2"
              : "w-full max-w-full rounded-none px-5 py-3 sm:px-8"
          }`}
        >
          {/* Left: Brand Logo */}
          <div className="shrink-0">
            <Link
              to="/"
              className="group inline-flex items-center shrink-0 rounded-xl px-1.5 py-1 transition-all duration-200 hover:bg-[#0F172A]/60"
              aria-label="Sofsure home"
            >
              <img
                src={BRAND.logo}
                alt={BRAND.name}
                className="h-9 sm:h-10 w-auto object-contain rounded-md transition-transform duration-200 group-hover:scale-[1.02]"
                style={{
                  filter:
                    "contrast(1.15) brightness(1.35) drop-shadow(0 0 12px rgba(96, 165, 250, 0.25))",
                }}
              />
            </Link>
          </div>

          {/* Center: Liquid-Glass Nav Capsule with Shared Active Pill */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-[#60A5FA]/25 bg-[#020617]/65 p-1 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
          >
            {NAV_LINKS.map((item) => (
              <NavLink key={item.path} to={item.path}>
                {({ isActive }) => (
                  <span
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200 ${
                      isActive
                        ? "text-[#F8FAFC]"
                        : "text-[#F8FAFC]/70 hover:text-[#F8FAFC]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeNavPill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-0 rounded-full border border-[#60A5FA]/45 bg-gradient-to-b from-[#2563EB]/45 to-[#1E3A8A]/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_4px_14px_rgba(37,99,235,0.28)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                    {item.badge && (
                      <sup className="relative z-10 text-[10px] font-semibold text-[#60A5FA]">
                        {item.badge}
                      </sup>
                    )}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Right: "Let's talk" CTA */}
          <div className="hidden md:flex shrink-0">
            <MagneticButton
              to="/contact"
              variant="primary"
              className="!px-5 !py-2.5 text-xs !bg-[#2563EB]/85 hover:!bg-[#2563EB] !backdrop-blur-xl !border !border-[#60A5FA]/50 !shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_10px_28px_rgba(37,99,235,0.4)]"
            >
              Let&apos;s talk <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            className="md:hidden rounded-full border border-[#60A5FA]/30 bg-[#0F172A]/85 p-2.5 text-[#F8FAFC] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-200 hover:bg-[#1E3A8A]/45 cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Animated Mobile Glass Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0, y: -8 }}
              animate={{ height: "auto", opacity: 1, y: 0 }}
              exit={{ height: 0, opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-2 max-w-5xl overflow-hidden rounded-3xl border border-[#60A5FA]/30 bg-[#0F172A]/90 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_20px_45px_rgba(2,6,23,0.85)] md:hidden"
            >
              <nav className="flex flex-col gap-2 px-5 py-5">
                {NAV_LINKS.map((item) => (
                  <NavLink key={item.path} to={item.path}>
                    {({ isActive }) => (
                      <div
                        className={`flex items-center justify-between rounded-2xl px-4 py-2.5 text-base font-medium transition-colors duration-200 ${
                          isActive
                            ? "border border-[#60A5FA]/45 bg-[#2563EB]/30 text-[#F8FAFC]"
                            : "text-[#F8FAFC]/80 hover:bg-[#1E3A8A]/35 hover:text-[#F8FAFC]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.badge && (
                          <span className="rounded-full bg-[#2563EB]/35 px-2.5 py-0.5 text-xs text-[#60A5FA]">
                            {item.badge}
                          </span>
                        )}
                      </div>
                    )}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-[#60A5FA]/50 bg-[#2563EB]/85 hover:bg-[#2563EB] px-5 py-3 text-sm font-medium text-[#F8FAFC] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_28px_rgba(37,99,235,0.38)] transition-colors duration-200"
                >
                  Let&apos;s talk <ArrowUpRight className="h-4 w-4" />
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Route Transition Shell */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Ethos Marquee */}
      <InfiniteMarquee
        items={MARQUEE_ITEMS}
        className="!bg-[#020617]/80 !border-[#60A5FA]/15"
      />

      {/* Footer */}
      <footer className="border-t border-[#60A5FA]/15 bg-[#020617]/95 px-5 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 pb-14 lg:grid-cols-12">
            {/* Left Column: Brand + Tagline + Operational Status Pill */}
            <div className="lg:col-span-5 flex flex-col items-start">
              <Link
                to="/"
                className="inline-flex items-center transition-opacity duration-200 hover:opacity-90"
                aria-label="Sofsure home"
              >
                <img
                  src={BRAND.logo}
                  alt={BRAND.name}
                  className="h-10 w-auto object-contain rounded-md"
                  style={{
                    filter:
                      "contrast(1.15) brightness(1.35) drop-shadow(0 0 10px rgba(96, 165, 250, 0.22))",
                  }}
                />
              </Link>

              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#F8FAFC]/65">
                Thoughtful technology. Research, design, and engineering built for real-world impact.
              </p>

              {/* Status Pill Badge */}
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#60A5FA]/25 bg-[#0F172A]/90 px-4 py-1.5 text-xs font-medium text-[#60A5FA] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#60A5FA] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#2563EB]" />
                </span>
                <span>{FOOTER_CONTACT.statusText}</span>
              </div>
            </div>

            {/* Right Columns: 3 Structured Navigation & Contact Columns */}
            <div className="lg:col-span-7 grid gap-8 sm:grid-cols-3">
              {/* Column 1: Capabilities */}
              <div>
                <h3 className="text-[11px] font-bold tracking-[0.2em] text-[#F8FAFC]/45 uppercase">
                  Capabilities
                </h3>
                <ul className="mt-4 space-y-3 text-xs text-[#F8FAFC]/65">
                  <li>
                    <Link
                      to="/industries"
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      Discover &amp; Research
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      Product Design
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/industries"
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      Systems Engineering
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 2: Company */}
              <div>
                <h3 className="text-[11px] font-bold tracking-[0.2em] text-[#F8FAFC]/45 uppercase">
                  Company
                </h3>
                <ul className="mt-4 space-y-3 text-xs text-[#F8FAFC]/65">
                  <li>
                    <Link
                      to="/about"
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/industries"
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      Industries
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/careers"
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      Careers
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Office & Contact */}
              <div>
                <h3 className="text-[11px] font-bold tracking-[0.2em] text-[#F8FAFC]/45 uppercase">
                  Office &amp; Contact
                </h3>
                <ul className="mt-4 space-y-3 text-xs text-[#F8FAFC]/65">
                  <li>
                    <a
                      href={`mailto:${FOOTER_CONTACT.email}`}
                      className="inline-flex items-center gap-2 hover:text-[#60A5FA] transition-colors duration-200 break-all"
                    >
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                      <span>{FOOTER_CONTACT.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={FOOTER_CONTACT.websiteUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 hover:text-[#60A5FA] transition-colors duration-200"
                    >
                      <Globe className="h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                      <span>{FOOTER_CONTACT.website}</span>
                    </a>
                  </li>
                  <li className="flex items-start gap-2 pt-1 text-xs leading-relaxed text-[#F8FAFC]/65">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                    <address className="not-italic">
                      {FOOTER_CONTACT.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom Legal & Copyright Strip */}
          <div className="border-t border-[#60A5FA]/15 pt-8 flex flex-col gap-4 text-xs text-[#F8FAFC]/50 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </span>
            <div className="flex flex-wrap gap-6">
              <Link to="/about" className="hover:text-[#60A5FA] transition-colors duration-200">
                Principles
              </Link>
              <Link
                to="/industries"
                className="hover:text-[#60A5FA] transition-colors duration-200"
              >
                Industries
              </Link>
              <Link
                to="/careers"
                className="hover:text-[#60A5FA] transition-colors duration-200"
              >
                Careers
              </Link>
              <Link
                to="/contact"
                className="hover:text-[#60A5FA] transition-colors duration-200"
              >
                Let&apos;s talk
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}