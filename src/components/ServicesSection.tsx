import React from 'react';
import { Globe, Code2, Server, Database, Check, ArrowRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export const ServicesSection: React.FC = () => {
  const { data } = usePortfolio();
  const services = data.services || [];

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'globe':
        return <Globe className="w-5 h-5 text-cyan-400" />;
      case 'server':
        return <Server className="w-5 h-5 text-purple-400" />;
      case 'database':
        return <Database className="w-5 h-5 text-emerald-400" />;
      default:
        return <Code2 className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="services" className="py-20 border-t border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-800/40 mb-2">
            <Globe className="w-3.5 h-3.5" />
            <span>Freelance & Client Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            How I Help Clients & Startups Build Websites
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2 leading-relaxed">
            Whether you need a brand-new website published on GitHub Pages/Cloud, an enterprise .NET microservices backend, or a snappy React/Angular web portal, I provide end-to-end craftsmanship.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service) => (
            <div
              key={service.id}
              className="p-6 sm:p-8 rounded-2xl bg-[#0d101a] border border-white/[0.08] hover:border-cyan-500/30 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="p-3 rounded-xl bg-[#141826] border border-white/10 group-hover:border-cyan-500/40 transition-colors">
                    {getServiceIcon(service.icon)}
                  </div>
                  <span className="text-[11px] font-mono text-cyan-400/80 bg-cyan-950/40 px-2.5 py-1 rounded-lg border border-cyan-800/40">
                    Bespoke Delivery
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-xs font-mono text-slate-400 mt-1">
                  {service.subtitle}
                </p>

                <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                  {service.description}
                </p>

                {/* Deliverables */}
                <div className="mt-5 space-y-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 block">
                    Key Deliverables:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {service.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/[0.06]">
                <a
                  href={`mailto:${data.profile.contactEmail}?subject=Inquiry: ${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 group-hover:translate-x-1 transition-all"
                >
                  <span>Request a proposal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
