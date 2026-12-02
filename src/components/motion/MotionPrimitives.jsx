import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export function ScrambleText({ text, className = "" }) {
  return <span className={className}>{text}</span>;
}

export function ScrollReveal({
  children,
  className = "",
  y = 16,
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollZoomFrame({
  children,
  className = "",
  fromScale = 1.02,
  toScale = 1,
}) {
  return (
    <motion.div
      initial={{ scale: fromScale, opacity: 0.92 }}
      whileInView={{ scale: toScale, opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function TextMaskReveal({
  children,
  className = "",
  delay = 0,
  immediate = false,
}) {
  if (immediate) {
    return (
      <span className={`block overflow-hidden ${className}`}>
        <motion.span
          className="block"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.span>
      </span>
    );
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function TiltSpotlightCard({
  children,
  className = "",
}) {
  return (
    <div
      className={`rounded-3xl border border-[#60A5FA]/30 bg-gradient-to-b from-[#1E3A8A]/25 via-[#0F172A]/75 to-[#020617]/85 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_20px_50px_rgba(2,6,23,0.75)] transition-colors duration-200 hover:border-[#60A5FA]/45 ${className}`}
    >
      {children}
    </div>
  );
}

export function MagneticButton({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  className = "",
}) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "bg-[#2563EB]/80 hover:bg-[#2563EB] text-[#F8FAFC] border border-[#60A5FA]/45 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_10px_28px_rgba(37,99,235,0.35)]",
    secondary:
      "bg-[#0F172A]/75 hover:bg-[#1E3A8A]/55 text-[#F8FAFC] border border-[#60A5FA]/30 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_24px_rgba(2,6,23,0.5)]",
    light:
      "bg-[#F8FAFC] hover:bg-[#E2E8F0] text-[#020617] border border-white/60 shadow-lg",
  };

  const combined = `${baseStyles} ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={combined}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={combined}>
      {children}
    </button>
  );
}

export function InfiniteMarquee({ items = [], className = "" }) {
  const loopItems = [...items, ...items];

  return (
    <div
      className={`overflow-hidden border-y border-[#60A5FA]/15 bg-[#020617]/80 py-3.5 ${className}`}
      aria-label="Core principles"
    >
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap text-[11px] font-semibold tracking-[0.22em] text-[#60A5FA]"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
      >
        {loopItems.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
            <span>{item}</span>
            <span className="text-[#F8FAFC]/30">•</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}