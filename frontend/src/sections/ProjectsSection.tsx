import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Play, Smartphone, X } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { MOBILE_APPS, MobileAppItem, PROJECTS } from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface ProjectsSectionProps {
  lang: Lang;
}

type ProjectFilter = "All" | "Web Apps" | "E-Commerce" | "Games" | "Mobile Apps";

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [activeVideoApp, setActiveVideoApp] = useState<MobileAppItem | null>(
    null
  );

  const showMobileApps = filter === "All" || filter === "Mobile Apps";
  const filteredWebsites =
    filter === "Mobile Apps"
      ? []
      : filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === filter);

  useEffect(() => {
    if (!activeVideoApp) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideoApp(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideoApp]);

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
              ["All", "Mobile Apps", "Web Apps", "E-Commerce", "Games"] as const
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`neo-btn rounded-full px-4 py-2 text-xs sm:text-sm font-bold ${
                  filter === tab
                    ? "bg-[#FACC15] text-[#111827]"
                    : "bg-white text-[#111827]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </FadeIn>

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
                      onClick={() => setActiveVideoApp(app)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActiveVideoApp(app);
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
                    <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                      <div>
                        <h4 className="font-display font-bold text-xl sm:text-2xl text-[#111827] mb-2">
                          {app.name}
                        </h4>
                        <p className="text-sm text-[#475569] leading-relaxed mb-4">
                          {lang === "kh" ? app.descriptionKh : app.description}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-4">
                          {app.features.map((feat) => (
                            <div
                              key={feat}
                              className="flex items-center gap-1.5 text-xs font-semibold text-[#111827]"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                              <span>{feat}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                          {app.tech.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-lg border border-[#111827] bg-[#FFF9E8] px-2.5 py-1 text-xs font-bold text-[#111827]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setActiveVideoApp(app)}
                          className="neo-btn rounded-full bg-[#2563EB] text-white px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>{t.projects.watchDemoBtn}</span>
                        </button>
                      </div>
                    </div>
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
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name} website`}
                  className="group relative block h-[220px] sm:h-[260px] bg-[#E2E8F0] border-b-2 border-[#111827] overflow-hidden"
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
                </a>

                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-[#111827] mb-2">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#111827] bg-[#FFF9E8] px-2.5 py-1 text-xs font-bold text-[#111827]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="neo-btn rounded-full bg-[#2563EB] text-white px-5 py-2.5 text-xs sm:text-sm font-bold inline-flex items-center gap-2"
                    >
                      <span>{t.projects.openBtn}</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      )}

      {/* Full Mobile App Video Demo Modal */}
      <AnimatePresence>
        {activeVideoApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveVideoApp(null)}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-demo-title"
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
                    {activeVideoApp.number} · {activeVideoApp.category}
                  </span>
                  <h4
                    id="mobile-demo-title"
                    className="font-display text-xl sm:text-2xl font-bold text-[#111827]"
                  >
                    {activeVideoApp.name} — App Demo
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveVideoApp(null)}
                  aria-label="Close mobile app demo"
                  className="neo-btn rounded-full p-2 bg-white text-[#111827]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
                <div className="rounded-2xl bg-[#0D152B] border-2 border-[#111827] p-3 flex items-center justify-center">
                  <video
                    src={activeVideoApp.video}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[56vh] w-auto max-w-full rounded-xl"
                  />
                </div>

                <p className="text-sm sm:text-base text-[#334155] font-medium leading-relaxed">
                  {lang === "kh"
                    ? activeVideoApp.descriptionKh
                    : activeVideoApp.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {activeVideoApp.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-[#FFF9E8] border border-[#111827] px-3 py-1 text-xs font-bold text-[#111827]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
