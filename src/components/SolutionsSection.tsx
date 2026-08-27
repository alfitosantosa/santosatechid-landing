import React, { useState } from 'react';
import { SOLUTIONS_DATA } from '../data';
import {
  Cpu,
  Cloud,
  Layout,
  ShieldCheck,
  Database,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Server,
  Layers,
  Code2,
  Lock,
  Zap,
} from 'lucide-react';

export const SolutionsSection: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(SOLUTIONS_DATA[0].id);

  const activeSolution =
    SOLUTIONS_DATA.find((item) => item.id === activeTabId) || SOLUTIONS_DATA[0];

  const getIcon = (iconName: string, className = 'w-5 h-5') => {
    switch (iconName) {
      case 'Cpu':
        return <Cpu className={className} />;
      case 'Cloud':
        return <Cloud className={className} />;
      case 'Layout':
        return <Layout className={className} />;
      case 'ShieldCheck':
        return <ShieldCheck className={className} />;
      case 'Database':
        return <Database className={className} />;
      default:
        return <Layers className={className} />;
    }
  };

  return (
    <section id="solutions" className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            <span>Core Engineering Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Architected for High-Consequence Enterprise Environments
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Every solution is engineered from first principles—eliminating boilerplate bloat,
            ensuring deterministic performance, and scaling effortlessly across global infrastructures.
          </p>
        </div>

        {/* Tab Navigation (Responsive Horizontal Slider / Grid) */}
        <div className="flex overflow-x-auto pb-4 sm:pb-0 sm:grid sm:grid-cols-5 gap-2 p-1.5 rounded-xl bg-slate-900/90 border border-slate-800 mb-10 no-scrollbar">
          {SOLUTIONS_DATA.map((tab) => {
            const isActive = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTabId(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-950/50'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                {getIcon(tab.iconName, `w-4 h-4 ${isActive ? 'text-white' : 'text-blue-400'}`)}
                <span className="truncate">{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content Card */}
        <div className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-10 relative overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column: Solution Detail & Key Pillars */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-mono text-blue-400 font-semibold uppercase tracking-wider">
                  {activeSolution.tagline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1 mb-3">
                  {activeSolution.name}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {activeSolution.description}
                </p>
              </div>

              {/* Bullet Points */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
                  Engineering Highlights:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeSolution.bulletPoints.map((bullet, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deliverables */}
              <div className="pt-4 border-t border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono mb-3">
                  Key Deliverables & Artifacts:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeSolution.deliverables.map((item, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-md bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4 flex items-center gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider transition-all"
                >
                  <span>Inquire for {activeSolution.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#estimator"
                  className="text-xs text-slate-400 hover:text-blue-400 font-semibold"
                >
                  Calculate Project Timeline →
                </a>
              </div>
            </div>

            {/* Right Column: Architectural Specifications & Benchmarks */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* Architecture Spec Panel */}
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-5 font-mono text-xs shadow-inner">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-850">
                  <span className="text-slate-400 uppercase font-bold flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-blue-400" />
                    Architecture Specifications
                  </span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/40">
                    VERIFIED
                  </span>
                </div>

                <div className="space-y-3">
                  <div>
                    <span className="text-slate-500 text-[11px] block">Pattern Architecture:</span>
                    <span className="text-slate-200 font-semibold">
                      {activeSolution.architectureSpecs.pattern}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-500 text-[11px] block">Target Throughput:</span>
                    <span className="text-blue-400 font-semibold">
                      {activeSolution.architectureSpecs.throughput}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-500 text-[11px] block">Availability Target:</span>
                    <span className="text-emerald-400 font-semibold">
                      {activeSolution.architectureSpecs.availability}
                    </span>
                  </div>

                  <div>
                    <span className="text-slate-500 text-[11px] block">Security Hardening:</span>
                    <span className="text-indigo-300 font-semibold">
                      {activeSolution.architectureSpecs.security}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quantified Metrics Showcase */}
              <div className="grid grid-cols-2 gap-3">
                {activeSolution.metrics.map((metric, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col"
                  >
                    <span className="text-2xl font-extrabold text-blue-400 font-mono">
                      {metric.value}
                    </span>
                    <span className="text-xs text-slate-400 mt-1">{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
