import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import {
  Download,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Cpu,
  Activity,
  Truck,
  CheckCircle2,
  Sliders,
  Layers,
  Sparkles,
  Zap,
  Play,
  X,
  Gauge,
  Monitor,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const { content, language, setCurrentPage, setSelectedProductId, setShowQuoteModal } = useContent();
  const isFa = language === 'fa';
  const hero = content.hero;
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const iconMap: Record<string, any> = {
    Cpu,
    ShieldCheck,
    Activity,
    Truck,
  };

  return (
    <div className="w-full industrial-grid min-h-screen pt-20">
      {/* Hero Section - Frameless Floating Content Directly on Background Image */}
      <section className="relative flex items-center justify-center px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12 overflow-hidden border-b border-white/5">
        {/* Background Image Layer with Gradient for Clean Legibility */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div
            className="w-full h-full bg-cover bg-center opacity-45 mix-blend-luminosity filter grayscale-[20%]"
            style={{
              backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuCqAEfup49Sql7s5LHD-23SzOSF5ZnBcSwDGwPn_M3if3_0dlrtvFIY5MegzpLbBkK2DnCmB7Z8cXlbYQgsVm7RTxFkk0LjLMn971J-LP8BnqtVpx3Ogf0J0E_lbIuc5eKHnxrr7o23icMAjGIZ4KcftKfU2PafyT9yaO18jmyOYPF31M0qrVfjhHmPyGyuolFJjqqoMF0jzf9NlSNfVII0LKICe4nMd6DwBAGwTFVfTTrGbEpgpG4_CA')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/60 to-[#131313]/70" />
          <div className="absolute inset-0 bg-radial from-transparent via-[#131313]/40 to-[#131313]/90" />
        </div>

        <div className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center text-center space-y-3.5 sm:space-y-4 md:space-y-5">
          {/* Status LED Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#0066FF]/40 shadow-[0_0_15px_rgba(0,102,255,0.2)]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF] pulse-led" />
            <span className="text-[11px] sm:text-xs font-mono-tech text-[#b3c5ff] uppercase tracking-widest font-bold">
              {isFa ? hero.badgeFa : hero.badgeEn}
            </span>
          </div>

          {/* Clean Frameless Headline */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[46px] font-black text-white leading-snug tracking-tight max-w-4xl text-shadow-lg drop-shadow-md">
            {isFa ? hero.titleFa : hero.titleEn}
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm md:text-base text-[#c4c7c7] leading-relaxed max-w-2xl text-shadow">
            {isFa ? hero.subtitleFa : hero.subtitleEn}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 pt-1 sm:pt-2">
            <button
              onClick={() => setShowQuoteModal(true)}
              className="px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-xl btn-primary text-xs sm:text-sm font-mono-tech font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_0_25px_rgba(0,102,255,0.45)]"
            >
              <span>{isFa ? 'درخواست استعلام رسمی قیمت' : 'Request Official Quote'}</span>
              <ArrowIcon className="w-4 h-4" />
            </button>

            <button
              onClick={() => setCurrentPage('catalog')}
              className="px-5 sm:px-6 py-2.5 sm:py-3.5 rounded-xl bg-black/50 backdrop-blur-md hover:bg-white/10 border border-white/20 text-xs sm:text-sm font-mono-tech text-white flex items-center gap-2 transition-all"
            >
              <Layers className="w-4 h-4 text-[#0066FF]" />
              <span>{isFa ? 'مشاهده کاتالوگ تجهیزات' : 'View Catalog'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Industrial Video Demonstration + 3 Metric Stats Bento Layout */}
      <section className="py-6 sm:py-8 md:py-10 px-3 sm:px-4 md:px-8 max-w-7xl mx-auto">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono-tech text-[#0066FF] uppercase tracking-widest block mb-0.5">
              {isFa ? 'پایش و دموی صنعتی' : 'DEMONSTRATION & METRICS'}
            </span>
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white">
              {isFa ? 'مهندسی شده برای قابلیت اطمینان حداکثری و دقت مطلق' : 'Engineered for Extreme Reliability & Absolute Precision'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#8e9192] max-w-sm">
            {isFa
              ? 'تلفیق استحکام فیزیکی با دقت نرم‌افزاری مدرن در بالاترین سطح استاندارد.'
              : 'Precision telemetry and deterministic performance.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-stretch">
          {/* Video Player Box (7 Cols on Desktop) */}
          <div className="lg:col-span-7 flex flex-col">
            <div
              onClick={() => setIsVideoModalOpen(true)}
              className="glass-panel rounded-2xl overflow-hidden border border-white/15 relative group cursor-pointer aspect-video max-h-72 sm:max-h-80 lg:max-h-none w-full flex-1 flex flex-col justify-between p-4 sm:p-5 glow-hover transition-all duration-300 shadow-[0_0_25px_rgba(0,102,255,0.1)]"
            >
              {/* Background Video Poster */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 opacity-60"
                style={{
                  backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A')`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/50 to-black/40" />

              {/* Top Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] sm:text-[11px] font-mono-tech text-[#b3c5ff] flex items-center gap-1.5">
                  <Monitor className="w-3 h-3 text-[#0066FF]" />
                  <span>{isFa ? 'دموی زنده // خط مونتاژ هوشمند' : 'LIVE DEMO // AUTOMATION LINE'}</span>
                </span>
                <span className="text-[10px] font-mono-tech text-[#8e9192] bg-black/50 px-2 py-0.5 rounded">
                  4K 60FPS
                </span>
              </div>

              {/* Center Glowing Play Button */}
              <div className="relative z-10 flex flex-col items-center justify-center my-auto py-2">
                <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#0066FF] flex items-center justify-center shadow-[0_0_30px_rgba(0,102,255,0.6)] group-hover:scale-110 transition-transform duration-300">
                  <Play className="w-5 h-5 sm:w-7 sm:h-7 text-white fill-white ml-0.5" />
                </div>
                <span className="text-[11px] sm:text-xs font-mono-tech text-white font-bold mt-2 tracking-wider group-hover:text-[#b3c5ff] transition-colors">
                  {isFa ? 'مشاهده ویدیوی معرفی تجهیزات' : 'WATCH DEMONSTRATION'}
                </span>
              </div>

              {/* Bottom Video Info */}
              <div className="relative z-10 flex items-center justify-between pt-3 border-t border-white/10">
                <div>
                  <span className="text-[9px] sm:text-[10px] font-mono-tech text-[#0066FF] font-bold block uppercase">
                    DEMONSTRATION // 01
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold text-white">
                    {isFa ? 'دقت و همگام‌سازی بی‌درنگ در شرایط پرنوسان' : 'Real-time Deterministic Precision'}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-mono-tech text-[#8e9192]">
                  <span>02:45</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Metric Stat Boxes beside the Video (5 Cols on Desktop / 3 cols on mobile) */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3 justify-between">
            {/* Stat 1 */}
            <div className="glass-panel p-4 sm:p-5 rounded-2xl border-r-2 border-r-[#0066FF] flex items-center justify-between glow-hover transition-all">
              <div>
                <div className="text-[11px] font-mono-tech text-[#8e9192] uppercase mb-1">
                  {isFa ? hero.stat1LabelFa : hero.stat1LabelEn}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white font-mono-tech tracking-tight">
                  {hero.stat1Value}
                </div>
                <div className="text-[10px] text-[#8e9192] mt-0.5">
                  {isFa ? 'در سخت‌ترین شرایط صنعتی' : 'In harsh industrial setups'}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#0066FF]/10 border border-[#0066FF]/20 flex items-center justify-center text-[#0066FF] shrink-0">
                <Zap className="w-6 h-6" />
              </div>
            </div>

            {/* Stat 2 */}
            <div className="glass-panel p-4 sm:p-5 rounded-2xl border-r-2 border-r-[#0066FF] flex items-center justify-between glow-hover transition-all">
              <div>
                <div className="text-[11px] font-mono-tech text-[#8e9192] uppercase mb-1">
                  {isFa ? hero.stat2LabelFa : hero.stat2LabelEn}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white font-mono-tech tracking-tight">
                  {hero.stat2Value}
                </div>
                <div className="text-[10px] text-[#8e9192] mt-0.5">
                  {isFa ? 'کالیبراسیون میکروثانیه‌ای' : 'Sub-millisecond calibration'}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-[#0066FF]/10 border border-[#0066FF]/20 flex items-center justify-center text-[#0066FF] shrink-0">
                <Sliders className="w-6 h-6" />
              </div>
            </div>

            {/* Stat 3 */}
            <div className="glass-panel p-4 sm:p-5 rounded-2xl border-r-2 border-r-[#0066FF] flex items-center justify-between glow-hover transition-all">
              <div>
                <div className="text-[11px] font-mono-tech text-[#8e9192] uppercase mb-1">
                  {isFa ? 'نصب و راه‌اندازی‌های فعال' : 'Active Installations'}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-[#b3c5ff] font-mono-tech tracking-tight">
                  {content.about.activeInstallations}
                </div>
                <div className="text-[10px] text-[#8e9192] mt-0.5">
                  {isFa ? 'در کارخانجات و خطوط سراسر کشور' : 'Across regional industrial plants'}
                </div>
              </div>
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#0066FF] shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Modal (Popup Player) */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="relative w-full max-w-4xl glass-panel-elevated rounded-3xl p-6 border border-white/20 space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0066FF] pulse-led" />
                <h3 className="text-sm font-bold text-white font-mono-tech">
                  {isFa ? 'ویدیوی عملکرد سیستم‌های اتوماسیون صنعتی کانوکس ایران' : 'Convex Iran Industrial Automation Video Showcase'}
                </h3>
              </div>
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="p-2 rounded-xl btn-glass text-[#8e9192] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black/90 relative border border-white/10 flex items-center justify-center">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A"
                alt="Demo"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-3 bg-black/40">
                <div className="w-16 h-16 rounded-full bg-[#0066FF]/20 border border-[#0066FF] flex items-center justify-center text-[#0066FF] animate-pulse">
                  <Monitor className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-white">
                  {isFa ? 'تست و کالیبراسیون صنعتی کنترلرهای Series X-PLC' : 'Series X-PLC Factory Precision Test'}
                </h4>
                <p className="text-xs text-[#c4c7c7] max-w-md">
                  {isFa
                    ? 'پاسخ‌دهی دینامیک بالا، حذف کامل نویزهای الکترومغناطیسی و تست پیوسته در بار کاری حداکثری'
                    : 'High dynamic performance, EMI noise immunity, and deterministic sub-millisecond motion control'}
                </p>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setIsVideoModalOpen(false)}
                className="px-5 py-2.5 rounded-xl btn-glass text-xs font-mono-tech text-white"
              >
                {isFa ? 'بستن ویدیو' : 'Close Video'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Industrial Automation Hardware Catalog Grid / Slider */}
      <section className="py-10 md:py-16 px-3 sm:px-4 md:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-3">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#0066FF]/10 text-[#b3c5ff] text-[11px] font-mono-tech mb-1">
              <span>{isFa ? 'محصولات و تجهیزات صنعتی' : 'INDUSTRIAL CATALOG'}</span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
              {isFa ? 'مجموعه قطعات و کنترلرهای صنعتی کانوکس' : 'Industrial Automation Hardware & Controllers'}
            </h2>
            <p className="text-xs sm:text-sm text-[#8e9192] mt-1">
              {isFa ? 'کنترلرها، شیرهای پنوماتیک، سنسورهای دقیق و تجهیزات شبکه با بالاترین استاندارد کیفی' : 'Engineered PLCs, pneumatic valves, proximity sensors & modules'}
            </p>
          </div>
          <button
            onClick={() => setCurrentPage('catalog')}
            className="text-xs sm:text-sm text-[#0066FF] hover:underline flex items-center gap-1.5 font-mono-tech font-bold"
          >
            <span>{isFa ? 'مشاهده کاتالوگ جامع محصولات' : 'View Full Catalog'}</span>
            <ArrowIcon className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Unified Product Cards Grid (4 items for perfect symmetry: 4 cols on desktop, 2x2 grid on mobile/tablet) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {content.products.slice(0, 4).map((prod) => (
            <div
              key={prod.id}
              onClick={() => {
                setSelectedProductId(prod.id);
                setCurrentPage('product-detail');
              }}
              className="glass-panel rounded-2xl overflow-hidden border border-white/10 hover:border-[#0066FF]/60 glow-hover transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              {/* Product Image Box */}
              <div className="relative h-44 sm:h-48 overflow-hidden bg-[#181a1a] flex items-center justify-center p-3">
                <img
                  src={prod.image}
                  alt={isFa ? prod.titleFa : prod.titleEn}
                  className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500 opacity-85 group-hover:opacity-100"
                />
                <div className="absolute top-2.5 right-2.5">
                  <span className="px-2.5 py-0.5 rounded-full bg-black/75 backdrop-blur-md text-[10px] font-mono-tech text-[#b3c5ff] border border-white/10">
                    {isFa ? prod.categoryLabelFa : prod.categoryLabelEn}
                  </span>
                </div>
                {prod.id === 'series-x-plc' && (
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2 py-0.5 rounded-full bg-[#0066FF]/80 text-white text-[9px] font-mono-tech font-bold">
                      {isFa ? 'شاخص' : 'FLAGSHIP'}
                    </span>
                  </div>
                )}
              </div>

              {/* Product Details Content */}
              <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between space-y-3">
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-white group-hover:text-[#0066FF] transition-colors leading-snug line-clamp-1">
                    {isFa ? prod.titleFa : prod.titleEn}
                  </h3>
                  <p className="text-xs text-[#8e9192] line-clamp-2 mt-1.5 leading-relaxed">
                    {isFa ? prod.descriptionFa : prod.descriptionEn}
                  </p>
                </div>

                {/* Card Footer */}
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono-tech">
                  <span className="text-[#0066FF] flex items-center gap-1 font-bold group-hover:translate-x-[-2px] transition-transform">
                    <span>{isFa ? 'مشاهده مشخصات' : 'Details'}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-[11px] text-[#8e9192] bg-white/5 px-2 py-0.5 rounded">
                    {prod.inStock ? (isFa ? 'موجود در انبار' : 'In Stock') : (isFa ? 'سفارشی' : 'On Order')}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Technical Articles & Engineering Insights (SEO & Authority Boost) */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto border-t border-white/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-mono-tech text-[#0066FF] uppercase tracking-widest block mb-1">
              {isFa ? 'مرکز دانش و آموزش فنی' : 'ENGINEERING KNOWLEDGE'}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              {isFa ? 'تازه‌ترین تحلیل‌ها و مقالات تخصصی اتوماسیون' : 'Latest Technical Articles & Guides'}
            </h2>
          </div>
          <button
            onClick={() => setCurrentPage('blog')}
            className="text-sm text-[#0066FF] hover:underline flex items-center gap-1 font-mono-tech"
          >
            <span>{isFa ? 'مشاهده همه مقالات و راهنماها' : 'View All Articles'}</span>
            <ArrowIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(content.blogPosts || []).slice(0, 3).map((post) => (
            <div
              key={post.id}
              onClick={() => {
                setCurrentPage('blog-post');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="glass-panel rounded-2xl p-5 border border-white/10 hover:border-[#0066FF]/50 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="h-40 rounded-xl overflow-hidden bg-black/40 border border-white/10 relative">
                  <img
                    src={post.coverImage}
                    alt={isFa ? post.titleFa : post.titleEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 right-2.5">
                    <span className="px-2.5 py-1 rounded bg-black/70 backdrop-blur-md text-[10px] font-mono-tech text-[#b3c5ff]">
                      {isFa ? post.categoryLabelFa : post.categoryLabelEn}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] font-mono-tech text-[#8e9192] block">
                  {isFa ? post.publishDateFa : post.publishDateEn} • {isFa ? post.readTimeFa : post.readTimeEn}
                </span>

                <h3 className="font-bold text-sm md:text-base text-white group-hover:text-[#0066FF] transition-colors line-clamp-2 leading-snug">
                  {isFa ? post.titleFa : post.titleEn}
                </h3>

                <p className="text-xs text-[#8e9192] line-clamp-2 leading-relaxed">
                  {isFa ? post.summaryFa : post.summaryEn}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono-tech text-[#0066FF] font-bold">
                <span>{isFa ? 'مطالعه مقاله' : 'Read Article'}</span>
                <ArrowIcon className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Global Standards Banner */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="glass-panel rounded-2xl p-8 border border-white/10 text-center space-y-6">
          <div className="max-w-2xl mx-auto space-y-2">
            <h3 className="text-xl md:text-2xl font-bold text-white">
              {isFa ? 'انطباق با استانداردهای بین‌المللی و تضمین کیفیت' : 'Uncompromising Global Engineering Standards'}
            </h3>
            <p className="text-xs md:text-sm text-[#8e9192]">
              {isFa
                ? 'تمامی محصولات کانوکس ایران تحت آزمون‌های سخت‌گیرانه مقاومت محیطی، تداخل الکترومغناطیسی و ایمنی عملکردی تولید می‌شوند.'
                : 'Engineered in compliance with ISO and IEC industrial automation benchmarks.'}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {content.standards.map((std) => (
              <div key={std.id} className="glass-panel p-4 rounded-xl flex flex-col items-center justify-center text-center space-y-1">
                <CheckCircle2 className="w-6 h-6 text-[#0066FF]" />
                <span className="font-bold text-white text-sm font-mono-tech">{std.title}</span>
                <span className="text-[11px] text-[#8e9192]">{isFa ? std.subtitleFa : std.subtitleEn}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
