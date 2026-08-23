import React from 'react';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ExperienceSection: React.FC = () => {
  const { data } = usePortfolio();
  const experiences = data.experience || [];

  return (
    <section id="experience" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-indigo-400 bg-indigo-950/60 px-3 py-1 rounded-full border border-indigo-800/40 mb-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>4+ Years Track Record</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Work Experience & Background
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Demonstrated history delivering scalable systems in enterprise organizations and delivering freelance websites with high client ratings.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl bg-[#0d101a] border border-white/[0.08] hover:border-white/[0.14] transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                <div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                    {exp.role}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 text-xs sm:text-sm text-cyan-400 font-medium">
                    <Building2 className="w-3.5 h-3.5" />
                    <span>{exp.company}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400">{exp.type}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-[#141826] px-3 py-1.5 rounded-lg self-start sm:self-auto border border-white/[0.04]">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <p className="text-sm text-slate-300 mt-4 leading-relaxed">
                {exp.description}
              </p>

              {/* Highlights */}
              <div className="mt-4 space-y-2">
                {exp.highlights.map((hl, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              {/* Tech Tags */}
              <div className="mt-6 pt-4 border-t border-white/[0.04] flex flex-wrap gap-1.5">
                {exp.technologies.map((tech, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-[#141826] text-slate-300 border border-white/[0.05]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
