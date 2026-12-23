import React, { useEffect } from 'react';
import { X, Download, Printer, FileText } from 'lucide-react';
import {
  personalInfo,
  professionalSummary,
  experienceData,
  projectsData,
  educationData,
  achievementsData,
  skillsData,
} from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-slate-900 light:bg-white border border-slate-700 light:border-slate-300 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-slate-800 light:border-slate-200 bg-slate-950/90 light:bg-slate-50">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/15 light:bg-sky-100 text-cyan-400 light:text-sky-700 flex items-center justify-center shrink-0">
              <FileText size={17} />
            </div>
            <div className="min-w-0">
              <h3
                id="resume-modal-title"
                className="font-bold text-white light:text-slate-900 text-sm sm:text-base truncate"
              >
                Resume – {personalInfo.name}
              </h3>
              <p className="text-xs text-slate-400 light:text-slate-600 truncate">
                {personalInfo.title}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={personalInfo.resumePdfUrl}
              download="Mohan_Shankar_Resume.pdf"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 transition-all"
            >
              <Download size={14} />
              <span>Download PDF</span>
            </a>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-slate-200 light:text-slate-800 bg-slate-800 light:bg-slate-200 hover:bg-slate-700 light:hover:bg-slate-300 transition-colors"
            >
              <Printer size={14} />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 light:bg-slate-200 text-slate-300 light:text-slate-700 hover:text-white light:hover:text-slate-900 transition-colors"
              aria-label="Close resume modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Resume Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 bg-slate-950 light:bg-white text-slate-200 light:text-slate-800 space-y-6">
          {/* Header */}
          <div className="border-b border-slate-800 light:border-slate-200 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white light:text-slate-900">
                {personalInfo.name}
              </h1>
              <p className="text-sm font-semibold text-cyan-400 light:text-sky-700 mt-0.5">
                {personalInfo.title}
              </p>
            </div>
            <div className="text-xs text-slate-400 light:text-slate-600 space-y-0.5 font-mono sm:text-right">
              <div>{personalInfo.location}</div>
              <div>{personalInfo.phone}</div>
              <div className="text-cyan-300 light:text-sky-700">{personalInfo.email}</div>
              <div>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 underline mr-2"
                >
                  LinkedIn
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 underline"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 light:text-sky-700 border-b border-slate-800 light:border-slate-200 pb-1">
              Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 light:text-slate-700 leading-relaxed">
              {professionalSummary}
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 light:text-sky-700 border-b border-slate-800 light:border-slate-200 pb-1">
              Work Experience
            </h2>
            <div className="space-y-5">
              {experienceData.map((exp, idx) => (
                <div key={idx} className="space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs sm:text-sm">
                    <div>
                      <span className="font-bold text-white light:text-slate-900">{exp.role}</span>
                      <span className="text-slate-400 light:text-slate-600"> – {exp.company}</span>
                    </div>
                    <span className="font-mono text-cyan-400 light:text-sky-700 text-xs">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="space-y-1 pl-3 border-l-2 border-slate-800 light:border-slate-200 text-xs text-slate-300 light:text-slate-700 leading-relaxed">
                    {exp.highlights.map((h, hIdx) => (
                      <li key={hIdx}>• {h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 light:text-sky-700 border-b border-slate-800 light:border-slate-200 pb-1">
              Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {projectsData.map((proj) => (
                <div
                  key={proj.id}
                  className="p-3.5 rounded-xl bg-slate-900/60 light:bg-slate-50 border border-slate-800 light:border-slate-200 space-y-1.5 text-xs"
                >
                  <div className="font-bold text-white light:text-slate-900">{proj.title}</div>
                  <p className="text-slate-300 light:text-slate-600 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 light:text-sky-700 border-b border-slate-800 light:border-slate-200 pb-1">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300 light:text-slate-700">
              {Object.values(skillsData).map((cat) => (
                <div key={cat.title}>
                  <strong className="text-white light:text-slate-900">{cat.title}:</strong>{' '}
                  {cat.skills.join(', ')}
                </div>
              ))}
            </div>
          </div>

          {/* Education & Achievements */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 light:text-sky-700 border-b border-slate-800 light:border-slate-200 pb-1">
                Education
              </h2>
              {educationData.map((edu, idx) => (
                <div key={idx} className="text-xs space-y-0.5">
                  <div className="font-bold text-white light:text-slate-900">{edu.degree}</div>
                  <div className="text-slate-400 light:text-slate-600">
                    {edu.institution} | {edu.period}
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400 light:text-sky-700 border-b border-slate-800 light:border-slate-200 pb-1">
                Achievements
              </h2>
              <ul className="text-xs space-y-1 text-slate-300 light:text-slate-700">
                {achievementsData.map((ach, idx) => (
                  <li key={idx}>
                    • <strong className="text-white light:text-slate-900">{ach.title}</strong> –{' '}
                    {ach.issuer}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
