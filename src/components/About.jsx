import { BookOpen, Compass, GraduationCap } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';

/**
 * About Me section presenting Nipun Malik's B.Tech IT background and engineering interests.
 */
export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="border-b border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Crafting clean web interfaces backed by structured engineering."
          subtitle="B.Tech Information Technology student exploring full-stack systems, Java development, and AI-assisted web applications."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <MotionReveal className="lg:col-span-7">
            <div className="glass-card rounded-2xl border border-slate-800/80 bg-slate-900/50 p-6 backdrop-blur-md transition-colors duration-300 hover:border-purple-400/35 sm:p-8">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
                <BookOpen className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Introduction</span>
              </div>

              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-300">
                {PERSONAL_INFO.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </MotionReveal>

          {/* Education & Focus Cards */}
          <div className="grid gap-5 lg:col-span-5">
            <MotionReveal delay={0.08}>
              <article className="glass-card rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/75 to-[#0b0e19] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/40">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15 text-cyan-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                      Education
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-slate-100">
                      {PERSONAL_INFO.education.degree}
                    </h3>
                    <p className="mt-1 text-sm text-slate-300">
                      {PERSONAL_INFO.education.institution}
                    </p>
                  </div>
                </div>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.14}>
              <article className="glass-card rounded-2xl border border-slate-800/80 bg-gradient-to-br from-slate-900/75 to-[#0b0e19] p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-400/40">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 text-purple-300">
                    <Compass className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-purple-400">
                      Areas of Interest
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-slate-100">
                      Full-Stack &amp; AI-Powered Apps
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-400">
                      Software development with Java, React.js frontends, Node.js/Express &amp; Spring Boot APIs, and OpenAI integrations.
                    </p>
                  </div>
                </div>
              </article>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
