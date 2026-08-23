import React from 'react';
import { Atom, Sparkles } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header id="app-header" className="w-full border-b border-stone-200/80 bg-white/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-stone-900 flex items-center justify-center text-white shadow-xs">
            <Atom className="w-5 h-5 text-cyan-400 animate-[spin_12s_linear_infinite]" />
          </div>
          <div>
            <span className="font-display font-semibold text-stone-900 text-lg tracking-tight block leading-tight">
              React Application
            </span>
            <span className="text-xs text-stone-500 font-sans block">
              TypeScript & Tailwind CSS
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            Live Ready
          </span>
        </div>
      </div>
    </header>
  );
};
