import { ArrowUp } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../data/portfolio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="w-full border-t border-[#E6E0F0] bg-white py-12">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-semibold tracking-tight text-[#171324] transition-colors hover:text-[#6D28D9]"
            >
              {PORTFOLIO_PROFILE.name}
            </a>
            <p className="mt-1.5 text-sm text-[#726A87]">
              {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#564E6B]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#4C1D95]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[#F0ECF7] pt-6 text-xs text-[#726A87] sm:flex-row sm:items-center">
          <p>
            © {year} {PORTFOLIO_PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>

          <div className="flex items-center gap-5">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#4C1D95]"
            >
              GitHub
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#4C1D95]"
            >
              LinkedIn
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1 font-medium text-[#4C1D95] transition-colors hover:text-[#6D28D9]"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
