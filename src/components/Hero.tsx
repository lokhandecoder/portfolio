import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Github, Linkedin, CheckCircle2, Globe, Sparkles, Terminal, Code2, Layers } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const Hero: React.FC = () => {
  const { data } = usePortfolio();
  const { profile, stats } = data;
  const [activeCodeTab, setActiveCodeTab] = useState<'config' | 'stack' | 'status'>('config');

  const corePills = [
    { label: ".NET 8 / C#", color: "from-purple-500/20 to-indigo-500/20 text-purple-300 border-purple-500/40" },
    { label: "React 19 & Angular 18", color: "from-cyan-500/20 to-blue-500/20 text-cyan-300 border-cyan-500/40" },
    { label: "Microservices & Distributed Systems", color: "from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-500/40" },
    { label: "PostgreSQL & SQL Server", color: "from-amber-500/20 to-orange-500/20 text-amber-300 border-amber-500/40" },
    { label: "GraphQL & High-Performance REST", color: "from-pink-500/20 to-rose-500/20 text-pink-300 border-pink-500/40" },
  ];

  return (
    <section id="about" className="relative pt-32 pb-20 overflow-hidden">
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] bg-gradient-to-tr from-cyan-600/15 via-indigo-600/10 to-purple-600/15 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute top-10 right-10 w-[300px] h-[300px] bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Live Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="flex flex-wrap items-center gap-3"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{profile.badge}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#141828] border border-white/[0.08] text-slate-300 text-xs font-mono">
                <span className="text-cyan-400 font-semibold">{profile.yearsOfExperience}</span>
                <span>Production Experience</span>
              </div>
            </motion.div>

            {/* Main Name & Role Headline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-2.5"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-white tracking-tight leading-[1.08]">
                {profile.name}
              </h1>
              
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-display font-bold bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Software Engineer • .NET & Full-Stack
              </h2>
              
              <p className="text-base sm:text-lg text-slate-300 font-sans leading-relaxed pt-2 max-w-2xl">
                {profile.bio}
              </p>
            </motion.div>

            {/* Technology Highlight Badges */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap gap-2 pt-1"
            >
              {corePills.map((pill, idx) => (
                <span
                  key={idx}
                  className={`text-xs font-mono font-medium px-3 py-1 rounded-lg bg-gradient-to-r ${pill.color} border backdrop-blur-xs`}
                >
                  {pill.label}
                </span>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              <a
                href="#projects"
                id="hero-view-projects-btn"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-slate-950 font-display font-bold text-sm hover:from-cyan-400 hover:to-indigo-500 transition-all shadow-lg shadow-cyan-500/20 active:scale-95 cursor-pointer"
              >
                <span>Explore Projects & Live Demos</span>
                <ArrowUpRight className="w-4 h-4 text-slate-950" />
              </a>

              <a
                href="#services"
                id="hero-freelance-services-btn"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#121522] text-slate-200 hover:text-white border border-white/10 hover:border-white/20 font-display font-semibold text-sm transition-all shadow-sm active:scale-95"
              >
                <Globe className="w-4 h-4 text-cyan-400" />
                <span>Freelance Services</span>
              </a>

              <div className="flex items-center gap-2 pl-2">
                <a
                  href={data.socialLinks.find(s => s.platform.toLowerCase() === 'github')?.url || 'https://github.com/lokhandecoder'}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#121522] border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={data.socialLinks.find(s => s.platform.toLowerCase() === 'linkedin')?.url || 'https://www.linkedin.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl bg-[#121522] border border-white/10 text-slate-300 hover:text-white hover:border-white/20 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Interactive Code Terminal Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-2xl bg-[#0e111a] border border-white/10 shadow-2xl shadow-black/80 overflow-hidden group">
              {/* Terminal Window Header & Tabs */}
              <div className="bg-[#141824] px-4 py-3 border-b border-white/[0.07] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  
                  {/* Tab switchers */}
                  <div className="flex items-center gap-1 ml-3 bg-[#0a0c13] p-1 rounded-lg border border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => setActiveCodeTab('config')}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors ${
                        activeCodeTab === 'config' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      profile.json
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveCodeTab('stack')}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors ${
                        activeCodeTab === 'stack' ? 'bg-cyan-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      stack.cs
                    </button>
                  </div>
                </div>

                <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40">
                  LIVE JSON
                </span>
              </div>

              {/* Terminal Body with Dynamic Tabs */}
              <div className="p-5 font-mono text-xs text-slate-300 space-y-1.5 overflow-x-auto leading-relaxed bg-[#0a0c13] min-h-[260px]">
                {activeCodeTab === 'config' && (
                  <>
                    <p className="text-slate-500">// Real-time dynamic developer config</p>
                    <p>
                      <span className="text-purple-400">const</span>{' '}
                      <span className="text-cyan-300">engineerProfile</span> = &#123;
                    </p>
                    <p className="pl-4">
                      <span className="text-indigo-300">name</span>:{' '}
                      <span className="text-emerald-300">"{profile.name}"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-indigo-300">role</span>:{' '}
                      <span className="text-amber-300">"Senior Full-Stack Engineer"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-indigo-300">experience</span>:{' '}
                      <span className="text-amber-300">"{profile.yearsOfExperience}"</span>,
                    </p>
                    <p className="pl-4">
                      <span className="text-indigo-300">primarySpecialties</span>: [
                    </p>
                    <p className="pl-8 text-emerald-300">
                      ".NET Microservices", "React 19", "Angular 18",
                    </p>
                    <p className="pl-8 text-emerald-300">
                      "PostgreSQL / SQL", "GraphQL", "GitHub Pages"
                    </p>
                    <p className="pl-4">],</p>
                    <p className="pl-4">
                      <span className="text-indigo-300">freelance</span>: &#123;
                    </p>
                    <p className="pl-8">
                      <span className="text-indigo-300">acceptingClients</span>:{' '}
                      <span className="text-cyan-400">true</span>,
                    </p>
                    <p className="pl-8">
                      <span className="text-indigo-300">turnaroundSpeed</span>:{' '}
                      <span className="text-emerald-300">"Fast & High-Performance"</span>
                    </p>
                    <p className="pl-4">&#125;,</p>
                    <p className="pl-4">
                      <span className="text-indigo-300">architectureStyle</span>:{' '}
                      <span className="text-emerald-300">"Event-Driven & Clean Arch"</span>
                    </p>
                    <p>&#125;;</p>
                  </>
                )}

                {activeCodeTab === 'stack' && (
                  <>
                    <p className="text-slate-500">// Enterprise .NET 8 Microservice Pipeline</p>
                    <p>
                      <span className="text-purple-400">public class</span>{' '}
                      <span className="text-cyan-300">MicroservicePipeline</span>
                    </p>
                    <p>&#123;</p>
                    <p className="pl-4 text-slate-400">
                      <span className="text-purple-400">private readonly</span> <span className="text-indigo-300">IPostgreSqlRepository</span> _db;
                    </p>
                    <p className="pl-4 text-slate-400">
                      <span className="text-purple-400">private readonly</span> <span className="text-indigo-300">IEventBus</span> _bus;
                    </p>
                    <p className="pl-4 mt-2">
                      <span className="text-purple-400">public async</span> Task&lt;<span className="text-cyan-300">ServiceResult</span>&gt; ExecuteAsync()
                    </p>
                    <p className="pl-4">&#123;</p>
                    <p className="pl-8 text-emerald-300">// High throughput &lt; 50ms</p>
                    <p className="pl-8 text-slate-200">
                      <span className="text-purple-400">await</span> _bus.PublishAsync(<span className="text-amber-300">new DistributedEvent()</span>);
                    </p>
                    <p className="pl-8 text-slate-200">
                      <span className="text-purple-400">return</span> ServiceResult.Success();
                    </p>
                    <p className="pl-4">&#125;</p>
                    <p>&#125;</p>
                  </>
                )}

                <div className="pt-3 mt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px]">
                  <div className="flex items-center gap-1.5 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Compiled 0 errors • Ready for production</span>
                  </div>
                  <span className="text-slate-500 font-mono">v2026.1</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[#0f121d]/70 border border-white/[0.07] backdrop-blur-sm relative overflow-hidden group hover:border-cyan-500/40 transition-colors"
            >
              <div className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider mt-1 font-mono">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-400 mt-1 leading-snug">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
