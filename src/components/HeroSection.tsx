import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HERO_FACTS, PORTFOLIO_PROFILE } from '../data/portfolio';
import { ProjectImage } from './ProjectImage';

export function HeroSection() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative w-full overflow-x-clip bg-white pt-10 pb-16 md:pt-16 md:pb-24"
    >
      {/* Subtle top-right ambient lavender glow — restrained and pure white/purple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(237,233,254,0.85)_0%,rgba(255,255,255,0)_70%)]"
      />

      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        {/* Balanced 2-Column Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#6D28D9]">
              {PORTFOLIO_PROFILE.aspiration}
              <span aria-hidden="true" className="mx-2 text-[#C4B5FD]">
                ·
              </span>
              <span className="text-[#564E6B]">{PORTFOLIO_PROFILE.location}</span>
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.5rem,4.8vw,4.15rem)] font-medium leading-[1.06] tracking-[-0.025em] text-[#171324]">
              Abilesh T
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-[1.6] text-[#564E6B] md:text-[1.15rem]">
              B.Tech Artificial Intelligence and Data Science student at{' '}
              <span className="font-medium text-[#171324]">{PORTFOLIO_PROFILE.college}</span>,
              exploring applied AI, data-driven analysis, and thoughtful software engineering.
            </p>

            {/* Primary CTA + Secondary Text Action */}
            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#5B21B6] px-6 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 shadow-[0_6px_20px_rgba(91,33,182,0.18)] transition-all duration-150 hover:bg-[#4C1D95] hover:-translate-y-0.5"
              >
                <span>View Selected Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-[#D8CEF0] pb-0.5 text-sm font-medium text-[#4C1D95] whitespace-nowrap shrink-0 transition-colors hover:border-[#6D28D9] hover:text-[#6D28D9]"
              >
                <span>Get in Touch</span>
              </a>
            </div>

            {/* Quiet direct profile links */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-[#564E6B]">
              <a
                href={PORTFOLIO_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#4C1D95]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span aria-hidden="true" className="text-[#D8CEF0]">
                /
              </span>
              <a
                href={PORTFOLIO_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#4C1D95]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Matched-Height Sculptural Media Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl bg-[#F6F3FB] shadow-[0_24px_60px_-24px_rgba(46,16,101,0.16)] sm:min-h-[360px] lg:aspect-[4/3]">
              <ProjectImage
                src={PORTFOLIO_PROFILE.heroImage}
                alt={PORTFOLIO_PROFILE.heroImageAlt}
                title="Abilesh T"
                className="lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-Width Factual Index Row below the split */}
        <dl className="mt-14 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-[#E6E0F0] pt-8 md:grid-cols-4 md:gap-x-10 md:pt-10">
          {HERO_FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col gap-1">
              <dt className="text-xs font-medium text-[#726A87]">{fact.label}</dt>
              <dd className="flex items-baseline gap-2">
                <span className="font-mono text-2xl font-medium tracking-tight text-[#171324] tabular-nums md:text-[1.75rem]">
                  {fact.value}
                </span>
                <span className="text-xs font-medium text-[#6D28D9]">{fact.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-y border-[#EFEAF6] bg-[#FAF9FD] py-3.5"
      >
        <div className="marquee-track flex items-center gap-8 text-sm text-[#726A87]">
          {Array.from({ length: 2 }).map((_, dupIndex) => (
            <div key={dupIndex} className="flex items-center gap-8 pr-8">
              <span className="font-display italic text-[#4C1D95]">Artificial Intelligence</span>
              <span className="text-[#C4B5FD]">·</span>
              <span>Data Science</span>
              <span className="text-[#C4B5FD]">·</span>
              <span className="font-display italic text-[#4C1D95]">CivicSense</span>
              <span className="text-[#C4B5FD]">·</span>
              <span>ConsensusIoT</span>
              <span className="text-[#C4B5FD]">·</span>
              <span className="font-display italic text-[#4C1D95]">Java Banking System</span>
              <span className="text-[#C4B5FD]">·</span>
              <span>SecureVote Pro</span>
              <span className="text-[#C4B5FD]">·</span>
              <span className="font-display italic text-[#4C1D95]">Smart India Hackathon 2026</span>
              <span className="text-[#C4B5FD]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
