import { useState } from 'react';
import { Check, Download, FileText } from 'lucide-react';
import { PORTFOLIO_PROFILE, buildResumeSummaryText } from '../data/portfolio';
import { ResumeModal } from './ResumeModal';

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadSummary = () => {
    const text = buildResumeSummaryText();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Abilesh_T_Resume_Placeholder.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 3200);
  };

  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="w-full bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#F7F4FC] via-[#F2ECFA] to-[#EAE1F8] p-8 sm:p-12 md:p-14">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs text-[#6D28D9] tabular-nums">07.</p>
              <h2
                id="resume-heading"
                className="mt-2 font-display text-3xl font-medium tracking-tight text-[#171324] md:text-4xl"
              >
                Resume &amp; Profile Summary
              </h2>
              <p className="mt-3 text-[0.98rem] leading-[1.7] text-[#433C56]">
                {PORTFOLIO_PROFILE.resumePdfAvailable
                  ? 'Download the latest PDF copy of my academic and project resume.'
                  : 'An official PDF resume is not uploaded yet. In the meantime, you can preview the structured outline or download a factual text summary placeholder.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              {PORTFOLIO_PROFILE.resumePdfAvailable ? (
                <a
                  href={PORTFOLIO_PROFILE.resumePdfPath}
                  download
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_8px_22px_rgba(91,33,182,0.2)] transition-colors hover:bg-[#4C1D95]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </a>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={handleDownloadSummary}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_8px_22px_rgba(91,33,182,0.2)] transition-colors hover:bg-[#4C1D95]"
                  >
                    {downloaded ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Summary Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Resume Placeholder</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-[#4C1D95] whitespace-nowrap shrink-0 shadow-[0_2px_10px_rgba(46,16,101,0.06)] transition-colors hover:bg-[#FAF9FD]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    <span>Preview Outline</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <ResumeModal
        isOpen={previewOpen}
        onClose={() => setPreviewOpen(false)}
        onDownloadPlaceholder={handleDownloadSummary}
      />
    </section>
  );
}
