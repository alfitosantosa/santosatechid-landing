import React, { useState } from 'react';
import { COMPANY_INFO } from '../data';
import {
  Calculator,
  Cpu,
  Clock,
  Users,
  Shield,
  CheckCircle,
  ArrowRight,
  Phone,
  Mail,
  Server,
  Layers,
  Sparkles,
} from 'lucide-react';

export const ScopeCalculator: React.FC = () => {
  const [projectType, setProjectType] = useState('enterprise-saas');
  const [scale, setScale] = useState('100k');
  const [securityTier, setSecurityTier] = useState('iso27001');
  const [cloud, setCloud] = useState('aws');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([
    'event-stream',
    'redis-cache',
    'ci-cd-gitops',
  ]);

  const toggleFeature = (id: string) => {
    if (selectedFeatures.includes(id)) {
      setSelectedFeatures(selectedFeatures.filter((f) => f !== id));
    } else {
      setSelectedFeatures([...selectedFeatures, id]);
    }
  };

  // Dynamic calculations based on enterprise scope
  const getTimelineWeeks = () => {
    let weeks = 6;
    if (projectType === 'fintech-core') weeks += 6;
    if (projectType === 'cloud-k8s') weeks += 4;
    if (projectType === 'erp-logistics') weeks += 5;
    if (scale === '1m+') weeks += 3;
    if (scale === 'multi-region') weeks += 4;
    if (securityTier === 'pci-dss') weeks += 3;
    weeks += Math.floor(selectedFeatures.length * 0.8);
    return `${weeks} - ${weeks + 3} Weeks`;
  };

  const getTeamComposition = () => {
    const team = ['1x Principal Solutions Architect', '1x Technical Lead'];
    if (projectType === 'nextjs-portal') {
      team.push('2x Senior Next.js/React Engineers');
    } else {
      team.push('2x Senior Go/Distributed Systems Engineers');
    }
    if (cloud !== 'none') {
      team.push('1x Senior Cloud/DevOps Engineer');
    }
    if (securityTier === 'pci-dss' || securityTier === 'iso27001') {
      team.push('1x AppSec & QA Automation Specialist');
    }
    return team;
  };

  const generateWhatsAppMessage = () => {
    const msg = `Halo Santosa Tech Indonesia, saya ingin mendiskusikan estimasi scope proyek berikut:
• Tipe Proyek: ${projectType}
• Skala Pengguna: ${scale}
• Cloud Provider: ${cloud.toUpperCase()}
• Standar Keamanan: ${securityTier}
• Fitur Tambahan: ${selectedFeatures.join(', ')}
• Estimasi Durasi: ${getTimelineWeeks()}

Mohon informasi ketersediaan jadwal konsultasi dengan Principal Architect Santosa Tech. Terima kasih.`;
    return encodeURIComponent(msg);
  };

  return (
    <section id="estimator" className="py-24 bg-slate-950 text-slate-100 relative bg-tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Calculator className="w-3.5 h-3.5 text-blue-400" />
            <span>Interactive Scope & Architecture Estimator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
            Configure Your Enterprise System Scope
          </h2>
          <p className="text-base text-slate-400 leading-relaxed">
            Select your architectural parameters below to receive an instant squad composition,
            production timeline estimate, and technical roadmap preview.
          </p>
        </div>

        {/* 2-Column Configuration Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Scope Selectors */}
          <div className="lg:col-span-7 bg-slate-900/70 rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6">
            {/* 1. Project Type */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono block mb-3">
                1. System Archetype
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[
                  {
                    id: 'enterprise-saas',
                    title: 'Bespoke Enterprise SaaS',
                    sub: 'Multi-tenant, modular microservices',
                  },
                  {
                    id: 'fintech-core',
                    title: 'Fintech & Transaction Engine',
                    sub: 'Idempotent, double-entry ledger',
                  },
                  {
                    id: 'erp-logistics',
                    title: 'Supply Chain & IoT ERP',
                    sub: 'High-throughput telematics telemetry',
                  },
                  {
                    id: 'nextjs-portal',
                    title: 'High-Speed Next.js Portal',
                    sub: 'SSR, Edge caching, sub-second TTFB',
                  },
                  {
                    id: 'cloud-k8s',
                    title: 'Cloud & K8s Modernization',
                    sub: 'Zero-downtime container migration',
                  },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setProjectType(item.id)}
                    className={`text-left p-3.5 rounded-xl border text-xs transition-all ${
                      projectType === item.id
                        ? 'bg-blue-950 border-blue-500 text-white shadow-sm'
                        : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-sm text-slate-100">{item.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Scale & Concurrency */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono block mb-3">
                2. Throughput & Scale Requirements
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: '10k', label: '< 10k DAU', desc: 'Standard Scale' },
                  { id: '100k', label: '100k+ DAU', desc: 'High Scale' },
                  { id: '1m+', label: '1M+ Users', desc: 'Enterprise Peak' },
                  { id: 'multi-region', label: 'Multi-Region', desc: 'Global Active-Active' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setScale(item.id)}
                    className={`p-3 rounded-lg border text-center text-xs transition-all ${
                      scale === item.id
                        ? 'bg-blue-950 border-blue-500 text-white'
                        : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-slate-200">{item.label}</div>
                    <div className="text-[10px] text-slate-500">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Security & Compliance */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono block mb-3">
                3. Security & Governance Standard
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'standard', label: 'Zero-Trust Enterprise', desc: 'mTLS, RBAC, AES-256' },
                  { id: 'iso27001', label: 'ISO 27001 & SOC 2', desc: 'Audit logging, HSM vault' },
                  { id: 'pci-dss', label: 'PCI-DSS & HIPAA', desc: 'Strict regulatory enclave' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSecurityTier(item.id)}
                    className={`text-left p-3 rounded-lg border text-xs transition-all ${
                      securityTier === item.id
                        ? 'bg-blue-950 border-blue-500 text-white'
                        : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-slate-200">{item.label}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Infrastructure Features */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono block mb-3">
                4. Specialized Capabilities & Modules
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { id: 'event-stream', label: 'Apache Kafka Event Streaming' },
                  { id: 'redis-cache', label: 'Clustered In-Memory Redis Cache' },
                  { id: 'ci-cd-gitops', label: 'Automated ArgoCD GitOps & CI/CD' },
                  { id: 'sso-oidc', label: 'Enterprise SAML/OIDC Single Sign-On' },
                  { id: 'vector-ai', label: 'Vector Database & Semantic Engine' },
                  { id: 'webrtc-stream', label: 'Real-time WebRTC Streaming Channel' },
                ].map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <button
                      key={feat.id}
                      type="button"
                      onClick={() => toggleFeature(feat.id)}
                      className={`text-left p-2.5 rounded-lg border text-xs flex items-center gap-2.5 transition-all ${
                        isChecked
                          ? 'bg-blue-950/80 border-blue-500/70 text-blue-200'
                          : 'bg-slate-950/50 border-slate-850 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <CheckCircle
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isChecked ? 'text-blue-400' : 'text-slate-600'
                        }`}
                      />
                      <span className="truncate">{feat.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Output & Squad Composition */}
          <div className="lg:col-span-5 sticky top-28 space-y-4">
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-2xl">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-[10px] text-blue-400 font-mono font-bold uppercase">
                    ESTIMATED PRODUCTION SCOPE
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">Bespoke Engineering Plan</h3>
                </div>
                <div className="p-2 rounded-lg bg-blue-950 text-blue-400 border border-blue-800">
                  <Cpu className="w-5 h-5" />
                </div>
              </div>

              {/* Estimated Timeline */}
              <div className="my-5 p-4 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <div>
                    <div className="text-[11px] text-slate-400 font-mono uppercase">
                      Estimated Delivery Window
                    </div>
                    <div className="text-lg font-extrabold text-white font-mono">
                      {getTimelineWeeks()}
                    </div>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-400 bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                  Agile Sprints
                </span>
              </div>

              {/* Dedicated Squad Composition */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-300 uppercase">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>Dedicated Senior Squad Allocation:</span>
                </div>
                <div className="space-y-1.5 font-mono text-xs text-slate-300 bg-slate-950/70 p-3.5 rounded-lg border border-slate-800/80">
                  {getTeamComposition().map((role, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <span className="text-blue-400">✓</span>
                      <span>{role}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summary Points */}
              <div className="text-xs text-slate-400 space-y-1.5 mb-6">
                <p>• Code ownership: 100% intellectual property transferred to client.</p>
                <p>• Zero AI boilerplate: Custom crafted architecture & type-safe interfaces.</p>
                <p>• Post-launch warranty & 99.99% SLA operational support included.</p>
              </div>

              {/* Actions */}
              <div className="space-y-2.5">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${generateWhatsAppMessage()}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-900/30"
                >
                  <Phone className="w-4 h-4" />
                  <span>Submit Scope via WhatsApp ({COMPANY_INFO.contactPerson})</span>
                </a>

                <a
                  href="#contact"
                  className="w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  <span>Book Formal Architecture Review</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScopeCalculator;
