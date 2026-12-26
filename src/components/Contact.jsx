import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_LINKS } from '../data/portfolioData';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';

/**
 * Contact section showcasing LinkedIn, GitHub, and Email channels.
 */
export function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const channels = [
    {
      id: 'email',
      label: 'Email',
      description: 'Reach out directly for software development roles or collaborations.',
      href: `mailto:${CONTACT_LINKS.email}`,
      actionText: CONTACT_LINKS.email,
      rawValue: CONTACT_LINKS.email,
      icon: Mail,
      accent: 'border-cyan-400/30 bg-cyan-500/15 text-cyan-300',
      external: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      description: 'Explore repositories, commits, and source code.',
      href: CONTACT_LINKS.github,
      actionText: 'github.com/Nipun-2005',
      icon: GitHubIcon,
      accent: 'border-purple-400/30 bg-purple-500/15 text-purple-300',
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      description: 'Connect professionally and follow my engineering journey.',
      href: CONTACT_LINKS.linkedin,
      actionText: 'Open LinkedIn Profile',
      icon: LinkedInIcon,
      accent: 'border-blue-400/30 bg-blue-500/15 text-blue-300',
      external: true,
    },
  ];

  const handleCopyEmail = async (email) => {
    if (!email || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard write may be blocked in restricted contexts; mailto link remains available.
    }
  };

  return (
    <section id="contact" tabIndex={-1} className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect."
          subtitle="Open to entry-level software developer opportunities, technical discussions, and project collaborations."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {channels.map((channel, index) => {
            const Icon = channel.icon;

            return (
              <MotionReveal key={channel.id} delay={index * 0.06}>
                <article className="glass-card group flex h-full flex-col justify-between rounded-2xl border border-slate-800/85 bg-slate-900/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/45 hover:bg-slate-900/80">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${channel.accent}`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-slate-500">Direct</span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-slate-100">
                      {channel.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {channel.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-800/80 pt-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <a
                        href={channel.href}
                        target={channel.external ? '_blank' : undefined}
                        rel={channel.external ? 'noopener noreferrer' : undefined}
                        className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-cyan-400/35 bg-gradient-to-r from-blue-500/15 to-purple-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-300/60 hover:text-white"
                      >
                        <span className="break-all">{channel.actionText}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </a>

                      {channel.id === 'email' && channel.rawValue ? (
                        <button
                          type="button"
                          onClick={() => handleCopyEmail(channel.rawValue)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-950/75 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
                        >
                          {copiedEmail ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      ) : null}
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
