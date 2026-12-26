import { ArrowUp, Mail } from 'lucide-react';
import { CONTACT_LINKS, NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Footer with identity, direct social/email links, quick navigation, and copyright notice.
 */
export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#05070c] py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-display text-base font-semibold text-slate-100">
              {PERSONAL_INFO.name}
            </p>
            <p className="mt-1 text-xs text-slate-400">
              {PERSONAL_INFO.role} • {PERSONAL_INFO.education.degree},{' '}
              {PERSONAL_INFO.education.institution}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-purple-400/50 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4 text-purple-300" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={CONTACT_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4 text-blue-300" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${CONTACT_LINKS.email}`}
              aria-label={`Email ${CONTACT_LINKS.email}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <Mail className="h-4 w-4 text-cyan-300" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-800/70 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            &copy; {CURRENT_YEAR} {PERSONAL_INFO.name}. All rights reserved.
          </p>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-xs font-medium text-slate-400 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#top"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <span>Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
