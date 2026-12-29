import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, PORTFOLIO_PROFILE } from '../data/portfolio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'border-b border-[#E6E0F0] bg-white/95 backdrop-blur-md'
          : 'border-b border-transparent bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="font-display text-xl font-semibold tracking-tight text-[#171324] whitespace-nowrap shrink-0 transition-colors hover:text-[#6D28D9]"
        >
          {PORTFOLIO_PROFILE.name}
        </a>

        {/* Zone 2: Five concise single-line text navigation links */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-[#564E6B] whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#4C1D95] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#6D28D9] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: One primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#resume"
            className="hidden md:inline-flex items-center justify-center rounded-lg bg-[#5B21B6] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#4C1D95]"
          >
            Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#171324] transition-colors hover:bg-[#F3EFFB] hover:text-[#4C1D95] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#E6E0F0] bg-white px-6 pb-6 pt-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#F0ECF7]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[48px] items-center text-base font-medium text-[#171324] transition-colors hover:text-[#6D28D9]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#resume"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-lg bg-[#5B21B6] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#4C1D95]"
          >
            Resume
          </a>
        </nav>
      )}
    </header>
  );
}
