import React from 'react';
import { Code2, Eye, Zap, Cpu } from 'lucide-react';
import { aboutContent } from '../data/portfolioData';

export default function About() {
  const iconMap = {
    Code2: {
      Icon: Code2,
      color: 'text-cyan-400 light:text-sky-600',
      bg: 'bg-cyan-500/10 border-cyan-500/20 light:bg-sky-50 light:border-sky-200',
    },
    Eye: {
      Icon: Eye,
      color: 'text-emerald-400 light:text-emerald-600',
      bg: 'bg-emerald-500/10 border-emerald-500/20 light:bg-emerald-50 light:border-emerald-200',
    },
    Zap: {
      Icon: Zap,
      color: 'text-amber-400 light:text-amber-600',
      bg: 'bg-amber-500/10 border-amber-500/20 light:bg-amber-50 light:border-amber-200',
    },
    Cpu: {
      Icon: Cpu,
      color: 'text-blue-400 light:text-blue-600',
      bg: 'bg-blue-500/10 border-blue-500/20 light:bg-blue-50 light:border-blue-200',
    },
  };

  return (
    <section
      id="about"
      className="py-12 sm:py-16 bg-slate-900/40 light:bg-white border-t border-b border-slate-800 light:border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Narrative */}
          <div className="lg:col-span-5 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white light:text-slate-900 tracking-tight">
              About <span className="text-cyan-400 light:text-sky-600">Me</span>
            </h2>
            <div className="space-y-3.5 text-sm sm:text-base text-slate-300 light:text-slate-700 leading-relaxed">
              {aboutContent.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </div>

          {/* 4 Specialization Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {aboutContent.specializations.map((item) => {
              const { Icon, color, bg } = iconMap[item.icon] || iconMap.Code2;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-2xl bg-slate-950/70 light:bg-slate-50 border border-slate-800 light:border-slate-200 space-y-2.5"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${bg}`}>
                    <Icon className={color} size={18} />
                  </div>
                  <h3 className="text-base font-bold text-white light:text-slate-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 light:text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
