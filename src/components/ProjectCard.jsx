import { ArrowUpRight, Calendar, Eye, FolderGit2, Sparkles } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import { ProjectGallery } from './ProjectGallery';

/**
 * Reusable project card supporting featured spotlight layouts with interactive gallery previews.
 */
export function ProjectCard({ project, onOpenDetails, onOpenLightbox }) {
  const {
    featured,
    title,
    completion,
    category,
    description,
    features = [],
    techStack = [],
    githubUrl,
    githubLabel,
    screenshots = [],
  } = project;

  const previewFeatures = featured ? features.slice(0, 6) : features.slice(0, 4);
  const previewStack = featured ? techStack : techStack.slice(0, 6);

  return (
    <article
      className={`glass-card group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
        featured
          ? 'bg-carbon-pattern border-purple-400/35 bg-gradient-to-br from-[#0e1222]/95 via-[#0a0d17]/95 to-[#111226]/95 shadow-[0_24px_60px_rgba(30,27,75,0.45)] hover:border-cyan-400/55'
          : 'border-slate-800/85 bg-slate-900/50 hover:border-purple-400/45 hover:bg-slate-900/80 hover:shadow-[0_20px_45px_rgba(2,6,23,0.7)]'
      }`}
    >
      {/* Subtle top accent stripe on featured card */}
      {featured ? (
        <div
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-400"
          aria-hidden="true"
        />
      ) : null}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                featured
                  ? 'border-cyan-400/35 bg-gradient-to-br from-blue-500/20 to-purple-500/25 text-cyan-300'
                  : 'border-purple-400/25 bg-purple-500/10 text-purple-300'
              }`}
            >
              {featured ? (
                <Sparkles className="h-5 w-5" aria-hidden="true" />
              ) : (
                <FolderGit2 className="h-5 w-5" aria-hidden="true" />
              )}
            </div>

            {featured ? (
              <span className="rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 font-mono text-[11px] font-medium text-purple-200">
                Featured Project
              </span>
            ) : null}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-950/85 px-3 py-1 font-mono text-[11px] text-slate-300">
            <Calendar className="h-3 w-3 text-cyan-400" aria-hidden="true" />
            {completion}
          </span>
        </div>

        <h3
          className={`mt-5 font-display font-bold tracking-tight text-slate-50 transition-colors group-hover:text-cyan-200 ${
            featured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
          }`}
        >
          {title}
        </h3>
        <p className="mt-1 text-xs font-medium text-cyan-300 sm:text-sm">{category}</p>

        <p className="mt-3.5 text-sm leading-relaxed text-slate-300 sm:text-base">
          {description}
        </p>

        {/* Interactive Screenshot Gallery (when provided) */}
        {screenshots.length > 0 ? (
          <ProjectGallery
            screenshots={screenshots}
            onPreview={onOpenLightbox}
            compact
          />
        ) : null}

        {/* Feature highlights */}
        {previewFeatures.length > 0 ? (
          <ul
            className={`mt-5 grid gap-2 text-xs text-slate-300 sm:text-sm ${
              featured ? 'sm:grid-cols-2' : ''
            }`}
            aria-label={`${title} key features`}
          >
            {previewFeatures.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Tech stack */}
        {previewStack.length > 0 ? (
          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label={`Technologies used in ${title}`}
          >
            {previewStack.map((tech) => (
              <li
                key={tech}
                className="rounded-md border border-slate-800 bg-[#080b14]/90 px-2.5 py-1 font-mono text-[11px] text-slate-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-5">
        <button
          type="button"
          onClick={() => onOpenDetails(project)}
          className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
            featured
              ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 text-white shadow-[0_8px_24px_rgba(99,102,241,0.25)] hover:-translate-y-0.5'
              : 'border border-purple-400/35 bg-purple-500/15 text-purple-100 hover:border-cyan-400/55 hover:bg-purple-500/25'
          }`}
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          <span>View Details</span>
        </button>

        {githubUrl ? (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 sm:text-sm"
          >
            <GitHubIcon className="h-4 w-4" aria-hidden="true" />
            <span>{githubLabel || 'View Repository'}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  );
}
