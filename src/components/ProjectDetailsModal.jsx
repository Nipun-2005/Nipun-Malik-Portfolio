import { ArrowUpRight, Calendar, CheckCircle2, Layers, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useId, useRef } from 'react';
import { closeTopLayerDialog } from '../utils/dialogUtils';
import { GitHubIcon } from './BrandIcons';
import { ProjectGallery } from './ProjectGallery';

/**
 * Accessible native <dialog> modal displaying full project architecture, screenshots, features, and stack.
 */
export function ProjectDetailsModal({ project, onClose, onOpenLightbox }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  const closeWithAnimation = useCallback(() => {
    closeTopLayerDialog(dialogRef.current, onClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return undefined;

    if (!dialog.open) {
      dialog.showModal();
    }

    const handleCancel = (event) => {
      event.preventDefault();
      closeWithAnimation();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => {
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, [project, closeWithAnimation]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      closeWithAnimation();
    }
  };

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClick={handleBackdropClick}
      className="project-dialog m-auto max-h-[88vh] w-[min(92vw,48rem)] overflow-y-auto rounded-2xl border border-slate-700/80 bg-[#0b0e18] p-0 text-slate-200 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
    >
      <div className={`relative p-6 sm:p-8 ${project.featured ? 'bg-carbon-pattern' : ''}`}>
        {/* Top gradient bar */}
        <div
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              {project.featured ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-[11px] font-medium text-purple-200">
                  <Sparkles className="h-3 w-3 text-cyan-300" aria-hidden="true" />
                  Featured Project
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 font-mono text-[11px] text-slate-300">
                <Calendar className="h-3 w-3 text-cyan-400" aria-hidden="true" />
                {project.completion}
              </span>
            </div>

            <h3
              id={titleId}
              className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-50 sm:text-3xl"
            >
              {project.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-cyan-300">{project.category}</p>
          </div>

          <button
            type="button"
            onClick={closeWithAnimation}
            aria-label={`Close ${project.title} details`}
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Overview */}
        <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.description}
        </p>

        {/* Interactive Screenshot Gallery */}
        {project.screenshots?.length ? (
          <ProjectGallery
            screenshots={project.screenshots}
            onPreview={onOpenLightbox}
          />
        ) : null}

        {/* Key Features */}
        {project.features?.length ? (
          <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-900/50 p-5">
            <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-slate-100">
              <CheckCircle2 className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              Key Features
            </h4>
            <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-slate-300"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Tech Stack */}
        {project.techStack?.length ? (
          <div className="mt-6">
            <h4 className="flex items-center gap-2 font-display text-sm font-semibold uppercase tracking-wider text-slate-100">
              <Layers className="h-4 w-4 text-purple-400" aria-hidden="true" />
              Technology Stack
            </h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-slate-800 bg-slate-900/85 px-3 py-1.5 font-mono text-xs text-slate-200"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        {/* Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_24px_rgba(99,102,241,0.25)] transition-transform duration-200 hover:-translate-y-0.5"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            <span>{project.githubLabel || 'View Repository'}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={closeWithAnimation}
            className="inline-flex min-h-11 items-center rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
