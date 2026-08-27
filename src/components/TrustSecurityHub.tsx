import React from 'react';
import { useLanguage } from '../i18n';
import { COMPANY_INFO } from '../data';
import {
  ShieldCheck,
  Lock,
  FileCheck2,
  Cpu,
  Clock,
  KeyRound,
  FileCode2,
  CheckCircle2,
  ServerCrash,
  Award,
  ExternalLink,
  Phone,
} from 'lucide-react';

export const TrustSecurityHub: React.FC = () => {
  const { t } = useLanguage();

  const trustGuarantees = [
    {
      icon: FileCode2,
      badge: '100% IP ASSURANCE',
      title: t('trust.ip_title'),
      description: t('trust.ip_desc'),
      highlights: [
        'Complete copyright assignment transferred to your legal entity',
        'Direct transfer of private GitHub/GitLab repositories & commit histories',
        'Zero vendor lock-in or proprietary runtime licensing fees',
        'Clean, commented, production-ready TypeScript/Go/Rust codebases',
      ],
      color: 'blue',
    },
    {
      icon: Lock,
      badge: 'LEGAL CONFIDENTIALITY',
      title: t('trust.nda_title'),
      description: t('trust.nda_desc'),
      highlights: [
        'Legally binding bilateral non-disclosure agreement prior to discovery',
        'Clean-room isolated development environments and strict access lists',
        'Zero data training or external AI indexing on client proprietary logic',
        'Engineers subject to enforceable enterprise confidentiality clauses',
      ],
      color: 'emerald',
    },
    {
      icon: Clock,
      badge: '99.99% AVAILABILITY SLA',
      title: t('trust.sla_title'),
      description: t('trust.sla_desc'),
      highlights: [
        'Financial compensation clauses for unplanned system downtime',
        '15-minute emergency incident response SLA with Lead Architect triage',
        'Active-active multi-region Kubernetes failover orchestration',
        'Automated 60-second database snapshots and point-in-time recovery (PITR)',
      ],
      color: 'purple',
    },
    {
      icon: ShieldCheck,
      badge: 'COMPLIANCE AUDIT READY',
      title: t('trust.iso_title'),
      description: t('trust.iso_desc'),
      highlights: [
        'Hardened against OWASP Top 10 vulnerabilities and automated SAST/DAST',
        'AES-256 encryption at rest and TLS 1.3 cryptographic transport',
        'Granular role-based access control (RBAC) with immutable audit trails',
        'Architecture aligned with ISO 27001, SOC 2 Type II, and GDPR standards',
      ],
      color: 'indigo',
    },
  ];

  return (
    <section id="trust-security" className="py-24 bg-slate-900/40 relative overflow-hidden border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/50 text-emerald-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>{t('trust.section_tag')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-white tracking-tight leading-tight">
            {t('trust.section_title')}
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            {t('trust.section_desc')}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {trustGuarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-slate-950/90 border border-slate-800 hover:border-slate-700 rounded-2xl p-6 sm:p-8 transition-all shadow-xl group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-blue-400 group-hover:scale-105 group-hover:border-blue-500 transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono font-bold text-slate-400">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold font-mono text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 mb-6 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-900">
                    {item.highlights.map((hl, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Trust Metrics Strip */}
        <div className="p-6 sm:p-8 bg-slate-950 border border-slate-800 rounded-2xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center divide-y sm:divide-y-0 sm:divide-x divide-slate-800">
            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">99.99%</div>
              <div className="text-xs font-mono text-slate-400 mt-1">Contractual SLA Uptime</div>
            </div>
            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-blue-400">100%</div>
              <div className="text-xs font-mono text-slate-400 mt-1">Client Source Code Transfer</div>
            </div>
            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-purple-400">&lt; 15 Mins</div>
              <div className="text-xs font-mono text-slate-400 mt-1">Emergency Incident Triage</div>
            </div>
            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-indigo-400">Zero-Trust</div>
              <div className="text-xs font-mono text-slate-400 mt-1">mTLS & RBAC Architecture</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
