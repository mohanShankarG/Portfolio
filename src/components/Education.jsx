import React, { useState } from 'react';
import { GraduationCap, Award, Cpu, Trophy, ChevronDown, ChevronUp } from 'lucide-react';
import { educationData, achievementsData } from '../data/portfolioData';

export default function Education() {
  const [showAdditional, setShowAdditional] = useState(false);

  const iconMap = {
    Award,
    Cpu,
    Trophy,
  };

  const technicalAchievements = achievementsData.filter((a) => a.category !== 'sports');
  const additionalAchievements = achievementsData.filter((a) => a.category === 'sports');

  return (
    <section
      id="education"
      className="py-12 sm:py-16 bg-slate-900/30 light:bg-slate-100/70 border-t border-slate-800 light:border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
            Education &amp; <span className="text-cyan-400 light:text-sky-600">Achievements</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Education */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-base font-bold text-white light:text-slate-900 flex items-center gap-2">
              <GraduationCap size={18} className="text-cyan-400 light:text-sky-600" />
              <span>Education</span>
            </h3>
            <div className="space-y-3">
              {educationData.map((edu, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-950/85 light:bg-white border border-slate-800 light:border-slate-200 space-y-1"
                >
                  <h4 className="text-base font-bold text-white light:text-slate-900">
                    {edu.degree}
                  </h4>
                  <p className="text-sm text-slate-300 light:text-slate-600">
                    {edu.institution}{' '}
                    <span className="text-slate-600 light:text-slate-400">|</span>{' '}
                    <span className="font-mono text-cyan-400 light:text-sky-700">{edu.period}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-base font-bold text-white light:text-slate-900 flex items-center gap-2">
              <Award size={18} className="text-amber-400 light:text-amber-600" />
              <span>Technical Achievements</span>
            </h3>

            <div className="space-y-3">
              {technicalAchievements.map((ach, idx) => {
                const Icon = iconMap[ach.icon] || Award;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-slate-950/85 light:bg-white border border-slate-800 light:border-slate-200 flex items-start gap-3.5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 light:bg-amber-50 border border-amber-500/20 light:border-amber-200 flex items-center justify-center text-amber-400 light:text-amber-600 shrink-0">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white light:text-slate-900">
                        {ach.title}
                      </h4>
                      <p className="text-sm text-slate-300 light:text-slate-600 mt-0.5">
                        {ach.issuer}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Optional Collapsible Additional Achievements (Sports) */}
              {additionalAchievements.length > 0 && (
                <div className="pt-1">
                  <button
                    type="button"
                    aria-expanded={showAdditional}
                    onClick={() => setShowAdditional((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-400 light:text-slate-600 hover:text-cyan-400 light:hover:text-sky-700 transition-colors"
                  >
                    <span>Additional Achievements</span>
                    {showAdditional ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>

                  {showAdditional && (
                    <div className="mt-2.5 space-y-2">
                      {additionalAchievements.map((ach, idx) => (
                        <div
                          key={idx}
                          className="p-4 rounded-xl bg-slate-950/60 light:bg-white border border-slate-800 light:border-slate-200 flex items-start gap-3 text-sm"
                        >
                          <Trophy
                            size={16}
                            className="text-amber-400 light:text-amber-600 shrink-0 mt-0.5"
                          />
                          <div>
                            <div className="font-semibold text-slate-100 light:text-slate-900">
                              {ach.title}
                            </div>
                            <div className="text-xs sm:text-sm text-slate-400 light:text-slate-600">
                              {ach.issuer}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
