import React from 'react';
import { CASE_STUDIES } from '../data';
import { Briefcase, TrendingUp, CheckCircle, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

export const CaseStudies: React.FC = () => {
  return (
    <section id="case-studies" className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Briefcase className="w-3.5 h-3.5 text-blue-400" />
            <span>Proven Enterprise Impact</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Mission-Critical Engineering Case Studies
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Real enterprise transformations engineered by Santosa Tech Indonesia. Measured in
            transaction throughput, sub-millisecond latencies, and operational cost reduction.
          </p>
        </div>

        {/* Case Studies Cards */}
        <div className="space-y-8">
          {CASE_STUDIES.map((study, idx) => (
            <div
              key={study.id}
              className="rounded-2xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 hover:border-slate-700 transition-all shadow-xl"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Side: Client Industry, Challenge & Solution */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-blue-950 text-blue-400 text-xs font-mono font-semibold border border-blue-800/50">
                      {study.clientIndustry}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">
                      Architecture: {study.architectureDiagramType}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    {study.title}
                  </h3>

                  <div className="space-y-3 pt-2">
                    <div className="text-xs sm:text-sm text-slate-300">
                      <span className="font-bold text-rose-400 font-mono block mb-1">
                        THE CHALLENGE:
                      </span>
                      <p className="text-slate-400">{study.challenge}</p>
                    </div>

                    <div className="text-xs sm:text-sm text-slate-300 pt-2">
                      <span className="font-bold text-blue-400 font-mono block mb-1">
                        SANTOSA TECH ENGINEERING SOLUTION:
                      </span>
                      <p className="text-slate-300">{study.solution}</p>
                    </div>
                  </div>

                  {/* Tech Stack badges */}
                  <div className="pt-4 flex flex-wrap items-center gap-1.5">
                    <span className="text-xs text-slate-500 font-mono mr-2">Engineered with:</span>
                    {study.techStack.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-2.5 py-1 rounded bg-slate-950 border border-slate-800 text-xs text-slate-300 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Side: Quantifiable Results Grid */}
                <div className="lg:col-span-5 bg-slate-950 rounded-xl border border-slate-800/90 p-5 font-mono">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-850">
                    <span className="text-xs text-slate-400 font-bold uppercase flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                      Quantified Production Outcomes
                    </span>
                    <span className="text-[10px] text-blue-400">BENCHMARK</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {study.results.map((res, resIdx) => (
                      <div
                        key={resIdx}
                        className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 flex flex-col justify-between"
                      >
                        <span className="text-xl sm:text-2xl font-extrabold text-blue-400">
                          {res.metric}
                        </span>
                        <span className="text-[11px] text-slate-400 font-sans mt-1 leading-snug">
                          {res.description}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-850">
                    <a
                      href="#contact"
                      className="text-xs text-blue-400 hover:text-blue-300 font-sans font-semibold flex items-center justify-between group"
                    >
                      <span>Request full architectural blueprint & NDA</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
