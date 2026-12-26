import { motion } from 'framer-motion';
import {
  Braces,
  Cpu,
  Database,
  Layout,
  Server,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import { SKILL_GROUPS } from '../data/portfolioData';
import { MotionReveal } from './MotionReveal';
import { SectionHeading } from './SectionHeading';

const GROUP_ICON_MAP = {
  programming: Braces,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  other: Cpu,
};

const FILTER_OPTIONS = ['All', ...SKILL_GROUPS.map((group) => group.category)];

/**
 * Interactive Technical Skills section grouped by domain with category filtering.
 */
export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const visibleGroups =
    selectedCategory === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === selectedCategory);

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="border-b border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Technical Skills"
            title="Technologies I build with."
            subtitle="Organized across programming languages, frontend UI, backend APIs, databases, and developer tooling."
          />

          {/* Category filter pills */}
          <MotionReveal>
            <div
              role="group"
              aria-label="Filter technical skills by category"
              className="flex flex-wrap gap-2"
            >
              {FILTER_OPTIONS.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-10 rounded-xl border px-3.5 py-2 text-xs font-medium transition-all duration-200 sm:text-sm ${
                      isSelected
                        ? 'border-cyan-400/50 bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-cyan-100 shadow-[0_0_20px_rgba(56,189,248,0.16)]'
                        : 'border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </MotionReveal>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleGroups.map((group, idx) => {
            const Icon = GROUP_ICON_MAP[group.id] || Braces;
            return (
              <motion.li
                key={group.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <article className="glass-card group flex h-full flex-col justify-between rounded-2xl border border-slate-800/85 bg-slate-900/50 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/45 hover:bg-slate-900/80 hover:shadow-[0_18px_40px_rgba(2,6,23,0.7)]">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border bg-gradient-to-br ${group.accent} transition-transform duration-300 group-hover:scale-105`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-semibold text-slate-100 transition-colors group-hover:text-cyan-200">
                      {group.category}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {group.summary}
                    </p>
                  </div>

                  <ul
                    className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4"
                    aria-label={`${group.category} technologies`}
                  >
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-slate-800 bg-[#080b14] px-2.5 py-1 font-mono text-xs text-slate-200 transition-colors group-hover:border-slate-700"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
