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
  Info,
  Gauge,
  FileSpreadsheet,
  Cloud,
  TestTube2,
  ScanEye,
  GitBranch,
  Video,
  Route,
  Map as MapIcon,
  UploadCloud,
  Ruler,
  Compass,
  ClipboardCheck,
  BarChart3,
  Shield,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import TechnologyTooltip from './TechnologyTooltip';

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
                    ? 'bg-cyan-600 light:bg-sky-700 text-white'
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
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-mono text-slate-300 light:text-slate-600">
                        {project.category} · {project.projectType}
                      </span>
                      {project.period && (
                        <span className="text-slate-400 light:text-slate-600 font-mono">
                          {project.period}
                        </span>
                      )}
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="text-xl font-bold text-white light:text-slate-900 flex items-center gap-2">
                        {project.icon === 'Route' && (
                          <Route
                            size={19}
                            className="text-cyan-400 light:text-sky-600 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <span>{project.title}</span>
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
                        <TechnologyTooltip
                          key={t}
                          name={t}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-slate-100 text-slate-200 light:text-slate-800 border border-slate-800 light:border-slate-200"
                        />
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
            className={`relative w-full ${
              activeProject.modal?.isRichAtcc || activeProject.modal?.isRichRoadMaster
                ? 'max-w-4xl'
                : 'max-w-2xl'
            } max-h-[88vh] overflow-y-auto rounded-2xl bg-slate-900 light:bg-white border border-slate-700 light:border-slate-300 shadow-2xl p-6 sm:p-8 space-y-6`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-800 light:border-slate-200">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 light:text-slate-600 font-mono mb-1.5">
                  <span>{activeProject.category}</span>
                  <span>•</span>
                  <span>{activeProject.projectType}</span>
                  {activeProject.period && (
                    <>
                      <span>•</span>
                      <span>{activeProject.period}</span>
                    </>
                  )}
                  {activeProject.repoName && (
                    <>
                      <span>•</span>
                      <span>{activeProject.repoName}</span>
                    </>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="text-xl sm:text-2xl font-bold text-white light:text-slate-900"
                >
                  {activeProject.fullTitle || activeProject.title}
                </h3>
                <p className="text-sm text-slate-400 light:text-slate-600 mt-0.5">
                  {activeProject.subtitle && activeProject.fullTitle
                    ? activeProject.subtitle === activeProject.client
                      ? activeProject.subtitle
                      : `${activeProject.subtitle} · ${activeProject.client}`
                    : activeProject.client}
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

            {activeProject.modal?.isRichAtcc ? (
              <RichAtccModalBody modal={activeProject.modal} />
            ) : activeProject.modal?.isRichRoadMaster ? (
              <RichRoadMasterModalBody modal={activeProject.modal} />
            ) : (
              <>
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
                        <TechnologyTooltip
                          key={t}
                          name={t}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-950 light:bg-slate-100 text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
                        />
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
              </>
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

function CollapsibleSection({ title, icon: Icon, defaultOpen = false, children }) {
  return (
    <details
      open={defaultOpen}
      className="group rounded-xl border border-slate-800 light:border-slate-200 bg-slate-950/60 light:bg-slate-50/70 overflow-hidden"
    >
      <summary className="list-none cursor-pointer flex items-center justify-between gap-3 px-4 py-3 text-xs sm:text-sm font-mono font-semibold uppercase tracking-wider text-cyan-400 light:text-sky-700 hover:bg-slate-900/70 light:hover:bg-slate-100 transition-colors select-none">
        <span className="flex items-center gap-2 min-w-0">
          {Icon && <Icon size={15} className="shrink-0" />}
          <span className="truncate">{title}</span>
        </span>
        <ChevronDown
          size={16}
          className="shrink-0 transition-transform duration-200 group-open:rotate-180"
        />
      </summary>
      <div className="px-4 pb-4 pt-2 border-t border-slate-800/80 light:border-slate-200 space-y-3">
        {children}
      </div>
    </details>
  );
}

function RichAtccModalBody({ modal }) {
  const {
    overview,
    problem,
    contribution,
    features,
    vehicleClassification,
    autoRoi,
    trackingAndOptimization,
    benchmarks,
    reporting,
    cloudAutomation,
    groupedTech,
    architecture,
    testing,
    challenges,
  } = modal;

  return (
    <div className="space-y-3">
      {/* Compact Benchmark Highlight Cards */}
      {benchmarks?.cards?.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pb-2">
          {benchmarks.cards.map((card) => (
            <div
              key={card.label}
              className="p-3 rounded-xl bg-slate-950 light:bg-slate-50 border border-slate-800 light:border-slate-200 text-center"
            >
              <div className="text-lg sm:text-xl font-extrabold font-mono text-cyan-400 light:text-sky-700">
                {card.value}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-300 light:text-slate-600 mt-0.5 leading-snug">
                {card.label}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 1. Project Overview */}
      <CollapsibleSection title="1. Project Overview" defaultOpen>
        <p className="text-sm sm:text-[15px] text-slate-300 light:text-slate-700 leading-relaxed">
          {overview}
        </p>
      </CollapsibleSection>

      {/* 2. Problem Statement */}
      <CollapsibleSection title="2. Problem Statement" defaultOpen>
        <p className="text-sm sm:text-[15px] text-slate-300 light:text-slate-700 leading-relaxed">
          {problem}
        </p>
      </CollapsibleSection>

      {/* 3. My Contributions */}
      <CollapsibleSection title="3. My Contributions" defaultOpen>
        <BulletList items={contribution} />
      </CollapsibleSection>

      {/* 4. Key Features & 13 Vehicle Classification Categories */}
      <CollapsibleSection title="4. Key Features" icon={Video} defaultOpen>
        <BulletList items={features} />

        {vehicleClassification && (
          <div className="mt-4 pt-3 border-t border-slate-800 light:border-slate-200 space-y-3">
            <div>
              <h5 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200 light:text-slate-800">
                Model Architecture &amp; 13 Reporting Categories
              </h5>
              <p className="text-xs sm:text-sm text-slate-400 light:text-slate-600 mt-1">
                {vehicleClassification.note}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {vehicleClassification.modelBreakdown.map((item) => (
                <div
                  key={item.label}
                  className="p-2.5 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200"
                >
                  <div className="text-slate-400 light:text-slate-500 text-[11px]">{item.label}</div>
                  <div className="font-semibold text-white light:text-slate-900 mt-0.5">{item.value}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
              {vehicleClassification.categories.map((cat, idx) => (
                <div
                  key={cat}
                  className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 text-xs text-slate-200 light:text-slate-800"
                >
                  <span className="font-mono text-[10px] text-cyan-400 light:text-sky-700 font-bold shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-snug">{cat}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 light:text-slate-700">
              <span className="font-semibold">Supported Video Formats:</span>
              {vehicleClassification.videoFormats.map((fmt) => (
                <span
                  key={fmt}
                  className="px-2 py-0.5 rounded bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 font-mono text-cyan-300 light:text-sky-700"
                >
                  {fmt}
                </span>
              ))}
              <span className="text-slate-400 light:text-slate-600">
                — {vehicleClassification.davNote}
              </span>
            </div>
          </div>
        )}
      </CollapsibleSection>

      {/* 5. Auto ROI Intelligence */}
      {autoRoi && (
        <CollapsibleSection title="5. Auto ROI Intelligence" icon={ScanEye}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {autoRoi.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {autoRoi.concepts.map((t) => (
              <TechnologyTooltip
                key={t}
                name={t}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
              />
            ))}
          </div>
          <BulletList items={autoRoi.features} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                Road-Contact &amp; Highway Logic
              </h5>
              <ul className="space-y-1 text-xs text-slate-300 light:text-slate-700 leading-relaxed">
                {autoRoi.roadContact.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                Manual ROI Editing Features
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {autoRoi.manualEditing.map((feat) => (
                  <span
                    key={feat}
                    className="px-2 py-0.5 rounded bg-slate-950 light:bg-slate-100 border border-slate-800 light:border-slate-200 text-xs text-slate-200 light:text-slate-700"
                  >
                    {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 light:text-slate-600 flex items-start gap-1.5 pt-1">
            <Info size={13} className="shrink-0 mt-0.5 text-cyan-400 light:text-sky-600" />
            <span>{autoRoi.disclaimer}</span>
          </p>
        </CollapsibleSection>
      )}

      {/* 6. Vehicle Tracking Algorithms */}
      {trackingAndOptimization && (
        <CollapsibleSection title="6. Vehicle Tracking Algorithms" icon={GitBranch}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {trackingAndOptimization.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {trackingAndOptimization.concepts.map((t) => (
              <TechnologyTooltip
                key={t}
                name={t}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
              />
            ))}
          </div>
          <BulletList items={trackingAndOptimization.features} />
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200">
            {trackingAndOptimization.explanation}
          </p>
          <details className="rounded-lg border border-slate-800 light:border-slate-200 bg-slate-900/70 light:bg-white">
            <summary className="cursor-pointer px-3 py-2 text-xs font-mono font-semibold text-slate-200 light:text-slate-800">
              View Implementation Modules &amp; Low-Level Details
            </summary>
            <ul className="px-3 pb-3 pt-1 space-y-1 text-xs font-mono text-slate-300 light:text-slate-700">
              {trackingAndOptimization.technicalDetails.map((d, i) => (
                <li key={i}>• {d}</li>
              ))}
            </ul>
          </details>
        </CollapsibleSection>
      )}

      {/* 7. Performance Optimization */}
      {benchmarks && (
        <CollapsibleSection title="7. Performance Optimization" icon={Gauge}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-1.5">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                Benchmark Video Metrics
              </h5>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-300 light:text-slate-700">
                {benchmarks.videoDetails.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>
            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-1.5">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                Preprocessing Comparison
              </h5>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-300 light:text-slate-700">
                {benchmarks.preprocessing.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="text-xs text-slate-400 light:text-slate-600 flex items-start gap-1.5 pt-1">
            <Info size={13} className="shrink-0 mt-0.5 text-amber-400 light:text-amber-600" />
            <span>{benchmarks.disclaimer}</span>
          </p>
        </CollapsibleSection>
      )}

      {/* 8. Reporting and Analytics */}
      {reporting && (
        <CollapsibleSection title="8. Reporting and Analytics" icon={FileSpreadsheet}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {reporting.description}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {reporting.sheets.map((s) => (
              <div
                key={s.name}
                className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200"
              >
                <div className="text-xs font-mono font-bold text-cyan-400 light:text-sky-700">
                  {s.name}
                </div>
                <p className="text-xs text-slate-300 light:text-slate-600 mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
          <BulletList items={reporting.outputs} />
        </CollapsibleSection>
      )}

      {/* 9. Cloud Automation */}
      {cloudAutomation && (
        <CollapsibleSection title="9. Cloud Automation" icon={Cloud}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {cloudAutomation.description}
          </p>
          <BulletList items={cloudAutomation.features} />
        </CollapsibleSection>
      )}

      {/* 10. Technology Stack */}
      {groupedTech && (
        <CollapsibleSection title="10. Technology Stack">
          <div className="space-y-3">
            {Object.entries(groupedTech).map(([group, items]) => (
              <div key={group} className="space-y-1.5">
                <h5 className="text-xs font-mono font-semibold text-slate-200 light:text-slate-800">
                  {group}
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <TechnologyTooltip
                      key={`${group}-${item}`}
                      name={item}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>
      )}

      {/* 11. System Architecture */}
      {architecture && (
        <CollapsibleSection title="11. System Architecture" icon={Layers}>
          <div className="p-3.5 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2 text-xs sm:text-sm">
            {Object.entries(architecture).map(([key, value]) => (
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
        </CollapsibleSection>
      )}

      {/* 12. Testing and Validation */}
      {testing && (
        <CollapsibleSection title="12. Testing and Validation" icon={TestTube2}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {testing.summary}
          </p>
          <BulletList items={testing.areas} />
          <p className="text-xs text-slate-400 light:text-slate-600 flex items-start gap-1.5 pt-1">
            <Info size={13} className="shrink-0 mt-0.5 text-cyan-400 light:text-sky-600" />
            <span>{testing.note}</span>
          </p>
        </CollapsibleSection>
      )}

      {/* 13. Challenges and Solutions */}
      {challenges?.length > 0 && (
        <CollapsibleSection title="13. Challenges and Solutions">
          <BulletList items={challenges} />
        </CollapsibleSection>
      )}
    </div>
  );
}

function RichRoadMasterModalBody({ modal }) {
  const {
    overview,
    problem,
    contribution,
    surveyManagement,
    aiModels,
    measurements,
    sensorFusion,
    gisMapping,
    trackingAndDeduplication,
    videoProcessing,
    analystReview,
    analyticsDashboard,
    reporting,
    groupedTech,
    architecture,
    challenges,
  } = modal;

  return (
    <div className="space-y-3">
      {/* 1. Project Overview */}
      <CollapsibleSection title="1. Project Overview" defaultOpen>
        <p className="text-sm sm:text-[15px] text-slate-300 light:text-slate-700 leading-relaxed">
          {overview}
        </p>
      </CollapsibleSection>

      {/* 2. Problem Statement */}
      <CollapsibleSection title="2. Problem Statement" defaultOpen>
        <p className="text-sm sm:text-[15px] text-slate-300 light:text-slate-700 leading-relaxed">
          {problem}
        </p>
      </CollapsibleSection>

      {/* 3. My Contributions */}
      <CollapsibleSection title="3. My Contributions" defaultOpen>
        <BulletList items={contribution} />
      </CollapsibleSection>

      {/* 4. Survey Management */}
      {surveyManagement && (
        <CollapsibleSection title="4. Survey Management" icon={UploadCloud}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {surveyManagement.description}
          </p>
          <BulletList items={surveyManagement.features} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                Supported Formats &amp; Lifecycle
              </h5>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {surveyManagement.videoFormats.map((f) => (
                  <span
                    key={f}
                    className="px-2 py-0.5 rounded bg-slate-950 light:bg-slate-100 border border-slate-800 light:border-slate-200 font-mono text-cyan-300 light:text-sky-700"
                  >
                    {f}
                  </span>
                ))}
                {surveyManagement.sensorFormats.map((f) => (
                  <span
                    key={f}
                    className="px-2 py-0.5 rounded bg-slate-950 light:bg-slate-100 border border-slate-800 light:border-slate-200 font-mono text-emerald-300 light:text-emerald-700"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1">
                {surveyManagement.lifecycle.map((stage, i) => (
                  <React.Fragment key={stage}>
                    <span className="px-2 py-0.5 rounded-md bg-slate-950 light:bg-slate-100 border border-slate-800 light:border-slate-200 font-mono font-semibold text-slate-200 light:text-slate-800">
                      {stage}
                    </span>
                    {i < surveyManagement.lifecycle.length - 1 && (
                      <span className="text-slate-500">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
              <p className="text-xs text-slate-400 light:text-slate-600">
                Searchable by: {surveyManagement.searchFields.join(', ')}.
              </p>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                Configurable Survey Parameters
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {surveyManagement.parameters.map((param) => (
                  <span
                    key={param}
                    className="px-2 py-0.5 rounded bg-slate-950 light:bg-slate-100 border border-slate-800 light:border-slate-200 text-xs text-slate-200 light:text-slate-700"
                  >
                    {param}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </CollapsibleSection>
      )}

      {/* 5. AI Detection Models */}
      {aiModels && (
        <CollapsibleSection title="5. AI Detection Models" icon={ScanEye}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {aiModels.description}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                {aiModels.defectModel.title}
              </h5>
              <ul className="space-y-1 text-xs sm:text-sm text-slate-300 light:text-slate-700">
                {aiModels.defectModel.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                {aiModels.inventoryModel.title}
              </h5>
              <div className="space-y-1.5 text-xs text-slate-300 light:text-slate-700">
                {aiModels.inventoryModel.groups.map((grp) => (
                  <div key={grp.label}>
                    <span className="font-semibold text-white light:text-slate-900">
                      {grp.label}:
                    </span>{' '}
                    {grp.items.join(', ')}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {aiModels.tech.map((t) => (
              <TechnologyTooltip
                key={t}
                name={t}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
              />
            ))}
          </div>
        </CollapsibleSection>
      )}

      {/* 6. Real-World Measurements & Severity */}
      {measurements && (
        <CollapsibleSection title="6. Real-World Measurements" icon={Ruler}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {measurements.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {measurements.concepts.map((t) => (
              <TechnologyTooltip
                key={t}
                name={t}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2">
              <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700">
                Calibration &amp; Projection Techniques
              </h5>
              <ul className="space-y-1 text-xs text-slate-300 light:text-slate-700">
                {measurements.techniques.map((t) => (
                  <li key={t}>• {t}</li>
                ))}
              </ul>
              <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1">
                <span className="font-semibold text-slate-200 light:text-slate-800">
                  Calibration Files:
                </span>
                {measurements.calibrationFiles.map((f) => (
                  <span
                    key={f}
                    className="px-2 py-0.5 rounded bg-slate-950 light:bg-slate-100 border border-slate-800 light:border-slate-200 font-mono text-cyan-300 light:text-sky-700"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-3">
              <div>
                <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700 mb-1.5">
                  Measurement Outputs (Estimated)
                </h5>
                <ul className="space-y-1 text-xs text-slate-300 light:text-slate-700">
                  {measurements.outputs.map((o) => (
                    <li key={o}>• {o}</li>
                  ))}
                </ul>
              </div>
              <div className="pt-2 border-t border-slate-800 light:border-slate-200">
                <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700 mb-1.5">
                  Defect Severity Classification
                </h5>
                <div className="flex flex-wrap gap-2 mb-1.5">
                  {measurements.severityLevels.map((s) => (
                    <span
                      key={s.level}
                      className={`px-2.5 py-0.5 rounded-md border text-xs font-mono font-semibold ${s.badgeClass}`}
                    >
                      {s.level} ({s.color})
                    </span>
                  ))}
                </div>
                <p className="text-xs text-slate-400 light:text-slate-600">
                  {measurements.severityNote}
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-400 light:text-slate-600 flex items-start gap-1.5 pt-1">
            <Info size={13} className="shrink-0 mt-0.5 text-amber-400 light:text-amber-600" />
            <span>{measurements.disclaimer}</span>
          </p>
        </CollapsibleSection>
      )}

      {/* 7. Sensor Fusion */}
      {sensorFusion && (
        <CollapsibleSection title="7. Sensor Fusion" icon={Compass}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {sensorFusion.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {sensorFusion.sensors.map((s) => (
              <TechnologyTooltip
                key={s}
                name={s}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
              />
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {sensorFusion.outputs.map((out) => (
              <div
                key={out}
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 text-slate-200 light:text-slate-800 font-medium"
              >
                {out}
              </div>
            ))}
          </div>
        </CollapsibleSection>
      )}

      {/* 8. GIS Mapping */}
      {gisMapping && (
        <CollapsibleSection title="8. GIS Mapping" icon={MapIcon}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {gisMapping.description}
          </p>
          <BulletList items={gisMapping.features} />
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300 light:text-slate-700">
            <span className="font-semibold">Map Layers:</span>
            {gisMapping.layers.map((l) => (
              <span
                key={l}
                className="px-2 py-0.5 rounded bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 font-mono text-cyan-300 light:text-sky-700"
              >
                {l}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {gisMapping.tech.map((t) => (
              <TechnologyTooltip
                key={t}
                name={t}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
              />
            ))}
          </div>
          <p className="text-xs text-slate-400 light:text-slate-600 flex items-start gap-1.5 pt-1">
            <Info size={13} className="shrink-0 mt-0.5 text-cyan-400 light:text-sky-600" />
            <span>{gisMapping.note}</span>
          </p>
        </CollapsibleSection>
      )}

      {/* 9. Tracking and Deduplication */}
      {trackingAndDeduplication && (
        <CollapsibleSection title="9. Tracking and Deduplication" icon={GitBranch}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {trackingAndDeduplication.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[...trackingAndDeduplication.concepts, ...trackingAndDeduplication.tech].map((t) => (
              <TechnologyTooltip
                key={t}
                name={t}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
              />
            ))}
          </div>
          <BulletList items={trackingAndDeduplication.features} />
        </CollapsibleSection>
      )}

      {/* 10. Video Processing */}
      {videoProcessing && (
        <CollapsibleSection title="10. Video Processing" icon={Video}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {videoProcessing.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {[...videoProcessing.concepts, ...videoProcessing.tech].map((t) => (
              <TechnologyTooltip
                key={t}
                name={t}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
              />
            ))}
          </div>
          <BulletList items={videoProcessing.features} />
        </CollapsibleSection>
      )}

      {/* 11. Analyst Review & Role-Based Views */}
      {analystReview && (
        <CollapsibleSection title="11. Analyst Review" icon={ClipboardCheck}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {analystReview.description}
          </p>
          <BulletList items={analystReview.features} />
          <div className="pt-2 border-t border-slate-800 light:border-slate-200 space-y-2">
            <h5 className="text-xs font-mono font-semibold uppercase text-cyan-400 light:text-sky-700 flex items-center gap-1.5">
              <Shield size={13} />
              <span>Role-Based Application Views</span>
            </h5>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {analystReview.roleViews.map((rv) => (
                <div
                  key={rv.role}
                  className="p-3 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-1.5"
                >
                  <div className="text-xs font-mono font-bold text-white light:text-slate-900">
                    {rv.role}
                  </div>
                  <ul className="space-y-0.5 text-xs text-slate-300 light:text-slate-600">
                    {rv.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400 light:text-slate-600 flex items-start gap-1.5">
              <Info size={13} className="shrink-0 mt-0.5 text-amber-400 light:text-amber-600" />
              <span>{analystReview.roleNote} {analystReview.note}</span>
            </p>
          </div>
        </CollapsibleSection>
      )}

      {/* 12. Analytics Dashboard */}
      {analyticsDashboard && (
        <CollapsibleSection title="12. Analytics Dashboard" icon={BarChart3}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {analyticsDashboard.description}
          </p>
          <BulletList items={analyticsDashboard.capabilities} />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            {analyticsDashboard.units.map((u) => (
              <div
                key={u.label}
                className="p-2.5 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 text-center"
              >
                <div className="font-mono font-bold text-cyan-400 light:text-sky-700">
                  {u.unit}
                </div>
                <div className="text-slate-300 light:text-slate-600 mt-0.5">{u.label}</div>
              </div>
            ))}
          </div>
          <div className="p-2.5 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 font-mono text-xs text-slate-200 light:text-slate-800">
            {analyticsDashboard.formula}
          </div>
        </CollapsibleSection>
      )}

      {/* 13. Automated Reporting */}
      {reporting && (
        <CollapsibleSection title="13. Automated Reporting" icon={FileSpreadsheet}>
          <p className="text-sm text-slate-300 light:text-slate-700 leading-relaxed">
            {reporting.description}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            {reporting.outputs.map((o) => (
              <div
                key={o.name}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200"
              >
                <span className="font-medium text-slate-100 light:text-slate-900">{o.name}</span>
                <span className="font-mono text-cyan-400 light:text-sky-700 shrink-0">
                  {o.format}
                </span>
              </div>
            ))}
          </div>
          <div className="space-y-1.5 pt-1">
            <h5 className="text-xs font-mono font-semibold text-slate-200 light:text-slate-800">
              Road Condition Report — 8 Worksheets
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {reporting.worksheets.map((ws) => (
                <span
                  key={ws}
                  className="px-2.5 py-1 rounded-md bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 text-xs font-mono text-slate-200 light:text-slate-800"
                >
                  {ws}
                </span>
              ))}
            </div>
            <p className="text-xs text-slate-400 light:text-slate-600">{reporting.note}</p>
          </div>
        </CollapsibleSection>
      )}

      {/* 14. Technology Stack */}
      {groupedTech && (
        <CollapsibleSection title="14. Technology Stack">
          <div className="space-y-3">
            {Object.entries(groupedTech).map(([group, items]) => (
              <div key={group} className="space-y-1.5">
                <h5 className="text-xs font-mono font-semibold text-slate-200 light:text-slate-800">
                  {group}
                </h5>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <TechnologyTooltip
                      key={`${group}-${item}`}
                      name={item}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-white text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>
      )}

      {/* 15. System Architecture */}
      {architecture && (
        <CollapsibleSection title="15. System Architecture" icon={Layers}>
          <div className="p-3.5 rounded-lg bg-slate-900 light:bg-white border border-slate-800 light:border-slate-200 space-y-2 text-xs sm:text-sm">
            {Object.entries(architecture).map(([key, value]) => (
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
        </CollapsibleSection>
      )}

      {/* 16. Challenges and Solutions */}
      {challenges?.length > 0 && (
        <CollapsibleSection title="16. Challenges and Solutions">
          <BulletList items={challenges} />
        </CollapsibleSection>
      )}
    </div>
  );
}
