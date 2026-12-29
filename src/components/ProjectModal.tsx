import { useEffect, useRef } from 'react';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolio';
import { ProjectImage } from './ProjectImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close project details"
        onClick={onClose}
        className="absolute inset-0 bg-[#171324]/55 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Panel */}
      <div className="relative z-10 flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_32px_80px_-20px_rgba(23,19,36,0.35)]">
        {/* Top Image Area */}
        <div className="relative aspect-[16/9] max-h-[300px] w-full shrink-0 overflow-hidden bg-[#F3EFFB]">
          <ProjectImage
            src={project.image}
            alt={project.imageAlt}
            title={project.title}
          />
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project dialog"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#171324] shadow-md transition-colors hover:bg-[#5B21B6] hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Details */}
        <div className="overflow-y-auto p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6D28D9]">
            <span className="font-mono tabular-nums">{project.index}</span>
            <span aria-hidden="true" className="text-[#C4B5FD]">
              ·
            </span>
            <span className="font-medium">{project.categoryLabel}</span>
            <span aria-hidden="true" className="text-[#C4B5FD]">
              ·
            </span>
            <span className="text-[#726A87]">{project.statusNote}</span>
          </div>

          <h3
            id="project-modal-title"
            className="mt-2 font-display text-2xl font-medium tracking-tight text-[#171324] sm:text-3xl"
          >
            {project.title}
          </h3>

          <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#433C56]">
            {project.description}
          </p>

          <div className="mt-6 border-t border-[#E6E0F0] pt-5">
            <h4 className="text-xs font-semibold text-[#171324]">Key Focus</h4>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#564E6B]">
              {project.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7C3AED]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[#E6E0F0] pt-5">
            <h4 className="text-xs font-semibold text-[#171324]">Technologies &amp; Concepts</h4>
            <p className="mt-2 text-sm leading-relaxed text-[#564E6B]">
              {project.technologies.join(' · ')}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#E6E0F0] pt-6">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#4C1D95]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D8CEF0] bg-white px-5 py-2.5 text-sm font-medium text-[#4C1D95] whitespace-nowrap shrink-0 transition-colors hover:bg-[#F3EFFB]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>View Source Code</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <p className="text-sm text-[#726A87]">
                Public repository or live demo link has not been published yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
