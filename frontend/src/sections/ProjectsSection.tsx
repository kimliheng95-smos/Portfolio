import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { FadeIn } from "../components/FadeIn";
import { PROJECTS } from "../data/portfolioData";
import { Lang, TRANSLATIONS } from "../data/translations";

interface ProjectsSectionProps {
  lang: Lang;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<
    "All" | "Web Apps" | "E-Commerce" | "Games"
  >("All");

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterGroup === filter);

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
            {(["All", "Web Apps", "E-Commerce", "Games"] as const).map(
              (tab) => (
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
              )
            )}
          </div>
        </div>
      </FadeIn>

      {/* Projects Grid with Real Screenshots */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((project, idx) => (
          <FadeIn key={project.name} delay={(idx % 4) * 0.05} y={20}>
            <article className="neo-card rounded-[26px] overflow-hidden h-full flex flex-col">
              {/* Screenshot Thumbnail */}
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

              {/* Project Body */}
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
    </section>
  );
};
