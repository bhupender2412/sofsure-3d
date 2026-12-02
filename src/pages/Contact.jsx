import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Mail,
  Send,
} from "lucide-react";
import { CONTACT_DATA } from "../data/pagesData";
import {
  MagneticButton,
  ScrollReveal,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

const INQUIRY_TOPICS = [
  {
    label: "Product & Engineering",
    placeholder:
      "Describe the web platform, internal tool, or product roadmap you want to build...",
  },
  {
    label: "Research & Strategy",
    placeholder:
      "Share the user workflow, field research question, or system audit you are exploring...",
  },
  {
    label: "Government & Civic",
    placeholder:
      "Tell us about the public service workflow, data portal, or civic initiative...",
  },
  {
    label: "Education & EdTech",
    placeholder:
      "Describe the learning platform, assessment system, or academic tool you have in mind...",
  },
  {
    label: "Careers & Internships",
    placeholder:
      "Share what you enjoy building, researching, or designing and link your portfolio...",
  },
];

const PROJECT_STAGES = [
  "Exploring an idea",
  "Ready to scope",
  "Modernizing existing system",
  "Joining the team",
];

const QUICK_FAQS = [
  {
    q: "What happens after we send a message?",
    a: "A member of our Panchkula studio reviews your note directly and replies within 1–2 working days to schedule an initial 25-minute conversation.",
  },
  {
    q: "Do we need a full specification ready?",
    a: "Not at all. Many collaborations begin with an open problem statement—we help structure the discovery, architecture, and delivery plan together.",
  },
  {
    q: "Can we collaborate remotely or on-site?",
    a: "Both. We operate out of HSIIDC IT Park, Panchkula and work seamlessly with distributed teams across India and internationally.",
  },
];

const INITIAL_INQUIRY = {
  name: "",
  email: "",
  organization: "",
  topic: INQUIRY_TOPICS[0].label,
  stage: PROJECT_STAGES[0],
  message: "",
};

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_INQUIRY);
  const [copiedEmail, setCopiedEmail] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submittedSummary, setSubmittedSummary] = useState(null);
  const [statusError, setStatusError] = useState("");

  const activeTopicObj =
    INQUIRY_TOPICS.find((t) => t.label === formData.topic) || INQUIRY_TOPICS[0];

  const handleCopyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      setTimeout(() => setCopiedEmail(""), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusError("");

    try {
      const apiUrl = import.meta.env.VITE_API_URL || "";
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/api/contact`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          throw new Error("Server returned an error while sending your message.");
        }
      }

      setSubmittedSummary({ ...formData });
      setFormData(INITIAL_INQUIRY);
    } catch (err) {
      setStatusError(err.message || "Could not send your message right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="text-[#F8FAFC]">
      {/* 1. CLEAN EDITORIAL HERO (No repetitive 3-column strip) */}
      <section className="relative isolate border-b border-[#60A5FA]/15 px-5 pt-16 pb-20 sm:px-8 lg:pt-24 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[440px] w-[780px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, rgba(30, 58, 138, 0.14) 50%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.07] text-[#F8FAFC]">
              <TextMaskReveal immediate delay={0.05}>
                <span className="block">{CONTACT_DATA.headingLine1}</span>
              </TextMaskReveal>
              <TextMaskReveal immediate delay={0.14}>
                <span className="block">
                  {CONTACT_DATA.headingLine2}{" "}
                  <span className="bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                    {CONTACT_DATA.headingAccent}
                  </span>
                </span>
              </TextMaskReveal>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <ScrollReveal y={18} delay={0.22}>
              <p className="text-base sm:text-lg leading-relaxed text-[#F8FAFC]/75">
                {CONTACT_DATA.asideBody}
              </p>

              {/* Interactive Direct Copy Pill + Primary CTA */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  href={`mailto:${CONTACT_DATA.primaryEmail}?subject=Hello%20Sofsure`}
                  variant="primary"
                >
                  {CONTACT_DATA.ctaLabel} <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={() => handleCopyEmail(CONTACT_DATA.primaryEmail)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/30 bg-[#0F172A]/80 px-4 py-3 text-xs sm:text-sm font-medium text-[#F8FAFC]/85 hover:border-[#60A5FA]/60 hover:text-[#F8FAFC] transition-colors duration-200 cursor-pointer"
                >
                  {copiedEmail === CONTACT_DATA.primaryEmail ? (
                    <>
                      <Check className="h-4 w-4 text-[#60A5FA]" />
                      <span className="text-[#60A5FA]">Copied address</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#60A5FA]" />
                      <span>{CONTACT_DATA.primaryEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE INQUIRY BUILDER + DIRECT CHANNELS & FAQ */}
      <section
        id="message-form"
        className="border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Interactive Liquid-Glass Inquiry Builder */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#60A5FA]/30 bg-gradient-to-b from-[#1E3A8A]/30 via-[#0F172A]/75 to-[#020617]/85 p-8 sm:p-10 lg:p-12 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-12px_24px_rgba(37,99,235,0.12),0_20px_50px_rgba(2,6,23,0.75)]">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                    Interactive Brief
                  </span>
                  <h2 className="mt-2 text-2xl sm:text-4xl font-medium text-[#F8FAFC]">
                    Configure your message.
                  </h2>
                </div>
                {submittedSummary && (
                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="text-xs font-medium text-[#60A5FA] hover:text-[#F8FAFC] underline underline-offset-4 cursor-pointer"
                  >
                    New message
                  </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                {submittedSummary ? (
                  <motion.div
                    key="submitted"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="mt-8 rounded-2xl border border-[#60A5FA]/35 bg-[#020617]/75 p-6 sm:p-8"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB] text-[#F8FAFC]">
                      <Check className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-xl sm:text-2xl font-medium text-[#F8FAFC]">
                      Message ready, {submittedSummary.name}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#F8FAFC]/75">
                      We&apos;ve logged your brief under{" "}
                      <span className="text-[#60A5FA] font-medium">
                        {submittedSummary.topic}
                      </span>{" "}
                      ({submittedSummary.stage}). You can also launch your email client directly with this summary pre-filled.
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${CONTACT_DATA.primaryEmail}?subject=${encodeURIComponent(
                          `[${submittedSummary.topic}] Inquiry from ${submittedSummary.name}`
                        )}&body=${encodeURIComponent(
                          `Name: ${submittedSummary.name}\nOrganization: ${
                            submittedSummary.organization || "N/A"
                          }\nStage: ${submittedSummary.stage}\n\n${
                            submittedSummary.message
                          }`
                        )}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F8FAFC] transition-colors"
                      >
                        <span>Open in Email App</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>

                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="rounded-full border border-[#60A5FA]/30 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F8FAFC]/80 hover:text-[#F8FAFC] cursor-pointer"
                      >
                        Send another note
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="mt-8 space-y-6"
                  >
                    {/* Interactive Topic Pills */}
                    <div>
                      <span className="block text-xs font-medium text-[#F8FAFC]/80 mb-2.5">
                        1. What are we talking about?
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {INQUIRY_TOPICS.map((item) => {
                          const active = formData.topic === item.label;
                          return (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() =>
                                setFormData({ ...formData, topic: item.label })
                              }
                              className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                                active
                                  ? "border border-[#60A5FA]/50 bg-[#2563EB] text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                                  : "border border-[#60A5FA]/20 bg-[#020617]/70 text-[#F8FAFC]/75 hover:border-[#60A5FA]/45 hover:text-[#F8FAFC]"
                              }`}
                            >
                              {item.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Interactive Stage Pills */}
                    <div>
                      <span className="block text-xs font-medium text-[#F8FAFC]/80 mb-2.5">
                        2. Where are you right now?
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {PROJECT_STAGES.map((stage) => {
                          const active = formData.stage === stage;
                          return (
                            <button
                              key={stage}
                              type="button"
                              onClick={() => setFormData({ ...formData, stage })}
                              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 cursor-pointer ${
                                active
                                  ? "border border-[#60A5FA]/50 bg-[#1E3A8A]/75 text-[#F8FAFC]"
                                  : "border border-[#60A5FA]/15 bg-[#020617]/55 text-[#F8FAFC]/65 hover:border-[#60A5FA]/35 hover:text-[#F8FAFC]"
                              }`}
                            >
                              {stage}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Contact Inputs */}
                    <div className="grid gap-4 sm:grid-cols-3">
                      <label className="block text-xs font-medium text-[#F8FAFC]/80">
                        Your name *
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          placeholder="Full name"
                          className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                        />
                      </label>

                      <label className="block text-xs font-medium text-[#F8FAFC]/80">
                        Email address *
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                        />
                      </label>

                      <label className="block text-xs font-medium text-[#F8FAFC]/80">
                        Organization
                        <input
                          type="text"
                          value={formData.organization}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              organization: e.target.value,
                            })
                          }
                          placeholder="Optional"
                          className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                        />
                      </label>
                    </div>

                    <label className="block text-xs font-medium text-[#F8FAFC]/80">
                      <span className="flex items-center justify-between">
                        <span>Project or inquiry details *</span>
                        <span className="text-[11px] text-[#F8FAFC]/45">
                          {formData.message.length} chars
                        </span>
                      </span>
                      <textarea
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder={activeTopicObj.placeholder}
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                      />
                    </label>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <MagneticButton
                        type="submit"
                        variant="primary"
                        disabled={submitting}
                      >
                        <Send className="h-4 w-4" />
                        <span>{submitting ? "Sending..." : "Send message"}</span>
                      </MagneticButton>

                      <span className="text-xs text-[#F8FAFC]/50">
                        Direct response within 1–2 working days
                      </span>
                    </div>

                    {statusError && (
                      <p role="status" className="text-xs font-medium text-amber-300">
                        {statusError}
                      </p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right Column: Interactive Copyable Channels + FAQ Accordion */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Direct Desks with One-Click Copy */}
            <div className="rounded-3xl border border-[#60A5FA]/25 bg-gradient-to-b from-[#1E3A8A]/20 via-[#0F172A]/75 to-[#020617]/85 p-7 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_18px_45px_rgba(2,6,23,0.7)] divide-y divide-[#60A5FA]/15">
              <div className="pb-5">
                <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                  <span>General Enquiries</span>
                  <Mail className="h-4 w-4" />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT_DATA.primaryEmail}`}
                    className="text-lg sm:text-xl font-medium text-[#F8FAFC] hover:text-[#60A5FA] transition-colors break-all"
                  >
                    {CONTACT_DATA.primaryEmail}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(CONTACT_DATA.primaryEmail)}
                    aria-label="Copy general email"
                    className="shrink-0 rounded-full border border-[#60A5FA]/25 bg-[#020617]/75 p-2 text-[#60A5FA] hover:border-[#60A5FA]/60 hover:text-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    {copiedEmail === CONTACT_DATA.primaryEmail ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-5">
                <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                  <span>Careers &amp; Internships</span>
                  <Mail className="h-4 w-4" />
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <a
                    href={`mailto:${CONTACT_DATA.careersEmail}`}
                    className="text-lg sm:text-xl font-medium text-[#F8FAFC] hover:text-[#60A5FA] transition-colors break-all"
                  >
                    {CONTACT_DATA.careersEmail}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopyEmail(CONTACT_DATA.careersEmail)}
                    aria-label="Copy careers email"
                    className="shrink-0 rounded-full border border-[#60A5FA]/25 bg-[#020617]/75 p-2 text-[#60A5FA] hover:border-[#60A5FA]/60 hover:text-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    {copiedEmail === CONTACT_DATA.careersEmail ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive FAQ Accordion */}
            <div className="rounded-3xl border border-[#60A5FA]/20 bg-[#0F172A]/60 p-7 backdrop-blur-xl">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                Before You Reach Out
              </span>
              <div className="mt-4 divide-y divide-[#60A5FA]/15">
                {QUICK_FAQS.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={item.q} className="py-4 first:pt-1 last:pb-1">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-[#F8FAFC] hover:text-[#60A5FA] transition-colors cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#60A5FA] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden pt-2.5 text-xs sm:text-sm leading-relaxed text-[#F8FAFC]/70"
                          >
                            {item.a}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="text-xs leading-relaxed text-[#F8FAFC]/55 px-1">
              {CONTACT_DATA.note}
            </p>
          </div>
        </div>
      </section>

      {/* 3. OPEN CLOSING BAND */}
      <section className="px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl flex flex-col sm:flex-row sm:items-center justify-between gap-8">
          <div>
            <p className="text-sm font-medium text-[#60A5FA]">
              {CONTACT_DATA.endKicker}
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-medium tracking-tight text-[#F8FAFC]">
              {CONTACT_DATA.endHeadingLine1}{" "}
              <span className="text-[#60A5FA]">
                {CONTACT_DATA.endHeadingLine2}
              </span>
            </h2>
          </div>

          <Link
            to="/careers"
            className="group inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/30 bg-[#0F172A]/75 px-6 py-3.5 text-sm font-medium text-[#F8FAFC] hover:border-[#60A5FA]/60 hover:text-[#60A5FA] transition-colors duration-200 shrink-0"
          >
            <span>Explore open roles</span>
            <ArrowUpRight className="h-4 w-4 text-[#60A5FA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}