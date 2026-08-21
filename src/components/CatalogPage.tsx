import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { Product } from '../types';
import { Search, Download, Filter, ArrowLeft, ArrowRight, ShieldCheck, CheckCircle2, Cpu } from 'lucide-react';

export const CatalogPage: React.FC = () => {
  const { content, language, setCurrentPage, setSelectedProductId, setShowQuoteModal, setQuoteTargetProductId } = useContent();
  const isFa = language === 'fa';
  const ArrowIcon = isFa ? ArrowLeft : ArrowRight;

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', labelFa: 'همه تجهیزات', labelEn: 'All Components' },
    { id: 'plc', labelFa: 'سیستم‌های PLC', labelEn: 'PLC Systems' },
    { id: 'valves', labelFa: 'شیرهای پروپرشنال', labelEn: 'Control Valves' },
    { id: 'sensors', labelFa: 'سنسورهای هوشمند', labelEn: 'Smart Sensors' },
    { id: 'network', labelFa: 'شبکه و سوئیچ صنعتی', labelEn: 'Industrial Network' },
    { id: 'motion', labelFa: 'سرو درایو و موشن', labelEn: 'Motion Systems' },
  ];

  const filteredProducts = content.products.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      product.titleFa.toLowerCase().includes(query) ||
      product.titleEn.toLowerCase().includes(query) ||
      product.descriptionFa.toLowerCase().includes(query) ||
      product.descriptionEn.toLowerCase().includes(query) ||
      product.tagEn.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const handleDownloadCatalog = () => {
    // Generate text/PDF simulation
    const catalogSummary = content.products.map(p => `• ${p.titleEn} (${p.titleFa}) - Category: ${p.categoryLabelEn}\nSpecs: ${p.specs.map(s => `${s.labelEn}: ${s.valueEn}`).join(', ')}`).join('\n\n');
    const blob = new Blob([`CONVEX IRAN - INDUSTRIAL AUTOMATION PRODUCT CATALOG\n\n${catalogSummary}\n\nContact: hq@convexiran.com | +98 (21) 555-0192`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Convex_Iran_Industrial_Catalog_2024.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full industrial-grid min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        {/* Header Title & Catalog Download */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/10 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0066FF]/10 text-[#b3c5ff] text-xs font-mono-tech mb-3">
              <span>{isFa ? 'کاتالوگ رسمی تجهیزات' : 'OFFICIAL COMPONENT CATALOG'}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
              {isFa ? 'کاتالوگ تجهیزات و ادوات اتوماسیون' : 'Component & Hardware Catalog'}
            </h1>
            <p className="text-sm md:text-base text-[#c4c7c7] mt-2 max-w-2xl">
              {isFa
                ? 'مرور کامل سخت‌افزارهای اتوماسیون صنعتی با دقت فوق‌العاده، پایداری در نویزهای شدید و قابلیت سفارشی‌سازی برای صنایع سنگین.'
                : 'Browse our comprehensive portfolio of high-precision automation controllers, valves, sensors, and motion drives.'}
            </p>
          </div>

          <button
            onClick={handleDownloadCatalog}
            className="px-5 py-3 rounded-xl btn-glass text-xs font-mono-tech flex items-center gap-2.5 text-white hover:text-[#0066FF] border-white/15 shrink-0"
          >
            <Download className="w-4 h-4 text-[#0066FF]" />
            <span>{isFa ? 'دانلود کاتالوگ جامع (PDF)' : 'Full Catalog (PDF)'}</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search Input */}
          <div className="md:col-span-4 relative">
            <Search className="w-4 h-4 text-[#8e9192] absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={isFa ? 'جستجو در نام قطعه، مشخصات، پارت نامبر...' : 'Search model, specs, part number...'}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full glass-input rounded-xl pr-10 pl-4 py-3 text-sm placeholder:text-[#8e9192]"
            />
          </div>

          {/* Category Tabs */}
          <div className="md:col-span-8 flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-mono-tech whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#0066FF] text-white border border-[#0066FF] shadow-[0_0_15px_rgba(0,102,255,0.4)]'
                    : 'glass-panel text-[#c4c7c7] hover:text-white border-white/10'
                }`}
              >
                {isFa ? cat.labelFa : cat.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center glass-panel rounded-2xl border border-white/10 space-y-3">
            <Cpu className="w-12 h-12 text-[#8e9192] mx-auto opacity-50" />
            <h3 className="text-lg font-bold text-white">
              {isFa ? 'موردی با این مشخصات یافت نشد' : 'No components found'}
            </h3>
            <p className="text-xs text-[#8e9192]">
              {isFa ? 'لطفاً عبارت جستجو یا فیلتر دسته‌بندی را تغییر دهید.' : 'Try adjusting your search keywords or category filters.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="glass-panel rounded-2xl overflow-hidden glow-hover transition-all duration-300 flex flex-col justify-between border border-white/10 group"
              >
                <div>
                  {/* Image container with specs badge */}
                  <div
                    className="relative h-56 w-full overflow-hidden bg-[#181a1a] cursor-pointer"
                    onClick={() => {
                      setSelectedProductId(product.id);
                      setCurrentPage('product-detail');
                    }}
                  >
                    <img
                      src={product.image}
                      alt={product.titleFa}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-85 mix-blend-lighten"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent opacity-80" />

                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded bg-black/75 backdrop-blur-md text-[10px] font-mono-tech text-[#0066FF] border border-white/10 uppercase">
                        {product.tagEn}
                      </span>
                    </div>

                    {product.firmwareVersion && (
                      <div className="absolute top-3 left-3">
                        <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[9px] font-mono-tech text-[#8e9192] border border-white/10">
                          {product.firmwareVersion}
                        </span>
                      </div>
                    )}

                    <div className="absolute bottom-3 right-3 left-3 flex justify-between items-end">
                      <span className="text-xs font-mono-tech text-[#b3c5ff]">
                        {isFa ? product.categoryLabelFa : product.categoryLabelEn}
                      </span>
                      {product.inStock && (
                        <div className="flex items-center gap-1.5 text-[10px] font-mono-tech text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          <span>{isFa ? 'موجود' : 'In Stock'}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 space-y-4">
                    <h3
                      onClick={() => {
                        setSelectedProductId(product.id);
                        setCurrentPage('product-detail');
                      }}
                      className="text-lg font-bold text-white group-hover:text-[#0066FF] transition-colors cursor-pointer"
                    >
                      {isFa ? product.titleFa : product.titleEn}
                    </h3>
                    <p className="text-xs text-[#c4c7c7] leading-relaxed line-clamp-2">
                      {isFa ? product.descriptionFa : product.descriptionEn}
                    </p>

                    {/* Quick Specs List */}
                    <div className="space-y-1.5 pt-2 border-t border-white/10">
                      {product.specs.slice(0, 3).map((spec, i) => (
                        <div key={i} className="flex items-center justify-between text-[11px] font-mono-tech">
                          <span className="text-[#8e9192]">{isFa ? spec.label : spec.labelEn}:</span>
                          <span className="text-white truncate max-w-[150px]">{isFa ? spec.value : spec.valueEn}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-6 pt-0 flex gap-2">
                  <button
                    onClick={() => {
                      setSelectedProductId(product.id);
                      setCurrentPage('product-detail');
                    }}
                    className="flex-1 py-2.5 rounded-lg btn-glass text-xs font-mono-tech flex items-center justify-center gap-1.5"
                  >
                    <span>{isFa ? 'مشاهده مشخصات' : 'Technical Specs'}</span>
                    <ArrowIcon className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => {
                      setQuoteTargetProductId(product.id);
                      setShowQuoteModal(true);
                    }}
                    className="px-4 py-2.5 rounded-lg btn-primary text-xs font-mono-tech font-bold"
                  >
                    {isFa ? 'استعلام قیمت' : 'Quote'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
