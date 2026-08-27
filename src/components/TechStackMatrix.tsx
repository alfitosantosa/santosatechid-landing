import React, { useState } from 'react';
import { TECH_STACK_CATEGORIES } from '../data';
import { Layers, Terminal, Server, Shield, CheckCircle2 } from 'lucide-react';

export const TechStackMatrix: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<number>(0);

  return (
    <section
      id="tech-stack"
      className="py-24 bg-slate-900/40 border-t border-slate-800 relative bg-tech-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Terminal className="w-3.5 h-3.5 text-blue-400" />
            <span>Modern Production Technology Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Battle-Tested, Enterprise-Grade Technology Stack
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            We exclusively leverage resilient, type-safe, and industry-standard technologies proven
            in high-consequence global environments.
          </p>
        </div>

        {/* Categories Tab selector */}
        <div className="flex overflow-x-auto pb-4 gap-2 mb-8 no-scrollbar justify-start sm:justify-center">
          {TECH_STACK_CATEGORIES.map((cat, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveCategory(idx)}
              className={`px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                activeCategory === idx
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Active Tech Stack Grid */}
        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 sm:p-8">
          <div className="mb-6 pb-4 border-b border-slate-850 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-lg font-bold text-white">
                {TECH_STACK_CATEGORIES[activeCategory].category}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                {TECH_STACK_CATEGORIES[activeCategory].description}
              </p>
            </div>
            <span className="text-[11px] font-mono text-blue-400 bg-blue-950/70 border border-blue-800/40 px-2.5 py-1 rounded self-start sm:self-auto">
              STRICT ENGINEERING STANDARDS
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {TECH_STACK_CATEGORIES[activeCategory].items.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/90 hover:border-blue-500/50 hover:bg-slate-900 transition-all flex flex-col justify-between group"
              >
                <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                  {item.name}
                </span>
                <span className="font-mono text-[10px] text-slate-400 mt-2 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 self-start">
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStackMatrix;
