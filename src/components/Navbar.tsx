import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Logo } from './Logo';
import {
  Menu,
  X,
  FileText,
  Phone,
  Layers,
  Info,
  Home,
  BookOpen,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentPage,
    setCurrentPage,
    language,
    setLanguage,
    setShowQuoteModal,
  } = useContent();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isFa = language === 'fa';

  const navLinks = [
    { id: 'home', labelFa: 'صفحه اصلی', labelEn: 'Home', icon: Home },
    { id: 'catalog', labelFa: 'کاتالوگ محصولات', labelEn: 'Catalog', icon: Layers },
    { id: 'blog', labelFa: 'مرکز دانش و مقالات', labelEn: 'Articles & Guides', icon: BookOpen },
    { id: 'product-detail', labelFa: 'کنترلر Series X-PLC', labelEn: 'Series X-PLC', icon: FileText },
    { id: 'about', labelFa: 'درباره ما و استانداردها', labelEn: 'About Us', icon: Info },
    { id: 'contact', labelFa: 'تماس و استعلام', labelEn: 'Contact & Quote', icon: Phone },
  ];

  return (
    <>
      <header className="fixed top-0 w-full z-40 bg-[#131313]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(0,102,255,0.08)]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
          {/* Logo */}
          <div onClick={() => setCurrentPage('home')}>
            <Logo size="md" />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const active = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setCurrentPage(link.id as any)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative ${
                    active
                      ? 'text-white bg-white/5 border border-[#0066FF]/40 shadow-[0_0_12px_rgba(0,102,255,0.2)]'
                      : 'text-[#c4c7c7] hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  {isFa ? link.labelFa : link.labelEn}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#0066FF] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs: Desktop "Contact Expert" button */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-4 py-2.5 rounded-lg btn-primary text-xs font-mono-tech font-bold uppercase tracking-wider flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{isFa ? 'تماس با کارشناس' : 'Contact Expert'}</span>
            </button>
          </div>

          {/* Mobile Menu Trigger & Mobile Language Switch */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={() => setLanguage(isFa ? 'en' : 'fa')}
              className="px-2.5 py-1.5 rounded-lg btn-glass text-xs font-mono-tech text-[#c4c7c7]"
            >
              {isFa ? 'EN' : 'فا'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg btn-glass text-[#c4c7c7] hover:text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Sidebar */}
          <div className="relative w-4/5 max-w-sm bg-[#1a1a1a] border-l border-white/10 h-full p-6 flex flex-col z-10 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <Logo size="sm" />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#c4c7c7] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-6 flex flex-col gap-2 flex-grow">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const active = currentPage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => {
                      setCurrentPage(link.id as any);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-right ${
                      active
                        ? 'bg-[#0066FF]/20 text-white border border-[#0066FF]/40'
                        : 'text-[#c4c7c7] hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#0066FF]" />
                    <span>{isFa ? link.labelFa : link.labelEn}</span>
                  </button>
                );
              })}

              {/* Bottom Actions */}
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-white/10 space-y-3">
              <button
                onClick={() => {
                  setLanguage(isFa ? 'en' : 'fa');
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 rounded-lg btn-glass text-xs font-mono-tech text-center"
              >
                {isFa ? 'تغییر به زبان انگلیسی (English)' : 'تغییر به زبان فارسی (Persian)'}
              </button>

              <button
                onClick={() => {
                  setShowQuoteModal(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full py-3 rounded-lg btn-primary text-xs font-mono-tech font-bold uppercase tracking-wider"
              >
                {isFa ? 'ثبت استعلام قیمت رسمی' : 'REQUEST OFFICIAL QUOTE'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
