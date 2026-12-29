import { useEffect, useRef } from 'react';
import { Download, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PORTFOLIO_PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownloadPlaceholder: () => void;
}

export function ResumeModal({
  isOpen,
  onClose,
  onDownloadPlaceholder,
}: ResumeModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <button
        type="button"
        aria-label="Close resume preview"
        onClick={onClose}
        className="absolute inset-0 bg-[#171324]/55 backdrop-blur-sm"
      />

      <div className="relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-[0_32px_80px_-20px_rgba(23,19,36,0.35)]">
        <div className="flex items-center justify-between border-b border-[#E6E0F0] px-6 py-4 sm:px-8">
          <div>
            <h3
              id="resume-modal-title"
              className="font-display text-xl font-medium text-[#171324]"
            >
              Resume Outline (Placeholder)
            </h3>
            <p className="mt-0.5 text-xs text-[#726A87]">
              Compiled from verified portfolio details until your PDF is uploaded.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#564E6B] transition-colors hover:bg-[#F3EFFB] hover:text-[#4C1D95]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-6 overflow-y-auto px-6 py-6 text-sm text-[#433C56] sm:px-8">
          <div className="rounded-xl bg-[#FAF9FD] p-4 text-xs leading-relaxed text-[#564E6B]">
            To serve your official PDF resume, place it at{' '}
            <code className="font-mono text-[#4C1D95]">public/Abilesh_T_Resume.pdf</code> and
            set <code className="font-mono text-[#4C1D95]">resumePdfAvailable: true</code> in{' '}
            <code className="font-mono text-[#4C1D95]">src/data/portfolio.ts</code>.
          </div>

          <div>
            <h4 className="font-display text-lg font-medium text-[#171324]">
              {PORTFOLIO_PROFILE.name}
            </h4>
            <p className="mt-0.5 text-[#564E6B]">
              {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.aspiration}
            </p>
            <p className="mt-0.5 text-[#726A87]">
              {PORTFOLIO_PROFILE.college}, {PORTFOLIO_PROFILE.location} · CGPA{' '}
              <span className="font-mono tabular-nums">{PORTFOLIO_PROFILE.cgpa}</span>
            </p>
          </div>

          <div className="border-t border-[#E6E0F0] pt-4">
            <h5 className="text-xs font-semibold text-[#171324]">Technical Skills</h5>
            <p className="mt-1.5 text-[#564E6B]">
              {SKILLS.map((s) => `${s.name} (${s.level})`).join(' · ')}
            </p>
          </div>

          <div className="border-t border-[#E6E0F0] pt-4">
            <h5 className="text-xs font-semibold text-[#171324]">Projects</h5>
            <ul className="mt-2 space-y-2">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <span className="font-medium text-[#171324]">{p.title}</span> — {p.summary}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#E6E0F0] pt-4">
            <h5 className="text-xs font-semibold text-[#171324]">Certifications</h5>
            <ul className="mt-1.5 space-y-1">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}>
                  {c.issuer} — {c.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#E6E0F0] pt-4">
            <h5 className="text-xs font-semibold text-[#171324]">Achievements</h5>
            <ul className="mt-1.5 space-y-1">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.title}>
                  {a.title} ({a.role})
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#E6E0F0] bg-[#FAF9FD] px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg px-4 py-2 text-sm font-medium text-[#564E6B] transition-colors hover:bg-[#EFEAF6] hover:text-[#171324]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={onDownloadPlaceholder}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#5B21B6] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#4C1D95]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Summary (.txt)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
