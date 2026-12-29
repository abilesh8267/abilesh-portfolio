import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from '../data/portfolio';
import { ProjectImage } from './ProjectImage';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="w-full bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* Section Header + Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#E6E0F0] pb-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#6D28D9] tabular-nums">04.</p>
            <h2
              id="projects-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#171324] md:text-4xl"
            >
              Featured Projects
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#564E6B] md:text-base">
              Selected academic, software, and applied AI projects. Links are included wherever a
              live deployment or public repository is available.
            </p>
          </div>

          {/* Interactive Segmented Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl bg-[#F3EFFB] p-1 lg:self-auto"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 sm:text-sm ${
                    isActive
                      ? 'bg-white text-[#4C1D95] shadow-[0_2px_8px_rgba(46,16,101,0.08)]'
                      : 'text-[#564E6B] hover:text-[#171324]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        {filteredProjects.length === 0 ? (
          <div className="py-16 text-center text-sm text-[#726A87]">
            No projects match this filter yet.
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col"
              >
                {/* Media Frame */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect details for ${project.title}`}
                  className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#F6F3FB] text-left shadow-[0_16px_40px_-24px_rgba(46,16,101,0.18)] transition-shadow duration-200 hover:shadow-[0_22px_50px_-20px_rgba(76,29,149,0.22)]"
                >
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                    className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                </button>

                {/* Unboxed Metadata Line (Zero-Pill Discipline) */}
                <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#726A87]">
                  <span className="font-mono text-[#6D28D9] tabular-nums">{project.index}</span>
                  <span aria-hidden="true" className="text-[#D8CEF0]">
                    ·
                  </span>
                  <span className="font-medium text-[#564E6B]">{project.categoryLabel}</span>
                  <span aria-hidden="true" className="text-[#D8CEF0]">
                    ·
                  </span>
                  <span>{project.statusNote}</span>
                </div>

                {/* Title & Summary */}
                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#171324]">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left transition-colors hover:text-[#6D28D9]"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2.5 flex-1 text-[0.95rem] leading-[1.65] text-[#564E6B]">
                  {project.summary}
                </p>

                {/* Unboxed Technologies List */}
                <p className="mt-4 text-xs leading-relaxed text-[#726A87]">
                  {project.technologies.join(' · ')}
                </p>

                {/* Working Links Row */}
                <div className="mt-5 flex flex-wrap items-center gap-5 border-t border-[#EFEAF6] pt-4 text-sm font-medium">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex min-h-[40px] items-center gap-1 text-[#4C1D95] whitespace-nowrap shrink-0 transition-colors hover:text-[#6D28D9]"
                  >
                    <span>Project Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-[#564E6B] whitespace-nowrap shrink-0 transition-colors hover:text-[#4C1D95]"
                    >
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 text-[#564E6B] whitespace-nowrap shrink-0 transition-colors hover:text-[#4C1D95]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
