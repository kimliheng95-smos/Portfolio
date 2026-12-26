import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Github,
  GraduationCap,
  Send,
  X,
} from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { TypewriterText } from "../components/TypewriterText";
import {
  AcademicCourseInfo,
  PROJECTS,
  YEAR1_ACADEMIC_RESULT,
} from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface ContactSectionProps {
  lang: Lang;
}

const AnimatedMetric: React.FC<{
  target: number;
  decimals?: number;
  suffix?: string;
  triggerKey: number;
}> = ({ target, decimals = 0, suffix = "", triggerKey }) => {
  const [value, setValue] = useState(0);
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    if (triggerKey === 0) {
      setValue(0);
      setIsCounting(false);
      return;
    }

    setIsCounting(true);
    let rafId = 0;
    const duration = 2200;
    const start = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // Steady easeOutQuad so numbers rise smoothly at a natural pace
      const eased = 1 - (1 - t) * (1 - t);
      setValue(eased * target);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
        setIsCounting(false);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, triggerKey]);

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <span
      style={
        isCounting
          ? {
              textShadow:
                "0 0 14px currentColor, 0 0 28px currentColor, 0 0 40px rgba(255,255,255,0.45)",
              filter: "brightness(1.35)",
            }
          : undefined
      }
      className={`inline-block transition-all duration-300 ${
        isCounting ? "scale-105" : "scale-100"
      }`}
    >
      {formatted}
      {suffix}
    </span>
  );
};

interface CourseCurriculumGridProps {
  courses: AcademicCourseInfo[];
  lang: Lang;
  bannerText: string;
  badgeText: string;
  statusClass: string;
  BadgeIcon: React.ElementType;
  animateIn?: boolean;
}

const CourseCurriculumGrid: React.FC<CourseCurriculumGridProps> = ({
  courses,
  lang,
  bannerText,
  badgeText,
  statusClass,
  BadgeIcon,
  animateIn = true,
}) => (
  <div className="space-y-3.5">
    <p className="text-xs sm:text-sm font-semibold text-[#DF8764]">
      {bannerText}
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {courses.map((course, idx) => (
        <div
          key={course.code}
          style={{
            opacity: animateIn ? 1 : 0,
            transform: animateIn ? "translate3d(0, 0, 0)" : "translate3d(0, 18px, 0)",
            transition: `opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 45}ms, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 45}ms`,
          }}
          className="rounded-xl border border-[#27272A] hover:border-[#3A3A40] bg-[#121214] p-3.5 flex items-center justify-between gap-3 transition-colors"
        >
          <div>
            <span className="inline-block rounded-md status-copper px-2 py-0.5 text-[10px] font-bold mb-1">
              {course.code}
            </span>
            <h4 className="font-display font-bold text-sm text-white">
              {lang === "kh" ? course.labelKh : course.label}
            </h4>
            <p className="text-[11px] text-[#71717A]">
              {lang === "kh" ? course.label : course.labelKh}
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-md ${statusClass} px-2 py-1 text-[10px] font-bold shrink-0`}
          >
            <BadgeIcon className="w-3 h-3" />
            {badgeText}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const ContactSection: React.FC<ContactSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [showTranscript, setShowTranscript] = useState(false);
  const [activeSemester, setActiveSemester] = useState<
    "y2sem1" | "y1sem2" | "y1sem1"
  >("y1sem2");
  const [eduInView, setEduInView] = useState(false);
  const [eduTrigger, setEduTrigger] = useState(0);
  const eduCardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = eduCardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setEduInView(true);
          setEduTrigger((k) => k + 1);
        } else {
          setEduInView(false);
          setEduTrigger(0);
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showTranscript) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowTranscript(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [showTranscript]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello! I am ${name}.\nEmail: ${email}\n\nMessage:\n${message}`;
    const telegramLink = `https://t.me/Heng77777?text=${encodeURIComponent(text)}`;
    window.open(telegramLink, "_blank", "noopener,noreferrer");
    setStatus(t.contact.statusSent);
  };

  return (
    <>
      {/* Education, SETEC Year 1 Academic Results & Year 2 Progress */}
      <section
        id="education"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 pb-10 sm:pb-14"
      >
        <FadeIn delay={0} y={20}>
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 mb-5 sm:mb-7">
            <h2 className="font-display font-bold text-xl sm:text-3xl text-white min-h-[1.3em]">
              <TypewriterText
                phrases={[t.education.title]}
                pauseAfterType={2100}
                caretClassName="bg-[#DF8764]"
              />
            </h2>
            <span className="rounded-full status-emerald px-3 py-1 text-[11px] sm:text-xs font-semibold">
              {t.education.sticker}
            </span>
          </div>
        </FadeIn>

        {/* SETEC Academic Card */}
        <div
          ref={eduCardRef}
          style={{
            opacity: eduInView ? 1 : 0,
            transform: eduInView ? "translate3d(0, 0, 0)" : "translate3d(0, 26px, 0)",
            transition:
              "opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className="dev-card rounded-2xl overflow-hidden mb-7 sm:mb-9"
        >
            {/* School Logo & Standing Header */}
            <div className="bg-[#141416] border-b border-[#27272A] p-4 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="rounded-xl bg-white border border-white/20 px-3.5 py-2 inline-flex items-center justify-center shrink-0 self-start max-w-[210px] sm:max-w-none">
                  <img
                    src={YEAR1_ACADEMIC_RESULT.logo}
                    alt="SETEC Institute Official Logo"
                    className="h-9 sm:h-12 w-auto max-w-full object-contain"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="rounded-md status-copper px-2.5 py-0.5 text-[11px] font-bold">
                      {YEAR1_ACADEMIC_RESULT.group}
                    </span>
                    <span className="rounded-md status-amber px-2.5 py-0.5 text-[11px] font-semibold">
                      {YEAR1_ACADEMIC_RESULT.studentNo} · Kim Liheng
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-white min-h-[1.35em]">
                    <TypewriterText
                      phrases={[t.education.year1Title]}
                      pauseAfterType={1950}
                      caretClassName="bg-[#DF8764]"
                    />
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA]">
                    {lang === "kh"
                      ? YEAR1_ACADEMIC_RESULT.institutionKh
                      : YEAR1_ACADEMIC_RESULT.institution}{" "}
                    · Phnom Penh
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
                <span className="inline-flex items-center gap-2 rounded-full status-emerald px-4 py-2 text-xs sm:text-sm font-bold">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>{t.education.currentBadge}</span>
                </span>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 space-y-5 sm:space-y-6">
              {/* 4 KPI Summary Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
                <div
                  style={{
                    opacity: eduInView ? 1 : 0,
                    transform: eduInView ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
                    transition: "opacity 0.5s ease 0.05s, transform 0.5s ease 0.05s",
                  }}
                  className="rounded-xl bg-[#121214] border border-[#27272A] p-3.5 sm:p-4"
                >
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] mb-1">
                    {t.education.totalLabel}
                  </span>
                  <div className="font-display text-xl sm:text-3xl font-bold text-[#E6B465] tabular-nums">
                    <AnimatedMetric
                      target={YEAR1_ACADEMIC_RESULT.totalScore}
                      triggerKey={eduTrigger}
                    />
                    <span className="text-xs sm:text-base font-medium text-[#71717A]">
                      {" "}
                      / {YEAR1_ACADEMIC_RESULT.maxScore}
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    opacity: eduInView ? 1 : 0,
                    transform: eduInView ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
                    transition: "opacity 0.5s ease 0.12s, transform 0.5s ease 0.12s",
                  }}
                  className="rounded-xl bg-[#121214] border border-[#DF7F59]/40 p-3.5 sm:p-4"
                >
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] mb-1">
                    {t.education.gpaLabel}
                  </span>
                  <div className="font-display text-xl sm:text-3xl font-bold text-[#DF8764] tabular-nums">
                    <AnimatedMetric
                      target={Number(YEAR1_ACADEMIC_RESULT.gpa)}
                      decimals={2}
                      triggerKey={eduTrigger}
                    />
                    <span className="text-xs sm:text-base font-medium text-[#71717A]">
                      {" "}
                      / 4.00
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    opacity: eduInView ? 1 : 0,
                    transform: eduInView ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
                    transition: "opacity 0.5s ease 0.19s, transform 0.5s ease 0.19s",
                  }}
                  className="rounded-xl bg-[#121214] border border-[#27272A] p-3.5 sm:p-4"
                >
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] mb-1">
                    {t.education.avgLabel}
                  </span>
                  <div className="font-display text-xl sm:text-3xl font-bold text-[#34D399] tabular-nums">
                    <AnimatedMetric
                      target={Number(YEAR1_ACADEMIC_RESULT.averagePercent)}
                      decimals={2}
                      suffix="%"
                      triggerKey={eduTrigger}
                    />
                  </div>
                </div>

                <div
                  style={{
                    opacity: eduInView ? 1 : 0,
                    transform: eduInView ? "translate3d(0, 0, 0)" : "translate3d(0, 16px, 0)",
                    transition: "opacity 0.5s ease 0.26s, transform 0.5s ease 0.26s",
                  }}
                  className="rounded-xl bg-[#121214] border border-[#27272A] p-3.5 sm:p-4"
                >
                  <span className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] mb-1">
                    {t.education.gradeLabel}
                  </span>
                  <div className="font-display text-xl sm:text-3xl font-bold text-white">
                    {YEAR1_ACADEMIC_RESULT.overallGrade}
                    <span className="block sm:inline sm:ml-2 text-[11px] sm:text-xs font-medium text-[#9CA3AF]">
                      ({YEAR1_ACADEMIC_RESULT.subjectCount} Subjects)
                    </span>
                  </div>
                </div>
              </div>

              {/* Semester Pill Switcher (Horizontal Swipe on Mobile) */}
              <div className="flex sm:flex-wrap items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
                <button
                  type="button"
                  onClick={() => setActiveSemester("y2sem1")}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 ${
                    activeSemester === "y2sem1" ? "dev-pill-active" : "dev-pill"
                  }`}
                >
                  {t.education.y2Sem1Tab}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSemester("y1sem2")}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 ${
                    activeSemester === "y1sem2" ? "dev-pill-active" : "dev-pill"
                  }`}
                >
                  {t.education.sem2Tab}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSemester("y1sem1")}
                  className={`rounded-full px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 ${
                    activeSemester === "y1sem1" ? "dev-pill-active" : "dev-pill"
                  }`}
                >
                  {t.education.sem1Tab}
                </button>
              </div>

              {activeSemester === "y1sem2" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {YEAR1_ACADEMIC_RESULT.subjects.map((subj, idx) => (
                    <div
                      key={subj.code}
                      style={{
                        opacity: eduInView ? 1 : 0,
                        transform: eduInView
                          ? "translate3d(0, 0, 0)"
                          : "translate3d(0, 18px, 0)",
                        transition: `opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 55}ms, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 55}ms`,
                      }}
                      className="rounded-xl border border-[#27272A] hover:border-[#3A3A40] bg-[#121214] p-3.5 flex flex-col justify-between gap-2.5 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block rounded-md status-copper px-2 py-0.5 text-[10px] font-bold mb-1">
                            {subj.code}
                          </span>
                          <h4 className="font-display font-bold text-sm text-white">
                            {lang === "kh" ? subj.labelKh : subj.label}
                          </h4>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-display font-bold text-xl text-white leading-none tabular-nums">
                            <AnimatedMetric
                              target={subj.score}
                              triggerKey={eduTrigger}
                            />
                          </span>
                          <span className="block text-[10px] font-medium text-[#71717A]">
                            / {subj.maxScore} ({subj.percent.toFixed(1)}%)
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="w-full h-2 rounded-full bg-[#1C1C20] overflow-hidden mb-1.5">
                          <div
                            className={`h-full rounded-full ${
                              subj.percent >= 85
                                ? "bg-[#34D399] shadow-[0_0_10px_rgba(52,211,153,0.45)]"
                                : subj.percent >= 80
                                ? "bg-[#DF7F59] shadow-[0_0_10px_rgba(223,127,89,0.45)]"
                                : "bg-[#E6B465] shadow-[0_0_10px_rgba(230,180,101,0.45)]"
                            }`}
                            style={{
                              width: `${Math.min(subj.percent, 100)}%`,
                              transformOrigin: "left center",
                              transform: eduInView ? "scaleX(1)" : "scaleX(0)",
                              transition: `transform 2.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${200 + idx * 65}ms`,
                              willChange: "transform",
                            }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-medium text-[#9CA3AF]">
                          <span>
                            {t.education.gradeCol}:{" "}
                            <strong className="text-white">{subj.grade}</strong>
                          </span>
                          <span>
                            {t.education.gpCol}:{" "}
                            <strong className="text-[#DF8764]">
                              {subj.points.toFixed(2)}
                            </strong>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : activeSemester === "y2sem1" ? (
                <CourseCurriculumGrid
                  courses={YEAR1_ACADEMIC_RESULT.year2Sem1Courses}
                  lang={lang}
                  bannerText={t.education.y2Sem1Banner}
                  badgeText={t.education.inProgressBadge}
                  statusClass="status-amber"
                  BadgeIcon={Clock}
                  animateIn={eduInView}
                />
              ) : (
                <CourseCurriculumGrid
                  courses={YEAR1_ACADEMIC_RESULT.semester1Courses}
                  lang={lang}
                  bannerText={t.education.sem1Banner}
                  badgeText={t.education.completedBadge}
                  statusClass="status-emerald"
                  BadgeIcon={CheckCircle2}
                  animateIn={eduInView}
                />
              )}

              {/* Formula & View Official Score Sheet */}
              <div className="rounded-xl bg-[#121214] border border-[#27272A] p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                  {t.education.formulaNote}
                </p>
                <button
                  type="button"
                  onClick={() => setShowTranscript(true)}
                  className="copper-btn rounded-xl w-full md:w-auto px-5 min-h-[44px] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 self-start md:self-center"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.education.viewSheetBtn}</span>
                </button>
              </div>
            </div>
          </div>

        {/* 3 Milestone Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {t.education.milestones.map((item, idx) => (
            <FadeIn key={item.author} delay={idx * 0.06} y={16}>
              <div className="dev-card rounded-2xl p-5 h-full flex flex-col justify-between">
                <div>
                  <span className="inline-block rounded-md status-amber px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-3 min-h-[20px]">
                    <TypewriterText
                      phrases={[item.period]}
                      typingSpeed={65}
                      deletingSpeed={35}
                      pauseAfterType={1600 + idx * 450}
                      caretClassName="bg-[#E6B465]"
                    />
                  </span>
                  <p className="text-sm text-[#E4E4E7] leading-relaxed mb-4">
                    {item.quote}
                  </p>
                </div>
                <p className="text-xs font-semibold text-[#71717A] border-t border-[#26262A] pt-3">
                  — {item.author}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Official Year 1 Score Sheet Preview Modal */}
        <AnimatePresence>
          {showTranscript && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowTranscript(false)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="transcript-modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 12 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl max-h-[92vh] overflow-y-auto space-y-3"
              >
                <div className="flex items-center justify-between px-1">
                  <button
                    type="button"
                    onClick={() => setShowTranscript(false)}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>{lang === "kh" ? "ត្រឡប់ក្រោយ" : "Back to Education"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTranscript(false)}
                    aria-label="Close score sheet preview"
                    className="dev-pill rounded-lg p-1.5 text-[#A1A1AA] hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="rounded-2xl bg-[#171717] border border-[#2A2A2F] overflow-hidden shadow-2xl">
                  <div className="px-6 py-4 border-b border-[#27272A]">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#DF8764]">
                      {YEAR1_ACADEMIC_RESULT.institution} ·{" "}
                      {YEAR1_ACADEMIC_RESULT.group}
                    </span>
                    <h4
                      id="transcript-modal-title"
                      className="font-display text-lg sm:text-xl font-bold text-white"
                    >
                      {t.education.year1Title}
                    </h4>
                  </div>

                  <div className="p-5 sm:p-6 space-y-4">
                    <div className="rounded-xl border border-[#27272A] bg-[#0E0E10] overflow-hidden flex justify-center p-2">
                      <img
                        src={YEAR1_ACADEMIC_RESULT.transcriptImage}
                        alt="SETEC Group SX11 Final Semester 2 Year 1 score sheet"
                        className="max-h-[60vh] w-auto max-w-full rounded-lg object-contain"
                      />
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-[#A1A1AA]">
                      {t.education.totalLabel}:{" "}
                      <strong className="text-white">
                        {YEAR1_ACADEMIC_RESULT.totalScore} /{" "}
                        {YEAR1_ACADEMIC_RESULT.maxScore}
                      </strong>{" "}
                      ({YEAR1_ACADEMIC_RESULT.averagePercent}%) ·{" "}
                      {t.education.gpaLabel}:{" "}
                      <strong className="text-[#34D399]">
                        {YEAR1_ACADEMIC_RESULT.gpa} / 4.00
                      </strong>{" "}
                      · {t.education.currentBadge}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Contact Form Section */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Dark Info Card */}
          <FadeIn delay={0.05} y={18} className="lg:col-span-5">
            <div className="dev-card rounded-2xl p-6 space-y-4">
              <span className="inline-block rounded-full status-emerald px-3.5 py-1 text-xs font-bold">
                {t.contact.badge}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white min-h-[1.3em]">
                <TypewriterText
                  phrases={[t.contact.title]}
                  pauseAfterType={1850}
                  caretClassName="bg-[#DF8764]"
                />
              </h2>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                {t.contact.sub}
              </p>

              <a
                href="https://t.me/Heng77777"
                target="_blank"
                rel="noopener noreferrer"
                className="dev-pill hover:border-[#DF8764]/60 rounded-xl p-3.5 sm:p-4 min-h-[60px] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg status-copper flex items-center justify-center">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-[#71717A]">
                      Telegram
                    </span>
                    <strong className="text-sm font-bold text-white">
                      @Heng77777
                    </strong>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#A1A1AA]" />
              </a>

              <a
                href="https://github.com/kimliheng95-smos"
                target="_blank"
                rel="noopener noreferrer"
                className="dev-pill hover:border-[#DF8764]/60 rounded-xl p-3.5 sm:p-4 min-h-[60px] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg status-amber flex items-center justify-center">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-[#71717A]">
                      GitHub
                    </span>
                    <strong className="text-sm font-bold text-white">
                      kimliheng95-smos
                    </strong>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#A1A1AA]" />
              </a>
            </div>
          </FadeIn>

          {/* Right Form Card */}
          <FadeIn delay={0.1} y={18} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="dev-card rounded-2xl p-4 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                  >
                    {t.contact.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl bg-[#111113] border border-[#2C2C32] px-4 py-2.5 text-base sm:text-sm text-white placeholder-[#52525B] focus:outline-none focus:border-[#DF7F59]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                  >
                    {t.contact.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full rounded-xl bg-[#111113] border border-[#2C2C32] px-4 py-2.5 text-base sm:text-sm text-white placeholder-[#52525B] focus:outline-none focus:border-[#DF7F59]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#9CA3AF] mb-1.5"
                >
                  {t.contact.msgLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message..."
                  className="w-full rounded-xl bg-[#111113] border border-[#2C2C32] px-4 py-3 text-base sm:text-sm text-white placeholder-[#52525B] focus:outline-none focus:border-[#DF7F59]"
                />
              </div>

              <button
                type="submit"
                className="copper-btn w-full sm:w-auto rounded-xl px-7 min-h-[46px] text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{t.contact.sendBtn}</span>
              </button>

              {status && (
                <p className="text-sm font-semibold text-[#34D399] pt-1">
                  {status}
                </p>
              )}
            </form>
          </FadeIn>
        </div>
      </section>

      {/* Clean Minimal Dark Footer */}
      <footer className="bg-[#070910]/85 backdrop-blur-sm border-t border-white/[0.07] text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b border-white/[0.07]">
            {/* Left Brand & Goal Summary */}
            <div className="md:col-span-4 space-y-3.5">
              <div className="font-mono-brand font-extrabold text-xl text-white">
                KIM{" "}
                <span className="text-[#A3E635]">
                  {"{"}លីហេង{"}"}
                </span>
              </div>
              <span className="inline-block rounded-md status-emerald px-2.5 py-1 text-[11px] font-semibold">
                {t.hero.goalBadge}
              </span>
              <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed">
                {t.footer.desc}
              </p>
            </div>

            {/* Middle Links */}
            <div className="md:col-span-4 grid grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] mb-3">
                  {t.footer.linksTitle}
                </h3>
                <ul className="space-y-2 text-[#A1A1AA] text-xs sm:text-sm">
                  <li>
                    <a href="#about" className="hover:text-[#DF8764]">
                      → {t.nav.about}
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-[#DF8764]">
                      → {t.nav.skills}
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="hover:text-[#DF8764]">
                      → {t.nav.projects}
                    </a>
                  </li>
                  <li>
                    <a href="#certificates" className="hover:text-[#DF8764]">
                      → {t.nav.certificates}
                    </a>
                  </li>
                  <li>
                    <a href="#education" className="hover:text-[#DF8764]">
                      → {t.nav.education}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#71717A] mb-3">
                  {t.footer.projectsTitle}
                </h3>
                <ul className="space-y-2 text-[#A1A1AA] text-xs sm:text-sm">
                  {PROJECTS.slice(0, 4).map((p) => (
                    <li key={p.number}>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#DF8764] truncate block"
                      >
                        → {p.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Dark Developer Card */}
            <div className="md:col-span-4">
              <div className="dev-card rounded-2xl p-4">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-[#DF8764]">
                    ✦ {t.footer.creatorTitle}
                  </span>
                  <span className="rounded-md status-amber px-2 py-0.5 text-[10px] font-bold">
                    {t.footer.creatorBadge}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://github.com/kimliheng95-smos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dev-pill rounded-xl px-3 py-2 flex items-center gap-2.5 flex-1 min-w-[150px]"
                  >
                    <span className="w-8 h-8 rounded-lg status-copper font-bold text-xs flex items-center justify-center shrink-0">
                      KL
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-xs font-bold text-white truncate">
                        Kim Liheng
                      </strong>
                      <span className="block text-[10px] text-[#9CA3AF] truncate">
                        SETEC · MIS Y2
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://t.me/Heng77777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dev-pill rounded-xl px-3 py-2 flex items-center gap-2.5 flex-1 min-w-[135px]"
                  >
                    <span className="w-8 h-8 rounded-lg status-emerald font-bold text-xs flex items-center justify-center shrink-0">
                      TG
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-xs font-bold text-white truncate">
                        @Heng77777
                      </strong>
                      <span className="block text-[10px] text-[#9CA3AF] truncate">
                        Direct Telegram
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
            <p>© 2026 Kim Liheng — Junior Software Developer Portfolio</p>
            <div className="flex flex-wrap items-center gap-2">
              {["React 18", "TypeScript", "Tailwind CSS", "Framer Motion"].map(
                (tech, i) => (
                  <span
                    key={tech}
                    className={`rounded-md px-2.5 py-1 font-semibold ${
                      i === 3 ? "status-copper" : "status-zinc"
                    }`}
                  >
                    {tech}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
