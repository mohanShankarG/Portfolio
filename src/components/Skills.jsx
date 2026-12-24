import React, { useState } from 'react';
import { Layout, Server, Database, Eye, Wrench, Cpu, FileSpreadsheet, MonitorCheck, Map } from 'lucide-react';
import { skillsData } from '../data/portfolioData';
import TechnologyTooltip from './TechnologyTooltip';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');

  const categoryIcons = {
    frontend: Layout,
    backend: Server,
    databases: Database,
    aiAndVision: Eye,
    gisAndGeospatial: Map,
    dataProcessingAndAutomation: FileSpreadsheet,
    desktopAndTesting: MonitorCheck,
    cloudAndTools: Wrench,
    embedded: Cpu,
  };

  const categories = Object.keys(skillsData);
  const visibleCategories =
    activeCategory === 'all' ? categories : [activeCategory];

  return (
    <section id="skills" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Technical <span className="text-cyan-400 light:text-sky-600">Skills</span>
          </h2>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            aria-pressed={activeCategory === 'all'}
            className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
              activeCategory === 'all'
                ? 'bg-cyan-500 light:bg-sky-700 text-slate-950 light:text-white'
                : 'bg-slate-900 light:bg-white text-slate-300 light:text-slate-700 border border-slate-700 light:border-slate-300 hover:border-cyan-500/60'
            }`}
          >
            All
          </button>
          {categories.map((catKey) => {
            const cat = skillsData[catKey];
            const Icon = categoryIcons[catKey];
            const isActive = activeCategory === catKey;
            return (
              <button
                type="button"
                key={catKey}
                onClick={() => setActiveCategory(catKey)}
                aria-pressed={isActive}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-cyan-500 light:bg-sky-700 text-slate-950 light:text-white'
                    : 'bg-slate-900 light:bg-white text-slate-300 light:text-slate-700 border border-slate-700 light:border-slate-300 hover:border-cyan-500/60'
                }`}
              >
                <Icon size={16} className="shrink-0" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Category Grid */}
        <div
          className={`grid gap-5 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((catKey) => {
            const cat = skillsData[catKey];
            const Icon = categoryIcons[catKey];
            return (
              <div
                key={catKey}
                className="p-5 sm:p-6 rounded-2xl bg-slate-900/75 light:bg-white border border-slate-800 light:border-slate-200 space-y-4 h-full"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 light:bg-sky-50 border border-cyan-500/20 light:border-sky-200 flex items-center justify-center text-cyan-400 light:text-sky-600 shrink-0">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-bold text-base sm:text-lg text-white light:text-slate-900">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <TechnologyTooltip
                      key={skill}
                      name={skill}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-950/75 light:bg-slate-100 text-slate-100 light:text-slate-800 border border-slate-800 light:border-slate-200"
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
