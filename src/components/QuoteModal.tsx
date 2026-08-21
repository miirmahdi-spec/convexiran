import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { X, Send, CheckCircle2, ShieldCheck } from 'lucide-react';

export const QuoteModal: React.FC = () => {
  const {
    showQuoteModal,
    setShowQuoteModal,
    quoteTargetProductId,
    content,
    language,
    submitInquiry,
  } = useContent();

  const isFa = language === 'fa';
  const targetProduct = content.products.find((p) => p.id === quoteTargetProductId);

  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    inquiryType: 'hardware',
    specifications: targetProduct
      ? `استعلام قیمت برای محصول: ${targetProduct.titleFa} (${targetProduct.titleEn})`
      : '',
  });

  const [submitted, setSubmitted] = useState(false);

  if (!showQuoteModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry({
      companyName: formData.companyName,
      contactPerson: formData.contactPerson,
      email: formData.email,
      phone: formData.phone,
      inquiryType: formData.inquiryType,
      productId: quoteTargetProductId || undefined,
      specifications: formData.specifications,
    });
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowQuoteModal(false);
      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        inquiryType: 'hardware',
        specifications: '',
      });
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-xl glass-panel-elevated rounded-2xl p-6 md:p-8 border border-white/15 shadow-[0_0_40px_rgba(0,102,255,0.25)]">
        {/* Close Button */}
        <button
          onClick={() => setShowQuoteModal(false)}
          className="absolute top-4 left-4 md:top-6 md:left-6 text-[#c4c7c7] hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#0066FF]/20 border border-[#0066FF] flex items-center justify-center text-[#0066FF] animate-bounce">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-white font-mono-tech">
              {isFa ? 'درخواست استعلام با موفقیت ثبت شد' : 'Quote Request Submitted Successfully'}
            </h3>
            <p className="text-[#c4c7c7] text-sm max-w-md">
              {isFa
                ? 'کارشناسان فنی کانوکس ایران در کوتاه‌ترین زمان ممکن پیش‌فاکتور و مشخصات را ارسال خواهند کرد.'
                : 'Our technical sales team will review your specifications and issue a formal quote shortly.'}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#0066FF]/10 text-[#b3c5ff] text-xs font-mono-tech mb-2">
                <ShieldCheck className="w-3.5 h-3.5 text-[#0066FF]" />
                <span>{isFa ? 'سامانه استعلام قیمت مستقیم' : 'OFFICIAL RFQ PORTAL'}</span>
              </div>
              <h2 className="text-2xl font-bold text-white">
                {isFa ? 'درخواست استعلام قیمت و مشاوره فنی' : 'Request Official Quote'}
              </h2>
              {targetProduct && (
                <p className="text-sm text-[#0066FF] font-mono-tech mt-1">
                  {isFa ? `محصول انتخابی: ${targetProduct.titleFa}` : `Selected Item: ${targetProduct.titleEn}`}
                </p>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                    {isFa ? 'نام شرکت / سازمان *' : 'Company Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isFa ? 'مثال: صنایع پتروشیمی پارس' : 'e.g. Acme Industrial Corp'}
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="w-full glass-input rounded-lg p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                    {isFa ? 'نام و نام خانوادگی رابط *' : 'Contact Person *'}
                  </label>
                  <input
                    type="text"
                    required
                    placeholder={isFa ? 'مثال: مهندس راد' : 'Full Name'}
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    className="w-full glass-input rounded-lg p-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                    {isFa ? 'آدرس ایمیل سازمانی *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="engineering@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full glass-input rounded-lg p-3 text-sm text-left"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                    {isFa ? 'شماره تماس مستقیم *' : 'Phone Number *'}
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0912..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full glass-input rounded-lg p-3 text-sm text-left"
                    dir="ltr"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                  {isFa ? 'دسته‌بندی درخواست' : 'Inquiry Category'}
                </label>
                <select
                  value={formData.inquiryType}
                  onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                  className="w-full glass-input rounded-lg p-3 text-sm appearance-none bg-[#222324]"
                >
                  <option value="hardware">{isFa ? 'تامین سخت‌افزار و تجهیزات اتوماسیون' : 'Hardware Procurement'}</option>
                  <option value="integration">{isFa ? 'یکپارچه‌سازی خطوط تولید و راه‌اندازی' : 'System Integration'}</option>
                  <option value="consultation">{isFa ? 'مشاوره فنی و ارتقای سیستم‌های قدیمی' : 'Technical Consultation'}</option>
                  <option value="support">{isFa ? 'قرارداد پشتیبانی و نگهداری' : 'Maintenance Contract'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                  {isFa ? 'شرح نیازمندی‌ها، تعداد یا پارت نامبرهای درخواستی' : 'Technical Specifications / Quantities'}
                </label>
                <textarea
                  rows={3}
                  placeholder={isFa ? 'تعداد درخواستی، شرایط محیطی، ولتاژ کاری و...' : 'Describe scale, tolerances, and timeline requirements...'}
                  value={formData.specifications}
                  onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                  className="w-full glass-input rounded-lg p-3 text-sm resize-none"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowQuoteModal(false)}
                  className="px-5 py-3 rounded-lg btn-glass text-xs font-mono-tech"
                >
                  {isFa ? 'انصراف' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-lg btn-primary text-xs font-mono-tech flex items-center gap-2 font-bold tracking-wider"
                >
                  <span>{isFa ? 'ارسال درخواست استعلام' : 'SUBMIT INQUIRY'}</span>
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
