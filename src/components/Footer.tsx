import React from 'react';
import { COMPANY_INFO } from '../data';
import { SantosaLogo } from './Logo';
import { useLanguage } from '../i18n';
import { Mail, Phone, MapPin, Instagram, ArrowUpRight, ShieldCheck, Lock, Award, Container } from 'lucide-react';

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-xs font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <SantosaLogo theme="blue" size="md" />
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              Santosa Tech Indonesia is a specialized enterprise software house engineering bespoke
              architecture, custom ERP, CRM, corporate LMS, and cloud-native distributed systems for global
              market leaders.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[11px] font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>99.99% Enterprise SLA Availability Guarantee</span>
            </div>
          </div>

          {/* Enterprise Suites Column */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-mono font-bold text-white text-xs uppercase tracking-wider">
              Enterprise Suites
            </h4>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <a href="#enterprise-projects" className="hover:text-blue-400 transition-colors">
                  Custom Enterprise ERP
                </a>
              </li>
              <li>
                <a href="#enterprise-projects" className="hover:text-blue-400 transition-colors">
                  Enterprise CRM & Ops
                </a>
              </li>
              <li>
                <a href="#enterprise-projects" className="hover:text-blue-400 transition-colors">
                  Corporate LMS Academy
                </a>
              </li>
              <li>
                <a href="#enterprise-projects" className="hover:text-blue-400 transition-colors">
                  Fintech Payment Core
                </a>
              </li>
              <li>
                <a href="#enterprise-projects" className="hover:text-blue-400 transition-colors">
                  IoT Fleet Telematics
                </a>
              </li>
            </ul>
          </div>

          {/* Customer & Trust Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono font-bold text-white text-xs uppercase tracking-wider">
              Assurance & Trust
            </h4>
            <ul className="space-y-2 font-mono text-xs">
              <li>
                <a href="#client-journey" className="hover:text-blue-400 transition-colors">
                  New Customer Onboarding
                </a>
              </li>
              <li>
                <a href="#trust-security" className="hover:text-blue-400 transition-colors">
                  100% IP & Source Code Transfer
                </a>
              </li>
              <li>
                <a href="#trust-security" className="hover:text-blue-400 transition-colors">
                  ISO 27001 & SOC 2 Readiness
                </a>
              </li>
              <li>
                <a href="#trust-security" className="hover:text-blue-400 transition-colors">
                  Bilateral NDA Guarantee
                </a>
              </li>
              <li>
                <a href="#container-deployment" className="hover:text-blue-400 transition-colors">
                  Docker & Kubernetes Stacks
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-mono font-bold text-white text-xs uppercase tracking-wider">
              Direct Channels
            </h4>
            <div className="space-y-2.5 font-mono text-[11px]">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-slate-200 hover:underline">
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:underline"
                >
                  {COMPANY_INFO.phone} ({COMPANY_INFO.contactPerson})
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Instagram className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                <a
                  href={COMPANY_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:underline"
                >
                  {COMPANY_INFO.instagramHandle}
                </a>
              </div>

              <div className="flex items-start gap-2 pt-1 font-sans">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                <span className="text-slate-400 text-xs">{COMPANY_INFO.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-mono">
          <div>
            © {new Date().getFullYear()} PT Santosa Teknologi Indonesia (Santosa Tech). All Rights
            Reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Enterprise Confidentiality & NDA Protected</span>
            <a href="#hero" className="text-blue-400 hover:underline">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
