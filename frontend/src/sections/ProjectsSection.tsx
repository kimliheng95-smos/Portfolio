import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  GitBranch,
  Info,
  Monitor,
  Play,
  Search,
  Smartphone,
  Target,
  X,
} from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import {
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
  | "Google Indexed"
  | "Web Systems"
  | "Mobile Apps"
  | "Web Apps"
  | "E-Commerce"
  | "Games";

interface PurposeCalloutProps {
  label: string;
  text: string;
}

const PurposeCallout: React.FC<PurposeCalloutProps> = ({ label, text }) => (
  <div className="rounded-xl border border-[#111827] bg-[#FFF9E8] p-3 mb-3.5">
    <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#2563EB] mb-1">
      <Target className="w-3.5 h-3.5 shrink-0" />
      <span>{label}</span>
    </div>
    <p className="text-xs sm:text-[13px] text-[#1E293B] font-medium leading-relaxed">
      {text}
    </p>
  </div>
);

interface LanguagesRowProps {
  label: string;
  items: string[];
}

const LanguagesRow: React.FC<LanguagesRowProps> = ({ label, items }) => (
  <div>
    <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#475569] mb-1.5">
      <Code2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
      <span>{label}</span>
    </div>
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-lg border border-[#111827] bg-white px-2.5 py-1 text-xs font-bold text-[#111827]"
        >
          {item}
        </span>
      ))}
    </div>
  </div>
);

interface ProjectModalShellProps {
  eyebrow: string;
  title: string;
  titleId: string;
  closeLabel: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ProjectModalShell: React.FC<ProjectModalShellProps> = ({
  eyebrow,
  title,
  titleId,
  closeLabel,
  onClose,
  children,
}) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
    className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6"
    role="dialog"
    aria-modal="true"
    aria-labelledby={titleId}
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.2 }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-4xl max-h-[92vh] rounded-[28px] bg-white text-[#111827] border-2 border-[#111827] shadow-[8px_8px_0_#111827] overflow-hidden flex flex-col"
    >
      <div className="flex items-start justify-between gap-4 px-6 py-4 bg-[#FACC15] border-b-2 border-[#111827]">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#111827]/80">
            {eyebrow}
          </span>
          <h4
            id={titleId}
            className="font-display text-xl sm:text-2xl font-bold text-[#111827]"
          >
            {title}
          </h4>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={closeLabel}
          className="neo-btn rounded-full p-2 bg-white text-[#111827]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-5 sm:p-6 overflow-y-auto space-y-5">{children}</div>
    </motion.div>
  </motion.div>
);

interface DemoDetailsProps {
  item: DemoProjectItem;
  lang: Lang;
  purposeLabel: string;
  languagesLabel: string;
  watchLabel: string;
  repoLabel: string;
  onOpen: (item: DemoProjectItem) => void;
}

const DemoDetails: React.FC<DemoDetailsProps> = ({
  item,
  lang,
  purposeLabel,
  languagesLabel,
  watchLabel,
  repoLabel,
  onOpen,
}) => (
  <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
    <div>
      <h4 className="font-display font-bold text-xl sm:text-2xl text-[#111827] mb-2">
        {item.name}
      </h4>
      <p className="text-sm text-[#475569] leading-relaxed mb-3.5">
        {lang === "kh" ? item.descriptionKh : item.description}
      </p>

      <PurposeCallout
        label={purposeLabel}
        text={lang === "kh" ? item.purposeKh : item.purpose}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
        {item.features.map((feat) => (
          <div
            key={feat}
            className="flex items-center gap-1.5 text-xs font-semibold text-[#111827]"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
            <span>{feat}</span>
          </div>
        ))}
      </div>

      <LanguagesRow label={languagesLabel} items={item.languages} />
    </div>

    <div className="pt-2 flex flex-wrap gap-2.5">
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="neo-btn rounded-full bg-[#2563EB] text-white px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
      >
        <Play className="w-4 h-4 fill-current" />
        <span>{watchLabel}</span>
      </button>
      <a
        href={item.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="neo-btn rounded-full bg-white text-[#111827] px-4 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
      >
        <GitBranch className="w-4 h-4" />
        <span>{repoLabel}</span>
      </a>
    </div>
  </div>
);

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [activeVideoProject, setActiveVideoProject] =
    useState<DemoProjectItem | null>(null);
  const [activeWebsiteProject, setActiveWebsiteProject] =
    useState<ProjectItem | null>(null);

  const showWebSystems = filter === "All" || filter === "Web Systems";
  const showMobileApps = filter === "All" || filter === "Mobile Apps";
  const filteredWebsites =
    filter === "Mobile Apps" || filter === "Web Systems"
      ? []
      : filter === "Google Indexed"
      ? PROJECTS.filter((p) => Boolean(p.googleSearchConsole))
      : filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === filter);

  useEffect(() => {
    if (!activeVideoProject && !activeWebsiteProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideoProject(null);
        setActiveWebsiteProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideoProject, activeWebsiteProject]);

  return (
    <section
      id="projects"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16"
    >
      {/* Header Row */}
      <FadeIn delay={0} y={24}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#111827]">
                {t.projects.title}
              </h2>
              <span className="neo-card-sm rounded-full bg-[#F9A8D4] px-3.5 py-1 text-xs font-extrabold text-[#111827] rotate-2">
                {t.projects.sticker}
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#475569] font-medium">
              {t.projects.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {(
              [
                "All",
                "Google Indexed",
                "Web Systems",
                "Mobile Apps",
                "Web Apps",
                "E-Commerce",
                "Games",
              ] as const
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`neo-btn rounded-full px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 ${
                  filter === tab
                    ? "bg-[#FACC15] text-[#111827]"
                    : "bg-white text-[#111827]"
                }`}
              >
                {tab === "Google Indexed" && <Search className="w-3.5 h-3.5" />}
                <span>{tab}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Google Search Console Official Indexed Banner */}
        <div className="mt-4 rounded-2xl border-2 border-[#111827] bg-[#86EFAC] shadow-[3px_3px_0_#111827] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-extrabold text-[#111827]">
            <span className="w-7 h-7 rounded-full bg-white border-2 border-[#111827] flex items-center justify-center shrink-0">
              <Search className="w-3.5 h-3.5 text-[#2563EB]" />
            </span>
            <span>{t.projects.gscBanner}</span>
          </div>
          <button
            type="button"
            onClick={() =>
              setFilter(filter === "Google Indexed" ? "All" : "Google Indexed")
            }
            className="neo-btn rounded-full bg-white text-[#111827] px-3.5 py-1 text-xs font-extrabold"
          >
            {filter === "Google Indexed" ? "Show All (11)" : "View 4 Sites"}
          </button>
        </div>
      </FadeIn>

      {/* Web System Projects & Video Demo */}
      {showWebSystems && (
        <div className="mb-12">
          <FadeIn delay={0.03} y={20}>
            <div className="rounded-[28px] bg-[#FACC15] border-2 border-[#111827] shadow-[6px_6px_0_#111827] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB] border-2 border-[#111827] px-3 py-0.5 text-xs font-extrabold text-white">
                      <Monitor className="w-3.5 h-3.5" />
                      {t.projects.systemSticker}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111827]">
                      {t.projects.systemTitle}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#1E293B] font-medium">
                    {t.projects.systemSub}
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                {SYSTEM_PROJECTS.map((sys) => (
                  <article
                    key={sys.name}
                    className="neo-card rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 bg-white text-[#111827]"
                  >
                    {/* Widescreen System Video Demo Stage */}
                    <div
                      onClick={() => setActiveVideoProject(sys)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveVideoProject(sys);
                        }
                      }}
                      aria-label={`Watch ${sys.name} demo video`}
                      className="lg:col-span-7 group relative bg-[#0D152B] border-b-2 lg:border-b-0 lg:border-r-2 border-[#111827] flex items-center justify-center p-3 sm:p-4 cursor-pointer overflow-hidden"
                    >
                      <video
                        src={sys.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="w-full aspect-video rounded-xl object-contain border border-white/15 bg-black"
                      />

                      <div className="absolute top-5 left-5 flex items-center gap-2">
                        <span className="rounded-full bg-[#FACC15] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3 py-1 text-xs font-extrabold text-[#111827]">
                          {sys.number}
                        </span>
                        <span
                          className={`rounded-full ${sys.badgeBg} border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3 py-1 text-xs font-bold text-[#111827]`}
                        >
                          {sys.category}
                        </span>
                      </div>

                      <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3.5 py-1.5 text-xs font-extrabold text-[#111827] group-hover:scale-105 transition-transform">
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Demo
                      </span>
                    </div>

                    {/* System Details */}
                    <div className="lg:col-span-5 flex flex-col">
                      <DemoDetails
                        item={sys}
                        lang={lang}
                        purposeLabel={t.projects.purposeLabel}
                        languagesLabel={t.projects.languagesLabel}
                        watchLabel={t.projects.watchDemoBtn}
                        repoLabel={t.projects.repoBtn}
                        onOpen={setActiveVideoProject}
                      />
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      )}

      {/* Mobile App Projects & Video Demos */}
      {showMobileApps && (
        <div className="mb-12">
          <FadeIn delay={0.04} y={20}>
            <div className="rounded-[28px] bg-[#2563EB] border-2 border-[#111827] shadow-[6px_6px_0_#111827] p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 mb-1">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] border-2 border-[#111827] px-3 py-0.5 text-xs font-extrabold text-[#111827]">
                      <Smartphone className="w-3.5 h-3.5" />
                      {t.projects.mobileSticker}
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {t.projects.mobileTitle}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-white/90 font-medium">
                    {t.projects.mobileSub}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {MOBILE_APPS.map((app) => (
                  <article
                    key={app.name}
                    className="neo-card rounded-[24px] overflow-hidden flex flex-col bg-white text-[#111827]"
                  >
                    {/* Phone Video Demo Stage */}
                    <div
                      onClick={() => setActiveVideoProject(app)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveVideoProject(app);
                        }
                      }}
                      aria-label={`Watch ${app.name} demo video`}
                      className="group relative bg-[#0D152B] border-b-2 border-[#111827] h-[300px] sm:h-[340px] flex items-center justify-center p-4 cursor-pointer overflow-hidden"
                    >
                      <video
                        src={app.video}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="h-full w-auto max-w-full rounded-xl object-contain border border-white/15"
                      />

                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="rounded-full bg-[#FACC15] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3 py-1 text-xs font-extrabold text-[#111827]">
                          {app.number}
                        </span>
                        <span
                          className={`rounded-full ${app.badgeBg} border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3 py-1 text-xs font-bold text-[#111827]`}
                        >
                          {app.category}
                        </span>
                      </div>

                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-[#FACC15] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3.5 py-1.5 text-xs font-extrabold text-[#111827] group-hover:scale-105 transition-transform">
                        <Play className="w-3.5 h-3.5 fill-current" />
                        Demo
                      </span>
                    </div>

                    {/* Mobile App Details */}
                    <DemoDetails
                      item={app}
                      lang={lang}
                      purposeLabel={t.projects.purposeLabel}
                      languagesLabel={t.projects.languagesLabel}
                      watchLabel={t.projects.watchDemoBtn}
                      repoLabel={t.projects.repoBtn}
                      onOpen={setActiveVideoProject}
                    />
                  </article>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      )}

      {/* Websites Grid with Real Screenshots */}
      {filteredWebsites.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredWebsites.map((project, idx) => (
            <FadeIn key={project.name} delay={(idx % 4) * 0.05} y={20}>
              <article className="neo-card rounded-[26px] overflow-hidden h-full flex flex-col">
                <div
                  onClick={() => setActiveWebsiteProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveWebsiteProject(project);
                    }
                  }}
                  aria-label={`Inspect ${project.name} project details`}
                  className="group relative block h-[220px] sm:h-[260px] bg-[#E2E8F0] border-b-2 border-[#111827] overflow-hidden cursor-pointer"
                >
                  <img
                    src={project.screenshot}
                    alt={`${project.name} website screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="rounded-full bg-[#2563EB] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3 py-1 text-xs font-bold text-white">
                      {project.number}
                    </span>
                    <span className="rounded-full bg-[#FACC15] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3 py-1 text-xs font-bold text-[#111827]">
                      {project.category}
                    </span>
                  </div>
                  {project.googleSearchConsole && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#86EFAC] border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-2.5 py-1 text-[11px] font-extrabold text-[#111827]">
                      <Search className="w-3 h-3 text-[#111827]" />
                      {t.projects.gscBadge}
                    </span>
                  )}
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 border-2 border-[#111827] shadow-[2px_2px_0_#111827] px-3 py-1 text-xs font-extrabold text-[#111827] group-hover:scale-105 transition-transform">
                    <Info className="w-3.5 h-3.5 text-[#2563EB]" />
                    {t.projects.detailsBtn}
                  </span>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111827] mb-2">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed mb-3.5">
                      {lang === "kh"
                        ? project.descriptionKh
                        : project.description}
                    </p>

                    <PurposeCallout
                      label={t.projects.purposeLabel}
                      text={
                        lang === "kh" ? project.purposeKh : project.purpose
                      }
                    />

                    <LanguagesRow
                      label={t.projects.languagesLabel}
                      items={project.languages}
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap gap-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn rounded-full bg-[#2563EB] text-white px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                    >
                      <span>{t.projects.openBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setActiveWebsiteProject(project)}
                      className="neo-btn rounded-full bg-[#FACC15] text-[#111827] px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                    >
                      <Info className="w-4 h-4" />
                      <span>{t.projects.detailsBtn}</span>
                    </button>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn rounded-full bg-white text-[#111827] px-4 py-2 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5"
                    >
                      <GitBranch className="w-4 h-4" />
                      <span>{t.projects.repoBtn}</span>
                    </a>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      )}

      {/* Full Project Video Demo Modal (Web System & Mobile Apps) */}
      <AnimatePresence>
        {activeVideoProject && (
          <ProjectModalShell
            eyebrow={`${activeVideoProject.number} · ${activeVideoProject.category}`}
            title={`${activeVideoProject.name} — Demo`}
            titleId="project-demo-title"
            closeLabel="Close project demo"
            onClose={() => setActiveVideoProject(null)}
          >
            <div className="rounded-2xl bg-[#0D152B] border-2 border-[#111827] p-3 flex items-center justify-center">
              <video
                src={activeVideoProject.video}
                controls
                autoPlay
                playsInline
                className={
                  activeVideoProject.aspect === "landscape"
                    ? "w-full max-h-[58vh] rounded-xl bg-black"
                    : "max-h-[54vh] w-auto max-w-full rounded-xl"
                }
              />
            </div>

            <p className="text-sm sm:text-base text-[#334155] font-medium leading-relaxed">
              {lang === "kh"
                ? activeVideoProject.descriptionKh
                : activeVideoProject.description}
            </p>

            <PurposeCallout
              label={t.projects.purposeLabel}
              text={
                lang === "kh"
                  ? activeVideoProject.purposeKh
                  : activeVideoProject.purpose
              }
            />

            <LanguagesRow
              label={t.projects.languagesLabel}
              items={activeVideoProject.languages}
            />

            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href={activeVideoProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn rounded-full bg-[#2563EB] text-white px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <GitBranch className="w-4 h-4" />
                <span>{t.projects.repoBtn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </ProjectModalShell>
        )}
      </AnimatePresence>

      {/* Website Project Full Detail Modal */}
      <AnimatePresence>
        {activeWebsiteProject && (
          <ProjectModalShell
            eyebrow={`${activeWebsiteProject.number} · ${activeWebsiteProject.category}`}
            title={activeWebsiteProject.name}
            titleId="website-detail-title"
            closeLabel="Close project details"
            onClose={() => setActiveWebsiteProject(null)}
          >
            <div className="rounded-2xl bg-[#E2E8F0] border-2 border-[#111827] overflow-hidden">
              <img
                src={activeWebsiteProject.screenshot}
                alt={`${activeWebsiteProject.name} full preview`}
                className="w-full max-h-[52vh] object-cover object-top"
              />
            </div>

            <p className="text-sm sm:text-base text-[#334155] font-medium leading-relaxed">
              {lang === "kh"
                ? activeWebsiteProject.descriptionKh
                : activeWebsiteProject.description}
            </p>

            <PurposeCallout
              label={t.projects.purposeLabel}
              text={
                lang === "kh"
                  ? activeWebsiteProject.purposeKh
                  : activeWebsiteProject.purpose
              }
            />

            <div className="space-y-3">
              <LanguagesRow
                label={t.projects.languagesLabel}
                items={activeWebsiteProject.languages}
              />

              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#475569] mb-1.5">
                  {t.projects.highlightsLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeWebsiteProject.highlights.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#86EFAC] border border-[#111827] px-3 py-1 text-xs font-bold text-[#111827]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#111827]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={activeWebsiteProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn rounded-full bg-[#2563EB] text-white px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <span>{t.projects.openBtn}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={activeWebsiteProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-btn rounded-full bg-white text-[#111827] px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
              >
                <GitBranch className="w-4 h-4" />
                <span>{t.projects.repoBtn}</span>
              </a>
            </div>
          </ProjectModalShell>
        )}
      </AnimatePresence>
    </section>
  );
};
