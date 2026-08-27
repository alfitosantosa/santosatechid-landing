import React, { useState } from 'react';
import { useLanguage } from '../i18n';
import { COMPANY_INFO } from '../data';
import {
  GraduationCap,
  Users,
  Layers,
  CreditCard,
  Truck,
  CheckCircle2,
  Cpu,
  Database,
  ShieldCheck,
  Zap,
  ArrowRight,
  Sparkles,
  Server,
  Activity,
  Lock,
  GitBranch,
} from 'lucide-react';

interface EnterpriseProjectItem {
  id: string;
  category: string;
  name: string;
  badge: string;
  icon: React.ElementType;
  tagline: string;
  description: string;
  keyFeatures: string[];
  architectureSpecs: {
    database: string;
    concurrency: string;
    auth: string;
    integration: string;
  };
  sampleModules: string[];
  metrics: { label: string; value: string }[];
}

export const EnterpriseProjects: React.FC = () => {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>('erp');

  const projects: EnterpriseProjectItem[] = [
    {
      id: 'erp',
      category: 'Enterprise Operations',
      name: 'Custom Enterprise ERP (Resource Planning & Multi-Entity)',
      badge: 'Bespoke ERP Engine',
      icon: Layers,
      tagline: 'Unified Supply Chain, Multi-Entity Financials, and Automated Procurement',
      description:
        'Eliminate disconnected spreadsheets and rigid legacy off-the-shelf software. We engineer custom enterprise ERP suites specifically mapped to your company’s organizational structure, branch hierarchies, multi-currency accounting, automated e-Faktur/tax generation, and just-in-time warehouse logistics.',
      keyFeatures: [
        'Multi-Entity & Multi-Branch Consolidated General Ledger',
        'Real-Time Warehouse Inventory & Barcode/QR Scanning Integration',
        'Multi-Tier Purchase Requisition (PR) to Purchase Order (PO) Approval Engine',
        'Custom Manufacturing Bill of Materials (BOM) & Work Orders',
        'Automated Invoicing, Tax Calculations (e-Faktur), and Bank Reconciliation',
        'Granular Role-Based Permissions (RBAC) with complete Audit Trails',
      ],
      architectureSpecs: {
        database: 'PostgreSQL Distributed Sharding + Redis Caching',
        concurrency: '50,000+ active enterprise operator sessions',
        auth: 'Corporate SAML 2.0 / Azure AD SSO with MFA',
        integration: 'Bilateral SAP/Oracle Sync, Bank Open APIs, Custom Webhooks',
      },
      sampleModules: [
        'Finance & Dual-Entry Ledger',
        'Supply Chain & Smart Inventory',
        'Human Resource & Payroll Management',
        'Procurement & Vendor Portal',
        'Production & Quality Assurance',
      ],
      metrics: [
        { label: 'Operational Efficiency', value: '+45%' },
        { label: 'Monthly Financial Closing', value: '< 2 Hours' },
        { label: 'Inventory Discrepancy', value: '< 0.01%' },
      ],
    },
    {
      id: 'crm',
      category: 'Sales & Customer Operations',
      name: 'Enterprise CRM & Customer Operations Suite',
      badge: 'High-Volume CRM',
      icon: Users,
      tagline: '360° Customer Intelligence, Pipeline Automation, and SLA Helpdesk',
      description:
        'A high-performance customer relationship management engine tailored for B2B enterprises and high-velocity consumer sales teams. Centralize deals, customer communication histories, WhatsApp & email omnichannel ticketing, contract lifecycle management, and dynamic sales quota analytics.',
      keyFeatures: [
        'Interactive Kanban Sales Pipelines with Automated SLA Triggers',
        'Omnichannel Messaging Integration (Official WhatsApp Business API, Email, Webchat)',
        'Contract Lifecycle & Digital E-Signature Document Workflows',
        'Predictive Lead Scoring & Automated Agent Assignment Rules',
        'Comprehensive Customer 360° Timeline with Event Audits',
        'Custom Field Schema Builder without database migration downtime',
      ],
      architectureSpecs: {
        database: 'PostgreSQL + Elasticsearch Full-Text Customer Indexing',
        concurrency: 'Sub-second search across 10,000,000+ customer records',
        auth: 'OIDC / Google Workspace & Microsoft 365 OAuth2',
        integration: 'WhatsApp Cloud API, SendGrid, Twilio, ERP Billing Sync',
      },
      sampleModules: [
        'Lead & Opportunity Management',
        'Omnichannel Helpdesk & Ticket Dispatch',
        'Contract & Quotation Generator',
        'Field Sales Geo-Tracking & Check-in',
        'Executive Revenue Forecasting BI',
      ],
      metrics: [
        { label: 'Lead Response Time', value: '-70%' },
        { label: 'Pipeline Conversion', value: '+32%' },
        { label: 'Search Latency', value: '< 15ms' },
      ],
    },
    {
      id: 'lms',
      category: 'Corporate Education & Certification',
      name: 'Corporate Enterprise LMS (Learning Management System)',
      badge: 'SCORM/xAPI Compliant',
      icon: GraduationCap,
      tagline: 'Scalable Employee Academy, Compliance Tracking, and Interactive Assessments',
      description:
        'Deliver enterprise-wide onboarding, mandatory compliance training, and talent upskilling at scale. Designed with SCORM/xAPI compliance, video streaming edge delivery, proctored timed evaluations, dynamic certificate generation, and departmental progress dashboards.',
      keyFeatures: [
        'SCORM 1.2 / SCORM 2004 / xAPI Course Player Support',
        'Adaptive Learning Pathways & Prerequisite Course Progression',
        'Automated Anti-Cheat Exam Proctoring & Question Bank Randomization',
        'Dynamic Vectorized PDF Certificate Generation with Verification QR Code',
        'Departmental & Managerial Compliance Reporting Dashboards',
        'Offline Video Download & Mobile-Responsive Micro-Learning UI',
      ],
      architectureSpecs: {
        database: 'PostgreSQL + S3-Compatible CDN Video Streaming Pipeline',
        concurrency: '100,000+ simultaneous exam takers with zero latency spike',
        auth: 'Corporate LDAP / Okta / Custom Enterprise Single Sign-On',
        integration: 'HRIS Employee Sync, Slack/Teams Notification Bots',
      },
      sampleModules: [
        'Interactive Course Builder & Media Studio',
        'Timed Assessment & Grading Engine',
        'Skills Matrix & Competency Analytics',
        'Certification & Badge Registry',
        'Department Training Analytics',
      ],
      metrics: [
        { label: 'Compliance Completion', value: '99.4%' },
        { label: 'Video Buffering Time', value: '< 200ms' },
        { label: 'Concurrent Test Scalability', value: '100k Users' },
      ],
    },
    {
      id: 'fintech',
      category: 'Fintech & Digital Banking',
      name: 'High-Throughput Payment & Settlement Engine',
      badge: 'PCI-DSS Architectural Alignment',
      icon: CreditCard,
      tagline: 'Dual-Entry Ledger, Multi-Rail Gateway, and Automated Reconciliation',
      description:
        'Mission-critical financial infrastructure engineered for banks, payment providers, and high-volume e-commerce platforms. Features atomic dual-entry ledgers, dynamic payment routing (QRIS, Virtual Accounts, Cards, BI-FAST), and automated end-of-day bank balance reconciliation.',
      keyFeatures: [
        'Strict Immutable Double-Entry Ledger with Cryptographic Hashing',
        'Multi-Rail Payment Routing with Real-Time Failover Switch',
        'Automated Bank Settlement Reconciliation & Discrepancy Alerting',
        'Rule-Based Real-Time Anti-Money Laundering (AML) & Fraud Detection',
        'PCI-DSS Ready Vault Tokenization for Sensitive Cardholder Data',
        'Sub-second Webhook Dispatch Engine with Exponential Backoff Retries',
      ],
      architectureSpecs: {
        database: 'Distributed CockroachDB / PostgreSQL with strict serializable isolation',
        concurrency: '25,000+ Transactions Per Second (TPS) sustained',
        auth: 'mTLS Client Certificate Authentication + Hardware Security Module (HSM)',
        integration: 'Bank Virtual Accounts, QRIS MPM/CPM, BI-FAST, Visa/Mastercard',
      },
      sampleModules: [
        'Payment Gateway Orchestrator',
        'Cryptographic Ledger Core',
        'Automated Settlement & Dispute Desk',
        'Real-Time Fraud & Anomaly Engine',
        'Merchant Billing & Fee Distributor',
      ],
      metrics: [
        { label: 'Transaction Latency', value: '< 45ms P99' },
        { label: 'Reconciliation Speed', value: 'Instant' },
        { label: 'Financial Discrepancy', value: '0.000%' },
      ],
    },
    {
      id: 'telematics',
      category: 'IoT & Supply Chain',
      name: 'IoT Fleet Telematics & Supply Chain Control Tower',
      badge: 'High-Frequency Stream Pipeline',
      icon: Truck,
      tagline: 'Real-Time GPS Tracking, Cold-Chain Temperature Telemetry, and Route Optimization',
      description:
        'Live tracking and operational control for enterprise logistics fleets, transport operators, and cold-chain distributors. Ingests high-frequency sensor streams (GPS, fuel, OBD-II, temperature sensors) with real-time anomaly alerts and automated route optimization.',
      keyFeatures: [
        'High-Frequency MQTT & TCP Stream Ingestion from GPS/OBD Hardware',
        'Live Geofencing, Speed Violation, and Route Deviation Alerts',
        'Cold-Chain Temperature & Humidity Sensor Monitoring with SLA Alarms',
        'Driver Behavior Analytics (Harsh Braking, Sudden Acceleration, Idling)',
        'Automated Vehicle Maintenance Scheduling & Fuel Consumption Log',
        'Dynamic Multi-Stop Delivery Route Dispatch & ETA Calculation',
      ],
      architectureSpecs: {
        database: 'TimescaleDB / InfluxDB for time-series + ClickHouse for analytics',
        concurrency: '100,000+ connected IoT devices streaming every 3 seconds',
        auth: 'X.509 Device Certificates & Token-Based Edge Gateways',
        integration: 'Google Maps Platform APIs, ERP Delivery Manifests, WhatsApp Alert Bots',
      },
      sampleModules: [
        'Live Fleet Command Center',
        'Cold-Chain Telemetry Dashboard',
        'Route Dispatch & Geofence Manager',
        'Predictive Maintenance Logger',
        'Fuel Theft & Safety Analytics',
      ],
      metrics: [
        { label: 'Fuel Cost Savings', value: '18% - 24%' },
        { label: 'Stream Ingestion Rate', value: '50k msg/sec' },
        { label: 'SLA Delivery Accuracy', value: '99.2%' },
      ],
    },
  ];

  const currentProject = projects.find((p) => p.id === activeTab) || projects[0];

  return (
    <section id="enterprise-projects" className="py-24 bg-slate-900/60 relative overflow-hidden border-t border-slate-800/80">
      {/* Background Gradients */}
      <div className="absolute top-1/4 -right-48 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-48 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-950/60 border border-blue-800/50 text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('projects.section_tag')}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono text-white tracking-tight leading-tight">
            {t('projects.section_title')}
          </h2>
          <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            {t('projects.section_desc')}
          </p>
        </div>

        {/* Tab Selection Bar */}
        <div className="flex flex-wrap gap-2.5 p-1.5 bg-slate-950/80 border border-slate-800 rounded-xl mb-8 overflow-x-auto">
          {projects.map((proj) => {
            const Icon = proj.icon;
            const isActive = activeTab === proj.id;
            return (
              <button
                key={proj.id}
                id={`tab-project-${proj.id}`}
                onClick={() => setActiveTab(proj.id)}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-mono font-medium transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 font-bold border border-blue-400/40'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{proj.name.split(' (')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Project Detail Card */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Left Column: Overview & Features */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3 py-1 rounded bg-blue-950/80 text-blue-300 border border-blue-800/60 text-xs font-mono font-bold">
                  {currentProject.badge}
                </span>
                <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  {currentProject.category}
                </span>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold font-mono text-white mb-2">
                  {currentProject.name}
                </h3>
                <p className="text-blue-400 font-medium text-sm sm:text-base font-sans">
                  {currentProject.tagline}
                </p>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {currentProject.description}
              </p>

              {/* Core Features Grid */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Engineered Capability Highlights</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentProject.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800/70 text-xs text-slate-300 flex items-start gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modules Checklist */}
              <div className="pt-2">
                <h4 className="text-xs font-mono font-bold text-slate-200 uppercase tracking-wider mb-2.5">
                  Standard Enterprise Sub-Modules
                </h4>
                <div className="flex flex-wrap gap-2">
                  {currentProject.sampleModules.map((mod, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800 text-xs font-mono"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Architectural Specifications & Request Action */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-slate-900/60 p-5 sm:p-6 rounded-xl border border-slate-800">
              <div className="space-y-4">
                <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <span>Technical & Deployment Specs</span>
                </h4>

                <div className="space-y-3 text-xs font-mono">
                  <div>
                    <div className="text-slate-500 uppercase text-[10px]">Database Architecture</div>
                    <div className="text-slate-200 font-semibold">{currentProject.architectureSpecs.database}</div>
                  </div>

                  <div>
                    <div className="text-slate-500 uppercase text-[10px]">Concurrency & Scale</div>
                    <div className="text-emerald-400 font-semibold">{currentProject.architectureSpecs.concurrency}</div>
                  </div>

                  <div>
                    <div className="text-slate-500 uppercase text-[10px]">Authentication & Identity</div>
                    <div className="text-slate-200 font-semibold">{currentProject.architectureSpecs.auth}</div>
                  </div>

                  <div>
                    <div className="text-slate-500 uppercase text-[10px]">Integrations & APIs</div>
                    <div className="text-blue-300 font-semibold">{currentProject.architectureSpecs.integration}</div>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="pt-4 border-t border-slate-800">
                  <div className="text-slate-400 text-xs font-mono uppercase tracking-wider mb-2">
                    Verified Benchmark Outcomes
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    {currentProject.metrics.map((m, idx) => (
                      <div key={idx} className="p-2 bg-slate-950 rounded border border-slate-800">
                        <div className="text-sm sm:text-base font-bold font-mono text-blue-400">{m.value}</div>
                        <div className="text-[10px] text-slate-400 leading-tight mt-0.5">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Box */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                    `Halo Santosa Tech Indonesia, kami berminat untuk mengimplementasikan solusi: ${currentProject.name}. Mohon informasi discovery call dan estimasi arsitektur.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md shadow-blue-900/30 active:scale-98"
                >
                  <span>Request {currentProject.badge} RFP</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400 font-mono">
                  <Lock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Protected by Mutual Bilateral NDA</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
