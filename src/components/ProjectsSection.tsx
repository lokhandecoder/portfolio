import React, { useState } from 'react';
import { ExternalLink, Github, Globe, Sparkles, ArrowUpRight, FolderGit2, Plus, Sliders } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectItem } from '../types/portfolio';

export const ProjectsSection: React.FC = () => {
  const { data } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [filterGitHubPagesOnly, setFilterGitHubPagesOnly] = useState<boolean>(false);

  const projects: ProjectItem[] = data.projects || [];

  // Derive unique categories from projects list, always including All, Backend, Frontend
  const baseCategories = ['All', 'Backend', 'Frontend'];
  const projectCategories = Array.from(new Set(projects.map((p) => p.category).filter(Boolean)));
  const categories = Array.from(new Set([...baseCategories, ...projectCategories]));

  const filteredProjects = projects.filter((proj) => {
    const matchesCategory =
      selectedCategory === 'All' ||
      proj.category?.toLowerCase() === selectedCategory.toLowerCase() ||
      proj.category?.toLowerCase().includes(selectedCategory.toLowerCase());
    const matchesGitHubPages = filterGitHubPagesOnly ? !!proj.isGitHubPages : true;
    return matchesCategory && matchesGitHubPages;
  });

  return (
    <section id="projects" className="py-20 border-t border-white/[0.06] relative">
      {/* Background glow accent */}
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[300px] bg-cyan-600/10 blur-[130px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-purple-400 bg-purple-950/60 px-3 py-1 rounded-full border border-purple-800/40 mb-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>Interactive Portfolio Showcase</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
              Featured Projects & GitHub Pages Apps
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-1 max-w-2xl">
              Clicking any project card immediately opens the live demo or GitHub Pages deployment in a new tab. All data is dynamically loaded from the portfolio JSON.
            </p>
          </div>

          {/* Action filters */}
          <div className="flex flex-wrap items-center gap-3">
            {/* GitHub Pages toggle filter */}
            <button
              id="filter-gh-pages-btn"
              type="button"
              onClick={() => setFilterGitHubPagesOnly(!filterGitHubPagesOnly)}
              className={`inline-flex items-center gap-2 text-xs font-mono font-semibold px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
                filterGitHubPagesOnly
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-xs'
                  : 'bg-[#10131e] text-slate-400 border-white/[0.08] hover:text-white'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>GitHub Pages Only</span>
              {filterGitHubPagesOnly && <span className="text-[10px] bg-emerald-400 text-slate-950 px-1 rounded font-bold">ON</span>}
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-8 border-b border-white/[0.06]">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-white text-slate-950 font-bold shadow-md shadow-white/5'
                  : 'text-slate-400 hover:text-white bg-[#10131e] border border-white/[0.04]'
              }`}
            >
              {cat}
            </button>
          ))}
          <span className="text-xs text-slate-500 ml-auto hidden sm:block font-mono">
            Showing {filteredProjects.length} of {projects.length} apps
          </span>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group relative rounded-2xl bg-[#0d101a] border border-white/[0.08] hover:border-cyan-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10 flex flex-col justify-between overflow-hidden"
            >
              {/* Card Top */}
              <div className="p-6">
                
                {/* Status Badges */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-[#161a29] text-cyan-300 border border-cyan-500/30">
                      {project.category}
                    </span>
                    {project.isGitHubPages && (
                      <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-800/50 flex items-center gap-1">
                        <Globe className="w-3 h-3" />
                        <span>GH Pages</span>
                      </span>
                    )}
                  </div>
                  {project.year && (
                    <span className="text-[11px] font-mono text-slate-500">
                      {project.year}
                    </span>
                  )}
                </div>

                {/* Project Title & Tagline */}
                <h3 className="text-lg font-display font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors flex items-center justify-between gap-2">
                  <span>{project.title}</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </h3>

                <p className="text-xs font-mono text-cyan-400/90 mt-1">
                  {project.tagline}
                </p>

                <p className="text-slate-300 text-xs sm:text-sm mt-3 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Metrics Callout */}
                {project.metrics && (
                  <div className="mt-4 py-1.5 px-3 rounded-lg bg-[#141826] border border-white/[0.04] text-[11px] font-mono text-slate-300 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{project.metrics}</span>
                  </div>
                )}
              </div>

              {/* Card Bottom */}
              <div className="p-6 pt-0 space-y-4">
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#131622] text-slate-400 border border-white/[0.05]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Direct Action Links */}
                <div className="pt-4 border-t border-white/[0.06] flex items-center gap-2">
                  {project.liveUrl && !project.liveUrl.includes('github.com') ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-semibold py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 hover:from-cyan-400 hover:to-indigo-500 transition-all active:scale-95 shadow-sm font-display"
                    >
                      <span>Launch Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <a
                      href={project.repoUrl || project.liveUrl || 'https://github.com/lokhandecoder'}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-semibold py-2.5 px-3 rounded-xl bg-[#141826] hover:bg-[#1a2033] text-white border border-white/10 hover:border-cyan-500/40 transition-all active:scale-95 shadow-sm font-mono"
                    >
                      <Github className="w-4 h-4 text-cyan-400" />
                      <span>View GitHub Repository</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                    </a>
                  )}

                  {project.repoUrl && project.liveUrl && !project.liveUrl.includes('github.com') && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-xl bg-[#141826] border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                      title="View Source on GitHub"
                      aria-label="View Source on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-[#0d101a] rounded-2xl border border-white/[0.06] mt-4">
            <FolderGit2 className="w-10 h-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-300 font-medium">No projects match the selected filters.</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setFilterGitHubPagesOnly(false);
              }}
              className="mt-3 text-xs text-cyan-400 hover:underline font-mono"
            >
              Reset filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
