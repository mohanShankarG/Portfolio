import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 light:bg-slate-100 border-t border-slate-800 light:border-slate-200 py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-300 light:text-slate-600 text-center sm:text-left">
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-2.5">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-slate-900 light:bg-white border border-slate-800 light:border-slate-300 text-slate-400 light:text-slate-600 hover:text-white light:hover:text-sky-700 hover:border-cyan-500/40 transition-colors"
            aria-label="GitHub"
          >
            <Github size={17} />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-xl bg-slate-900 light:bg-white border border-slate-800 light:border-slate-300 text-slate-400 light:text-slate-600 hover:text-cyan-400 light:hover:text-sky-700 hover:border-cyan-500/40 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={17} />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-xl bg-slate-900 light:bg-white border border-slate-800 light:border-slate-300 text-slate-400 light:text-slate-600 hover:text-cyan-400 light:hover:text-sky-700 hover:border-cyan-500/40 transition-colors"
            aria-label="Email"
          >
            <Mail size={17} />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 rounded-xl bg-slate-900 light:bg-white border border-slate-800 light:border-slate-300 text-slate-400 light:text-slate-600 hover:text-cyan-400 light:hover:text-sky-700 hover:border-cyan-500/40 transition-colors ml-1"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
}
