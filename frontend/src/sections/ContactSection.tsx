import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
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
import {
  AcademicCourseInfo,
  PROJECTS,
  YEAR1_ACADEMIC_RESULT,
} from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface ContactSectionProps {
  lang: Lang;
}

interface CourseCurriculumGridProps {
  courses: AcademicCourseInfo[];
  lang: Lang;
  bannerText: string;
  badgeText: string;
  badgeBgClass: string;
  BadgeIcon: React.ElementType;
}

const CourseCurriculumGrid: React.FC<CourseCurriculumGridProps> = ({
  courses,
  lang,
  bannerText,
  badgeText,
  badgeBgClass,
  BadgeIcon,
}) => (
  <div className="space-y-3.5">
    <p className="text-xs sm:text-sm font-bold text-[#2563EB]">{bannerText}</p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
      {courses.map((course) => (
        <div
          key={course.code}
          className="rounded-2xl border-2 border-[#111827] bg-[#FFF9E8] p-3.5 flex items-center justify-between gap-3"
        >
          <div>
            <span className="inline-block rounded-md bg-white border border-[#111827] px-2 py-0.5 text-[11px] font-extrabold text-[#2563EB] mb-1">
              {course.code}
            </span>
            <h4 className="font-display font-bold text-sm text-[#111827]">
              {lang === "kh" ? course.labelKh : course.label}
            </h4>
            <p className="text-[11px] font-medium text-[#475569]">
              {lang === "kh" ? course.label : course.labelKh}
            </p>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full ${badgeBgClass} border border-[#111827] px-2.5 py-1 text-[10px] font-extrabold text-[#111827] shrink-0`}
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
      {/* Education, SETEC Year 1 Academic Results & Speech-Bubble Row */}
      <section
        id="education"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-14"
      >
        <FadeIn delay={0} y={24}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#111827]">
              {t.education.title}
            </h2>
            <span className="neo-card-sm rounded-full bg-[#86EFAC] px-3.5 py-1 text-xs font-extrabold text-[#111827] -rotate-2">
              {t.education.sticker}
            </span>
          </div>
        </FadeIn>

        {/* Official SETEC Institute Year 1 Basic Results & Year 2 Standing Card */}
        <FadeIn delay={0.05} y={20}>
          <div className="neo-card rounded-[28px] overflow-hidden mb-10 bg-white">
            {/* School Logo & Status Header */}
            <div className="bg-[#FFF9E8] border-b-2 border-[#111827] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="rounded-2xl bg-white border-2 border-[#111827] shadow-[3px_3px_0_#111827] px-4 py-2.5 inline-flex items-center justify-center shrink-0 self-start">
                  <img
                    src={YEAR1_ACADEMIC_RESULT.logo}
                    alt="SETEC Institute Official Logo"
                    className="h-11 sm:h-14 w-auto object-contain"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="rounded-full bg-[#2563EB] border border-[#111827] px-2.5 py-0.5 text-[11px] font-bold text-white">
                      {YEAR1_ACADEMIC_RESULT.group}
                    </span>
                    <span className="rounded-full bg-[#FACC15] border border-[#111827] px-2.5 py-0.5 text-[11px] font-bold text-[#111827]">
                      {YEAR1_ACADEMIC_RESULT.studentNo} · Kim Liheng
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#111827]">
                    {t.education.year1Title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#475569]">
                    {lang === "kh"
                      ? YEAR1_ACADEMIC_RESULT.institutionKh
                      : YEAR1_ACADEMIC_RESULT.institution}{" "}
                    · Phnom Penh
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#86EFAC] border-2 border-[#111827] shadow-[3px_3px_0_#111827] px-4 py-2 text-xs sm:text-sm font-extrabold text-[#111827]">
                  <GraduationCap className="w-4 h-4 shrink-0" />
                  <span>{t.education.currentBadge}</span>
                </span>
              </div>
            </div>

            {/* Body: 4 KPI Cards + 9 Subjects Grid */}
            <div className="p-5 sm:p-6 space-y-6">
              {/* Total / GPA / Average / Grade Row */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="rounded-2xl bg-[#FACC15] border-2 border-[#111827] shadow-[3px_3px_0_#111827] p-4">
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#111827]/80 mb-1">
                    {t.education.totalLabel}
                  </span>
                  <div className="font-display text-2xl sm:text-3xl font-black text-[#111827]">
                    {YEAR1_ACADEMIC_RESULT.totalScore}
                    <span className="text-base sm:text-lg font-bold text-[#111827]/75">
                      {" "}
                      / {YEAR1_ACADEMIC_RESULT.maxScore}
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#2563EB] border-2 border-[#111827] shadow-[3px_3px_0_#111827] p-4 text-white">
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-white/85 mb-1">
                    {t.education.gpaLabel}
                  </span>
                  <div className="font-display text-2xl sm:text-3xl font-black">
                    {YEAR1_ACADEMIC_RESULT.gpa}
                    <span className="text-base sm:text-lg font-bold text-white/80">
                      {" "}
                      / 4.00
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#86EFAC] border-2 border-[#111827] shadow-[3px_3px_0_#111827] p-4">
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#111827]/80 mb-1">
                    {t.education.avgLabel}
                  </span>
                  <div className="font-display text-2xl sm:text-3xl font-black text-[#111827]">
                    {YEAR1_ACADEMIC_RESULT.averagePercent}%
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F9A8D4] border-2 border-[#111827] shadow-[3px_3px_0_#111827] p-4">
                  <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#111827]/80 mb-1">
                    {t.education.gradeLabel}
                  </span>
                  <div className="font-display text-2xl sm:text-3xl font-black text-[#111827]">
                    {YEAR1_ACADEMIC_RESULT.overallGrade}
                    <span className="ml-2 text-xs sm:text-sm font-bold text-[#111827]/80">
                      ({YEAR1_ACADEMIC_RESULT.subjectCount} Subjects)
                    </span>
                  </div>
                </div>
              </div>

              {/* Semester Toggle Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex flex-wrap rounded-2xl border-2 border-[#111827] bg-[#FFF9E8] p-1 gap-1">
                  <button
                    type="button"
                    onClick={() => setActiveSemester("y2sem1")}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors ${
                      activeSemester === "y2sem1"
                        ? "bg-[#2563EB] text-white"
                        : "text-[#111827] hover:bg-white"
                    }`}
                  >
                    {t.education.y2Sem1Tab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSemester("y1sem2")}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors ${
                      activeSemester === "y1sem2"
                        ? "bg-[#2563EB] text-white"
                        : "text-[#111827] hover:bg-white"
                    }`}
                  >
                    {t.education.sem2Tab}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSemester("y1sem1")}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-colors ${
                      activeSemester === "y1sem1"
                        ? "bg-[#2563EB] text-white"
                        : "text-[#111827] hover:bg-white"
                    }`}
                  >
                    {t.education.sem1Tab}
                  </button>
                </div>
              </div>

              {activeSemester === "y1sem2" ? (
                /* 9 Semester 2 Subject Score Breakdown Cards */
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {YEAR1_ACADEMIC_RESULT.subjects.map((subj) => (
                    <div
                      key={subj.code}
                      className="rounded-2xl border-2 border-[#111827] bg-[#FFF9E8] p-3.5 flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="inline-block rounded-md bg-white border border-[#111827] px-2 py-0.5 text-[11px] font-extrabold text-[#2563EB] mb-1">
                            {subj.code}
                          </span>
                          <h4 className="font-display font-bold text-sm text-[#111827]">
                            {lang === "kh" ? subj.labelKh : subj.label}
                          </h4>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-display font-black text-xl text-[#111827] leading-none">
                            {subj.score}
                          </span>
                          <span className="block text-[10px] font-bold text-[#475569]">
                            / {subj.maxScore} ({subj.percent.toFixed(1)}%)
                          </span>
                        </div>
                      </div>

                      <div>
                        <div className="w-full h-2.5 rounded-full bg-white border border-[#111827] overflow-hidden mb-1.5">
                          <div
                            className={`h-full ${
                              subj.percent >= 85
                                ? "bg-[#2563EB]"
                                : subj.percent >= 80
                                ? "bg-[#86EFAC]"
                                : "bg-[#FACC15]"
                            }`}
                            style={{ width: `${Math.min(subj.percent, 100)}%` }}
                          />
                        </div>
                        <div className="flex items-center justify-between text-[11px] font-bold text-[#334155]">
                          <span>
                            {t.education.gradeCol}:{" "}
                            <strong className="text-[#111827]">{subj.grade}</strong>
                          </span>
                          <span>
                            {t.education.gpCol}:{" "}
                            <strong className="text-[#2563EB]">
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
                  badgeBgClass="bg-[#FACC15]"
                  BadgeIcon={Clock}
                />
              ) : (
                <CourseCurriculumGrid
                  courses={YEAR1_ACADEMIC_RESULT.semester1Courses}
                  lang={lang}
                  bannerText={t.education.sem1Banner}
                  badgeText={t.education.completedBadge}
                  badgeBgClass="bg-[#86EFAC]"
                  BadgeIcon={CheckCircle2}
                />
              )}

              {/* Formula Explanation & View Original Score Sheet Button */}
              <div className="rounded-2xl bg-[#FFF9E8] border-2 border-dashed border-[#111827]/40 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm font-semibold text-[#334155] leading-relaxed">
                  {t.education.formulaNote}
                </p>
                <button
                  type="button"
                  onClick={() => setShowTranscript(true)}
                  className="neo-btn rounded-full bg-[#FACC15] text-[#111827] px-5 py-2.5 text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 shrink-0 self-start md:self-center"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.education.viewSheetBtn}</span>
                </button>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.education.milestones.map((item, idx) => (
            <FadeIn key={item.author} delay={idx * 0.08} y={20}>
              <div className="flex flex-col">
                <div className="speech-bubble rounded-2xl p-5 sm:p-6 mb-5">
                  <span className="inline-block rounded-full bg-[#FACC15] border border-[#111827] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#111827] mb-3">
                    {item.period}
                  </span>
                  <p className="text-sm sm:text-base font-semibold text-[#111827] leading-relaxed">
                    {item.quote}
                  </p>
                </div>
                <p className="text-xs sm:text-sm font-bold text-[#475569] pl-6">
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
              className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-labelledby="transcript-modal-title"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: 12 }}
                transition={{ duration: 0.2 }}
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-3xl max-h-[92vh] rounded-[28px] bg-white text-[#111827] border-2 border-[#111827] shadow-[8px_8px_0_#111827] overflow-hidden flex flex-col"
              >
                <div className="flex items-start justify-between gap-4 px-6 py-4 bg-[#FACC15] border-b-2 border-[#111827]">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-[#111827]/80">
                      {YEAR1_ACADEMIC_RESULT.institution} · {YEAR1_ACADEMIC_RESULT.group}
                    </span>
                    <h4
                      id="transcript-modal-title"
                      className="font-display text-lg sm:text-xl font-bold text-[#111827]"
                    >
                      {t.education.year1Title}
                    </h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowTranscript(false)}
                    aria-label="Close score sheet preview"
                    className="neo-btn rounded-full p-2 bg-white text-[#111827]"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
                  <div className="rounded-2xl border-2 border-[#111827] bg-[#FFF9E8] overflow-hidden flex justify-center p-2">
                    <img
                      src={YEAR1_ACADEMIC_RESULT.transcriptImage}
                      alt="SETEC Group SX11 Final Semester 2 Year 1 score sheet"
                      className="max-h-[62vh] w-auto max-w-full rounded-xl object-contain"
                    />
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-[#334155]">
                    {t.education.totalLabel}:{" "}
                    <strong>
                      {YEAR1_ACADEMIC_RESULT.totalScore} /{" "}
                      {YEAR1_ACADEMIC_RESULT.maxScore}
                    </strong>{" "}
                    ({YEAR1_ACADEMIC_RESULT.averagePercent}%) ·{" "}
                    {t.education.gpaLabel}:{" "}
                    <strong className="text-[#2563EB]">
                      {YEAR1_ACADEMIC_RESULT.gpa} / 4.00
                    </strong>{" "}
                    · {t.education.currentBadge}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Contact Form Section */}
      <section
        id="contact"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Blue Contact Info Card */}
          <FadeIn delay={0.05} y={24} className="lg:col-span-5">
            <div className="rounded-[28px] bg-[#2563EB] border-2 border-[#111827] shadow-[5px_5px_0_#111827] p-6 text-white space-y-4">
              <span className="inline-block rounded-full bg-[#FACC15] border-2 border-[#111827] px-3.5 py-1 text-xs font-bold text-[#111827]">
                {t.contact.badge}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                {t.contact.title}
              </h2>
              <p className="text-sm text-white/90 leading-relaxed">
                {t.contact.sub}
              </p>

              <a
                href="https://t.me/Heng77777"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn rounded-2xl bg-white text-[#111827] p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB] border-2 border-[#111827] text-white flex items-center justify-center">
                    <Send className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-[#475569]">
                      Telegram
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      @Heng77777
                    </strong>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#111827]" />
              </a>

              <a
                href="https://github.com/kimliheng95-smos"
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn rounded-2xl bg-[#FFF9E8] text-[#111827] p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FACC15] border-2 border-[#111827] text-[#111827] flex items-center justify-center">
                    <Github className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold uppercase text-[#475569]">
                      GitHub
                    </span>
                    <strong className="text-sm font-bold text-[#111827]">
                      kimliheng95-smos
                    </strong>
                  </div>
                </div>
                <ArrowUpRight className="w-5 h-5 text-[#111827]" />
              </a>
            </div>
          </FadeIn>

          {/* Right Form Card */}
          <FadeIn delay={0.1} y={24} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="neo-card rounded-[28px] p-6 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111827] mb-1.5"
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
                    className="w-full rounded-xl bg-[#FFF9E8] border-2 border-[#111827] px-4 py-2.5 text-sm font-medium text-[#111827] placeholder-[#64748B] focus:outline-none focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold uppercase tracking-wider text-[#111827] mb-1.5"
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
                    className="w-full rounded-xl bg-[#FFF9E8] border-2 border-[#111827] px-4 py-2.5 text-sm font-medium text-[#111827] placeholder-[#64748B] focus:outline-none focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold uppercase tracking-wider text-[#111827] mb-1.5"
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
                  className="w-full rounded-xl bg-[#FFF9E8] border-2 border-[#111827] px-4 py-3 text-sm font-medium text-[#111827] placeholder-[#64748B] focus:outline-none focus:bg-white"
                />
              </div>

              <button
                type="submit"
                className="neo-btn rounded-full bg-[#FACC15] text-[#111827] px-7 py-3 text-sm font-extrabold inline-flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>{t.contact.sendBtn}</span>
              </button>

              {status && (
                <p className="text-sm font-bold text-[#2563EB] pt-1">
                  {status}
                </p>
              )}
            </form>
          </FadeIn>
        </div>
      </section>

      {/* Curved Dark-Navy Footer Matching Screenshot 1 */}
      <footer className="relative bg-[#0D152B] text-white pt-6 pb-10">
        {/* Smooth Top Wave Divider */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden leading-none -mt-12 sm:-mt-16 mb-6"
        >
          <svg
            viewBox="0 0 1440 70"
            preserveAspectRatio="none"
            className="w-full h-10 sm:h-16 block"
          >
            <path
              d="M0,48 C360,0 1080,0 1440,48 L1440,70 L0,70 Z"
              fill="#0D152B"
            />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Huge Bold Yellow Banner Heading */}
          <h2 className="font-display font-black uppercase text-center text-[#FACC15] tracking-tight leading-none text-[13vw] sm:text-[11vw] lg:text-[9.5rem] mb-10 select-none">
            KIM LIHENG
          </h2>

          {/* Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-white/15">
            {/* Left Summary */}
            <div className="md:col-span-4 space-y-4">
              <span className="inline-block rounded-full bg-[#2563EB] border-2 border-white/25 px-3.5 py-1 text-xs font-bold text-white">
                ★ Full-Stack Web + Mobile = Software Developer
              </span>
              <p className="text-sm text-white/75 leading-relaxed">
                {t.footer.desc}
              </p>
            </div>

            {/* Middle Quick Links */}
            <div className="md:col-span-4 grid grid-cols-2 gap-6 text-sm">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-3">
                  {t.footer.linksTitle}
                </h3>
                <ul className="space-y-2 text-white/85">
                  <li>
                    <a href="#about" className="hover:text-[#FACC15]">
                      → {t.nav.about}
                    </a>
                  </li>
                  <li>
                    <a href="#services" className="hover:text-[#FACC15]">
                      → {t.nav.skills}
                    </a>
                  </li>
                  <li>
                    <a href="#projects" className="hover:text-[#FACC15]">
                      → {t.nav.projects}
                    </a>
                  </li>
                  <li>
                    <a href="#certificates" className="hover:text-[#FACC15]">
                      → {t.nav.certificates}
                    </a>
                  </li>
                  <li>
                    <a href="#education" className="hover:text-[#FACC15]">
                      → {t.nav.education}
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-white/60 mb-3">
                  {t.footer.projectsTitle}
                </h3>
                <ul className="space-y-2 text-white/85">
                  {PROJECTS.slice(0, 4).map((p) => (
                    <li key={p.number}>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FACC15] truncate block"
                      >
                        → {p.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Yellow-Bordered Author Badge Card (Matches Screenshot 1!) */}
            <div className="md:col-span-4">
              <div className="rounded-2xl border-2 border-[#FACC15] bg-white text-[#111827] p-4 shadow-[4px_4px_0_#FACC15]">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-bold text-[#2563EB]">
                    ✦ {t.footer.creatorTitle}
                  </span>
                  <span className="rounded-full bg-[#F9A8D4] border border-[#111827] px-2.5 py-0.5 text-[10px] font-extrabold text-[#111827]">
                    {t.footer.creatorBadge}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href="https://github.com/kimliheng95-smos"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border-2 border-[#111827] bg-[#FFF9E8] px-3 py-2 flex-1 min-w-[160px] hover:bg-[#FACC15] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#2563EB] text-white font-bold text-xs flex items-center justify-center shrink-0">
                      KL
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-xs font-bold text-[#111827] truncate">
                        Kim Liheng
                      </strong>
                      <span className="block text-[10px] text-[#475569] truncate">
                        SETEC Institute · MIS Y2
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://t.me/Heng77777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 rounded-xl border-2 border-[#111827] bg-white px-3 py-2 flex-1 min-w-[140px] hover:bg-[#86EFAC] transition-colors"
                  >
                    <span className="w-8 h-8 rounded-full bg-[#FACC15] text-[#111827] font-bold text-xs flex items-center justify-center shrink-0">
                      TG
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-xs font-bold text-[#111827] truncate">
                        @Heng77777
                      </strong>
                      <span className="block text-[10px] text-[#475569] truncate">
                        Direct Telegram
                      </span>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/65">
            <p>© 2026 Kim Liheng — Software Developer Portfolio</p>
            <div className="flex flex-wrap items-center gap-2">
              {["React 18", "TypeScript", "Tailwind CSS", "Framer Motion"].map(
                (tech, i) => (
                  <span
                    key={tech}
                    className={`rounded-full px-3 py-1 font-bold ${
                      i === 3
                        ? "bg-[#FACC15] text-[#111827]"
                        : "bg-white/10 text-white/85 border border-white/15"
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
