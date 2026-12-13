import React, { useState } from "react";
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
import { FadeIn } from "../components/FadeIn";
import {
  CORE_TRACKS,
  SKILLS,
  YEAR1_ACADEMIC_RESULT,
} from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface AboutSectionProps {
  lang: Lang;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [activeTab, setActiveTab] = useState<"profile" | "focus">("profile");

  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left White Card with Dashed Cream Box */}
        <FadeIn delay={0.05} y={24} className="lg:col-span-5 flex">
          <div className="neo-card rounded-[28px] p-5 sm:p-6 w-full flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div>
                  <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111827]">
                    {t.about.leftTitle}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] font-medium">
                    {t.about.leftSub}
                  </p>
                </div>
                <span className="neo-card-sm rounded-full bg-[#FACC15] px-3 py-1 text-xs font-bold text-[#111827] shrink-0">
                  {lang === "kh" ? "និស្សិតឆ្នាំទី ២" : "Year 2 MIS"}
                </span>
              </div>

              {/* Official SETEC Institute Logo Banner */}
              <a
                href="#education"
                className="mb-4 rounded-2xl border-2 border-[#111827] bg-white shadow-[3px_3px_0_#111827] px-3.5 py-2.5 flex items-center justify-between gap-3 hover:bg-[#FFF9E8] transition-colors"
              >
                <img
                  src={YEAR1_ACADEMIC_RESULT.logo}
                  alt="SETEC Institute Official Logo"
                  className="h-9 sm:h-10 w-auto object-contain"
                />
                <span className="rounded-full bg-[#86EFAC] border border-[#111827] px-2.5 py-1 text-[11px] font-extrabold text-[#111827] shrink-0">
                  Y1 GPA {YEAR1_ACADEMIC_RESULT.gpa}
                </span>
              </a>

              {/* Tab Pill Switcher */}
              <div className="inline-flex rounded-xl border-2 border-[#111827] bg-[#FFF9E8] p-1 gap-1 mb-4">
                <button
                  type="button"
                  onClick={() => setActiveTab("profile")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    activeTab === "profile"
                      ? "bg-[#111827] text-white"
                      : "text-[#111827] hover:bg-white"
                  }`}
                >
                  Profile Info
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("focus")}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    activeTab === "focus"
                      ? "bg-[#111827] text-white"
                      : "text-[#111827] hover:bg-white"
                  }`}
                >
                  2 Core Skills
                </button>
              </div>

              {/* Dashed Cream Container */}
              <div className="rounded-2xl border-2 border-dashed border-[#111827]/35 bg-[#FFF9E8] p-5 flex flex-col justify-between min-h-[240px]">
                {activeTab === "profile" ? (
                  <>
                    <div className="w-11 h-11 rounded-xl bg-white border-2 border-[#111827] shadow-[2px_2px_0_#111827] flex items-center justify-center mb-4">
                      <User className="w-5 h-5 text-[#2563EB]" />
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#111827] mb-2">
                      {t.about.dashTitle}
                    </h3>
                    <p className="text-sm text-[#334155] leading-relaxed mb-4">
                      {t.about.dashDesc}
                    </p>
                  </>
                ) : (
                  <>
                    <div className="w-11 h-11 rounded-xl bg-white border-2 border-[#111827] shadow-[2px_2px_0_#111827] flex items-center justify-center mb-4">
                      <Code className="w-5 h-5 text-[#2563EB]" />
                    </div>
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#111827] mb-2">
                      Full-Stack Web + Mobile = Software Developer
                    </h3>
                    <p className="text-sm text-[#334155] leading-relaxed mb-4">
                      {t.about.formulaDesc}
                    </p>
                  </>
                )}

                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[#111827] px-3 py-1 text-xs font-semibold text-[#111827]">
                    <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                    Phnom Penh
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white border border-[#111827] px-3 py-1 text-xs font-semibold text-[#111827]">
                    <BookOpen className="w-3.5 h-3.5 text-[#2563EB]" />
                    Khmer &amp; English
                  </span>
                  <a
                    href="#education"
                    className="inline-flex items-center gap-1 rounded-full bg-[#FACC15] border border-[#111827] px-3 py-1 text-xs font-bold text-[#111827]"
                  >
                    <GraduationCap className="w-3.5 h-3.5" />
                    Y1 Basic: {YEAR1_ACADEMIC_RESULT.totalScore}/{YEAR1_ACADEMIC_RESULT.maxScore}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 flex justify-center">
              <a
                href="#projects"
                className="neo-btn rounded-xl bg-[#2563EB] text-white px-6 py-2.5 text-sm font-bold w-full text-center"
              >
                {t.hero.ctaProjects}
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Right Cobalt Blue Showcase Card: Track 01 + Track 02 = Software Developer */}
        <FadeIn delay={0.12} y={24} className="lg:col-span-7 flex">
          <div
            id="services"
            className="w-full rounded-[28px] bg-[#2563EB] border-2 border-[#111827] shadow-[5px_5px_0_#111827] p-5 sm:p-6 text-white flex flex-col justify-between gap-4"
          >
            {/* Top Badges */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#FACC15] border-2 border-[#111827] px-3 py-1 text-xs font-bold text-[#111827]">
                  {t.about.rightTitle}
                </span>
                <span className="rounded-full bg-[#86EFAC] border-2 border-[#111827] px-3 py-1 text-xs font-bold text-[#111827]">
                  {t.about.rightBadge}
                </span>
              </div>
              <span className="rounded-full bg-white/15 border border-white/40 px-3 py-1 text-xs font-semibold text-white">
                {t.about.rightPill}
              </span>
            </div>

            {/* Visual Formula Banner: Full-Stack Web + Full-Stack Mobile App = Software Developer */}
            <div className="rounded-2xl bg-[#0D152B] border-2 border-[#111827] p-3.5 sm:p-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-xs sm:text-sm font-extrabold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] border-2 border-[#111827] px-3.5 py-1 text-[#111827]">
                <Layers className="w-3.5 h-3.5" />
                Full-Stack Web
              </span>
              <Plus className="w-4 h-4 text-[#FACC15]" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#86EFAC] border-2 border-[#111827] px-3.5 py-1 text-[#111827]">
                <Smartphone className="w-3.5 h-3.5" />
                Full-Stack Mobile App
              </span>
              <Equal className="w-4 h-4 text-[#F9A8D4]" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F9A8D4] border-2 border-[#111827] px-3.5 py-1 text-[#111827]">
                ★ {t.about.formulaResult}
              </span>
            </div>

            {/* Two Core Track Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CORE_TRACKS.map((track) => (
                <div
                  key={track.number}
                  className="rounded-2xl bg-white border-2 border-[#111827] shadow-[3px_3px_0_#111827] p-4 sm:p-5 text-[#111827] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-2.5">
                      <span
                        className={`rounded-lg border-2 border-[#111827] ${track.badgeBg} px-2.5 py-0.5 text-xs font-extrabold text-[#111827]`}
                      >
                        {track.number}
                      </span>
                      <h3 className="font-display font-bold text-base sm:text-lg text-[#111827]">
                        {lang === "kh" ? track.nameKh : track.name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-4">
                      {lang === "kh" ? track.summaryKh : track.summary}
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {track.layers.map((layer) => (
                      <div
                        key={layer.label}
                        className="rounded-xl bg-[#FFF9E8] border border-[#111827] p-2.5"
                      >
                        <span className="block text-[10px] font-extrabold uppercase tracking-wider text-[#2563EB] mb-1.5">
                          {layer.label}
                        </span>
                        <div className="flex flex-wrap gap-1">
                          {layer.items.map((item) => (
                            <span
                              key={item}
                              className="rounded-md bg-white border border-[#111827]/70 px-2 py-0.5 text-[11px] font-bold text-[#111827]"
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

            {/* Bottom Complete Stack Chips */}
            <div className="rounded-2xl bg-white border-2 border-[#111827] shadow-[3px_3px_0_#111827] p-4 text-[#111827]">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#2563EB] mb-2">
                ★ All Technologies ({SKILLS.length})
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SKILLS.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-[#111827] bg-[#FFF9E8] px-2.5 py-1 text-xs font-bold text-[#111827]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
