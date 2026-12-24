import React, { useState } from 'react';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Building2,
} from 'lucide-react';
import { personalInfo, projectsData } from '../data/portfolioData';

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const hasProfilePhoto = Boolean(personalInfo.profileImage) && !imgFailed;

  const dynamicStats = personalInfo.stats.map((stat) =>
    stat.label === 'Projects' ? { ...stat, value: String(projectsData.length) } : stat
  );

  return (
    <section
      id="home"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden bg-grid-pattern"
    >
      {/* Subtle background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] bg-cyan-500/[0.08] light:bg-sky-400/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Primary Introduction & Actions */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs sm:text-sm font-medium text-emerald-400 light:text-emerald-700 light:bg-emerald-50 light:border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 light:bg-emerald-600" />
              <span>{personalInfo.availability}</span>
            </div>

            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-white light:text-slate-900 leading-[1.12]">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 light:from-sky-600 light:to-blue-700">
                  {personalInfo.name}
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-semibold text-cyan-300 light:text-sky-700">
                {personalInfo.title}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 light:text-slate-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {personalInfo.intro}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-cyan-600 hover:bg-cyan-500 light:bg-sky-700 light:hover:bg-sky-600 transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight size={16} />
              </a>

              <a
                href={personalInfo.resumePdfUrl}
                download="Mohan_Shankar_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-200 light:text-slate-800 bg-slate-900/80 light:bg-white hover:bg-slate-800 light:hover:bg-slate-100 border border-slate-700 light:border-slate-300 transition-colors"
              >
                <Download size={16} className="text-cyan-400 light:text-sky-600" />
                <span>Download Resume</span>
              </a>

              <div className="flex items-center gap-2">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-slate-700 light:border-slate-300 bg-slate-900/70 light:bg-white text-slate-300 light:text-slate-700 hover:text-white light:hover:text-sky-700 hover:border-cyan-500/50 transition-colors"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <Github size={18} />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-slate-700 light:border-slate-300 bg-slate-900/70 light:bg-white text-slate-300 light:text-slate-700 hover:text-cyan-400 light:hover:text-sky-700 hover:border-cyan-500/50 transition-colors"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Snapshot Card (non-duplicative details) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-slate-900/90 light:bg-white border border-slate-800 light:border-slate-200 p-6 sm:p-7 space-y-5 shadow-sm">
              {/* Avatar or Genuine Local Photo */}
              <div className="flex items-center gap-4 pb-4 border-b border-slate-800 light:border-slate-200">
                {hasProfilePhoto ? (
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.name}
                    onError={() => setImgFailed(true)}
                    className="w-16 h-16 rounded-2xl object-cover border border-slate-700 light:border-slate-200 shrink-0"
                  />
                ) : (
                  <div
                    className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 p-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    <div className="w-full h-full bg-slate-950 light:bg-slate-50 rounded-[14px] flex items-center justify-center font-bold text-xl text-cyan-300 light:text-sky-700">
                      MS
                    </div>
                  </div>
                )}
                <div className="space-y-1.5 min-w-0 text-sm text-slate-300 light:text-slate-700">
                  <div className="flex items-center gap-2">
                    <Building2 size={15} className="text-cyan-400 light:text-sky-600 shrink-0" />
                    <span className="truncate font-medium text-slate-100 light:text-slate-900">
                      {personalInfo.currentCompany}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={15} className="text-cyan-400 light:text-sky-600 shrink-0" />
                    <span>{personalInfo.location}</span>
                  </div>
                </div>
              </div>

              {/* Focus Areas */}
              <div className="space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-slate-400 light:text-slate-600">
                  Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.specializations.map((spec) => (
                    <span
                      key={spec}
                      className="px-3 py-1 rounded-lg text-xs sm:text-sm font-medium bg-slate-950/70 light:bg-slate-100 text-slate-200 light:text-slate-800 border border-slate-800 light:border-slate-200"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3 Verified Stats */}
              <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-slate-800 light:border-slate-200 text-center">
                {dynamicStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-2.5 rounded-xl bg-slate-950/60 light:bg-slate-50 border border-slate-800/70 light:border-slate-200"
                  >
                    <div className="text-xl font-bold text-cyan-400 light:text-sky-700 font-mono">
                      {stat.value}
                    </div>
                    <div className="text-xs text-slate-300 light:text-slate-600 mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
