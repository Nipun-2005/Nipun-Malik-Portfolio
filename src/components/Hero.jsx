import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowRight,
  Code2,
  Download,
  GraduationCap,
  Info,
  Terminal,
} from 'lucide-react';
import { useState } from 'react';
import { PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData';

const HERO_HIGHLIGHT_TAGS = [
  'Java',
  'JavaScript',
  'React.js',
  'Node.js',
  'Spring Boot',
  'MongoDB',
  'MySQL',
  'OpenAI API',
];

/**
 * Creative dark hero section introducing Nipun Malik with primary actions and a developer code card.
 */
export function Hero() {
  const [resumeMessage, setResumeMessage] = useState('');
  const [checkingResume, setCheckingResume] = useState(false);

  const handleResumeDownload = async () => {
    setCheckingResume(true);
    setResumeMessage('');
    try {
      const response = await fetch(RESUME_CONFIG.filePath, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.toLowerCase().includes('application/pdf')) {
        const link = document.createElement('a');
        link.href = RESUME_CONFIG.filePath;
        link.download = RESUME_CONFIG.downloadFileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
      setResumeMessage(
        `Resume PDF not added yet. Place your PDF at public${RESUME_CONFIG.filePath} to enable direct download.`
      );
    } catch {
      setResumeMessage(
        `Resume PDF not added yet. Place your PDF at public${RESUME_CONFIG.filePath} to enable direct download.`
      );
    } finally {
      setCheckingResume(false);
    }
  };

  return (
    <section
      id="top"
      tabIndex={-1}
      className="relative overflow-hidden border-b border-slate-800/60 pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pt-24"
    >
      {/* Ambient matte dark backdrop with blue/purple/cyan radial accents */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-grid-pattern absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -top-28 left-1/3 h-96 w-[38rem] -translate-x-1/2 rounded-full bg-blue-500/14 blur-[130px]" />
        <div className="absolute -top-10 right-1/4 h-80 w-80 rounded-full bg-purple-600/16 blur-[125px]" />
        <div className="absolute bottom-0 right-1/3 h-64 w-64 rounded-full bg-cyan-400/10 blur-[110px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Intro copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200 backdrop-blur-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span>{PERSONAL_INFO.role}</span>
            <span className="text-slate-500" aria-hidden="true">•</span>
            <span className="font-mono text-purple-300">B.Tech IT</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-slate-50 sm:text-6xl lg:text-[4rem] lg:leading-[1.06]">
            Hi, I&apos;m{' '}
            <span className="text-gradient block sm:inline">
              {PERSONAL_INFO.name}.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {PERSONAL_INFO.heroIntro}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-1.5">
              <GraduationCap className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>{PERSONAL_INFO.education.institution}</span>
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/75 px-3 py-1.5">
              <Code2 className="h-4 w-4 text-purple-400" aria-hidden="true" />
              <span>Full-Stack &amp; AI Web Apps</span>
            </span>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="group inline-flex min-h-12 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_rgba(99,102,241,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(56,189,248,0.34)]"
            >
              <span>View Projects</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={handleResumeDownload}
              disabled={checkingResume}
              className="group inline-flex min-h-12 items-center gap-2 rounded-xl border border-purple-400/35 bg-purple-500/10 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-purple-500/20 disabled:cursor-wait disabled:opacity-70"
            >
              <Download
                className="h-4 w-4 text-cyan-300 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              <span>{checkingResume ? 'Checking...' : 'Download Resume'}</span>
            </button>

            <a
              href="#contact"
              className="group inline-flex min-h-12 items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-400/55 hover:bg-slate-800/85"
            >
              <span>Get in Touch</span>
              <ArrowDownRight
                className="h-4 w-4 text-slate-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-cyan-300"
                aria-hidden="true"
              />
            </a>
          </div>

          {resumeMessage ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 flex max-w-xl items-start gap-2.5 rounded-xl border border-cyan-400/30 bg-slate-900/90 px-4 py-3 text-xs leading-relaxed text-slate-300"
            >
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
              <span>{resumeMessage}</span>
            </div>
          ) : null}
        </motion.div>

        {/* Developer-themed glassmorphism code visual */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="glass-card relative rounded-2xl border border-slate-800/90 bg-gradient-to-br from-blue-500/20 via-purple-500/15 to-cyan-500/15 p-[1px] shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
            <div className="rounded-[0.95rem] border border-white/5 bg-[#0a0d17]/95 p-5 backdrop-blur-xl sm:p-6">
              {/* Window chrome */}
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3.5">
                <div className="flex items-center gap-2" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <div className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  <span>developer.profile.js</span>
                </div>
              </div>

              {/* Code snippet */}
              <pre className="mt-4 overflow-x-auto font-mono text-xs leading-6 text-slate-300 sm:text-[13px]">
                <code>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-cyan-300">developer</span>{' '}
                  <span className="text-slate-500">=</span> {'{\n'}
                  {'  '}
                  <span className="text-slate-400">name:</span>{' '}
                  <span className="text-emerald-300">&apos;{PERSONAL_INFO.name}&apos;</span>
                  {',\n'}
                  {'  '}
                  <span className="text-slate-400">role:</span>{' '}
                  <span className="text-emerald-300">&apos;{PERSONAL_INFO.role}&apos;</span>
                  {',\n'}
                  {'  '}
                  <span className="text-slate-400">degree:</span>{' '}
                  <span className="text-emerald-300">&apos;{PERSONAL_INFO.education.degree}&apos;</span>
                  {',\n'}
                  {'  '}
                  <span className="text-slate-400">college:</span>{' '}
                  <span className="text-emerald-300">&apos;{PERSONAL_INFO.education.shortInstitution}&apos;</span>
                  {',\n'}
                  {'  '}
                  <span className="text-slate-400">focus:</span> {'[\n'}
                  {'    '}
                  <span className="text-blue-300">&apos;Frontend Web Apps&apos;</span>,{'\n'}
                  {'    '}
                  <span className="text-blue-300">&apos;Backend Engineering&apos;</span>,{'\n'}
                  {'    '}
                  <span className="text-blue-300">&apos;AI-Powered Products&apos;</span>
                  {'\n  ]\n};'}
                </code>
              </pre>

              {/* Quick highlight pills */}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                {HERO_HIGHLIGHT_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-800 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
