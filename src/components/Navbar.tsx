import React, { useState, useEffect } from 'react';
import { SantosaLogo } from './Logo';
import { COMPANY_INFO } from '../data';
import { useLanguage, Language } from '../i18n';
import { Phone, Menu, X, ArrowUpRight, Globe, ChevronDown, Check } from 'lucide-react';

interface NavbarProps {
  onOpenEstimator?: () => void;
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEstimator, onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const languagesList: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English (US)', flag: '🇺🇸' },
    { code: 'id', label: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'zh', label: '中文 (简体)', flag: '🇨🇳' },
    { code: 'ja', label: '日本語', flag: '🇯🇵' },
  ];

  const currentLangObj = languagesList.find((l) => l.code === language) || languagesList[0];

  const navLinks = [
    { label: t('nav.projects'), href: '#enterprise-projects' },
    { label: t('nav.client_journey'), href: '#client-journey' },
    { label: t('nav.trust'), href: '#trust-security' },
    { label: t('nav.solutions'), href: '#solutions' },
    { label: t('nav.architecture'), href: '#architecture' },
    { label: t('nav.estimator'), href: '#estimator' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/40 py-2.5'
            : 'bg-slate-950/60 backdrop-blur-sm py-4 border-b border-slate-800/40'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2 group focus:outline-none">
            <SantosaLogo theme="blue" size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-mono font-medium text-slate-300 hover:text-blue-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Center */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Language Switcher Dropdown */}
            <div className="relative">
              <button
                id="language-selector-button"
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 text-xs font-mono transition-all cursor-pointer"
                title="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-blue-400" />
                <span className="hidden sm:inline">{currentLangObj.flag} {currentLangObj.code.toUpperCase()}</span>
                <span className="sm:hidden">{currentLangObj.flag}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {langDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl py-1 z-50 animate-fadeIn">
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 border-b border-slate-800">
                    Choose Language
                  </div>
                  {languagesList.map((item) => (
                    <button
                      key={item.code}
                      onClick={() => {
                        setLanguage(item.code);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-left transition-colors cursor-pointer ${
                        language === item.code
                          ? 'bg-blue-600/20 text-blue-400 font-bold'
                          : 'text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{item.flag}</span>
                        <span>{item.label}</span>
                      </span>
                      {language === item.code && <Check className="w-3.5 h-3.5 text-blue-400" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* WhatsApp Direct Quick Action */}
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappRaw}?text=${encodeURIComponent(
                'Halo Santosa Tech Indonesia, saya ingin berkonsultasi mengenai solusi software enterprise untuk perusahaan kami.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-semibold rounded-lg bg-emerald-950/40 text-emerald-300 border border-emerald-800/50 hover:bg-emerald-900/50 hover:border-emerald-600 transition-all"
              title="Chat with Santosa CS on WhatsApp"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t('nav.whatsapp_btn')}</span>
            </a>

            {/* Primary CTA */}
            <a
              href="#contact"
              onClick={onOpenContact}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono font-bold uppercase tracking-wider rounded-lg bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-900/30 transition-all active:scale-95"
            >
              <span>{t('nav.consult_btn')}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            {/* Mobile Menu Button */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-drawer-overlay"
          className="fixed inset-0 z-40 bg-slate-950/98 backdrop-blur-lg xl:hidden pt-20 px-6 flex flex-col justify-between pb-8 animate-fadeIn overflow-y-auto"
        >
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <SantosaLogo theme="blue" size="sm" />
              <span className="text-xs text-blue-400 font-mono">Enterprise Software</span>
            </div>

            {/* Mobile Language Picker */}
            <div className="py-2">
              <div className="text-[11px] font-mono text-slate-400 mb-2 uppercase tracking-wider">
                Select Language
              </div>
              <div className="grid grid-cols-2 gap-2">
                {languagesList.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => {
                      setLanguage(item.code);
                    }}
                    className={`flex items-center gap-2 p-2 rounded-lg text-xs font-mono border transition-all ${
                      language === item.code
                        ? 'bg-blue-600 text-white border-blue-400'
                        : 'bg-slate-900 text-slate-300 border-slate-800'
                    }`}
                  >
                    <span>{item.flag}</span>
                    <span>{item.label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-mono text-slate-200 hover:text-blue-400 py-2 border-b border-slate-900 transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-3 pt-6 border-t border-slate-800 mt-6">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsappRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-900/60 text-emerald-200 border border-emerald-700/50 font-mono font-semibold text-xs"
            >
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Santosa CS ({COMPANY_INFO.phone})</span>
            </a>
            <a
              href="#contact"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenContact) onOpenContact();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-blue-600 text-white font-mono font-bold text-xs uppercase tracking-wider"
            >
              <span>{t('nav.consult_btn')}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
