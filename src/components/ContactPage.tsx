import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import {
  Phone,
  Mail,
  MessageSquare,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Building,
  ShieldCheck,
  Globe,
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { content, language, submitInquiry } = useContent();
  const isFa = language === 'fa';
  const c = content.contactInfo;

  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    phone: '',
    inquiryType: 'hardware',
    specifications: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitInquiry(formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        phone: '',
        inquiryType: 'hardware',
        specifications: '',
      });
    }, 4000);
  };

  return (
    <div className="w-full industrial-grid min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Header Title */}
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#0066FF]/10 text-[#b3c5ff] text-xs font-mono-tech">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0066FF]" />
            <span>{isFa ? 'پشتیبانی فنی و استعلام سفارشات' : 'SUPPORT & PROCUREMENT'}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight">
            {isFa ? 'تماس با ما و ثبت استعلام صنعتی' : 'Technical Support & Procurement'}
          </h1>
          <p className="text-sm md:text-base text-[#c4c7c7] leading-relaxed">
            {isFa
              ? 'دسترسی مستقیم به تیم مهندسی و واحد بازرگانی کانوکس ایران جهت دریافت مشخصات فنی، سفارش‌گذاری عمده و طراحی راهکارهای اختصاصی اتوماسیون.'
              : 'Connect with our precision engineering specialists and sales directors for immediate technical and procurement assistance.'}
          </p>
        </div>

        {/* 2 Column Layout: Left Contact Cards + Map, Right Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Direct Action Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Card 1: Technical Support */}
            <a
              href={`tel:${c.phoneSupport}`}
              className="glass-panel p-5 rounded-xl flex items-center justify-between glow-hover transition-all group cursor-pointer block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#222324] border border-white/10 flex items-center justify-center text-[#0066FF] group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono-tech text-[#8e9192] mb-0.5">
                    {isFa ? 'پشتیبانی فنی و مهندسی' : 'Technical Support'}
                  </div>
                  <div className="text-sm font-bold text-white font-mono-tech" dir="ltr">
                    {c.phoneSupport}
                  </div>
                  <div className="text-[11px] text-[#8e9192]">
                    {isFa ? 'پاسخگویی سریع به مسائل سخت‌افزاری' : '24/7 hardware troubleshooting'}
                  </div>
                </div>
              </div>
            </a>

            {/* Card 2: Sales & RFQ */}
            <a
              href={`mailto:${c.emailSales}`}
              className="glass-panel p-5 rounded-xl flex items-center justify-between glow-hover transition-all group cursor-pointer block"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#222324] border border-white/10 flex items-center justify-center text-[#0066FF] group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono-tech text-[#8e9192] mb-0.5">
                    {isFa ? 'واحد بازرگانی و فروش' : 'Sales & Procurement'}
                  </div>
                  <div className="text-sm font-bold text-white font-mono-tech" dir="ltr">
                    {c.emailSales}
                  </div>
                  <div className="text-[11px] text-[#8e9192]">
                    {isFa ? 'استعلام قیمت عمده و پیش‌فاکتور' : 'Enterprise contracts & RFQ'}
                  </div>
                </div>
              </div>
            </a>

            {/* Card 3: WhatsApp Quick Chat */}
            <a
              href={`https://wa.me/${c.whatsappNumber.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel p-5 rounded-xl flex items-center justify-between glow-hover transition-all group cursor-pointer block border-emerald-500/20"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-center text-emerald-400 group-hover:scale-105 transition-transform">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono-tech text-emerald-400 mb-0.5">
                    {isFa ? 'پیام‌رسان مستقیم واتساپ' : 'WhatsApp Direct'}
                  </div>
                  <div className="text-sm font-bold text-white font-mono-tech" dir="ltr">
                    {c.whatsappNumber}
                  </div>
                  <div className="text-[11px] text-[#8e9192]">
                    {isFa ? 'ارتباط آنلاین در ساعات اداری' : 'Direct mobile support'}
                  </div>
                </div>
              </div>
            </a>

            {/* Headquarters Card with Map View */}
            <div className="glass-panel p-6 rounded-xl border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-white font-bold text-sm font-mono-tech border-b border-white/10 pb-3">
                <Building className="w-4 h-4 text-[#0066FF]" />
                <span>{isFa ? 'دفتر مرکزی و پارک فناوری' : 'Global Headquarters'}</span>
              </div>

              <div className="space-y-2 text-xs text-[#c4c7c7]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#0066FF] shrink-0 mt-0.5" />
                  <span>{isFa ? c.addressFa : c.addressEn}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0066FF] shrink-0" />
                  <span>{isFa ? c.workingHoursFa : c.workingHoursEn}</span>
                </div>
                <div className="text-[#8e9192] font-mono-tech text-[11px] pt-1">
                  {isFa ? `کد پستی: ${c.postalCode}` : `PO Box: ${c.postalCode}`}
                </div>
              </div>

              {/* Map Preview */}
              <div className="relative h-40 rounded-lg overflow-hidden border border-white/10 bg-[#1f2020]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRGELhaIv45nK3WQyLFsDL8VbVecq62i22pW8ZtujyrFlRtgFi_crILwG0VHxvb1Ax8S4uelJQ62PxNJpEq8utzGk0dVYcsTf3BcPZcSancCugKDXSOvmz7mjPi45O6KrDAspuv2pRwykZRH_XJjHBGDavXpKdbl-EVb2Qi6Ot8fZjLqg9HOzpLxMV8EMo9fChMPKGaHLr-2RGLuCY1XhkYHF67Iv-MlIo7u1DaXDmm_-K3oCJ6ide2w"
                  alt="Tehran Industrial Tech Park Map"
                  className="w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                  <div className="text-[11px] font-mono-tech text-[#b3c5ff] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#0066FF] pulse-led" />
                    <span>{isFa ? c.tehranLocationNameFa : c.tehranLocationNameEn}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Large-Scale Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel-elevated p-6 md:p-8 rounded-2xl border border-white/15 shadow-[0_0_30px_rgba(0,102,255,0.15)]">
              {submitted ? (
                <div className="py-16 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#0066FF]/20 border border-[#0066FF] flex items-center justify-center text-[#0066FF] mx-auto animate-bounce">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-mono-tech">
                    {isFa ? 'درخواست استعلام شما با موفقیت دریافت شد' : 'Inquiry Received'}
                  </h3>
                  <p className="text-sm text-[#c4c7c7] max-w-md mx-auto leading-relaxed">
                    {isFa
                      ? 'اطلاعات در سامانه ثبت شد و پیش‌فاکتور رسمی به همراه کاتالوگ‌های فنی در کوتاه‌ترین زمان برای شما ارسال می‌گردد.'
                      : 'Our engineering sales desk is processing your request and will contact you promptly.'}
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-6 border-b border-white/10 pb-4">
                    <span className="text-xs font-mono-tech text-[#0066FF] uppercase tracking-wider block mb-1">
                      {isFa ? 'پروژه‌های صنعتی و سازمانی' : 'PROJECT INITIATION'}
                    </span>
                    <h2 className="text-xl md:text-2xl font-bold text-white">
                      {isFa ? 'فرم ثبت استعلام قیمت و سفارش تجهیزات' : 'Large-Scale Inquiry Form'}
                    </h2>
                    <p className="text-xs text-[#8e9192] mt-1">
                      {isFa
                        ? 'مشخصات پروژه یا قطعات مورد نیاز خود را جهت بررسی فنی و صدور پیش‌فاکتور وارد فرمایید.'
                        : 'Provide project specifications for a detailed technical consultation.'}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                          {isFa ? 'نام شرکت / مجموعه صنعتی *' : 'Company Name *'}
                        </label>
                        <input
                          type="text"
                          required
                          placeholder={isFa ? 'مثال: فولاد خوزستان' : 'Acme Heavy Industries'}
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
                          placeholder={isFa ? 'مثال: مهندس راد' : 'Jane Doe'}
                          value={formData.contactPerson}
                          onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                          className="w-full glass-input rounded-lg p-3 text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                          {isFa ? 'ایمیل سازمانی *' : 'Email Address *'}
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
                          placeholder="+98 (021) ..."
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full glass-input rounded-lg p-3 text-sm text-left"
                          dir="ltr"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                        {isFa ? 'دسته‌بندی پروژه و نوع درخواست' : 'Project Category'}
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full glass-input rounded-lg p-3 text-sm appearance-none bg-[#222324]"
                      >
                        <option value="plc">{isFa ? 'سیستم‌های کنترل و اتوماسیون PLC' : 'Precision PLC Automation'}</option>
                        <option value="valves">{isFa ? 'شیرهای کنترلی پروپرشنال و پنوماتیک' : 'Control Valves & Actuation'}</option>
                        <option value="sensors">{isFa ? 'سنسورهای صنعتی و ابزار دقیق' : 'Smart Industrial Sensors'}</option>
                        <option value="iot">{isFa ? 'یکپارچه‌سازی و تله‌متری IIoT' : 'Industrial IoT Integration'}</option>
                        <option value="other">{isFa ? 'سایر موارد و مشاوره عمومی' : 'Other Consultation'}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech text-[#c4c7c7] mb-1.5">
                        {isFa ? 'مشخصات فنی، تعداد مورد نیاز یا تلرانس‌های کاری' : 'Technical Specifications & Requirements'}
                      </label>
                      <textarea
                        rows={4}
                        placeholder={isFa ? 'شرح نیازمندی‌های پروژه، زمان‌بندی تحویل، شرایط محیطی و...' : 'Describe scale, tolerances, and timeline requirements...'}
                        value={formData.specifications}
                        onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                        className="w-full glass-input rounded-lg p-3 text-sm resize-none"
                      />
                    </div>

                    <div className="pt-2 flex justify-end">
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-xl btn-primary text-xs font-mono-tech font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,102,255,0.4)]"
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
        </div>
      </div>
    </div>
  );
};
