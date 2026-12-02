import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Search, X } from "lucide-react";
import { CAREERS_ROLES } from "../data/careersData";
import { CAREERS_META } from "../data/pagesData";
import {
  MagneticButton,
  ScrollReveal,
  TextMaskReveal,
  TiltSpotlightCard,
} from "../components/motion/MotionPrimitives";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  portfolio: "",
  message: "",
  resume: null,
  consent: false,
};

export default function Careers() {
  const [query, setQuery] = useState("");
  const [teamFilter, setTeamFilter] = useState("all");
  const [modeFilter, setModeFilter] = useState("all");
  const [selectedRole, setSelectedRole] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusError, setStatusError] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const filteredRoles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CAREERS_ROLES.filter((role) => {
      const matchesTeam = teamFilter === "all" || role.teamCategory === teamFilter;
      const matchesMode = modeFilter === "all" || role.mode === modeFilter;
      const searchable = [
        role.title,
        role.team,
        role.location,
        role.mode,
        role.intro,
        ...role.responsibilities,
        ...role.requirements,
      ]
        .join(" ")
        .toLowerCase();
      const matchesQuery = !q || searchable.includes(q);
      return matchesTeam && matchesMode && matchesQuery;
    });
  }, [query, teamFilter, modeFilter]);

  const openRoleModal = (role) => {
    setSelectedRole(role);
    setShowForm(false);
    setFormData(INITIAL_FORM);
    setStatusMessage("");
    setStatusError(false);
  };

  const closeRoleModal = () => {
    setSelectedRole(null);
    setShowForm(false);
  };

  useEffect(() => {
    if (!selectedRole) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeRoleModal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedRole]);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFormData((prev) => ({ ...prev, resume: null }));
      return;
    }

    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    const underLimit = file.size <= 5 * 1024 * 1024;

    if (!isPdf) {
      setStatusError(true);
      setStatusMessage("Please upload a PDF file only.");
      e.target.value = "";
      return;
    }

    if (!underLimit) {
      setStatusError(true);
      setStatusMessage("Resume file size must be 5 MB or smaller.");
      e.target.value = "";
      return;
    }

    setStatusError(false);
    setStatusMessage("");
    setFormData((prev) => ({ ...prev, resume: file }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRole || !formData.consent) return;

    if (!formData.resume) {
      setStatusError(true);
      setStatusMessage("Please attach your PDF resume before submitting.");
      return;
    }

    setSubmitting(true);
    setStatusError(false);
    setStatusMessage("");

    try {
      const payload = new FormData();
      payload.append("roleId", selectedRole.id);
      payload.append("roleTitle", selectedRole.title);
      payload.append("name", formData.name);
      payload.append("email", formData.email);
      payload.append("phone", formData.phone);
      payload.append("portfolio", formData.portfolio);
      payload.append("message", formData.message);
      payload.append("resume", formData.resume);

      const apiUrl = import.meta.env.VITE_API_URL || "";
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/api/applications`, {
          method: "POST",
          body: payload,
        });
        if (!res.ok) {
          throw new Error("Server returned an error while saving your application.");
        }
        setStatusMessage(
          `Application received for ${selectedRole.title}. Thank you, ${formData.name}!`
        );
      } else {
        setStatusMessage(
          `Validated application for ${selectedRole.title} (${formData.resume.name}). Configure VITE_API_URL to send applications directly to your backend API.`
        );
      }
    } catch (err) {
      setStatusError(true);
      setStatusMessage(err.message || "Could not submit application right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="text-[#F8FAFC] px-5 py-12 sm:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        {/* Careers Hero */}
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
                {CAREERS_META.eyebrow}
              </span>
              <span className="text-[#F8FAFC]/60">{CAREERS_META.index}</span>
            </div>

            <p className="text-sm font-medium text-[#60A5FA]">{CAREERS_META.kicker}</p>
            <h1 className="mt-3 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] text-[#F8FAFC]">
              <TextMaskReveal immediate delay={0.05}>{CAREERS_META.headingLine1}</TextMaskReveal>
              <TextMaskReveal immediate delay={0.14}>
                <span>
                  {CAREERS_META.headingLine2}{" "}
                  <span className="bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                    {CAREERS_META.headingAccent}
                  </span>
                </span>
              </TextMaskReveal>
            </h1>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between text-xs font-semibold tracking-[0.18em] text-[#60A5FA]">
                <span>{CAREERS_META.sideIndex}</span>
                <span>{CAREERS_META.coordinates.replace("\n", " · ")}</span>
              </div>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/75">
                {CAREERS_META.sideBody}
              </p>
              <div className="mt-6 flex items-center justify-between">
                <MagneticButton href="#open-roles" variant="primary" className="!px-5 !py-2.5 text-xs">
                  {CAREERS_META.sideCta} ↓
                </MagneticButton>
                <div className="text-right">
                  <span className="block text-[10px] font-bold tracking-[0.2em] text-[#F8FAFC]/55">
                    {CAREERS_META.sideNoteLabel}
                  </span>
                  <strong className="text-2xl font-bold text-[#60A5FA]">
                    {CAREERS_META.sideNoteValue}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Strip */}
        <section className="grid gap-6 border-b border-[#60A5FA]/15 py-12 md:grid-cols-3">
          {CAREERS_META.values.map((val) => (
            <ScrollReveal key={val.num}>
              <div className="glass-card rounded-2xl p-6">
                <span className="text-xs font-bold tracking-[0.2em] text-[#60A5FA]">
                  {val.num}
                </span>
                <h2 className="mt-2 text-lg font-bold text-[#F8FAFC]">{val.title}</h2>
                <p className="mt-1 text-sm text-[#F8FAFC]/70">{val.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </section>

        {/* Filter Controls & Roles List */}
        <section id="open-roles" className="py-20">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA]">
                01 / OPEN POSITIONS · {String(filteredRoles.length).padStart(2, "0")} MATCHING
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-[#F8FAFC]">
                Open <span className="text-[#60A5FA]">positions.</span>
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:w-auto">
              <label className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#60A5FA]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search roles or skills..."
                  aria-label="Search roles or skills"
                  className="w-full rounded-xl border border-[#60A5FA]/25 bg-[#0F172A]/85 py-2.5 pl-10 pr-4 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/40 focus:border-[#2563EB] focus:outline-none"
                />
              </label>

              <select
                value={teamFilter}
                onChange={(e) => setTeamFilter(e.target.value)}
                aria-label="Filter by team"
                className="rounded-xl border border-[#60A5FA]/25 bg-[#0F172A]/85 px-4 py-2.5 text-sm text-[#F8FAFC] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="all">All teams</option>
                <option value="Research">Research</option>
                <option value="Design">Design</option>
                <option value="Engineering">Engineering</option>
                <option value="Data">Data</option>
              </select>

              <select
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                aria-label="Filter by work mode"
                className="rounded-xl border border-[#60A5FA]/25 bg-[#0F172A]/85 px-4 py-2.5 text-sm text-[#F8FAFC] focus:border-[#2563EB] focus:outline-none"
              >
                <option value="all">All modes</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <AnimatePresence mode="popLayout">
              {filteredRoles.map((role, idx) => (
                <motion.article
                  key={role.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                >
                  <TiltSpotlightCard
                    className="glass-card p-6 sm:p-8"
                    maxTilt={4}
                    spotlightColor="rgba(96, 165, 250, 0.24)"
                  >
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex items-start gap-5">
                        <span className="text-xs font-bold tracking-[0.2em] text-[#60A5FA] pt-1">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <span className="text-[11px] font-bold tracking-[0.18em] text-[#60A5FA]">
                            {role.team}
                          </span>
                          <h3 className="mt-1 text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                            {role.title}
                          </h3>
                          <p className="mt-2 max-w-2xl text-sm text-[#F8FAFC]/75">
                            {role.intro}
                          </p>
                          <div className="mt-4 flex flex-wrap gap-2">
                            {role.requirements.slice(0, 3).map((req) => (
                              <span
                                key={req}
                                className="rounded-full border border-[#60A5FA]/20 bg-[#1E3A8A]/25 px-3 py-1 text-xs text-[#F8FAFC]/80"
                              >
                                {req.split(".")[0]}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 border-t lg:border-t-0 border-[#60A5FA]/15 pt-4 lg:pt-0">
                        <div className="text-xs text-[#F8FAFC]/70 flex flex-wrap gap-3 lg:justify-end">
                          <span className="inline-flex items-center gap-1 text-[#60A5FA]">
                            <MapPin className="h-3.5 w-3.5" /> {role.location}
                          </span>
                          <span>{role.mode}</span>
                          <span>{role.duration}</span>
                        </div>

                        <button
                          type="button"
                          onClick={() => openRoleModal(role)}
                          className="inline-flex items-center gap-2 rounded-full bg-[#2563EB] hover:bg-[#1E3A8A] px-5 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors cursor-pointer"
                        >
                          View &amp; Apply <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </TiltSpotlightCard>
                </motion.article>
              ))}
            </AnimatePresence>

            {filteredRoles.length === 0 && (
              <div className="glass-card rounded-2xl p-10 text-center text-sm text-[#F8FAFC]/70">
                No roles match those filters. Try a different search or team.
              </div>
            )}
          </div>
        </section>

        {/* Open Application Section */}
        <section className="glass-card rounded-3xl p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#60A5FA]">
              {CAREERS_META.openApplication.kicker}
            </p>
            <h2 className="mt-2 text-3xl sm:text-5xl font-bold text-[#F8FAFC]">
              {CAREERS_META.openApplication.headingLine1}
              <br />
              {CAREERS_META.openApplication.headingLine2}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#F8FAFC]/75">
              {CAREERS_META.openApplication.body}
            </p>
            <div className="mt-7">
              <MagneticButton to="/contact" variant="light">
                {CAREERS_META.openApplication.cta} <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
            </div>
          </div>

          <div className="text-8xl font-extrabold text-[#F8FAFC]/10 select-none">?</div>
        </section>

        <p className="mt-8 text-xs text-[#F8FAFC]/55">{CAREERS_META.applyNote}</p>
      </div>

      {/* Role Detail & Application Modal */}
      <AnimatePresence>
        {selectedRole && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeRoleModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#020617]/80 p-4 backdrop-blur-md overflow-y-auto"
          >
            <motion.section
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="role-modal-title"
              className="glass-card relative my-8 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-10 text-[#F8FAFC]"
            >
              <button
                type="button"
                onClick={closeRoleModal}
                aria-label="Close role details"
                className="absolute right-6 top-6 rounded-full border border-[#60A5FA]/25 p-2 text-[#F8FAFC]/75 hover:bg-[#2563EB] hover:text-[#F8FAFC] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex items-center gap-4 text-xs font-bold tracking-[0.2em] text-[#60A5FA]">
                <span>{selectedRole.team}</span>
                <span>•</span>
                <span>{selectedRole.number}</span>
              </div>

              <h2 id="role-modal-title" className="mt-3 text-2xl sm:text-4xl font-bold">
                {selectedRole.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/80">
                {selectedRole.intro}
              </p>

              {/* Facts Grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3 rounded-2xl border border-[#60A5FA]/15 bg-[#020617]/70 p-4">
                {selectedRole.facts.map((fact) => (
                  <div key={fact.label}>
                    <span className="block text-[10px] font-bold tracking-[0.16em] text-[#60A5FA]">
                      {fact.label}
                    </span>
                    <strong className="mt-1 block text-xs sm:text-sm text-[#F8FAFC]">
                      {fact.value}
                    </strong>
                  </div>
                ))}
              </div>

              {/* Responsibilities & Requirements */}
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#60A5FA]">
                    What you&apos;ll work on
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#F8FAFC]/80 list-disc pl-5">
                    {selectedRole.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#60A5FA]">
                    What helps you succeed
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm text-[#F8FAFC]/80 list-disc pl-5">
                    {selectedRole.requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Apply CTA or Form */}
              {!showForm ? (
                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#60A5FA]/15 pt-6">
                  <MagneticButton onClick={() => setShowForm(true)} variant="primary">
                    Apply for this role <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                  <span className="text-xs text-[#F8FAFC]/65">
                    You&apos;ll be asked for your contact details and PDF resume.
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-4 border-t border-[#60A5FA]/15 pt-6"
                >
                  <h3 className="text-lg font-bold text-[#F8FAFC]">
                    Apply for <span className="text-[#60A5FA]">{selectedRole.title}</span>
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-[#F8FAFC]/80">
                      Full name *
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                      />
                    </label>

                    <label className="block text-xs font-semibold text-[#F8FAFC]/80">
                      Email address *
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                      />
                    </label>

                    <label className="block text-xs font-semibold text-[#F8FAFC]/80">
                      Phone number *
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91"
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                      />
                    </label>

                    <label className="block text-xs font-semibold text-[#F8FAFC]/80">
                      LinkedIn / portfolio
                      <input
                        type="url"
                        value={formData.portfolio}
                        onChange={(e) =>
                          setFormData({ ...formData, portfolio: e.target.value })
                        }
                        placeholder="https://"
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-semibold text-[#F8FAFC]/80">
                    A short introduction *
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us why this role interests you"
                      className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-[#F8FAFC]/80">
                    Upload resume (PDF, max 5 MB) *
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      required
                      onChange={handleFileChange}
                      className="mt-1.5 block w-full text-xs text-[#F8FAFC]/75 file:mr-4 file:rounded-full file:border-0 file:bg-[#2563EB] file:px-4 file:py-2 file:text-xs file:font-semibold file:text-[#F8FAFC] hover:file:bg-[#1E3A8A]"
                    />
                  </label>

                  <label className="flex items-start gap-2.5 text-xs text-[#F8FAFC]/75">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                      className="mt-0.5 rounded border-[#60A5FA]/40"
                    />
                    <span>
                      I agree that Sofsure may review the information I provide for this
                      application.
                    </span>
                  </label>

                  <div className="pt-2">
                    <MagneticButton type="submit" variant="primary" disabled={submitting}>
                      {submitting ? "Submitting..." : "Submit application"}{" "}
                      <ArrowUpRight className="h-4 w-4" />
                    </MagneticButton>
                  </div>

                  {statusMessage && (
                    <p
                      role="status"
                      className={`text-xs font-medium ${
                        statusError ? "text-amber-300" : "text-[#60A5FA]"
                      }`}
                    >
                      {statusMessage}
                    </p>
                  )}
                </form>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}