import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { useScrollSpy } from '../hooks/useScrollSpy';

const SECTION_IDS = NAV_LINKS.map((item) => item.id);

/**
 * Sticky glassmorphism navigation bar with scrollspy active state and mobile drawer.
 */
export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-slate-800/80 bg-[#08090f]/85 backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
          : 'border-b border-transparent bg-[#08090f]/60 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="group inline-flex min-h-11 items-center gap-3 rounded-xl px-1.5 py-1 transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-purple-400/35 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-400/15 font-mono text-sm font-semibold text-cyan-300 shadow-inner transition-colors duration-200 group-hover:border-cyan-300/60 group-hover:text-cyan-200">
            {PERSONAL_INFO.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-slate-100">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="primary-nav hidden items-center gap-1.5 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`min-h-10 inline-flex items-center rounded-lg border px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'target-current border-cyan-400/40 bg-purple-500/15 text-slate-50'
                    : 'border-transparent text-slate-300 hover:border-slate-700/70 hover:bg-slate-800/50 hover:text-slate-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            className="ml-2 inline-flex min-h-10 items-center rounded-lg border border-purple-400/40 bg-gradient-to-r from-blue-500/15 to-purple-500/15 px-4 py-2 text-sm font-semibold text-cyan-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-300/60 hover:text-white"
          >
            Connect
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:border-slate-700 hover:text-white md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Mobile navigation panel */}
      {menuOpen ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile"
          className="border-t border-slate-800/80 bg-[#08090f]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex min-h-11 items-center justify-between rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border-cyan-400/40 bg-purple-500/15 text-slate-50'
                        : 'border-transparent text-slate-300 hover:border-slate-800 hover:bg-slate-900/80 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="font-mono text-xs text-slate-500">#{link.id}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
