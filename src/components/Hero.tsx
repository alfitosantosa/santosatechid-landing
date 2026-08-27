import React, { useState, useEffect } from 'react';
import { COMPANY_INFO } from '../data';
import { useLanguage } from '../i18n';
import {
  ShieldCheck,
  Zap,
  Server,
  Cloud,
  CheckCircle2,
  ArrowRight,
  Phone,
  Terminal,
  Activity,
  Layers,
  Sparkles,
  Award,
} from 'lucide-react';
import { SantosaLogoEmblem } from './Logo';

export const Hero: React.FC = () => {
  const { t } = useLanguage();
  const [activeObjective, setActiveObjective] = useState<number>(0);
  const [tpsCounter, setTpsCounter] = useState(48200);

  // Live simulation of high-throughput TPS
  useEffect(() => {
    const interval = setInterval(() => {
      setTpsCounter((prev) => {
        const delta = Math.floor(Math.random() * 800) - 400;
        return Math.max(45000, Math.min(55000, prev + delta));
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const objectives = [
    {
      id: 'erp',
      title: 'Custom ERP & Logistics',
      detail: 'Multi-entity ledger, smart inventory, and automated e-Faktur',
      tech: 'Go / PostgreSQL / Redis',
    },
    {
      id: 'crm',
      title: 'Enterprise CRM & Omnichannel',
      detail: '360° pipeline, WhatsApp API, and automated SLA dispatch',
      tech: 'Next.js 15 / TypeScript',
    },
    {
      id: 'lms',
      title: 'Corporate LMS Academy',
      detail: 'SCORM 2004/xAPI compliant, proctoring & dynamic certificate',
      tech: 'React / S3 CDN / Go',
    },
    {
      id: 'fintech',
      title: 'Fintech Payment Core',
      detail: 'Dual-entry ledger, QRIS / VA routing, sub-50ms P99 latency',
      tech: 'mTLS / Kafka / CockroachDB',
    },
  ];

  return (
    <section
      id="hero"
      className="relative pt-28 sm:pt-36 pb-20 lg:pb-32 overflow-hidden bg-slate-950 bg-tech-grid border-b border-slate-850"
    >
      {/* Subtle Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Brand Statement & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow badge */}
            <div
              id="hero-eyebrow"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-950/60 border border-blue-800/60 text-blue-300 text-xs font-mono font-semibold tracking-wide mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
              <span>{t('hero.badge')}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6 font-mono">
              {t('hero.title_part1')},{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-200 to-indigo-300">
                {t('hero.title_part2')}
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-8 max-w-2xl font-sans">
              {t('hero.description')}
            </p>

            {/* Trust & Guarantee Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full mb-8 font-mono">
              {COMPANY_INFO.guarantees.map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 flex flex-col"
                >
                  <span className="text-blue-400 font-extrabold text-lg sm:text-xl font-mono">
                    {item.value}
                  </span>
                  <span className="text-slate-400 text-[11px] font-medium mt-0.5">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto font-mono text-xs">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase tracking-wider transition-all shadow-lg shadow-blue-700/25 active:scale-95"
              >
                <span>{t('hero.cta_primary')}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#enterprise-projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold uppercase tracking-wider transition-all"
              >
                <Layers className="w-4 h-4 text-blue-400" />
                <span>{t('hero.cta_secondary')}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                  'Halo Santosa Tech Indonesia, saya ingin berkonsultasi mengenai project software perusahaan kami.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-lg bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-300 border border-emerald-800/50 font-semibold"
              >
                <Phone className="w-4 h-4 text-emerald-400" />
                <span>CS ({COMPANY_INFO.contactPerson})</span>
              </a>
            </div>
          </div>

          {/* Right Column: Live Enterprise Telemetry & Solution Selector */}
          <div className="lg:col-span-5 w-full">
            <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800/90 shadow-2xl p-5 sm:p-6 overflow-hidden">
              {/* Header bar */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <SantosaLogoEmblem size={28} fillColor="#3b66ff" />
                  <div>
                    <h2 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                      Santosa Engineering Core
                    </h2>
                    <span className="text-[11px] text-slate-400">
                      Live Telemetry & Architecture Stack
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-800/50 px-2.5 py-1 rounded-full text-[11px] text-emerald-400 font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>ONLINE (99.99%)</span>
                </div>
              </div>

              {/* Real-time System Telemetry Bars */}
              <div className="grid grid-cols-2 gap-3 mb-5 font-mono text-xs">
                <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px] uppercase">Throughput Engine</div>
                  <div className="text-emerald-400 font-bold text-sm mt-0.5">
                    {tpsCounter.toLocaleString()} req/sec
                  </div>
                  <div className="text-[10px] text-slate-500 mt-1">Sustained Multi-Node Cluster</div>
                </div>
                <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800">
                  <div className="text-slate-400 text-[10px] uppercase">P99 Core Latency</div>
                  <div className="text-blue-400 font-bold text-sm mt-0.5">&lt; 18.4 ms</div>
                  <div className="text-[10px] text-slate-500 mt-1">Jakarta ⇄ Regional Edge</div>
                </div>
              </div>

              {/* Interactive Objective Selector */}
              <div className="mb-4">
                <label className="text-xs font-mono font-semibold text-slate-300 block mb-2">
                  Select Enterprise Engineering Focus:
                </label>
                <div className="space-y-2">
                  {objectives.map((obj, index) => {
                    const isSelected = activeObjective === index;
                    return (
                      <button
                        key={obj.id}
                        type="button"
                        onClick={() => setActiveObjective(index)}
                        className={`w-full text-left p-3 rounded-lg border transition-all text-xs flex items-center justify-between cursor-pointer ${
                          isSelected
                            ? 'bg-blue-950/60 border-blue-500 text-white shadow-sm'
                            : 'bg-slate-950/40 border-slate-850 text-slate-300 hover:border-slate-700 hover:bg-slate-950/70'
                        }`}
                      >
                        <div className="flex flex-col pr-2">
                          <span className="font-semibold text-slate-100 flex items-center gap-1.5 font-mono">
                            {isSelected ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                            ) : (
                              <span className="w-3.5 h-3.5 rounded-full border border-slate-600 shrink-0" />
                            )}
                            {obj.title}
                          </span>
                          <span className="text-[11px] text-slate-400 pl-5 mt-0.5">
                            {obj.detail}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] px-2 py-0.5 rounded bg-slate-800/80 text-blue-300 border border-slate-700">
                          {obj.tech}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Terminal-style Architecture Execution snippet */}
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300">
                <div className="flex items-center justify-between text-slate-500 pb-1.5 mb-1.5 border-b border-slate-900">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="w-3 h-3 text-blue-400" />
                    <span>santosa-runtime --env=production</span>
                  </span>
                  <span className="text-[10px] text-emerald-400">DOCKER ACTIVE</span>
                </div>
                <div className="space-y-1 text-[10px]">
                  <div className="text-slate-400">
                    <span className="text-blue-400">→</span> Architecture: [
                    {objectives[activeObjective].title}]
                  </div>
                  <div className="text-slate-400">
                    <span className="text-emerald-400">✓</span> Security: Zero-Trust mTLS &
                    Ed25519 Token Verified
                  </div>
                  <div className="text-slate-400">
                    <span className="text-blue-400">✓</span> Auto-healing replica pool: 24 nodes
                    online across 3 AZs
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-850 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>ISO 27001 & SOC 2 Ready</span>
                <a
                  href="#client-journey"
                  className="text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1"
                >
                  Onboarding Steps →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
