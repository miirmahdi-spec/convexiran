import React from 'react';
import { useContent } from '../context/ContentContext';
import {
  ArrowLeft,
  ArrowRight,
  Download,
  Send,
  Zap,
  Shield,
  Layers,
  Activity,
  CheckCircle2,
  Cpu,
  Share2,
  BookOpen,
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const {
    content,
    language,
    selectedProductId,
    setCurrentPage,
    setSelectedBlogSlug,
    setShowQuoteModal,
    setQuoteTargetProductId,
  } = useContent();

  const isFa = language === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  // If no product selected, default to series-x-plc
  const product =
    content.products.find((p) => p.id === selectedProductId) || content.products[0];

  const handleDownloadDatasheet = () => {
    const specsText = product.specs
      .map((s) => `${s.labelEn}: ${s.valueEn} (${s.label}: ${s.value})`)
      .join('\n');
    const contentText = `CONVEX IRAN - TECHNICAL DATASHEET\n========================================\nPRODUCT: ${product.titleEn} (${product.titleFa})\nCATEGORY: ${product.categoryLabelEn}\nFIRMWARE: ${product.firmwareVersion || 'v2.4'}\n\nTECHNICAL SPECIFICATIONS:\n-------------------------\n${specsText}\n\nKEY FEATURES:\n-------------\n${product.featuresEn.map((f) => `• ${f}`).join('\n')}\n\n========================================\nConvex Iran Industrial Automation | hq@convexiran.com | +98 (21) 555-0192`;

    const blob = new Blob([contentText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${product.id}_technical_datasheet.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full industrial-grid min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs font-mono-tech text-[#8e9192]">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-white transition-colors"
          >
            {isFa ? 'صفحه اصلی' : 'Home'}
          </button>
          <span>/</span>
          <button
            onClick={() => setCurrentPage('catalog')}
            className="hover:text-white transition-colors"
          >
            {isFa ? 'کاتالوگ محصولات' : 'Catalog'}
          </button>
          <span>/</span>
          <span className="text-[#0066FF] font-bold">
            {isFa ? product.titleFa : product.titleEn}
          </span>
        </div>

        {/* Product Hero Banner */}
        <div className="relative rounded-2xl overflow-hidden glass-panel-elevated border border-white/15 h-72 md:h-96 w-full flex items-center justify-center group">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#131313]/50 to-[#131313] z-10" />
          <img
            src={product.image}
            alt={product.titleFa}
            className="w-full h-full object-cover mix-blend-lighten transition-transform duration-700 group-hover:scale-105"
          />

          {/* Active system pulse indicator */}
          <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2.5 bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-lg border border-white/10">
            <span className="w-3 h-3 rounded-full bg-[#0066FF] pulse-led" />
            <span className="font-mono-tech text-xs text-[#b3c5ff] uppercase tracking-widest">
              {isFa ? 'سیستم آماده کارکرد • ACTIVE' : 'System Active'}
            </span>
          </div>

          <div className="absolute top-6 left-6 z-20 flex items-center gap-2">
            <span className="glass-panel px-3 py-1 rounded text-xs font-mono-tech text-white border border-white/20">
              {product.firmwareVersion || 'v2.4 Firmware'}
            </span>
            <span className="glass-panel px-3 py-1 rounded text-xs font-mono-tech text-[#0066FF] border border-[#0066FF]/30 uppercase">
              {product.tagEn}
            </span>
          </div>
        </div>

        {/* Product Overview & Action Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0066FF]/10 text-[#b3c5ff] text-xs font-mono-tech">
              <span>{isFa ? product.categoryLabelFa : product.categoryLabelEn}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black text-white">
              {isFa ? product.titleFa : product.titleEn}
            </h1>
            <p className="text-base text-[#c4c7c7] leading-relaxed">
              {isFa ? product.descriptionFa : product.descriptionEn}
            </p>
            {product.detailedOverviewFa && (
              <p className="text-sm text-[#8e9192] leading-relaxed pt-2">
                {isFa ? product.detailedOverviewFa : product.detailedOverviewEn}
              </p>
            )}
          </div>

          {/* Side Action Buttons */}
          <div className="lg:col-span-4 glass-panel p-6 rounded-2xl border border-white/10 space-y-3">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <span className="text-xs font-mono-tech text-[#8e9192]">
                {isFa ? 'وضعیت دسترسی' : 'Availability'}
              </span>
              <span className="text-xs font-mono-tech text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                {isFa ? 'موجود و آماده تحویل فوری' : 'In Stock'}
              </span>
            </div>

            <button
              onClick={() => {
                setQuoteTargetProductId(product.id);
                setShowQuoteModal(true);
              }}
              className="w-full py-3.5 rounded-xl btn-primary text-xs font-mono-tech font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,102,255,0.4)]"
            >
              <span>{isFa ? 'درخواست استعلام قیمت رسمی' : 'REQUEST QUOTE'}</span>
              <Send className="w-4 h-4" />
            </button>

            <button
              onClick={handleDownloadDatasheet}
              className="w-full py-3.5 rounded-xl btn-glass text-xs font-mono-tech flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4 text-[#0066FF]" />
              <span>{isFa ? 'دانلود برگه مشخصات فنی (Datasheet)' : 'Download Specs (PDF)'}</span>
            </button>
          </div>
        </div>

        {/* Technical Specifications Table */}
        <div className="glass-panel-elevated rounded-2xl p-6 md:p-8 border border-white/15 space-y-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <h2 className="text-xl font-bold text-white font-mono-tech uppercase tracking-wider flex items-center gap-2">
              <Cpu className="w-5 h-5 text-[#0066FF]" />
              <span>{isFa ? 'مشخصات فنی و پارامترهای مهندسی' : 'Technical Specifications'}</span>
            </h2>
            <span className="text-xs font-mono-tech text-[#8e9192]">ISO 9001 Compliant</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {product.specs.map((spec, index) => (
              <div
                key={index}
                className="p-4 rounded-xl glass-panel border border-white/5 flex flex-col justify-between hover:border-[#0066FF]/30 transition-colors"
              >
                <span className="text-xs font-mono-tech text-[#8e9192] mb-1">
                  {isFa ? spec.label : spec.labelEn}
                </span>
                <span className="text-sm font-bold text-white font-mono-tech">
                  {isFa ? spec.value : spec.valueEn}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Key Features Bento */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white font-mono-tech uppercase tracking-wider">
            {isFa ? 'ویژگی‌های کلیدی و مزایای برجسته' : 'Key Architecture Features'}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(isFa ? product.featuresFa : product.featuresEn).map((feature, i) => (
              <div
                key={i}
                className="glass-panel p-6 rounded-2xl border border-white/10 glow-hover transition-all duration-300 space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-[#0066FF]/15 border border-[#0066FF]/30 flex items-center justify-center text-[#0066FF]">
                  {i === 0 ? <Zap className="w-5 h-5" /> : i === 1 ? <Shield className="w-5 h-5" /> : <Layers className="w-5 h-5" />}
                </div>
                <h4 className="font-bold text-white text-base">
                  {isFa ? `قابلیت مهندسی شماره ${i + 1}` : `Engineered Capability ${i + 1}`}
                </h4>
                <p className="text-xs text-[#c4c7c7] leading-relaxed">
                  {feature}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Related Technical Guides & Articles (SEO Internal Linking) */}
        {(() => {
          const relatedArticles = (content.blogPosts || []).filter((post) =>
            post.relatedProductIds?.includes(product.id)
          );
          if (relatedArticles.length === 0) return null;

          return (
            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#0066FF]" />
                  <h3 className="text-lg font-bold text-white font-mono-tech">
                    {isFa ? 'راهنماهای فنی و مقالات مرتبط با این قطعه' : 'Related Technical Guides & Articles'}
                  </h3>
                </div>
                <button
                  onClick={() => setCurrentPage('blog')}
                  className="text-xs text-[#0066FF] hover:underline font-mono-tech"
                >
                  {isFa ? 'مشاهده همه مقالات' : 'View all articles'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relatedArticles.map((art) => (
                  <div
                    key={art.id}
                    onClick={() => {
                      setSelectedBlogSlug(art.slug);
                      setCurrentPage('blog-post');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-[#0066FF]/40 transition-all cursor-pointer group flex items-start gap-4"
                  >
                    <img
                      src={art.coverImage}
                      alt={isFa ? art.titleFa : art.titleEn}
                      className="w-20 h-20 rounded-xl object-cover border border-white/10 bg-black/40 shrink-0"
                    />
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono-tech text-[#0066FF] uppercase">
                        {isFa ? art.categoryLabelFa : art.categoryLabelEn}
                      </span>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#0066FF] transition-colors line-clamp-2 leading-snug">
                        {isFa ? art.titleFa : art.titleEn}
                      </h4>
                      <p className="text-xs text-[#8e9192] line-clamp-1">
                        {isFa ? art.summaryFa : art.summaryEn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

        {/* Bottom CTA Banner */}
        <div className="glass-panel p-8 rounded-2xl border border-[#0066FF]/30 flex flex-col sm:flex-row items-center justify-between gap-6 bg-gradient-to-r from-[#0066FF]/15 to-transparent">
          <div className="space-y-1 text-center sm:text-right">
            <h4 className="text-xl font-bold text-white">
              {isFa ? 'نیاز به مشاوره جهت سفارش یا راه‌اندازی این قطعه دارید؟' : 'Need Technical Consultation for this Hardware?'}
            </h4>
            <p className="text-xs text-[#c4c7c7]">
              {isFa
                ? 'تیم مهندسین اتوماسیون کانوکس ایران در ساعات اداری آماده پاسخگویی هستند.'
                : 'Our application engineering specialists are available for consultation.'}
            </p>
          </div>
          <button
            onClick={() => {
              setQuoteTargetProductId(product.id);
              setShowQuoteModal(true);
            }}
            className="px-6 py-3 rounded-xl btn-primary text-xs font-mono-tech font-bold shrink-0"
          >
            {isFa ? 'درخواست استعلام قیمت' : 'Inquire Price'}
          </button>
        </div>

        {/* Product Schema.org JSON-LD for Google Rich Results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: isFa ? product.titleFa : product.titleEn,
              image: product.image,
              description: isFa ? product.descriptionFa : product.descriptionEn,
              brand: {
                '@type': 'Brand',
                name: 'Convex Iran',
              },
              offers: {
                '@type': 'Offer',
                availability: product.inStock
                  ? 'https://schema.org/InStock'
                  : 'https://schema.org/PreOrder',
                priceCurrency: 'IRR',
                price: '0',
                priceValidUntil: '2027-12-31',
              },
            }),
          }}
        />
      </div>
    </div>
  );
};
