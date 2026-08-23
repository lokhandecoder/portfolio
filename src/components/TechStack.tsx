import React from 'react';
import { Layers, ShieldCheck, Palette, Cpu, Sparkles } from 'lucide-react';

interface TechItem {
  id: string;
  name: string;
  version: string;
  description: string;
  icon: React.ReactNode;
}

const TECH_ITEMS: TechItem[] = [
  {
    id: 'tech-react',
    name: 'React 19',
    version: '^19.0.0',
    description: 'Component-driven UI architecture with modern hooks & concurrent rendering.',
    icon: <Cpu className="w-5 h-5 text-cyan-600" />,
  },
  {
    id: 'tech-typescript',
    name: 'TypeScript',
    version: '~5.8.0',
    description: 'Static type checking and enhanced developer experience.',
    icon: <ShieldCheck className="w-5 h-5 text-blue-600" />,
  },
  {
    id: 'tech-tailwind',
    name: 'Tailwind CSS',
    version: 'v4',
    description: 'Utility-first styling with high-contrast, mathematically balanced layouts.',
    icon: <Palette className="w-5 h-5 text-teal-600" />,
  },
  {
    id: 'tech-motion',
    name: 'Motion',
    version: 'v12',
    description: 'Smooth, performant layout transitions and micro-interactions.',
    icon: <Sparkles className="w-5 h-5 text-amber-600" />,
  },
];

export const TechStack: React.FC = () => {
  return (
    <section id="tech-stack-section" className="w-full">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-base font-display font-semibold text-stone-900 tracking-tight">
            Environment & Core Stack
          </h2>
          <p className="text-xs text-stone-500">
            Configured and ready for extensions and custom features.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {TECH_ITEMS.map((item) => (
          <div
            key={item.id}
            id={item.id}
            className="p-4 rounded-xl bg-white border border-stone-200/80 hover:border-stone-300 transition-colors shadow-xs"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-stone-100/90 text-stone-800 shrink-0">
                {item.icon}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display font-semibold text-stone-900 text-sm tracking-tight truncate">
                    {item.name}
                  </h3>
                  <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-stone-100 text-stone-600 border border-stone-200/50">
                    {item.version}
                  </span>
                </div>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
