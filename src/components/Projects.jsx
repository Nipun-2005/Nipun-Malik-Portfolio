import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { CONTACT_LINKS, PROJECTS } from '../data/portfolioData';
import { GitHubIcon } from './BrandIcons';
import { ImageLightboxModal } from './ImageLightboxModal';
import { MotionReveal } from './MotionReveal';
import { ProjectCard } from './ProjectCard';
import { ProjectDetailsModal } from './ProjectDetailsModal';
import { SectionHeading } from './SectionHeading';

/**
 * Featured Projects section with spotlight layout for F1 Nexus AI, details modal, and image lightbox.
 */
export function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightboxState, setLightboxState] = useState(null);

  const openLightbox = (screenshots, initialIndex = 0) => {
    setLightboxState({ screenshots, initialIndex });
  };

  return (
    <section
      id="projects"
      tabIndex={-1}
      className="border-b border-slate-800/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Selected work & engineering builds."
            subtitle="Full-stack and frontend applications built with React, Node.js, MongoDB, REST APIs, and AI integrations."
          />

          <MotionReveal>
            <a
              href={CONTACT_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-white sm:self-auto"
            >
              <GitHubIcon className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <span>GitHub Profile</span>
              <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </a>
          </MotionReveal>
        </div>

        <ul className="mt-10 grid gap-6 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <li
              key={project.id}
              className={project.featured ? 'lg:col-span-2' : 'lg:col-span-1'}
            >
              <MotionReveal delay={index * 0.08} className="h-full">
                <ProjectCard
                  project={project}
                  onOpenDetails={(proj) => setSelectedProject(proj)}
                  onOpenLightbox={openLightbox}
                />
              </MotionReveal>
            </li>
          ))}
        </ul>
      </div>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenLightbox={openLightbox}
      />

      {lightboxState ? (
        <ImageLightboxModal
          key={`${lightboxState.initialIndex}-${lightboxState.screenshots.length}`}
          screenshots={lightboxState.screenshots}
          initialIndex={lightboxState.initialIndex}
          onClose={() => setLightboxState(null)}
        />
      ) : null}
    </section>
  );
}
