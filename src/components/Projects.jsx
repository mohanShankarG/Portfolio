import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
  ArrowRight,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';

const INITIAL_ALL_COUNT = 6;

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [failedThumbnails, setFailedThumbnails] = useState({});

  const categories = ['All', 'Full Stack Web', 'AI & Computer Vision', 'Embedded / IoT'];

  const matchingProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  const isAllView = selectedCategory === 'All';
  const hasMore = isAllView && matchingProjects.length > INITIAL_ALL_COUNT;
  const displayedProjects =
    isAllView && !showAll
      ? matchingProjects.slice(0, INITIAL_ALL_COUNT)
      : matchingProjects;

  const isOddCount = displayedProjects.length % 2 === 1;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    if (activeProject) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="py-12 sm:py-16 bg-slate-900/30 light:bg-slate-100/70 border-t border-slate-800 light:border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Featured <span className="text-cyan-400 light:text-sky-600">Projects</span>
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                type="button"
                key={cat}
                aria-pressed={isActive}
                onClick={() => {
                  setSelectedCategory(cat);
                  if (cat !== 'All') setShowAll(false);
                }}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-cyan-600 light:bg-sky-600 text-white'
                    : 'bg-slate-900 light:bg-white text-slate-300 light:text-slate-700 border border-slate-700 light:border-slate-300 hover:border-cyan-500/60'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {displayedProjects.map((project, idx) => {
            const isCenteredLast = isOddCount && idx === displayedProjects.length - 1;
            const showThumb =
              Boolean(project.thumbnail) && !failedThumbnails[project.id];

            return (
              <article
                key={project.id}
                className={`h-full rounded-2xl bg-slate-950/85 light:bg-white border border-slate-800 light:border-slate-200 hover:border-cyan-500/40 light:hover:border-sky-400 transition-colors flex flex-col overflow-hidden ${
                  isCenteredLast ? 'lg:col-span-2 lg:w-[calc(50%-0.75rem)] lg:mx-auto' : ''
                }`}
              >
                {/* Optional genuine local thumbnail */}
                {showThumb && (
                  <div className="aspect-[16/9] w-full overflow-hidden border-b border-slate-800 light:border-slate-200 bg-slate-900 light:bg-slate-100">
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      onError={() =>
                        setFailedThumbnails((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="p-6 flex flex-col flex-1 gap-5">
                  <div className="space-y-3.5">
                    {/* Meta Row */}
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-slate-300 light:text-slate-600">
                        {project.category}
                      </span>
                      {project.badge === 'Personal Project' ? (
                        <span className="px-2.5 py-0.5 rounded-lg font-semibold bg-cyan-500/10 light:bg-sky-50 text-cyan-300 light:text-sky-700 border border-cyan-500/25 light:border-sky-200">
                          {project.badge}
                        </span>
                      ) : (
                        <span className="text-slate-400 light:text-slate-600 font-mono">
                          {project.period}
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-xl font-bold text-white light:text-slate-900">
                        {project.title}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-300 light:text-slate-700 mt-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    {/* Max 3 Highlights */}
                    <ul className="space-y-1.5">
                      {project.highlights.slice(0, 3).map((item, hIdx) => (
                        <li
                          key={hIdx}
                          className="flex items-start gap-2 text-sm text-slate-300 light:text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2
                            size={15}
                            className="text-cyan-400 light:text-sky-600 shrink-0 mt-1"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Footer anchored to bottom */}
                  <div className="mt-auto space-y-4 pt-4 border-t border-slate-800 light:border-slate-200">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.slice(0, 6).map((t) => (
                        <span
                          key={t}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-slate-100 text-slate-200 light:text-slate-800 border border-slate-800 light:border-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyan-400 light:text-sky-700 hover:text-cyan-300 light:hover:text-sky-800 transition-colors"
                      >
                        <span>View Details</span>
                        <ArrowRight size={15} />
                      </button>

                      <div className="flex items-center gap-3">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900"
                          >
                            <Github size={14} />
                            <span>GitHub</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900"
                          >
                            <ExternalLink size={14} />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View All / Show Less Toggle (All view only) */}
        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              aria-expanded={showAll}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-slate-100 light:text-slate-800 bg-slate-900 light:bg-white hover:bg-slate-800 light:hover:bg-slate-100 border border-slate-700 light:border-slate-300 hover:border-cyan-500/50 transition-colors"
            >
              {showAll ? (
                <>
                  <span>Show Less</span>
                  <ChevronUp size={16} />
                </>
              ) : (
                <>
                  <span>View All Projects ({matchingProjects.length})</span>
                  <ChevronDown size={16} />
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Project Details Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-slate-900 light:bg-white border border-slate-700 light:border-slate-300 shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800 light:border-slate-200">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 light:text-slate-600 font-mono mb-1.5">
                  <span>{activeProject.category}</span>
                  <span>•</span>
                  <span>{activeProject.period}</span>
                  {activeProject.badge === 'Personal Project' && (
                    <>
                      <span>•</span>
                      <span className="text-cyan-400 light:text-sky-700 font-semibold">
                        {activeProject.badge}
                      </span>
                    </>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="text-2xl font-bold text-white light:text-slate-900"
                >
                  {activeProject.title}
                </h3>
                <p className="text-sm text-slate-400 light:text-slate-600 mt-0.5">
                  {activeProject.client}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="p-2 rounded-xl bg-slate-800 light:bg-slate-100 text-slate-200 light:text-slate-700 hover:text-white light:hover:text-slate-900 transition-colors shrink-0"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {activeProject.modal?.overview && (
              <ModalSection title="Overview">
                <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                  {activeProject.modal.overview}
                </p>
              </ModalSection>
            )}

            {activeProject.modal?.problem && (
              <ModalSection title="Problem">
                <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
                  {activeProject.modal.problem}
                </p>
              </ModalSection>
            )}

            {activeProject.modal?.contribution?.length > 0 && (
              <ModalSection title="My Contribution">
                <BulletList items={activeProject.modal.contribution} />
              </ModalSection>
            )}

            {activeProject.modal?.features?.length > 0 && (
              <ModalSection title="Key Features">
                <BulletList items={activeProject.modal.features} />
              </ModalSection>
            )}

            {(activeProject.modal?.fullTech?.length > 0 || activeProject.tech?.length > 0) && (
              <ModalSection title="Technology Stack">
                <div className="flex flex-wrap gap-1.5">
                  {(activeProject.modal?.fullTech || activeProject.tech).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-950 light:bg-slate-100 text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </ModalSection>
            )}

            {activeProject.modal?.architecture && (
              <ModalSection title="System Architecture" icon={Layers}>
                <div className="p-4 rounded-xl bg-slate-950 light:bg-slate-50 border border-slate-800 light:border-slate-200 space-y-2 text-sm">
                  {Object.entries(activeProject.modal.architecture).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-slate-800 light:border-slate-200 pb-2 last:border-0 last:pb-0"
                    >
                      <span className="font-mono text-slate-400 light:text-slate-600 text-xs uppercase">
                        {key}
                      </span>
                      <span className="font-medium text-slate-100 light:text-slate-900 sm:text-right">
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </ModalSection>
            )}

            {activeProject.modal?.challenges?.length > 0 && (
              <ModalSection title="Challenges and Solutions">
                <BulletList items={activeProject.modal.challenges} />
              </ModalSection>
            )}

            {activeProject.modal?.results?.length > 0 && (
              <ModalSection title="Results">
                <BulletList items={activeProject.modal.results} />
              </ModalSection>
            )}

            <div className="pt-3 flex justify-end border-t border-slate-800 light:border-slate-200">
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 light:bg-slate-100 hover:bg-slate-700 light:hover:bg-slate-200 text-slate-100 light:text-slate-800 font-semibold text-sm transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function ModalSection({ title, icon: Icon, children }) {
  return (
    <div className="space-y-2">
      <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400 light:text-sky-700 flex items-center gap-2">
        {Icon && <Icon size={14} />}
        <span>{title}</span>
      </h4>
      {children}
    </div>
  );
}

function BulletList({ items }) {
  return (
    <ul className="space-y-1.5">
      {items.map((item, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2 text-sm sm:text-[15px] text-slate-300 light:text-slate-700 leading-relaxed"
        >
          <CheckCircle2
            size={15}
            className="text-emerald-400 light:text-emerald-600 shrink-0 mt-1"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
