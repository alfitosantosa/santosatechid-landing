import React from 'react';
import { ShieldCheck, Zap, Code, FileCheck, CheckCircle, XCircle } from 'lucide-react';

export const AntiSlopManifesto: React.FC = () => {
  const principles = [
    {
      title: 'Handcrafted Domain Architecture',
      bad: 'Generic bloated starter templates & unvetted AI generation',
      good: 'Bespoke hexagonal architecture modeled strictly to enterprise domain logic',
    },
    {
      title: 'Deterministic Sub-Second Performance',
      bad: 'Sluggish unoptimized queries, N+1 bottlenecks, unindexed databases',
      good: 'Strict P99 latency SLAs (<50ms), Redis caching tiers, connection pooling',
    },
    {
      title: 'End-to-End Type Safety & Test Coverage',
      bad: 'Untyped JavaScript payloads with runtime type crashes',
      good: 'Strict TypeScript DB-to-UI types, gRPC contracts, automated CI testing',
    },
    {
      title: 'Zero-Trust Security by Default',
      bad: 'Hardcoded secrets in repos and permissive wildcards',
      good: 'HashiCorp Vault secret injection, mTLS, strict RBAC, and ISO 27001 readiness',
    },
  ];

  return (
    <section id="manifesto" className="py-24 bg-slate-950 text-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-mono uppercase tracking-wider mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span>The Santosa Tech Standard</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Engineering Precision. No AI Slop.
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            We reject the industry trend of pushing brittle, AI-hallucinated boilerplate into
            production. Every line of code from Santosa Tech Indonesia is mathematically vetted,
            rigorously tested, and architected for 10-year enterprise maintainability.
          </p>
        </div>

        {/* Comparison Table / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {principles.map((item, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between"
            >
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <span className="font-mono text-xs text-blue-400">0{idx + 1}.</span>
                <span>{item.title}</span>
              </h3>

              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-rose-950/30 border border-rose-900/40 text-rose-300 flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-rose-400 uppercase font-bold block">
                      Common Industry Slop:
                    </span>
                    <span className="text-slate-300 font-sans text-xs">{item.bad}</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-emerald-950/30 border border-emerald-900/40 text-emerald-300 flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] text-emerald-400 uppercase font-bold block">
                      Santosa Tech Engineering:
                    </span>
                    <span className="text-slate-200 font-sans text-xs">{item.good}</span>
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

export default AntiSlopManifesto;
