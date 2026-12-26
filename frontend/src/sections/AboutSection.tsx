import React, { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Code,
  Equal,
  GraduationCap,
  Layers,
  MapPin,
  Plus,
  Smartphone,
  User,
} from "lucide-react";
import {
  CORE_TRACKS,
  SKILLS,
  YEAR1_ACADEMIC_RESULT,
} from "../data/portfolioData";
import { TypewriterText } from "../components/TypewriterText";
import { Lang, TRANSLATIONS } from "../data/translations";

interface AboutSectionProps {
  lang: Lang;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState<"profile" | "focus">("profile");
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setInView(entry.isIntersecting);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-12 overflow-x-clip"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-stretch">
        {/* Left Dark Obsidian Card — Slides in from LEFT on scroll */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translate3d(0, 0, 0) scale(1)"
              : "translate3d(-72px, 0, 0) scale(0.97)",
            transition:
              "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="lg:col-span-5 flex will-change-[transform,opacity]"
        >
          <div className="dev-card rounded-2xl p-4 sm:p-6 w-full flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-white min-h-[1.3em]">
                    <TypewriterText
                      phrases={[t.about.leftTitle]}
                      pauseAfterType={1800}
                      caretClassName="bg-[#DF8764]"
                    />
                  </h2>
                  <p className="text-xs sm:text-sm text-[#A1A1AA] font-medium">
                    {t.about.leftSub}
                  </p>
                </div>
                <span className="rounded-lg status-amber px-2.5 py-1 text-xs font-bold shrink-0">
                  {lang === "kh" ? "និស្សិតឆ្នាំទី ២" : "Year 2 MIS"}
                </span>
              </div>

              {/* Official SETEC Institute Logo Pill */}
              <a
                href="#education"
                className="mb-4 rounded-xl border border-[#2D2D32] bg-[#121214] hover:border-[#DF8764]/50 px-3 py-2.5 flex items-center justify-between gap-2.5 transition-colors"
              >
                <div className="rounded-lg bg-white px-2 py-1 inline-flex items-center min-w-0 max-w-[165px] sm:max-w-none">
                  <img
                    src={YEAR1_ACADEMIC_RESULT.logo}
                    alt="SETEC Institute Official Logo"
                    className="h-7 sm:h-9 w-auto max-w-full object-contain"
                  />
                </div>
                <span className="rounded-lg status-emerald px-2.5 py-1 text-[11px] font-bold shrink-0 whitespace-nowrap">
                  Y1 GPA {YEAR1_ACADEMIC_RESULT.gpa}
                </span>
              </a>

              {/* Tab Switcher */}
              <div className="inline-flex rounded-xl border border-[#2A2A2E] bg-[#121214] p-1 gap-1 mb-4">
                <button
                  type="button"
                  onClick={() => setActiveTab("profile")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === "profile"
                      ? "bg-[#DF7F59] text-white"
                      : "text-[#A1A1AA] hover:text-white"
                  }`}
                >
                  Profile Info
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("focus")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === "focus"
                      ? "bg-[#DF7F59] text-white"
                      : "text-[#A1A1AA] hover:text-white"
                  }`}
                >
                  2 Core Skills
                </button>
              </div>

              {/* Inner Dark Container */}
              <div className="rounded-xl border border-[#27272A] bg-[#121214] p-4 sm:p-5 flex flex-col justify-between min-h-0 sm:min-h-[225px]">
                {activeTab === "profile" ? (
                  <>
                    <div className="w-10 h-10 rounded-xl bg-[#1A1A1D] border border-[#2F2F35] flex items-center justify-center mb-4">
                      <User className="w-5 h-5 text-[#DF8764]" />
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-white mb-2 min-h-[1.4em]">
                      <TypewriterText
                        phrases={[t.about.dashTitle]}
                        pauseAfterType={2000}
                        caretClassName="bg-[#DF8764]"
                      />
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">
                      {t.about.dashDesc}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 rounded-xl bg-[#1A1A1D] border border-[#2F2F35] flex items-center justify-center mb-4">
                      <Code className="w-5 h-5 text-[#DF8764]" />
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-white mb-2">
                      Full-Stack Web + Mobile = Software Developer
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed mb-4">
                      {t.about.formulaDesc}
                    </p>
                  </>
                )}

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-lg status-zinc px-2.5 py-1 text-xs font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#DF8764]" />
                    Phnom Penh
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-lg status-zinc px-2.5 py-1 text-xs font-medium">
                    <BookOpen className="w-3.5 h-3.5 text-[#DF8764]" />
                    Khmer &amp; English
                  </span>
                  <a
                    href="#education"
                    className="inline-flex items-center gap-1 rounded-lg status-copper px-2.5 py-1 text-xs font-semibold hover:brightness-110 transition"
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    Y1 Basic: {YEAR1_ACADEMIC_RESULT.totalScore}/
                    {YEAR1_ACADEMIC_RESULT.maxScore}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4">
              <a
                href="#projects"
                className="copper-btn rounded-xl px-6 min-h-[44px] py-2.5 text-sm font-bold w-full text-center flex items-center justify-center"
              >
                {t.hero.ctaProjects}
              </a>
            </div>
          </div>
        </div>

        {/* Right Core Specialties & Stack Matrix Card — Slides in from RIGHT on scroll */}
        <div
          style={{
            opacity: inView ? 1 : 0,
            transform: inView
              ? "translate3d(0, 0, 0) scale(1)"
              : "translate3d(72px, 0, 0) scale(0.97)",
            transition:
              "opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s, transform 0.75s cubic-bezier(0.22, 1, 0.36, 1) 0.08s",
          }}
          className="lg:col-span-7 flex will-change-[transform,opacity]"
        >
          <div
            id="services"
            className="dev-card w-full rounded-2xl p-4 sm:p-6 text-white flex flex-col justify-between gap-3.5 sm:gap-4"
          >
            {/* Header Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg status-amber px-3 py-1 text-xs font-bold">
                  {t.about.rightTitle}
                </span>
                <span className="rounded-lg status-emerald px-3 py-1 text-xs font-bold">
                  {t.about.rightBadge}
                </span>
              </div>
              <span className="rounded-lg status-zinc px-3 py-1 text-xs font-medium">
                {t.about.rightPill}
              </span>
            </div>

            {/* Formula Strip */}
            <div className="rounded-xl bg-[#121214] border border-[#27272A] p-3 sm:p-3.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-3 text-[11px] sm:text-sm font-bold">
              <span className="inline-flex items-center gap-1.5 rounded-lg status-copper px-3 py-1">
                <Layers className="w-3.5 h-3.5" />
                Full-Stack Web
              </span>
              <Plus className="w-4 h-4 text-[#71717A]" />
              <span className="inline-flex items-center gap-1.5 rounded-lg status-emerald px-3 py-1">
                <Smartphone className="w-3.5 h-3.5" />
                Full-Stack Mobile App
              </span>
              <Equal className="w-4 h-4 text-[#71717A]" />
              <span className="inline-flex items-center gap-1.5 rounded-lg status-amber px-3 py-1">
                ★ {t.about.formulaResult}
              </span>
            </div>

            {/* Two Core Track Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CORE_TRACKS.map((track, idx) => (
                <div
                  key={track.number}
                  className="rounded-xl bg-[#121214] border border-[#27272A] p-4 sm:p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2.5">
                      <span className="rounded-md status-copper px-2 py-0.5 text-xs font-bold shrink-0">
                        {track.number}
                      </span>
                      <h3 className="font-display font-bold text-base sm:text-lg text-white min-h-[1.35em]">
                        <TypewriterText
                          phrases={[lang === "kh" ? track.nameKh : track.name]}
                          pauseAfterType={1700 + idx * 450}
                          caretClassName={
                            idx === 0 ? "bg-[#DF8764]" : "bg-[#34D399]"
                          }
                        />
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-4">
                      {lang === "kh" ? track.summaryKh : track.summary}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {track.layers.map((layer) => (
                      <div
                        key={layer.label}
                        className="rounded-xl bg-[#171719] border border-[#26262B] p-2.5"
                      >
                        <span className="block text-[10px] font-bold uppercase tracking-wider text-[#DF8764] mb-1.5">
                          {layer.label}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {layer.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md bg-[#111113] border border-[#2C2C31] px-2 py-0.5 text-[11px] font-medium text-[#D4D4D8]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Complete Technologies Footer Strip */}
            <div className="rounded-xl bg-[#121214] border border-[#27272A] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#DF8764] mb-2">
                ★ All Technologies ({SKILLS.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md status-zinc px-2.5 py-1 text-xs font-medium text-[#E4E4E7]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
