import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { COMPANY_INFO } from '../data';
import {
  FileText,
  ShieldCheck,
  Compass,
  GitBranch,
  Rocket,
  Clock,
  Check,
  Phone,
  MessageSquare,
  ArrowRight,
  Download,
  Lock,
  UserCheck,
  Award,
} from 'lucide-react';

export const NewCustomerJourney: React.FC = () => {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState<number>(1);
  const [showNdaModal, setShowNdaModal] = useState<boolean>(false);
  const [ndaCompany, setNdaCompany] = useState<string>('');
  const [ndaEmail, setNdaEmail] = useState<string>('');
  const [ndaGenerated, setNdaGenerated] = useState<boolean>(false);

  const steps = [
    {
      step: 1,
      tag: 'STAGE 1: 1-3 DAYS',
      title: t('customer.step1_title'),
      description: t('customer.step1_desc'),
      icon: ShieldCheck,
      details: [
        'Bilateral Non-Disclosure Agreement (NDA) executed before deep discovery',
        'Direct technical interview with Senior Solution Architect & Product Lead',
        'Current state system audit (Legacy APIs, DB schemas, throughput limits)',
        'Zero-obligation preliminary architectural feasibility study',
      ],
      deliverables: ['Executed Mutual NDA', 'System Requirements Document (SRD)'],
    },
    {
      step: 2,
      tag: 'STAGE 2: 3-7 DAYS',
      title: t('customer.step2_title'),
      description: t('customer.step2_desc'),
      icon: Compass,
      details: [
        'Target architecture blueprint with C4 diagram levels 1 to 3',
        'Database schema design (ERD), indexing strategy, and partition plan',
        'OpenAPI 3.1 & gRPC interface contracts with security authorization matrix',
        'Cloud infrastructure cost modeling (AWS / GCP / Bare-Metal)',
      ],
      deliverables: ['High-Level Design (HLD)', 'Sprint Milestone Schedule', 'Fixed Scope SLA Contract'],
    },
    {
      step: 3,
      tag: 'STAGE 3: AGILE SPRINTS',
      title: t('customer.step3_title'),
      description: t('customer.step3_desc'),
      icon: GitBranch,
      details: [
        'Dedicated engineering squad (Principal Architect, Full-Stack, QA, DevOps)',
        'Bi-weekly staging environment demo deployments with client sandbox access',
        'Continuous automated regression, SAST security scans, and load tests',
        'Weekly transparent sprint reports and executive steering syncs',
      ],
      deliverables: ['Live Staging Environments', 'Test Coverage Reports (>90%)', 'Changelogs'],
    },
    {
      step: 4,
      tag: 'STAGE 4: PRODUCTION & BEYOND',
      title: t('customer.step4_title'),
      description: t('customer.step4_desc'),
      icon: Rocket,
      details: [
        'Zero-downtime blue/green or canary production cutover execution',
        '100% intellectual property, source code, and cloud credentials transfer',
        '24/7 telemetry monitoring with automated pager escalation',
        'Dedicated Client Success Manager (CSM) and 15-minute emergency response SLA',
      ],
      deliverables: ['Production Release Sign-off', 'IP Transfer Certificate', '24/7 Enterprise SLA Support'],
    },
  ];

  const handleGenerateNda = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ndaCompany || !ndaEmail) return;
    setNdaGenerated(true);
  };

  return (
    <section id="client-journey" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      {/* Background Accent Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0f_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/50 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
              <UserCheck className="w-3.5 h-3.5" />
              <span>{t('customer.section_tag')}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-white tracking-tight leading-tight">
              {t('customer.section_title')}
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              {t('customer.section_desc')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => setShowNdaModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 text-xs font-mono font-semibold transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-blue-400" />
              <span>Request Bilateral NDA</span>
            </button>
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                'Halo Santosa Tech, saya adalah calon klien baru. Saya ingin konsultasi onboarding dan alur kerjasama proyek.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md shadow-emerald-900/30 active:scale-95"
            >
              <Phone className="w-4 h-4" />
              <span>New Client Desk</span>
            </a>
          </div>
        </div>

        {/* 4-Step Interactive Timeline Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {steps.map((s) => {
            const Icon = s.icon;
            const isSelected = activeStep === s.step;
            return (
              <button
                key={s.step}
                onClick={() => setActiveStep(s.step)}
                className={`p-5 rounded-xl text-left border transition-all cursor-pointer relative ${
                  isSelected
                    ? 'bg-blue-950/40 border-blue-500 shadow-xl shadow-blue-950/50 ring-1 ring-blue-500'
                    : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-800 text-blue-400">
                    {s.tag}
                  </span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                </div>
                <h4 className="text-sm font-bold font-mono text-white line-clamp-1 mb-1">
                  {s.title}
                </h4>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {s.description}
                </p>

                {isSelected && (
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-blue-600 rotate-45 hidden lg:block" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Detailed Breakdown */}
        {(() => {
          const activeStageData = steps.find((s) => s.step === activeStep) || steps[0];
          const Icon = activeStageData.icon;
          return (
            <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-blue-400 font-bold uppercase tracking-wider">
                        {activeStageData.tag}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold font-mono text-white">
                        {activeStageData.title}
                      </h3>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed">
                    {activeStageData.description}
                  </p>

                  {/* Deep Action Points */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider">
                      Execution Procedures & Assurance
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeStageData.details.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-950/60 border border-slate-800/80 text-xs text-slate-300"
                        >
                          <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Side: Key Deliverables Checklist & Action */}
                <div className="lg:col-span-4 bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-5">
                  <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
                    <Award className="w-4 h-4 text-blue-400" />
                    <span>Certified Deliverables</span>
                  </h4>

                  <ul className="space-y-2.5 text-xs font-mono">
                    {activeStageData.deliverables.map((del, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-slate-300">
                        <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-slate-800 space-y-2">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                        `Halo Santosa Tech, saya ingin berdiskusi mengenai onboarding tahap: ${activeStageData.title}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md shadow-blue-900/30"
                    >
                      <span>Inquire This Stage</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* NDA Instant Generator Modal */}
        {showNdaModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative">
              <button
                onClick={() => {
                  setShowNdaModal(false);
                  setNdaGenerated(false);
                }}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-md"
              >
                ✕
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-blue-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold font-mono text-white">Bilateral NDA Request</h3>
                  <p className="text-xs text-slate-400">PT Santosa Teknologi Indonesia</p>
                </div>
              </div>

              {!ndaGenerated ? (
                <form onSubmit={handleGenerateNda} className="space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Prior to sharing any confidential blueprints or enterprise data, we execute a legally binding Mutual Non-Disclosure Agreement protecting both parties.
                  </p>
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">
                      Enterprise / Entity Legal Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={ndaCompany}
                      onChange={(e) => setNdaCompany(e.target.value)}
                      placeholder="e.g. PT Mitra Sejahtera Abadi"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-1">
                      Corporate Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={ndaEmail}
                      onChange={(e) => setNdaEmail(e.target.value)}
                      placeholder="executive@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-blue-500 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all"
                  >
                    Generate Bilateral NDA Package
                  </button>
                </form>
              ) : (
                <div className="space-y-4 py-2 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold font-mono text-white">
                    NDA Initiated for {ndaCompany}
                  </h4>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Our legal department has generated the mutual confidentiality document. Click below to confirm via WhatsApp or email to execute immediate digital signing.
                  </p>
                  <div className="pt-2 flex flex-col gap-2">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                        `Halo Santosa Tech Legal Desk, saya (${ndaEmail}) dari perusahaan ${ndaCompany} telah mengajukan permohonan penandatanganan Bilateral NDA untuk konsultasi sistem enterprise.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 px-4 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Confirm NDA via Santosa CS</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
