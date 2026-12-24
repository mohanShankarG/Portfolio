import React from 'react';
import { Calendar, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import { experienceData } from '../data/portfolioData';
import TechnologyTooltip from './TechnologyTooltip';

export default function Experience() {
  return (
    <section id="experience" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Work <span className="text-cyan-400 light:text-sky-600">Experience</span>
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l-2 border-slate-800 light:border-slate-300 ml-3 md:ml-40 space-y-6">
          {experienceData.map((exp, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-9">
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-slate-950 light:bg-white border-2 border-cyan-400 light:border-sky-600" />

              {/* Desktop Date Column */}
              <div className="hidden md:block md:absolute md:-left-44 md:top-5 md:w-36 md:text-right">
                <div className="text-xs font-mono font-semibold text-cyan-400 light:text-sky-700">
                  {exp.period}
                </div>
                <div className="text-xs text-slate-400 light:text-slate-600 mt-1">
                  {exp.type}
                </div>
              </div>

              {/* Role Card */}
              <article className="p-5 sm:p-6 rounded-2xl bg-slate-900/75 light:bg-white border border-slate-800 light:border-slate-200 space-y-4">
                <div className="flex flex-col gap-1.5 pb-3 border-b border-slate-800 light:border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white light:text-slate-900">
                      {exp.role}
                    </h3>
                    <span className="md:hidden inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 light:text-sky-700">
                      <Calendar size={13} />
                      {exp.period} • {exp.type}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span className="inline-flex items-center gap-1.5 text-cyan-400 light:text-sky-700 font-medium">
                      <Building2 size={15} />
                      {exp.company}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-400 light:text-slate-600">
                      <MapPin size={14} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2.5">
                  {exp.highlights.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-300 light:text-slate-700 leading-relaxed"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-cyan-400 light:text-sky-600 shrink-0 mt-1"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Badges */}
                <div className="pt-3 border-t border-slate-800 light:border-slate-200 flex flex-wrap gap-1.5">
                  {exp.tech.map((t) => (
                    <TechnologyTooltip
                      key={t}
                      name={t}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-slate-950/75 light:bg-slate-100 text-slate-200 light:text-slate-800 border border-slate-800 light:border-slate-200"
                    />
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
