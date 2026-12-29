import { GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolio';

export function AboutEducationSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="w-full bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {/* About Me */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#6D28D9] tabular-nums">01.</p>
            <h2
              id="about-heading"
              className="mt-2 font-display text-3xl font-medium tracking-tight text-[#171324] md:text-4xl"
            >
              About Me
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#726A87]">
              Background, focus areas, and approach to software engineering.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="max-w-[68ch] space-y-5 text-[1.03rem] leading-[1.75] text-[#433C56]">
              {PORTFOLIO_PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E6E0F0] pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-[#726A87]">Primary Focus</p>
                <p className="mt-1.5 text-sm font-semibold text-[#171324]">
                  AI &amp; Data Science
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#726A87]">Career Goal</p>
                <p className="mt-1.5 text-sm font-semibold text-[#171324]">
                  Software Developer
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#726A87]">Base Location</p>
                <p className="mt-1.5 text-sm font-semibold text-[#171324]">
                  {PORTFOLIO_PROFILE.location}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Education — Open Editorial Panel */}
        <div
          id="education"
          aria-labelledby="education-heading"
          className="mt-20 border-t border-[#E6E0F0] pt-20 scroll-mt-24 md:mt-24 md:pt-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs text-[#6D28D9] tabular-nums">02.</p>
              <h2
                id="education-heading"
                className="mt-2 font-display text-3xl font-medium tracking-tight text-[#171324] md:text-4xl"
              >
                Education
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#726A87]">
                Formal undergraduate study in artificial intelligence and data science.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-2xl bg-[#F8F7FB] p-8 md:p-10">
                <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-[#6D28D9]">
                      <GraduationCap className="h-4 w-4" aria-hidden="true" />
                      <span>{PORTFOLIO_PROFILE.degree}</span>
                    </div>

                    <h3 className="font-display text-2xl font-medium tracking-tight text-[#171324] md:text-[1.75rem]">
                      {PORTFOLIO_PROFILE.department}
                    </h3>

                    <p className="text-base font-medium text-[#433C56]">
                      {PORTFOLIO_PROFILE.college}
                    </p>

                    <p className="flex items-center gap-1.5 text-sm text-[#726A87]">
                      <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{PORTFOLIO_PROFILE.location}</span>
                    </p>
                  </div>

                  {/* Clean CGPA Display */}
                  <div className="shrink-0 border-t border-[#E6E0F0] pt-5 sm:border-t-0 sm:pt-0 sm:text-right">
                    <p className="text-xs font-medium text-[#726A87]">Cumulative GPA</p>
                    <p className="mt-1 font-mono text-4xl font-medium tracking-tight text-[#4C1D95] tabular-nums">
                      {PORTFOLIO_PROFILE.cgpa}
                    </p>
                    <p className="mt-0.5 text-xs text-[#726A87]">
                      out of {PORTFOLIO_PROFILE.cgpaScale}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
