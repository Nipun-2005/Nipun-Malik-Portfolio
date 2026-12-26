import { MotionReveal } from './MotionReveal';

/**
 * Shared editorial section heading with eyebrow tag and clean display title.
 */
export function SectionHeading({ eyebrow, title, subtitle, align = 'left' }) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <MotionReveal className={`max-w-2xl ${alignmentClass}`}>
      <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-cyan-400">
        <span
          className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400"
          aria-hidden="true"
        />
        {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      ) : null}
    </MotionReveal>
  );
}
