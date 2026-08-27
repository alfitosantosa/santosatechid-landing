import React, { useState } from 'react';
import { COMPANY_INFO } from '../data';
import { useLanguage } from '../i18n';
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Send,
  CheckCircle,
  Copy,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  ExternalLink,
  Lock,
} from 'lucide-react';
import { SantosaLogo } from './Logo';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    projectType: 'Custom Enterprise ERP (Multi-Entity & Supply Chain)',
    timeline: 'Immediate (Within 4 Weeks)',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const subject = encodeURIComponent(
      `[Enterprise Architecture RFP] ${formData.company || formData.name} - ${formData.projectType}`
    );
    const body = encodeURIComponent(`Halo Tim Santosa Tech Indonesia,

Nama: ${formData.name}
Perusahaan: ${formData.company}
Email: ${formData.email}
Phone/WhatsApp: ${formData.phone}
Kategori Sistem: ${formData.projectType}
Timeline Target: ${formData.timeline}

Pesan & Kebutuhan Proyek:
${formData.message}

Diajukan via Web Profil Santosa Tech Indonesia.`);

    window.open(`mailto:${COMPANY_INFO.email}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <section
      id="contact"
      className="py-24 bg-slate-950 text-slate-100 relative border-t border-slate-800 bg-tech-grid"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/70 border border-blue-800/60 text-blue-300 text-xs font-mono uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5 text-blue-400" />
            <span>{t('contact.tag')}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4 font-mono">
            {t('contact.title')}
          </h2>
          <p className="text-base text-slate-400 leading-relaxed font-sans">
            {t('contact.desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Contact Details & Headquarters */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 space-y-6 shadow-xl">
              <div>
                <SantosaLogo theme="blue" size="md" className="mb-4" />
                <h3 className="text-lg font-bold text-white font-mono">
                  PT Santosa Teknologi Indonesia
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  Enterprise Software House • Custom Systems & Cloud Architecture
                </p>
              </div>

              {/* Direct Channels */}
              <div className="space-y-4 font-mono text-xs">
                {/* WhatsApp CS */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 flex items-start justify-between group">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800 shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase block">
                        {t('contact.instant_wa')}
                      </span>
                      <a
                        href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                          'Halo Santosa Tech Indonesia, saya ingin berkonsultasi mengenai solusi software enterprise untuk perusahaan kami.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-white hover:text-emerald-400 font-mono transition-colors"
                      >
                        {COMPANY_INFO.phone} ({COMPANY_INFO.contactPerson})
                      </a>
                      <div className="text-[11px] text-emerald-400 flex items-center gap-1 mt-0.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>Online • Average response &lt; 15 mins</span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.phone, 'phone')}
                    className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-900 border border-slate-800 text-xs cursor-pointer"
                    title="Copy Phone Number"
                  >
                    {copiedField === 'phone' ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Email Direct */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 flex items-start justify-between group">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-blue-950 text-blue-400 border border-blue-800 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase block">
                        Official Enterprise Inquiries
                      </span>
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="text-sm font-bold text-white hover:text-blue-400 font-mono transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Formal RFP & NDA Submissions
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.email, 'email')}
                    className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-900 border border-slate-800 text-xs cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Instagram */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 flex items-start justify-between group">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-purple-950 text-purple-400 border border-purple-800 shrink-0">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase block">
                        Official Instagram
                      </span>
                      <a
                        href={COMPANY_INFO.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-bold text-white hover:text-purple-400 font-mono transition-colors flex items-center gap-1.5"
                      >
                        <span>{COMPANY_INFO.instagramHandle}</span>
                        <ExternalLink className="w-3 h-3 text-slate-500" />
                      </a>
                      <div className="text-[11px] text-slate-400 mt-0.5">
                        Tech updates, engineering culture & announcements
                      </div>
                    </div>
                  </div>
                </div>

                {/* Registered Address */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/90 flex items-start justify-between group">
                  <div className="flex items-start gap-3">
                    <div className="p-2.5 rounded-lg bg-indigo-950 text-indigo-400 border border-indigo-800 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] text-slate-400 uppercase block">
                        Registered Headquarters
                      </span>
                      <p className="text-xs text-slate-200 font-medium leading-relaxed mt-0.5 font-sans">
                        {COMPANY_INFO.address}
                      </p>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(
                          'Jl. Rukun No.54 RT005 RW002 Setu Cipayung Jakarta Timur 13880'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-blue-400 hover:underline inline-flex items-center gap-1 mt-1.5"
                      >
                        <span>Open on Google Maps</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(COMPANY_INFO.address, 'address')}
                    className="p-1.5 text-slate-400 hover:text-white rounded bg-slate-900 border border-slate-800 text-xs cursor-pointer"
                    title="Copy Address"
                  >
                    {copiedField === 'address' ? (
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>

              {/* SLA Response Badge */}
              <div className="p-3.5 rounded-lg bg-blue-950/40 border border-blue-800/50 flex items-center gap-3">
                <Clock className="w-5 h-5 text-blue-400 shrink-0" />
                <div className="text-xs text-slate-300">
                  <span className="font-bold text-white block">2-Hour SLA Response Time</span>
                  Every inquiry is reviewed directly by a Senior Solutions Architect.
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
                <div>
                  <h3 className="text-xl font-bold text-white font-mono">
                    {t('contact.title')}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Fill out your project specifications for a preliminary technical review.
                  </p>
                </div>
                <ShieldCheck className="w-6 h-6 text-blue-400" />
              </div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 font-mono">
                  <div className="w-16 h-16 bg-emerald-950/80 border border-emerald-600 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-white">Inquiry Dispatched</h4>
                  <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, {formData.name}. Your architectural brief has been dispatched. Our
                    Principal Architect will review your requirements and respond within 2 business
                    hours.
                  </p>
                  <div className="pt-4">
                    <a
                      href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                        `Halo Santosa Tech, saya ${formData.name} dari ${formData.company}. Saya baru saja mengirimkan formulir konsultasi untuk ${formData.projectType}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Speed Up via WhatsApp CS</span>
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-300 mb-1.5">
                        {t('contact.form_name')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Santosa"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-300 mb-1.5">
                        {t('contact.form_company')} *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. PT Enterprise Nusantara"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-300 mb-1.5">
                        {t('contact.form_email')} *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-300 mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+62 812 3456 7890"
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-semibold text-slate-300 mb-1.5">
                        {t('contact.form_service')}
                      </label>
                      <select
                        value={formData.projectType}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                      >
                        <option>Custom Enterprise ERP (Multi-Entity & Supply Chain)</option>
                        <option>Enterprise CRM & Sales Operations Suite</option>
                        <option>Corporate Enterprise LMS (SCORM Compliant)</option>
                        <option>Fintech High-Throughput Payment Engine</option>
                        <option>IoT Fleet Telematics & Logistics Control Tower</option>
                        <option>Bespoke Microservices & Cloud Modernization</option>
                        <option>Zero-Trust Security & ISO 27001 Audit</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-semibold text-slate-300 mb-1.5">
                        Anticipated Timeline
                      </label>
                      <select
                        value={formData.timeline}
                        onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                      >
                        <option>Immediate (Within 4 Weeks)</option>
                        <option>Q1 / Q2 Roadmap</option>
                        <option>Long-Term Strategic Evolution</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-semibold text-slate-300 mb-1.5">
                      {t('contact.form_msg')} *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Detail current architecture bottlenecks, desired throughput (TPS), cloud preferences, or integration goals..."
                      className="w-full px-3.5 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 resize-none font-sans"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 px-6 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/40 active:scale-98 cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>{t('contact.form_submit')}</span>
                    </button>
                    <div className="flex items-center justify-center gap-2 text-[11px] text-slate-500 text-center mt-2.5">
                      <Lock className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Mutual NDA guaranteed. All architectural discussions remain strictly confidential.</span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
