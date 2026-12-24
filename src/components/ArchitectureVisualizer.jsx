import React, { useState } from 'react';
import {
  ShieldCheck,
  Eye,
  ShoppingBag,
  Activity,
  Briefcase,
  Radio,
  Bot,
  Layers,
  Info,
  Route,
} from 'lucide-react';
import { systemPipelines } from '../data/portfolioData';
import TechnologyTooltip from './TechnologyTooltip';

export default function ArchitectureVisualizer() {
  const [activePipelineId, setActivePipelineId] = useState(systemPipelines[0].id);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const activePipeline =
    systemPipelines.find((p) => p.id === activePipelineId) || systemPipelines[0];

  const getPipelineIcon = (id) => {
    switch (id) {
      case 'gujmarg-flow':
        return <ShieldCheck size={16} />;
      case 'road-condition-flow':
        return <Route size={16} />;
      case 'vision-flow':
        return <Eye size={16} />;
      case 'nirupaa-flow':
        return <ShoppingBag size={16} />;
      case 'tracking-flow':
        return <Activity size={16} />;
      case 'crm-flow':
        return <Briefcase size={16} />;
      case 'embedded-flow':
        return <Radio size={16} />;
      case 'auto-robo-flow':
        return <Bot size={16} />;
      default:
        return <Layers size={16} />;
    }
  };

  return (
    <section
      id="architecture"
      className="py-12 sm:py-16 bg-slate-950/60 light:bg-white border-t border-b border-slate-800 light:border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            System <span className="text-cyan-400 light:text-sky-600">Architecture</span>
          </h2>
        </div>

        {/* Horizontally scrollable tabs on mobile, balanced 4×2 grid on tablet/desktop */}
        <div
          role="tablist"
          aria-label="System architecture workflows"
          className="flex flex-nowrap md:grid md:grid-cols-4 overflow-x-auto md:overflow-visible no-scrollbar snap-x gap-2.5 mb-6 pb-1 max-w-5xl mx-auto"
        >
          {systemPipelines.map((pipe) => {
            const isActive = activePipelineId === pipe.id;
            return (
              <button
                type="button"
                role="tab"
                aria-selected={isActive}
                key={pipe.id}
                onClick={() => {
                  setActivePipelineId(pipe.id);
                  setActiveStepIndex(0);
                }}
                className={`snap-start shrink-0 md:shrink inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-cyan-500 light:bg-sky-700 text-slate-950 light:text-white ring-2 ring-cyan-400/50 light:ring-sky-500/40'
                    : 'bg-slate-900 light:bg-slate-100 text-slate-300 light:text-slate-700 border border-slate-700 light:border-slate-300 hover:border-cyan-500/60'
                }`}
              >
                {getPipelineIcon(pipe.id)}
                <span>{pipe.tabLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Visualizer Card */}
        <div className="rounded-2xl bg-slate-900/75 light:bg-slate-50 border border-slate-800 light:border-slate-200 p-5 sm:p-7 space-y-5">
          <h3 className="text-lg sm:text-xl font-bold text-white light:text-slate-900 flex items-center gap-2">
            <span className="text-cyan-400 light:text-sky-600 shrink-0">
              {getPipelineIcon(activePipeline.id)}
            </span>
            <span>{activePipeline.title}</span>
          </h3>

          {/* Step Selector Grid (horizontally scrollable for 6+ steps on mobile, balanced rows on desktop) */}
          <div
            className={
              activePipeline.steps.length > 5
                ? `flex flex-nowrap sm:grid sm:grid-cols-2 md:grid-cols-3 ${
                    activePipeline.steps.length === 12 ? 'lg:grid-cols-6' : 'lg:grid-cols-5'
                  } overflow-x-auto sm:overflow-visible no-scrollbar snap-x gap-3 pb-1 sm:pb-0`
                : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3'
            }
          >
            {activePipeline.steps.map((st, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <button
                  type="button"
                  key={st.step}
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => setActiveStepIndex(idx)}
                  className={`${
                    activePipeline.steps.length > 5 ? 'shrink-0 w-[180px] sm:w-auto snap-start' : ''
                  } p-4 rounded-xl border text-left transition-colors duration-200 ${
                    isActive
                      ? 'bg-cyan-950/60 light:bg-sky-50 border-cyan-400 light:border-sky-600'
                      : 'bg-slate-950/60 light:bg-white border-slate-800 light:border-slate-200 hover:border-slate-600 light:hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-cyan-500 light:bg-sky-700 text-slate-950 light:text-white'
                          : 'bg-slate-800 light:bg-slate-200 text-slate-200 light:text-slate-700'
                      }`}
                    >
                      {st.step}
                    </span>
                  </div>
                  <div
                    className={`text-sm font-semibold leading-snug ${
                      isActive
                        ? 'text-white light:text-slate-900'
                        : 'text-slate-200 light:text-slate-700'
                    }`}
                  >
                    {st.title}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Stage Details */}
          <div className="p-5 sm:p-6 rounded-xl bg-slate-950 light:bg-white border border-slate-800 light:border-slate-200 space-y-4 transition-colors duration-200">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-lg bg-cyan-500/15 light:bg-sky-50 text-cyan-300 light:text-sky-700 font-semibold border border-cyan-500/25 light:border-sky-200">
                Step {activePipeline.steps[activeStepIndex].step} of {activePipeline.steps.length}
              </span>
              <h4 className="text-base sm:text-lg font-bold text-white light:text-slate-900">
                {activePipeline.steps[activeStepIndex].title}
              </h4>
            </div>

            <p className="text-sm sm:text-base text-slate-200 light:text-slate-700 leading-relaxed max-w-3xl">
              {activePipeline.steps[activeStepIndex].desc}
            </p>

            {activePipeline.steps[activeStepIndex].tech?.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activePipeline.steps[activeStepIndex].tech.map((t) => (
                  <TechnologyTooltip
                    key={t}
                    name={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-900 light:bg-slate-100 text-cyan-300 light:text-sky-700 border border-slate-800 light:border-slate-200"
                  />
                ))}
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800 light:border-slate-200 text-xs sm:text-sm text-slate-400 light:text-slate-600">
              <div className="flex items-center gap-1.5">
                <Info size={15} className="text-cyan-400 light:text-sky-600 shrink-0" />
                <span>Illustrative workflow diagram</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={activeStepIndex === 0}
                  onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-1.5 rounded-xl bg-slate-800 light:bg-slate-200 hover:bg-slate-700 light:hover:bg-slate-300 text-slate-100 light:text-slate-800 disabled:opacity-40 disabled:pointer-events-none transition-colors font-medium text-sm"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={activeStepIndex === activePipeline.steps.length - 1}
                  onClick={() =>
                    setActiveStepIndex((prev) =>
                      Math.min(activePipeline.steps.length - 1, prev + 1)
                    )
                  }
                  className="px-4 py-1.5 rounded-xl bg-cyan-600 light:bg-sky-700 hover:bg-cyan-500 light:hover:bg-sky-600 text-white font-medium text-sm disabled:opacity-40 disabled:pointer-events-none transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
