import React from 'react';
import { useContent } from '../context/ContentContext';
import {
  CheckCircle2,
  Shield,
  Leaf,
  Award,
  Factory,
  Globe,
  ArrowLeft,
  ArrowRight,
  TrendingUp,
  Cpu,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { content, language, setCurrentPage, setShowQuoteModal } = useContent();
  const isFa = language === 'fa';
  const about = content.about;
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const certIcons: Record<string, any> = {
    CheckCircle2,
    Shield,
    Leaf,
    Award,
  };

  return (
    <div className="w-full industrial-grid min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Hero Section */}
        <div className="relative rounded-2xl overflow-hidden glass-panel-elevated border border-white/15 p-8 md:p-14">
          <div className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPI6eqm5p20x_H98xqNs1dKUlprpAM3wXW8y5gShVAuJEGebgkHSBq1OAbNAPLRwy7rpX4OY5gw0inYQnWJufw-tCaXc-8HZ7PA8aUrdKUZDF47sJiLehmqm4bFy_eEfJ2WpWVYPqO5a6-ynmSNpweoUBcM1pG-Jtc1-HnkvnixS-vkpGQ_VObpPYb6u2CCh6bKKZuQdrA6wk2G-bssPWzDw1rnofNBgD6TyRgm50R-rWf-3nitqd8sA')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#131313] via-[#131313]/90 to-transparent" />

          <div className="relative z-10 max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0066FF]/15 text-[#b3c5ff] text-xs font-mono-tech border border-[#0066FF]/40">
              <span className="w-2 h-2 rounded-full bg-[#0066FF] pulse-led" />
              <span>{isFa ? 'درباره کانوکس ایران' : 'ABOUT CONVEX IRAN'}</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight">
              {isFa ? about.heroTitleFa : about.heroTitleEn}
            </h1>

            <p className="text-base text-[#c4c7c7] leading-relaxed">
              {isFa ? about.heroDescFa : about.heroDescEn}
            </p>
          </div>
        </div>

        {/* Mission & Vision Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Mission Card (7 Cols) */}
          <div className="md:col-span-7 glass-panel rounded-2xl p-8 border border-white/10 glow-hover transition-all duration-300 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0066FF]/15 flex items-center justify-center text-[#0066FF]">
                <Cpu className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-white">
                {isFa ? about.missionTitleFa : about.missionTitleEn}
              </h2>
              <p className="text-sm text-[#c4c7c7] leading-relaxed">
                {isFa ? about.missionTextFa : about.missionTextEn}
              </p>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono-tech text-[#0066FF]">
              <span className="px-2.5 py-1 rounded bg-[#0066FF]/10">{isFa ? 'پایداری بدون وقفه' : 'Zero-Downtime'}</span>
              <span className="px-2.5 py-1 rounded bg-[#0066FF]/10">{isFa ? 'دقت فوق‌العاده' : 'Precision'}</span>
              <span className="px-2.5 py-1 rounded bg-[#0066FF]/10">{isFa ? 'نوآوری بومی' : 'Innovation'}</span>
            </div>
          </div>

          {/* Stats & Vision 2030 (5 Cols) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {/* Stat Card */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono-tech text-[#8e9192] uppercase block mb-1">
                  {isFa ? 'خطوط و پروژه‌های فعال' : 'Active Installations'}
                </span>
                <span className="text-4xl font-black text-white font-mono-tech">
                  {about.activeInstallations}
                </span>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-[#0066FF]">
                <Factory className="w-8 h-8" />
              </div>
            </div>

            {/* Vision 2030 Card */}
            <div className="glass-panel rounded-2xl p-6 border border-white/10 glow-hover transition-all flex-grow flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center gap-2 text-[#0066FF] text-xs font-mono-tech mb-2">
                  <TrendingUp className="w-4 h-4" />
                  <span>{about.visionYear}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {isFa ? about.visionTitleFa : about.visionTitleEn}
                </h3>
                <p className="text-xs text-[#c4c7c7] leading-relaxed">
                  {isFa ? about.visionTextFa : about.visionTextEn}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Global Standards Grid */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono-tech text-[#0066FF] uppercase tracking-widest block">
              {isFa ? 'گواهینامه‌ها و استانداردها' : 'GLOBAL STANDARDS'}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {isFa ? 'انطباق کامل با موازین سخت‌گیرانه بین‌المللی' : 'Uncompromising Global Engineering Standards'}
            </h2>
            <p className="text-xs md:text-sm text-[#8e9192]">
              {isFa
                ? 'پروتکل‌های مهندسی و تولید در کانوکس ایران با معتبرترین بنچمارک‌های صنعتی اروپا و استانداردهای IEC و ISO مطابقت دارند.'
                : 'Our manufacturing lines conform to strict European and international industrial benchmarks.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {content.standards.map((cert) => {
              const Icon = certIcons[cert.icon] || CheckCircle2;
              return (
                <div
                  key={cert.id}
                  className="glass-panel p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center space-y-3 glow-hover transition-all group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#0066FF]/10 flex items-center justify-center text-[#0066FF] group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>
                  <span className="text-base font-bold text-white font-mono-tech">
                    {cert.title}
                  </span>
                  <span className="text-xs text-[#8e9192]">
                    {isFa ? cert.subtitleFa : cert.subtitleEn}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="glass-panel-elevated p-8 rounded-2xl border border-white/15 text-center space-y-4">
          <h3 className="text-xl md:text-2xl font-bold text-white">
            {isFa ? 'آماده همکاری در پروژه‌های اتوماسیون صنعتی مقیاس‌بزرگ' : 'Ready to Collaborate on Large-Scale Automation?'}
          </h3>
          <p className="text-xs md:text-sm text-[#c4c7c7] max-w-xl mx-auto">
            {isFa
              ? 'جهت بررسی فنی خطوط تولید، استعلام قطعات یا دریافت مشاوره با تیم مهندسی کانوکس ایران در ارتباط باشید.'
              : 'Connect with our specialists for custom integration strategies and bulk procurement.'}
          </p>
          <div className="pt-2 flex justify-center gap-4">
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-3 rounded-xl btn-primary text-xs font-mono-tech font-bold flex items-center gap-2"
            >
              <span>{isFa ? 'تماس با کارشناسان' : 'Contact Specialists'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
