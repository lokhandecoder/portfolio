import React, { useState } from 'react';
import { Database, Server, Layout, Cpu, Sparkles } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const TechStackSection: React.FC = () => {
  const { data } = usePortfolio();
  const [activeTab, setActiveTab] = useState<string>('all');

  const categories = data.skills || [];

  const getCategoryIcon = (categoryName: string) => {
    const lower = categoryName.toLowerCase();
    if (lower.includes('backend') || lower.includes('microservice')) {
      return <Server className="w-4 h-4 text-purple-400" />;
    }
    if (lower.includes('frontend')) {
      return <Layout className="w-4 h-4 text-cyan-400" />;
    }
    if (lower.includes('database') || lower.includes('cloud')) {
      return <Database className="w-4 h-4 text-emerald-400" />;
    }
    return <Cpu className="w-4 h-4 text-indigo-400" />;
  };

  return (
    <section id="skills" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-800/40 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>4+ Years Production Mastery</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Tech Stack & Engineering Skills
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1 max-w-2xl">
              Specialized in enterprise .NET backend ecosystems, high-performance PostgreSQL/SQL data layers, and modular React/Angular frontend web apps.
            </p>
          </div>

          {/* Quick Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 bg-[#10131e] p-1.5 rounded-xl border border-white/[0.08] self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeTab === 'all'
                  ? 'bg-cyan-500 text-slate-950 font-semibold shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              All Technologies
            </button>
            {categories.map((cat, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveTab(cat.category)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === cat.category
                    ? 'bg-cyan-500 text-slate-950 font-semibold shadow-xs'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        {/* Skill Category Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {categories
            .filter((cat) => activeTab === 'all' || activeTab === cat.category)
            .map((cat, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#0d101a] border border-white/[0.08] p-6 hover:border-white/[0.16] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2.5 pb-4 border-b border-white/[0.06] mb-5">
                    <div className="p-2 rounded-xl bg-[#151928] border border-white/10">
                      {getCategoryIcon(cat.category)}
                    </div>
                    <h3 className="font-display font-bold text-white text-lg tracking-tight">
                      {cat.category}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className={`p-3 rounded-xl border transition-all ${
                          skill.highlight
                            ? 'bg-gradient-to-r from-[#14192b] to-[#121626] border-cyan-500/30'
                            : 'bg-[#10131e] border-white/[0.04] hover:border-white/[0.1]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-slate-200">
                              {skill.name}
                            </span>
                            {skill.highlight && (
                              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-cyan-950 text-cyan-300 border border-cyan-800/60">
                                Core
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] font-mono text-slate-400">
                            {skill.level}
                          </span>
                        </div>

                        {/* Experience meter */}
                        <div className="w-full bg-[#1b2033] h-1.5 rounded-full mt-2 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              skill.highlight
                                ? 'bg-gradient-to-r from-cyan-400 to-indigo-500'
                                : 'bg-slate-500'
                            }`}
                            style={{
                              width:
                                skill.level === 'Expert'
                                  ? '95%'
                                  : skill.level === 'Advanced'
                                  ? '85%'
                                  : '75%',
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between text-[11px] text-slate-500 font-mono">
                  <span>{cat.skills.length} core proficiencies</span>
                  <span className="text-cyan-400/80">4+ YOE verified</span>
                </div>
              </div>
            ))}
        </div>

      </div>
    </section>
  );
};
