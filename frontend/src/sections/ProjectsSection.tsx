import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  GitBranch,
  Monitor,
  Play,
  Search,
  Smartphone,
  X,
} from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { TypewriterText } from "../components/TypewriterText";
import {
  CLIENT_PROJECTS,
  ClientProjectItem,
  DemoProjectItem,
  MOBILE_APPS,
  PROJECTS,
  ProjectItem,
  SYSTEM_PROJECTS,
} from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface ProjectsSectionProps {
  lang: Lang;
}

type ProjectFilter =
  | "All"
  | "Client Work"
  | "Google Indexed"
  | "Web Systems"
  | "Mobile Apps"
  | "Web Apps"
  | "E-Commerce"
  | "Games";

interface ProjectRowCardProps {
  number: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  badgeText: string;
  isGoogleIndexed?: boolean;
  isVideo?: boolean;
  mediaSrc: string;
  ctaLabel: string;
  gscLabel: string;
  onOpen: () => void;
}

const ProjectRowCard: React.FC<ProjectRowCardProps> = ({
  number,
  name,
  category,
  description,
  tags,
  badgeText,
  isGoogleIndexed,
  isVideo,
  mediaSrc,
  ctaLabel,
  gscLabel,
  onOpen,
}) => (
  <article
    onClick={onOpen}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOpen();
      }
    }}
    className="fire-card-wrap rounded-2xl cursor-pointer group transition-transform duration-200 hover:-translate-y-0.5"
  >
    <span aria-hidden="true" className="fire-card-ring" />
    <div className="relative z-10 rounded-[14.5px] bg-[#14161D]/95 backdrop-blur-md p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4">
    {/* Left Media Thumbnail + Content */}
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 min-w-0 flex-1">
      {/* Mobile Header Row (Thumbnail + Title + #Number Side-by-Side) */}
      <div className="flex items-center gap-3 sm:block shrink-0">
        <div className="relative w-20 h-14 sm:w-28 sm:h-20 rounded-xl bg-[#111111] border border-[#2C2C31] overflow-hidden shrink-0">
          {isVideo ? (
            <>
              <video
                src={mediaSrc}
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-300"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/35">
                <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#DF7F59] text-white flex items-center justify-center shadow">
                  <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current ml-0.5" />
                </span>
              </span>
            </>
          ) : (
            <img
              src={mediaSrc}
              alt={`${name} preview`}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>

        {/* Mobile-Only Compact Title Row */}
        <div className="min-w-0 flex-1 sm:hidden">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-bold text-base text-white group-hover:text-[#DF8764] transition-colors leading-snug min-h-[1.35em]">
              <TypewriterText
                phrases={[name]}
                typingSpeed={52}
                deletingSpeed={28}
                pauseAfterType={1850}
                caretClassName="bg-[#DF8764]"
              />
            </h3>
            <span className="rounded-md bg-[#232327] border border-[#34343B] px-2 py-0.5 text-[11px] font-bold text-[#E4E4E7] shrink-0">
              #{number}
            </span>
          </div>
          <span className="block text-xs font-medium text-[#A1A1AA] mt-0.5">
            {category}
          </span>
        </div>
      </div>

      <div className="min-w-0 flex-1">
        {/* Desktop Title Row */}
        <div className="hidden sm:flex flex-wrap items-center gap-x-2 gap-y-0.5 mb-1">
          <h3 className="font-display font-bold text-lg text-white group-hover:text-[#DF8764] transition-colors min-h-[1.35em]">
            <TypewriterText
              phrases={[name]}
              typingSpeed={52}
              deletingSpeed={28}
              pauseAfterType={1850}
              caretClassName="bg-[#DF8764]"
            />
          </h3>
          <span className="text-[#52525B]">|</span>
          <span className="text-sm font-medium text-[#A1A1AA]">
            {category}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#9CA3AF] leading-relaxed line-clamp-3 sm:line-clamp-2 mb-2.5">
          {description}
        </p>

        {/* Bottom Status Chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          {isGoogleIndexed && (
            <span className="inline-flex items-center gap-1.5 rounded-md status-emerald px-2 py-0.5 text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              {gscLabel}
            </span>
          )}
          {isVideo && (
            <span className="inline-flex items-center gap-1.5 rounded-md status-emerald px-2 py-0.5 text-[11px] font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
              Video Demo
            </span>
          )}
          <span className="inline-flex items-center rounded-md status-amber px-2 py-0.5 text-[11px] font-semibold">
            {badgeText}
          </span>
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-md status-zinc px-2 py-0.5 text-[11px] font-medium"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>

    {/* Right Code Pill (Desktop) & Thumb-Friendly Copper CTA */}
    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2.5 sm:pt-0 border-t sm:border-t-0 border-[#26262A]">
      <span className="hidden sm:inline-block rounded-lg bg-[#232327] border border-[#34343B] px-3 py-1 text-xs font-bold text-[#E4E4E7] min-w-[64px] text-center">
        #{number}
      </span>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpen();
        }}
        className="copper-btn w-full sm:w-auto rounded-xl sm:rounded-lg px-4 min-h-[44px] sm:min-h-0 sm:py-2 text-xs sm:text-sm font-bold whitespace-nowrap"
      >
        {ctaLabel}
      </button>
    </div>
    </div>
  </article>
);

interface DetailCheckRowProps {
  label: string;
  text: string;
}

const DetailCheckRow: React.FC<DetailCheckRowProps> = ({ label, text }) => (
  <div className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed">
    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
    <p className="text-[#9CA3AF]">
      <strong className="text-white font-semibold">{label}</strong> — {text}
    </p>
  </div>
);

interface ProjectModalShellProps {
  backLabel: string;
  onClose: () => void;
  titleId: string;
  children: React.ReactNode;
}

const ProjectModalShell: React.FC<ProjectModalShellProps> = ({
  backLabel,
  onClose,
  titleId,
  children,
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
    className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6"
    role="dialog"
    aria-modal="true"
    aria-labelledby={titleId}
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.97, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97, y: 12 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-3xl max-h-[92dvh] overflow-y-auto space-y-2.5 sm:space-y-3"
    >
      {/* Top Return Row Matching Image 1 */}
      <div className="flex items-center justify-between px-1">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 py-1.5 text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{backLabel}</span>
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="dev-pill rounded-lg p-2 text-[#A1A1AA] hover:text-white"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Main Dark Card Body Matching Image 1 */}
      <div className="rounded-2xl bg-[#171717] border border-[#2A2A2F] p-4 sm:p-7 space-y-4 sm:space-y-5 shadow-2xl">
        {children}
      </div>
    </motion.div>
  </motion.div>
);

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [activeVideoProject, setActiveVideoProject] =
    useState<DemoProjectItem | null>(null);
  const [activeWebsiteProject, setActiveWebsiteProject] =
    useState<ProjectItem | null>(null);
  const [activeClientProject, setActiveClientProject] =
    useState<ClientProjectItem | null>(null);

  const showClientWork = filter === "All" || filter === "Client Work";
  const showWebSystems = filter === "All" || filter === "Web Systems";
  const showMobileApps = filter === "All" || filter === "Mobile Apps";
  const filteredWebsites =
    filter === "Client Work" ||
    filter === "Mobile Apps" ||
    filter === "Web Systems"
      ? []
      : filter === "Google Indexed"
      ? PROJECTS.filter((p) => Boolean(p.googleSearchConsole))
      : filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === filter);

  useEffect(() => {
    if (!activeVideoProject && !activeWebsiteProject && !activeClientProject)
      return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideoProject(null);
        setActiveWebsiteProject(null);
        setActiveClientProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideoProject, activeWebsiteProject, activeClientProject]);

  const filterTabs: { key: ProjectFilter; label: string }[] = [
    { key: "All", label: "All (13)" },
    { key: "Client Work", label: "Client Work (2)" },
    { key: "Web Systems", label: "Web Systems (1)" },
    { key: "Mobile Apps", label: "Mobile Apps (2)" },
    { key: "Web Apps", label: "Web Apps (3)" },
    { key: "E-Commerce", label: "E-Commerce (3)" },
    { key: "Games", label: "Games (2)" },
    { key: "Google Indexed", label: "Google Search Console (4)" },
  ];

  return (
    <section
      id="projects"
      className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-16"
    >
      {/* Header & Centered Two-Row Filter Pills (Matching Screenshot 2) */}
      <FadeIn delay={0} y={20}>
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 rounded-full status-copper px-3 py-1 text-xs font-semibold mb-3">
            {t.projects.sticker}
          </div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white mb-2 min-h-[1.3em]">
            <TypewriterText
              phrases={
                lang === "kh"
                  ? [
                      t.projects.title,
                      "២ គម្រោងអតិថិជន · ៨ គេហទំព័រ · ២ Mobile Apps · ១ System",
                    ]
                  : [
                      t.projects.title,
                      "2 Client Projects · 8 Websites · 2 Mobile · 1 System",
                    ]
              }
              caretClassName="bg-[#DF8764] shadow-[0_0_10px_rgba(223,135,100,0.85)]"
            />
          </h2>
          <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-2xl mx-auto mb-6">
            {t.projects.subtitle}
          </p>

          {/* Single-Row Mobile Swipe Filter Pills / Centered Desktop Pills */}
          <div className="flex sm:flex-wrap items-center sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 mb-4">
            {filterTabs.map((tab) => {
              const active = filter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setFilter(tab.key)}
                  className={`rounded-full px-3.5 sm:px-4 min-h-[38px] sm:min-h-0 py-1.5 text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    active ? "dev-pill-active" : "dev-pill"
                  }`}
                >
                  {tab.key === "Google Indexed" && (
                    <Search className="w-3.5 h-3.5 text-[#34D399]" />
                  )}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Google Search Console Status Callout Strip */}
          <div className="rounded-xl border border-[#1E4D38] bg-[#10261C]/70 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-2 text-xs text-[#34D399] font-medium">
              <Search className="w-3.5 h-3.5 shrink-0" />
              <span>{t.projects.gscBanner}</span>
            </div>
            <button
              type="button"
              onClick={() =>
                setFilter(
                  filter === "Google Indexed" ? "All" : "Google Indexed"
                )
              }
              className="rounded-lg status-emerald w-full sm:w-auto px-3 min-h-[38px] sm:min-h-0 sm:py-1 text-xs font-bold hover:brightness-110 transition shrink-0"
            >
              {filter === "Google Indexed" ? "Show All (13)" : "View 4 Sites"}
            </button>
          </div>
        </div>
      </FadeIn>

      {/* Grouped Horizontal Project Rows */}
      <div className="space-y-9">
        {/* 0. Client Experience Projects */}
        {showClientWork && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 px-1">
              <Briefcase className="w-4 h-4 text-[#DF8764]" />
              <h3 className="font-display font-bold text-base sm:text-lg text-white">
                {t.projects.clientTitle}
              </h3>
              <span className="rounded-md status-copper px-2 py-0.5 text-[11px] font-bold">
                2 Client Projects
              </span>
            </div>
            {CLIENT_PROJECTS.map((clientProj) => (
              <ProjectRowCard
                key={clientProj.number}
                number={clientProj.number}
                name={lang === "kh" ? clientProj.nameKh : clientProj.name}
                category={clientProj.category}
                description={
                  lang === "kh"
                    ? clientProj.descriptionKh
                    : clientProj.description
                }
                tags={clientProj.languages}
                badgeText={t.projects.clientBadge}
                mediaSrc={clientProj.screenshot}
                ctaLabel={t.projects.detailsBtn}
                gscLabel={t.projects.gscBadge}
                onOpen={() => setActiveClientProject(clientProj)}
              />
            ))}
          </div>
        )}

        {/* 1. Web System Project */}
        {showWebSystems && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <Monitor className="w-4 h-4 text-[#DF8764]" />
              <h3 className="font-display font-bold text-base sm:text-lg text-white">
                {t.projects.systemTitle}
              </h3>
              <span className="rounded-md status-amber px-2 py-0.5 text-[11px] font-bold">
                1 System
              </span>
            </div>
            {SYSTEM_PROJECTS.map((sys) => (
              <ProjectRowCard
                key={sys.name}
                number={sys.number}
                name={sys.name}
                category={sys.category}
                description={lang === "kh" ? sys.descriptionKh : sys.description}
                tags={sys.languages}
                badgeText={t.projects.systemSticker}
                isVideo
                mediaSrc={sys.video}
                ctaLabel={t.projects.watchDemoBtn}
                gscLabel={t.projects.gscBadge}
                onOpen={() => setActiveVideoProject(sys)}
              />
            ))}
          </div>
        )}

        {/* 2. Mobile Apps */}
        {showMobileApps && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <Smartphone className="w-4 h-4 text-[#34D399]" />
              <h3 className="font-display font-bold text-base sm:text-lg text-white">
                {t.projects.mobileTitle}
              </h3>
              <span className="rounded-md status-emerald px-2 py-0.5 text-[11px] font-bold">
                2 Flutter Apps
              </span>
            </div>
            {MOBILE_APPS.map((app) => (
              <ProjectRowCard
                key={app.name}
                number={app.number}
                name={app.name}
                category={app.category}
                description={lang === "kh" ? app.descriptionKh : app.description}
                tags={app.languages}
                badgeText={t.projects.mobileSticker}
                isVideo
                mediaSrc={app.video}
                ctaLabel={t.projects.watchDemoBtn}
                gscLabel={t.projects.gscBadge}
                onOpen={() => setActiveVideoProject(app)}
              />
            ))}
          </div>
        )}

        {/* 3. Live Websites */}
        {filteredWebsites.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 px-1">
              <Search className="w-4 h-4 text-[#E6B465]" />
              <h3 className="font-display font-bold text-base sm:text-lg text-white">
                {lang === "kh"
                  ? "គេហទំព័រផ្ទាល់ (Live Websites)"
                  : "Deployed Live Websites"}
              </h3>
              <span className="rounded-md status-zinc px-2 py-0.5 text-[11px] font-bold">
                {filteredWebsites.length} Websites
              </span>
            </div>
            {filteredWebsites.map((project) => (
              <ProjectRowCard
                key={project.name}
                number={project.number}
                name={project.name}
                category={project.category}
                description={
                  lang === "kh" ? project.descriptionKh : project.description
                }
                tags={project.languages}
                badgeText={project.highlights[0] ?? project.filterGroup}
                isGoogleIndexed={project.googleSearchConsole}
                mediaSrc={project.screenshot}
                ctaLabel={t.projects.detailsBtn}
                gscLabel={t.projects.gscBadge}
                onOpen={() => setActiveWebsiteProject(project)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Video Demo Modal (Web System & Mobile Apps — Styled Like Screenshot 1) */}
      <AnimatePresence>
        {activeVideoProject && (
          <ProjectModalShell
            backLabel={
              lang === "kh" ? "ត្រឡប់ទៅបញ្ជីគម្រោង" : "Back to Projects"
            }
            onClose={() => setActiveVideoProject(null)}
            titleId="project-demo-title"
          >
            {/* Header matching Image 1 */}
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#111111] border border-[#2F2F35] flex items-center justify-center shrink-0">
                {activeVideoProject.aspect === "landscape" ? (
                  <Monitor className="w-7 h-7 text-[#DF8764]" />
                ) : (
                  <Smartphone className="w-7 h-7 text-[#34D399]" />
                )}
              </div>
              <div>
                <h4
                  id="project-demo-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white"
                >
                  {activeVideoProject.name}
                </h4>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="rounded-md status-amber px-2.5 py-0.5 text-[11px] font-semibold">
                    #{activeVideoProject.number} · {activeVideoProject.category}
                  </span>
                  <span className="rounded-md status-zinc px-2.5 py-0.5 text-[11px] font-medium">
                    Full-Stack Demo
                  </span>
                </div>
              </div>
            </div>

            {/* Playable Video Container */}
            <div className="rounded-xl bg-[#0D0D0F] border border-[#27272C] p-2.5 flex items-center justify-center">
              <video
                src={activeVideoProject.video}
                controls
                autoPlay
                playsInline
                className={
                  activeVideoProject.aspect === "landscape"
                    ? "w-full max-h-[52vh] rounded-lg bg-black"
                    : "max-h-[48vh] w-auto max-w-full rounded-lg"
                }
              />
            </div>

            <p className="text-sm text-[#B4B4BC] leading-relaxed">
              {lang === "kh"
                ? activeVideoProject.descriptionKh
                : activeVideoProject.description}
            </p>

            {/* Emerald Checkmark Detail Rows (Matching Image 1 Middle List!) */}
            <div className="space-y-2.5">
              <DetailCheckRow
                label={t.projects.purposeLabel}
                text={
                  lang === "kh"
                    ? activeVideoProject.purposeKh
                    : activeVideoProject.purpose
                }
              />
              <DetailCheckRow
                label={t.projects.languagesLabel}
                text={activeVideoProject.languages.join(" · ")}
              />
              <DetailCheckRow
                label={t.projects.highlightsLabel}
                text={activeVideoProject.features.join(" · ")}
              />
            </div>

            {/* Bottom Divider + Status + Primary Copper CTA Button */}
            <div className="border-t border-[#26262B] pt-4 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md status-emerald px-3 py-1 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  Video Demo Available
                </span>
                <span className="rounded-lg status-copper px-3 py-1 text-sm font-bold">
                  #{activeVideoProject.number}
                </span>
              </div>

              <a
                href={activeVideoProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="copper-btn w-full rounded-xl py-3 text-sm font-bold flex items-center justify-center gap-2"
              >
                <GitBranch className="w-4 h-4" />
                <span>{t.projects.repoBtn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </ProjectModalShell>
        )}
      </AnimatePresence>

      {/* Website Project Detail Modal (Styled Like Screenshot 1) */}
      <AnimatePresence>
        {activeWebsiteProject && (
          <ProjectModalShell
            backLabel={
              lang === "kh" ? "ត្រឡប់ទៅបញ្ជីគម្រោង" : "Back to Projects"
            }
            onClose={() => setActiveWebsiteProject(null)}
            titleId="website-detail-title"
          >
            {/* Header matching Image 1 */}
            <div className="flex items-start gap-4">
              <div className="w-16 h-14 rounded-xl bg-[#111111] border border-[#2F2F35] overflow-hidden shrink-0">
                <img
                  src={activeWebsiteProject.screenshot}
                  alt={activeWebsiteProject.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h4
                  id="website-detail-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white"
                >
                  {activeWebsiteProject.name}
                </h4>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="rounded-md status-amber px-2.5 py-0.5 text-[11px] font-semibold">
                    #{activeWebsiteProject.number} ·{" "}
                    {activeWebsiteProject.category}
                  </span>
                  {activeWebsiteProject.googleSearchConsole && (
                    <span className="rounded-md status-emerald px-2.5 py-0.5 text-[11px] font-semibold">
                      {t.projects.gscBadge}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Screenshot Preview */}
            <div className="rounded-xl bg-[#0D0D0F] border border-[#27272C] overflow-hidden">
              <img
                src={activeWebsiteProject.screenshot}
                alt={`${activeWebsiteProject.name} full preview`}
                className="w-full max-h-[46vh] object-cover object-top"
              />
            </div>

            <p className="text-sm text-[#B4B4BC] leading-relaxed">
              {lang === "kh"
                ? activeWebsiteProject.descriptionKh
                : activeWebsiteProject.description}
            </p>

            {/* Emerald Checkmark Detail Rows (Matching Image 1!) */}
            <div className="space-y-2.5">
              <DetailCheckRow
                label={t.projects.purposeLabel}
                text={
                  lang === "kh"
                    ? activeWebsiteProject.purposeKh
                    : activeWebsiteProject.purpose
                }
              />
              <DetailCheckRow
                label={t.projects.languagesLabel}
                text={activeWebsiteProject.languages.join(" · ")}
              />
              <DetailCheckRow
                label={t.projects.highlightsLabel}
                text={activeWebsiteProject.highlights.join(" · ")}
              />
              {activeWebsiteProject.googleSearchConsole && (
                <DetailCheckRow
                  label="Google Search Console"
                  text={
                    lang === "kh"
                      ? "បានដាក់បង្ហោះ និង Index លើ Google Search Console ជាផ្លូវការ។"
                      : "Officially verified and indexed on Google Search Console."
                  }
                />
              )}
            </div>

            {/* Bottom Divider + Status + Copper CTA & GitHub */}
            <div className="border-t border-[#26262B] pt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md status-emerald px-3 py-1 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  Live Website Online
                </span>
                <span className="rounded-lg status-copper px-3 py-1 text-sm font-bold">
                  #{activeWebsiteProject.number}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={activeWebsiteProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="copper-btn rounded-xl py-3 text-sm font-bold flex items-center justify-center gap-2"
                >
                  <span>{t.projects.openBtn}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href={activeWebsiteProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dev-pill rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <GitBranch className="w-4 h-4 text-[#DF8764]" />
                  <span>{t.projects.repoBtn}</span>
                </a>
              </div>
            </div>
          </ProjectModalShell>
        )}
      </AnimatePresence>

      {/* Client Project Detail Modal */}
      <AnimatePresence>
        {activeClientProject && (
          <ProjectModalShell
            backLabel={
              lang === "kh" ? "ត្រឡប់ទៅបញ្ជីគម្រោង" : "Back to Projects"
            }
            onClose={() => setActiveClientProject(null)}
            titleId="client-detail-title"
          >
            <div className="flex items-start gap-4">
              <div className="w-16 h-14 rounded-xl bg-[#111111] border border-[#2F2F35] overflow-hidden shrink-0">
                <img
                  src={activeClientProject.screenshot}
                  alt={activeClientProject.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <h4
                  id="client-detail-title"
                  className="font-display text-xl sm:text-2xl font-bold text-white"
                >
                  {lang === "kh"
                    ? activeClientProject.nameKh
                    : activeClientProject.name}
                </h4>
                <div className="flex flex-wrap items-center gap-2 mt-1.5">
                  <span className="rounded-md status-amber px-2.5 py-0.5 text-[11px] font-semibold">
                    #{activeClientProject.number} · {activeClientProject.category}
                  </span>
                  <span className="rounded-md status-copper px-2.5 py-0.5 text-[11px] font-semibold">
                    {t.projects.clientSticker}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-[#0D0D0F] border border-[#27272C] overflow-hidden">
              <img
                src={activeClientProject.screenshot}
                alt={`${activeClientProject.name} full preview`}
                className="w-full max-h-[50vh] object-contain mx-auto"
              />
            </div>

            <p className="text-sm text-[#B4B4BC] leading-relaxed">
              {lang === "kh"
                ? activeClientProject.descriptionKh
                : activeClientProject.description}
            </p>

            <div className="space-y-2.5">
              <DetailCheckRow
                label={t.projects.clientLabel}
                text={
                  lang === "kh"
                    ? activeClientProject.clientKh
                    : activeClientProject.client
                }
              />
              <DetailCheckRow
                label={t.projects.purposeLabel}
                text={
                  lang === "kh"
                    ? activeClientProject.purposeKh
                    : activeClientProject.purpose
                }
              />
              <DetailCheckRow
                label={t.projects.languagesLabel}
                text={activeClientProject.languages.join(" · ")}
              />
              <DetailCheckRow
                label={t.projects.highlightsLabel}
                text={activeClientProject.highlights.join(" · ")}
              />
            </div>

            <div className="border-t border-[#26262B] pt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md status-emerald px-3 py-1 text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  {t.projects.clientBadge}
                </span>
                <span className="rounded-lg status-copper px-3 py-1 text-sm font-bold">
                  #{activeClientProject.number}
                </span>
              </div>

              <a
                href={activeClientProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="dev-pill hover:border-[#DF8764]/60 rounded-xl py-3 text-sm font-semibold flex items-center justify-center gap-2"
              >
                <GitBranch className="w-4 h-4 text-[#DF8764]" />
                <span>{t.projects.repoBtn}</span>
              </a>
            </div>
          </ProjectModalShell>
        )}
      </AnimatePresence>
    </section>
  );
};
