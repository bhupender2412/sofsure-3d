import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Search, X } from "lucide-react";
import { CAREERS_ROLES } from "../data/careersData";
import { CAREERS_META } from "../data/pagesData";
import {
  MagneticButton,
  ScrollReveal,
  TextMaskReveal,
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

const INITIAL_OPEN_FORM = {
  name: "",
  email: "",
  phone: "",
  areaOfInterest: "General / Open Application",
  portfolio: "",
  message: "",
  resume: null,
  consent: false,
};

const TEAM_FILTERS = ["all", "Research", "Design", "Engineering", "Data"];

const INTERNSHIP_PILLARS = [
  "Hands-on ownership from day one alongside research, design, and engineering teammates.",
  "Practical exposure to real-world workflows across public systems, education, and software products.",
  "Direct mentorship, code and design reviews, and clear expectations around growth.",
];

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

  // Open / General Application Form State
  const [openForm, setOpenForm] = useState(INITIAL_OPEN_FORM);
  const [openStatusMessage, setOpenStatusMessage] = useState("");
  const [openStatusError, setOpenStatusError] = useState(false);
  const [openSubmitting, setOpenSubmitting] = useState(false);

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

  const validatePdfFile = (file) => {
    const isPdf =
      file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    const underLimit = file.size <= 5 * 1024 * 1024;
    if (!isPdf) return "Please upload a PDF file only.";
    if (!underLimit) return "Resume file size must be 5 MB or smaller.";
    return null;
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFormData((prev) => ({ ...prev, resume: null }));
      return;
    }

    const error = validatePdfFile(file);
    if (error) {
      setStatusError(true);
      setStatusMessage(error);
      e.target.value = "";
      return;
    }

    setStatusError(false);
    setStatusMessage("");
    setFormData((prev) => ({ ...prev, resume: file }));
  };

  const handleOpenFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) {
      setOpenForm((prev) => ({ ...prev, resume: null }));
      return;
    }

    const error = validatePdfFile(file);
    if (error) {
      setOpenStatusError(true);
      setOpenStatusMessage(error);
      e.target.value = "";
      return;
    }

    setOpenStatusError(false);
    setOpenStatusMessage("");
    setOpenForm((prev) => ({ ...prev, resume: file }));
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
          `Application received for ${selectedRole.title} (${formData.resume.name}). Thank you, ${formData.name}!`
        );
      }
    } catch (err) {
      setStatusError(true);
      setStatusMessage(err.message || "Could not submit application right now.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleOpenSubmit = async (e) => {
    e.preventDefault();
    if (!openForm.consent) return;

    if (!openForm.resume) {
      setOpenStatusError(true);
      setOpenStatusMessage("Please attach your PDF resume before submitting.");
      return;
    }

    setOpenSubmitting(true);
    setOpenStatusError(false);
    setOpenStatusMessage("");

    try {
      const payload = new FormData();
      payload.append("roleId", "open-application");
      payload.append("roleTitle", openForm.areaOfInterest);
      payload.append("name", openForm.name);
      payload.append("email", openForm.email);
      payload.append("phone", openForm.phone);
      payload.append("portfolio", openForm.portfolio);
      payload.append("message", openForm.message);
      payload.append("resume", openForm.resume);

      const apiUrl = import.meta.env.VITE_API_URL || "";
      if (apiUrl) {
        const res = await fetch(`${apiUrl}/api/applications`, {
          method: "POST",
          body: payload,
        });
        if (!res.ok) {
          throw new Error("Server returned an error while saving your introduction.");
        }
      }

      setOpenStatusMessage(
        `Thank you, ${openForm.name}! Your introduction (${openForm.resume.name}) has been received by the Sofsure team.`
      );
      setOpenForm(INITIAL_OPEN_FORM);
    } catch (err) {
      setOpenStatusError(true);
      setOpenStatusMessage(err.message || "Could not submit your introduction right now.");
    } finally {
      setOpenSubmitting(false);
    }
  };

  return (
    <div className="text-[#F8FAFC]">
      {/* 1. CAREERS HERO — Asymmetric Split + Liquid-Glass Studio Card */}
      <section className="relative isolate border-b border-[#60A5FA]/15 px-5 pt-14 pb-20 sm:px-8 lg:pt-20 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/3 top-1/3 -z-10 h-[440px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[140px]"
          style={{
            background:
              "radial-gradient(circle, rgba(37, 99, 235, 0.25) 0%, rgba(30, 58, 138, 0.14) 52%, transparent 75%)",
          }}
        />

        <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.07] text-[#F8FAFC]">
              <TextMaskReveal immediate delay={0.05}>
                <span className="block">{CAREERS_META.headingLine1}</span>
              </TextMaskReveal>
              <TextMaskReveal immediate delay={0.14}>
                <span className="block">
                  {CAREERS_META.headingLine2}{" "}
                  <span className="bg-gradient-to-r from-[#60A5FA] via-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent">
                    {CAREERS_META.headingAccent}
                  </span>
                </span>
              </TextMaskReveal>
            </h1>

            <ScrollReveal y={18} delay={0.22}>
              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#F8FAFC]/75">
                {CAREERS_META.sideBody}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <MagneticButton href="#open-roles" variant="primary">
                  {CAREERS_META.sideCta} <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>
                <a
                  href="#introduce-yourself"
                  className="text-xs sm:text-sm font-medium text-[#60A5FA] hover:text-[#F8FAFC] transition-colors duration-200"
                >
                  Or send an open application ↓
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Liquid-Glass Studio Snapshot */}
          <div className="lg:col-span-5">
            <ScrollReveal y={20} delay={0.26}>
              <div className="rounded-3xl border border-[#60A5FA]/30 bg-gradient-to-b from-[#1E3A8A]/30 via-[#0F172A]/75 to-[#020617]/85 p-7 sm:p-9 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-12px_24px_rgba(37,99,235,0.12),0_20px_50px_rgba(2,6,23,0.75)]">
                <div className="flex items-center justify-between border-b border-[#60A5FA]/15 pb-4 text-xs font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                  <span>{CAREERS_META.sideIndex}</span>
                  <span>{CAREERS_META.coordinates.replace("\n", " · ")}</span>
                </div>

                <p className="mt-5 text-lg sm:text-xl font-medium leading-snug text-[#F8FAFC]">
                  Learn by shipping real work across Panchkula &amp; Chandigarh.
                </p>

                <ul className="mt-5 space-y-3 text-xs sm:text-sm leading-relaxed text-[#F8FAFC]/75">
                  {INTERNSHIP_PILLARS.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#60A5FA]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex items-center justify-between border-t border-[#60A5FA]/15 pt-4 text-xs">
                  <span className="text-[#F8FAFC]/55 uppercase tracking-[0.16em]">
                    {CAREERS_META.sideNoteLabel}
                  </span>
                  <span className="font-medium text-[#60A5FA]">
                    {String(CAREERS_ROLES.length).padStart(2, "0")} Roles
                  </span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. TEAM VALUES — Open Hairline Strip */}
      <section className="border-b border-[#60A5FA]/15 px-5 py-14 sm:px-8">
        <div className="mx-auto max-w-7xl grid gap-8 md:grid-cols-3">
          {CAREERS_META.values.map((val) => (
            <ScrollReveal key={val.title}>
              <div className="border-l border-[#60A5FA]/25 pl-5">
                <h2 className="text-lg sm:text-xl font-medium text-[#F8FAFC]">
                  {val.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F8FAFC]/70">
                  {val.body}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 3. FILTER CONTROLS & INTERNSHIP CARDS */}
      <section
        id="open-roles"
        className="border-b border-[#60A5FA]/15 px-5 py-20 sm:px-8 lg:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
            <div>
              <span className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                Open Positions · {String(filteredRoles.length).padStart(2, "0")} Matching
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-medium text-[#F8FAFC]">
                Current <span className="text-[#60A5FA]">internships.</span>
              </h2>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:w-[440px]">
              <label className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#60A5FA]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search role, city, or skill..."
                  aria-label="Search roles or skills"
                  className="w-full rounded-full border border-[#60A5FA]/25 bg-[#0F172A]/80 py-2.5 pl-10 pr-4 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/40 focus:border-[#60A5FA] focus:outline-none"
                />
              </label>

              <select
                value={modeFilter}
                onChange={(e) => setModeFilter(e.target.value)}
                aria-label="Filter by work mode"
                className="rounded-full border border-[#60A5FA]/25 bg-[#0F172A]/80 px-4 py-2.5 text-sm text-[#F8FAFC] focus:border-[#60A5FA] focus:outline-none cursor-pointer"
              >
                <option value="all">All work modes</option>
                <option value="On-site">On-site</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
          </div>

          {/* Team Filter Pills */}
          <div className="mb-8 flex flex-wrap gap-2">
            {TEAM_FILTERS.map((team) => {
              const active = teamFilter === team;
              return (
                <button
                  key={team}
                  type="button"
                  onClick={() => setTeamFilter(team)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    active
                      ? "border border-[#60A5FA]/50 bg-[#2563EB] text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]"
                      : "border border-[#60A5FA]/20 bg-[#0F172A]/70 text-[#F8FAFC]/75 hover:border-[#60A5FA]/45 hover:text-[#F8FAFC]"
                  }`}
                >
                  {team === "all" ? "All teams" : team}
                </button>
              );
            })}
          </div>

          {/* Internship Cards */}
          <div className="flex flex-col gap-5">
            <AnimatePresence mode="popLayout">
              {filteredRoles.map((role, idx) => (
                <motion.article
                  key={role.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                  className="group rounded-3xl border border-[#60A5FA]/25 bg-gradient-to-b from-[#1E3A8A]/25 via-[#0F172A]/75 to-[#020617]/85 p-6 sm:p-8 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_18px_45px_rgba(2,6,23,0.7)] transition-colors duration-200 hover:border-[#60A5FA]/45"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-3xl">
                      <span className="text-[11px] font-semibold tracking-[0.18em] text-[#60A5FA] uppercase">
                        {role.team}
                      </span>
                      <h3 className="mt-1.5 text-2xl sm:text-3xl font-medium text-[#F8FAFC] group-hover:text-[#60A5FA] transition-colors duration-200">
                        {role.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/75">
                        {role.intro}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {role.requirements.slice(0, 3).map((req) => (
                          <span
                            key={req}
                            className="rounded-full border border-[#60A5FA]/20 bg-[#020617]/65 px-3 py-1 text-xs text-[#F8FAFC]/80"
                          >
                            {req.replace(/\.$/, "")}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end justify-between gap-4 shrink-0">
                      <div className="text-xs text-[#F8FAFC]/70 flex flex-wrap items-center gap-3 lg:justify-end">
                        <span className="inline-flex items-center gap-1 text-[#60A5FA]">
                          <MapPin className="h-3.5 w-3.5" /> {role.location}
                        </span>
                        <span>{role.mode}</span>
                        <span>{role.duration}</span>
                        <span className="text-[#F8FAFC]/90 font-medium">{role.stipend}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => openRoleModal(role)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#60A5FA]/40 bg-[#2563EB] hover:bg-[#1D4ED8] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F8FAFC] shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-colors duration-200 cursor-pointer"
                      >
                        <span>View &amp; Apply</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>

            {filteredRoles.length === 0 && (
              <div className="rounded-3xl border border-[#60A5FA]/20 bg-[#0F172A]/70 py-14 text-center text-sm text-[#F8FAFC]/70">
                No openings match those filters. Try clearing your search or switching teams.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. OPEN APPLICATION LIQUID-GLASS FORM SECTION */}
      <section
        id="introduce-yourself"
        className="px-5 py-20 sm:px-8 lg:py-28 scroll-mt-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="rounded-3xl border border-[#60A5FA]/30 bg-gradient-to-b from-[#1E3A8A]/30 via-[#0F172A]/75 to-[#020617]/85 p-8 sm:p-12 lg:p-14 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-12px_24px_rgba(37,99,235,0.12),0_20px_50px_rgba(2,6,23,0.75)]">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              {/* Left Column: Intro & Context */}
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#60A5FA]">
                  {CAREERS_META.openApplication.kicker}
                </p>
                <h2 className="mt-2 text-3xl sm:text-5xl font-medium tracking-tight leading-[1.1] text-[#F8FAFC]">
                  {CAREERS_META.openApplication.headingLine1}{" "}
                  <span className="text-[#60A5FA]">
                    {CAREERS_META.openApplication.headingLine2}
                  </span>
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/75">
                  {CAREERS_META.openApplication.body}
                </p>

                <div className="mt-8 border-t border-[#60A5FA]/15 pt-6 space-y-2 text-xs text-[#F8FAFC]/65">
                  <p className="font-semibold tracking-[0.16em] text-[#60A5FA] uppercase">
                    Direct Career Desk
                  </p>
                  <p>
                    Prefer email? Reach out directly at{" "}
                    <a
                      href="mailto:careers@sofsure.com"
                      className="text-[#F8FAFC] underline decoration-[#60A5FA]/50 hover:text-[#60A5FA]"
                    >
                      careers@sofsure.com
                    </a>
                  </p>
                </div>
              </div>

              {/* Right Column: Interactive General / Open Application Form */}
              <form
                onSubmit={handleOpenSubmit}
                className="lg:col-span-7 space-y-4 lg:border-l lg:border-[#60A5FA]/15 lg:pl-10"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-xs font-medium text-[#F8FAFC]/80">
                    Full name *
                    <input
                      type="text"
                      required
                      value={openForm.name}
                      onChange={(e) =>
                        setOpenForm({ ...openForm, name: e.target.value })
                      }
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs font-medium text-[#F8FAFC]/80">
                    Email address *
                    <input
                      type="email"
                      required
                      value={openForm.email}
                      onChange={(e) =>
                        setOpenForm({ ...openForm, email: e.target.value })
                      }
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs font-medium text-[#F8FAFC]/80">
                    Phone number *
                    <input
                      type="tel"
                      required
                      value={openForm.phone}
                      onChange={(e) =>
                        setOpenForm({ ...openForm, phone: e.target.value })
                      }
                      placeholder="+91"
                      className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs font-medium text-[#F8FAFC]/80">
                    Area of interest
                    <select
                      value={openForm.areaOfInterest}
                      onChange={(e) =>
                        setOpenForm({
                          ...openForm,
                          areaOfInterest: e.target.value,
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-4 py-2.5 text-sm text-[#F8FAFC] focus:border-[#60A5FA] focus:outline-none cursor-pointer"
                    >
                      <option value="General / Open Application">
                        General / Open Application
                      </option>
                      {CAREERS_ROLES.map((role) => (
                        <option key={role.id} value={role.title}>
                          {role.title}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block text-xs font-medium text-[#F8FAFC]/80">
                  LinkedIn / GitHub / Portfolio URL
                  <input
                    type="url"
                    value={openForm.portfolio}
                    onChange={(e) =>
                      setOpenForm({ ...openForm, portfolio: e.target.value })
                    }
                    placeholder="https://"
                    className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-medium text-[#F8FAFC]/80">
                  Tell us about yourself *
                  <textarea
                    rows={3}
                    required
                    value={openForm.message}
                    onChange={(e) =>
                      setOpenForm({ ...openForm, message: e.target.value })
                    }
                    placeholder="Share what you enjoy building, researching, or designing..."
                    className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/80 px-4 py-2.5 text-sm text-[#F8FAFC] placeholder-[#F8FAFC]/35 focus:border-[#60A5FA] focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-medium text-[#F8FAFC]/80">
                  Upload resume / CV (PDF, max 5 MB) *
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    required
                    onChange={handleOpenFileChange}
                    className="mt-1.5 block w-full text-xs text-[#F8FAFC]/75 file:mr-4 file:rounded-full file:border-0 file:bg-[#2563EB] file:px-4 file:py-2 file:text-xs font-medium file:text-[#F8FAFC] hover:file:bg-[#1D4ED8] cursor-pointer"
                  />
                </label>

                <label className="flex items-start gap-2.5 text-xs text-[#F8FAFC]/75 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={openForm.consent}
                    onChange={(e) =>
                      setOpenForm({ ...openForm, consent: e.target.checked })
                    }
                    className="mt-0.5 rounded border-[#60A5FA]/40"
                  />
                  <span>
                    I consent to Sofsure reviewing my details and resume for current or
                    upcoming opportunities.
                  </span>
                </label>

                <div className="pt-2">
                  <MagneticButton type="submit" variant="primary" disabled={openSubmitting}>
                    {openSubmitting ? "Sending..." : CAREERS_META.openApplication.cta}{" "}
                    <ArrowUpRight className="h-4 w-4" />
                  </MagneticButton>
                </div>

                {openStatusMessage && (
                  <p
                    role="status"
                    className={`text-xs font-medium ${
                      openStatusError ? "text-amber-300" : "text-[#60A5FA]"
                    }`}
                  >
                    {openStatusMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ROLE DETAIL & APPLICATION MODAL */}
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
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="role-modal-title"
              className="relative my-8 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#60A5FA]/35 bg-gradient-to-b from-[#1E3A8A]/35 via-[#0F172A]/95 to-[#020617]/95 p-6 sm:p-10 text-[#F8FAFC] backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_24px_60px_rgba(2,6,23,0.9)]"
            >
              <button
                type="button"
                onClick={closeRoleModal}
                aria-label="Close role details"
                className="absolute right-6 top-6 rounded-full border border-[#60A5FA]/25 bg-[#0F172A]/80 p-2 text-[#F8FAFC]/75 hover:bg-[#2563EB] hover:text-[#F8FAFC] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-xs font-semibold tracking-[0.2em] text-[#60A5FA] uppercase">
                {selectedRole.team}
              </div>

              <h2
                id="role-modal-title"
                className="mt-2.5 text-2xl sm:text-4xl font-medium text-[#F8FAFC]"
              >
                {selectedRole.title}
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#F8FAFC]/80">
                {selectedRole.intro}
              </p>

              {/* Facts Grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3 rounded-2xl border border-[#60A5FA]/20 bg-[#020617]/75 p-4">
                {selectedRole.facts.map((fact) => (
                  <div key={fact.label}>
                    <span className="block text-[10px] font-semibold tracking-[0.16em] text-[#60A5FA]">
                      {fact.label}
                    </span>
                    <strong className="mt-1 block text-xs sm:text-sm font-medium text-[#F8FAFC]">
                      {fact.value}
                    </strong>
                  </div>
                ))}
              </div>

              {/* Responsibilities & Requirements */}
              <div className="mt-8 grid gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                    What you&apos;ll work on
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#F8FAFC]/80 list-disc pl-5">
                    {selectedRole.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#60A5FA]">
                    What helps you succeed
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#F8FAFC]/80 list-disc pl-5">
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
                    Includes contact details and a PDF resume upload (max 5 MB).
                  </span>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-8 space-y-4 border-t border-[#60A5FA]/15 pt-6"
                >
                  <h3 className="text-lg font-medium text-[#F8FAFC]">
                    Apply for{" "}
                    <span className="text-[#60A5FA]">{selectedRole.title}</span>
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-medium text-[#F8FAFC]/80">
                      Full name *
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#60A5FA] focus:outline-none"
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
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </label>

                    <label className="block text-xs font-medium text-[#F8FAFC]/80">
                      Phone number *
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        placeholder="+91"
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </label>

                    <label className="block text-xs font-medium text-[#F8FAFC]/80">
                      LinkedIn / portfolio
                      <input
                        type="url"
                        value={formData.portfolio}
                        onChange={(e) =>
                          setFormData({ ...formData, portfolio: e.target.value })
                        }
                        placeholder="https://"
                        className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#60A5FA] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block text-xs font-medium text-[#F8FAFC]/80">
                    A short introduction *
                    <textarea
                      rows={3}
                      required
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      placeholder="Tell us why this role interests you"
                      className="mt-1.5 w-full rounded-xl border border-[#60A5FA]/25 bg-[#020617]/85 px-3.5 py-2.5 text-sm text-[#F8FAFC] focus:border-[#60A5FA] focus:outline-none"
                    />
                  </label>

                  <label className="block text-xs font-medium text-[#F8FAFC]/80">
                    Upload resume (PDF, max 5 MB) *
                    <input
                      type="file"
                      accept="application/pdf,.pdf"
                      required
                      onChange={handleFileChange}
                      className="mt-1.5 block w-full text-xs text-[#F8FAFC]/75 file:mr-4 file:rounded-full file:border-0 file:bg-[#2563EB] file:px-4 file:py-2 file:text-xs font-medium file:text-[#F8FAFC] hover:file:bg-[#1D4ED8] cursor-pointer"
                    />
                  </label>

                  <label className="flex items-start gap-2.5 text-xs text-[#F8FAFC]/75 cursor-pointer">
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