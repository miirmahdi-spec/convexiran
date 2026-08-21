import React, { useState, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { Product, ProductSpec } from '../types';
import {
  Lock,
  Unlock,
  Save,
  RotateCcw,
  Download,
  Upload,
  Plus,
  Trash2,
  Edit,
  Eye,
  CheckCircle2,
  Layers,
  Settings,
  Mail,
  FileText,
  AlertCircle,
  ShieldCheck,
  Key,
  Flame,
  BookOpen,
} from 'lucide-react';

export const AdminPanel: React.FC = () => {
  const {
    content,
    updateContent,
    resetToDefault,
    exportContentJson,
    importContentJson,
    isAdminLoggedIn,
    loginAdmin,
    logoutAdmin,
    updateAdminPin,
    inquiries,
    updateInquiryStatus,
    deleteInquiry,
    language,
    setCurrentPage,
  } = useContent();

  const isFa = language === 'fa';
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const [activeTab, setActiveTab] = useState<'contact' | 'hero-about' | 'products' | 'articles' | 'inquiries' | 'backup' | 'security'>('contact');
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Security Lockout state
  const [failedAttempts, setFailedAttempts] = useState(() => {
    const saved = localStorage.getItem('cx_failed_attempts');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [lockoutRemaining, setLockoutRemaining] = useState(0);

  // Password Change state
  const [newPin, setNewPin] = useState('');
  const [confirmNewPin, setConfirmNewPin] = useState('');
  const [pinChangeMsg, setPinChangeMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Lockout countdown timer
  useEffect(() => {
    const checkLockout = () => {
      const lockUntil = localStorage.getItem('cx_lockout_until');
      if (lockUntil) {
        const remaining = Math.max(0, Math.ceil((parseInt(lockUntil, 10) - Date.now()) / 1000));
        setLockoutRemaining(remaining);
        if (remaining === 0) {
          localStorage.removeItem('cx_lockout_until');
          localStorage.removeItem('cx_failed_attempts');
          setFailedAttempts(0);
        }
      }
    };
    checkLockout();
    const interval = setInterval(checkLockout, 1000);
    return () => clearInterval(interval);
  }, []);

  // Local copy of content for editing
  const [draftContent, setDraftContent] = useState(content);

  // For product editing modal/form
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isCreatingNewProduct, setIsCreatingNewProduct] = useState(false);

  // For JSON import
  const [importJsonText, setImportJsonText] = useState('');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (lockoutRemaining > 0) return;

    if (loginAdmin(pinInput)) {
      setPinError(false);
      setFailedAttempts(0);
      localStorage.removeItem('cx_failed_attempts');
      localStorage.removeItem('cx_lockout_until');
      setDraftContent(content);
    } else {
      const newAttempts = failedAttempts + 1;
      setFailedAttempts(newAttempts);
      localStorage.setItem('cx_failed_attempts', newAttempts.toString());
      setPinError(true);

      if (newAttempts >= 4) {
        const lockUntil = Date.now() + 3 * 60 * 1000; // 3 minutes lockout
        localStorage.setItem('cx_lockout_until', lockUntil.toString());
        setLockoutRemaining(180);
      }
    }
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPin || newPin.length < 4) {
      setPinChangeMsg({
        type: 'error',
        text: isFa ? 'رمز عبور باید حداقل ۴ رقم/کاراکتر باشد.' : 'Password must be at least 4 characters.',
      });
      return;
    }
    if (newPin !== confirmNewPin) {
      setPinChangeMsg({
        type: 'error',
        text: isFa ? 'تکرار رمز عبور با رمز جدید مطابقت ندارد.' : 'Passwords do not match.',
      });
      return;
    }
    if (updateAdminPin(newPin)) {
      setPinChangeMsg({
        type: 'success',
        text: isFa ? 'رمز عبور با موفقیت تغییر یافت و ذخیره شد.' : 'Password successfully updated.',
      });
      setNewPin('');
      setConfirmNewPin('');
    }
  };

  const handleSaveAll = () => {
    updateContent(draftContent);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleProductSave = (product: Product) => {
    let updatedProducts: Product[];
    if (isCreatingNewProduct) {
      updatedProducts = [...draftContent.products, product];
    } else {
      updatedProducts = draftContent.products.map((p) => (p.id === product.id ? product : p));
    }
    const updatedContent = { ...draftContent, products: updatedProducts };
    setDraftContent(updatedContent);
    updateContent(updatedContent);
    setEditingProduct(null);
    setIsCreatingNewProduct(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm(isFa ? 'آیا از حذف این محصول اطمینان دارید؟' : 'Delete this product?')) {
      const updatedProducts = draftContent.products.filter((p) => p.id !== id);
      const updatedContent = { ...draftContent, products: updatedProducts };
      setDraftContent(updatedContent);
      updateContent(updatedContent);
    }
  };

  const handleImportJson = () => {
    if (importContentJson(importJsonText)) {
      setImportStatus(isFa ? 'اطلاعات با موفقیت بازیابی شد!' : 'Import successful!');
      setDraftContent(JSON.parse(importJsonText));
    } else {
      setImportStatus(isFa ? 'خطا در قالب فایل JSON وارد شده' : 'Invalid JSON format');
    }
  };

  // If not logged in, show login screen
  if (!isAdminLoggedIn) {
    return (
      <div className="w-full industrial-grid min-h-screen pt-32 pb-20 px-4 flex items-center justify-center">
        <div className="w-full max-w-md glass-panel-elevated rounded-2xl p-8 border border-white/15 shadow-[0_0_40px_rgba(0,102,255,0.2)] text-center space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#0066FF]/15 border border-[#0066FF]/40 flex items-center justify-center text-[#0066FF] mx-auto shadow-[0_0_20px_rgba(0,102,255,0.3)]">
            <Lock className="w-8 h-8" />
          </div>

          <div>
            <span className="text-xs font-mono-tech text-[#0066FF] uppercase tracking-wider block mb-1">
              CONVEX IRAN • SECURE PORTAL
            </span>
            <h2 className="text-2xl font-bold text-white">
              {isFa ? 'ورود به پنل مدیریت محتوا' : 'Secure Admin Portal'}
            </h2>
            <p className="text-xs text-[#8e9192] mt-1">
              {isFa ? 'دسترسی فقط برای مدیران مجاز سایت' : 'Authorized Personnel Only'}
            </p>
          </div>

          {lockoutRemaining > 0 ? (
            <div className="p-4 rounded-xl bg-rose-950/50 border border-rose-500/40 text-rose-300 text-xs font-mono-tech space-y-2">
              <div className="flex items-center justify-center gap-2 font-bold text-sm">
                <AlertCircle className="w-5 h-5 text-rose-400" />
                <span>{isFa ? 'قفل موقت به دلیل تلاش‌های ناموفق' : 'Temporary Lockout'}</span>
              </div>
              <p>
                {isFa
                  ? `به دلیل وارد کردن مکرر رمز نادرست، سیستم به مدت ${lockoutRemaining} ثانیه قفل شده است.`
                  : `Too many failed attempts. Try again in ${lockoutRemaining}s.`}
              </p>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder={isFa ? 'رمز عبور مدیریت (پیش‌فرض: 1234)' : 'Enter Admin PIN'}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full glass-input rounded-xl p-3.5 text-center font-mono-tech text-base tracking-widest focus:border-[#0066FF]"
                  autoFocus
                />
                {pinError && (
                  <div className="text-xs text-rose-400 mt-2 font-mono-tech flex items-center justify-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    <span>
                      {isFa
                        ? `رمز عبور نادرست است (${failedAttempts}/4 تلاش)`
                        : `Incorrect PIN (${failedAttempts}/4 attempts)`}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl btn-primary text-xs font-mono-tech font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,102,255,0.4)]"
              >
                <Unlock className="w-4 h-4" />
                <span>{isFa ? 'ورود به محیط امن مدیریت' : 'AUTHORIZE & UNLOCK'}</span>
              </button>
            </form>
          )}

          <div className="pt-2 border-t border-white/10 flex justify-between items-center text-xs font-mono-tech text-[#8e9192]">
            <button
              onClick={() => setCurrentPage('home')}
              className="hover:text-white transition-colors"
            >
              {isFa ? '← بازگشت به سایت' : '← Back to Website'}
            </button>
            <span className="text-[10px] text-[#666]">End-to-End Local Encryption</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full industrial-grid min-h-screen pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top Control Bar */}
        <div className="glass-panel-elevated p-6 rounded-2xl border border-white/15 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0066FF]/20 flex items-center justify-center text-[#0066FF]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-white font-mono-tech">
                  {isFa ? 'سامانه اختصاصی مدیریت محتوای کانوکس' : 'Convex Management Panel'}
                </h1>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono-tech">
                  {isFa ? 'دسترسی امن ادمین' : 'Admin Authenticated'}
                </span>
              </div>
              <p className="text-xs text-[#8e9192]">
                {isFa ? 'لینک این پنل برای بازدیدکنندگان عادی کاملاً مخفی است.' : 'Hidden from public visitor navigation.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleSaveAll}
              className="px-5 py-2.5 rounded-xl btn-primary text-xs font-mono-tech font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(0,102,255,0.4)]"
            >
              <Save className="w-4 h-4" />
              <span>{isFa ? 'ذخیره تغییرات' : 'Save Changes'}</span>
            </button>

            <button
              onClick={() => setCurrentPage('home')}
              className="px-4 py-2.5 rounded-xl btn-glass text-xs font-mono-tech flex items-center gap-2"
            >
              <Eye className="w-4 h-4 text-[#0066FF]" />
              <span>{isFa ? 'مشاهده سایت' : 'View Site'}</span>
            </button>

            <button
              onClick={logoutAdmin}
              className="px-4 py-2.5 rounded-xl btn-glass text-xs font-mono-tech text-rose-400 hover:text-rose-300"
            >
              {isFa ? 'خروج امن' : 'Secure Logout'}
            </button>
          </div>
        </div>

        {savedSuccess && (
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-mono-tech flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4" />
            <span>{isFa ? 'تمامی تغییرات با موفقیت ذخیره شد.' : 'All changes saved successfully.'}</span>
          </div>
        )}

        {/* Tab Navigation */}
        <div className="flex gap-2 overflow-x-auto pb-2 border-b border-white/10 scrollbar-none">
          {[
            { id: 'contact', labelFa: 'اطلاعات تماس و دفتر', labelEn: 'Contact Info', icon: Mail },
            { id: 'hero-about', labelFa: 'متون اصلی و درباره ما', labelEn: 'Hero & About Text', icon: FileText },
            { id: 'products', labelFa: 'مدیریت محصولات و مشخصات', labelEn: 'Products & Specs', icon: Layers },
            { id: 'articles', labelFa: `مدیریت مقالات و سئو (${draftContent.blogPosts?.length || 0})`, labelEn: `Articles & SEO (${draftContent.blogPosts?.length || 0})`, icon: BookOpen },
            { id: 'inquiries', labelFa: `استعلام‌های دریافتی (${inquiries.length})`, labelEn: `Inquiries (${inquiries.length})`, icon: Mail },
            { id: 'security', labelFa: 'امنیت و تغییر رمز عبور', labelEn: 'Security & PIN', icon: Key },
            { id: 'backup', labelFa: 'خروجی و پشتیبان‌گیری JSON', labelEn: 'Backup & Restore', icon: Download },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 rounded-xl text-xs font-mono-tech flex items-center gap-2 whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#0066FF] text-white border border-[#0066FF] shadow-[0_0_15px_rgba(0,102,255,0.4)]'
                    : 'glass-panel text-[#c4c7c7] hover:text-white border-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{isFa ? tab.labelFa : tab.labelEn}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: Contact Information */}
        {activeTab === 'contact' && (
          <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 space-y-6">
            <h2 className="text-lg font-bold text-white font-mono-tech border-b border-white/10 pb-3">
              {isFa ? 'ویرایش اطلاعات تماس و راه‌های ارتباطی' : 'Edit Contact & Location Information'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">نام شرکت (فارسی)</label>
                <input
                  type="text"
                  value={draftContent.contactInfo.companyNameFa}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, companyNameFa: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">Company Name (English)</label>
                <input
                  type="text"
                  value={draftContent.contactInfo.companyNameEn}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, companyNameEn: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">شعار اصلی (فارسی)</label>
                <input
                  type="text"
                  value={draftContent.contactInfo.sloganFa}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, sloganFa: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">Slogan (English)</label>
                <input
                  type="text"
                  value={draftContent.contactInfo.sloganEn}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, sloganEn: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">تلفن پشتیبانی فنی</label>
                <input
                  type="text"
                  value={draftContent.contactInfo.phoneSupport}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, phoneSupport: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">تلفن واحد بازرگانی و فروش</label>
                <input
                  type="text"
                  value={draftContent.contactInfo.phoneSales}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, phoneSales: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">ایمیل دفتر مرکزی</label>
                <input
                  type="email"
                  value={draftContent.contactInfo.emailHq}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, emailHq: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">شماره واتساپ</label>
                <input
                  type="text"
                  value={draftContent.contactInfo.whatsappNumber}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, whatsappNumber: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                  dir="ltr"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">آدرس دفتر و کارخانه (فارسی)</label>
                <input
                  type="text"
                  value={draftContent.contactInfo.addressFa}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      contactInfo: { ...draftContent.contactInfo, addressFa: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={handleSaveAll}
                className="px-6 py-3 rounded-xl btn-primary text-xs font-mono-tech font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{isFa ? 'ذخیره این بخش' : 'Save Section'}</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: Hero & About Text */}
        {activeTab === 'hero-about' && (
          <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 space-y-6">
            <h2 className="text-lg font-bold text-white font-mono-tech border-b border-white/10 pb-3">
              {isFa ? 'ویرایش عنوان‌ها و متون صفحه اصلی و درباره ما' : 'Hero & About Text'}
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">تیتر بزرگ بنر اصلی (فارسی)</label>
                <input
                  type="text"
                  value={draftContent.hero.titleFa}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      hero: { ...draftContent.hero, titleFa: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">توضیحات زیر تیتر (فارسی)</label>
                <textarea
                  rows={3}
                  value={draftContent.hero.subtitleFa}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      hero: { ...draftContent.hero, subtitleFa: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">مقدار آمار ۱ (مثلاً ۹۹.۹۹٪)</label>
                  <input
                    type="text"
                    value={draftContent.hero.stat1Value}
                    onChange={(e) =>
                      setDraftContent({
                        ...draftContent,
                        hero: { ...draftContent.hero, stat1Value: e.target.value },
                      })
                    }
                    className="w-full glass-input rounded-lg p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">عنوان آمار ۱</label>
                  <input
                    type="text"
                    value={draftContent.hero.stat1LabelFa}
                    onChange={(e) =>
                      setDraftContent({
                        ...draftContent,
                        hero: { ...draftContent.hero, stat1LabelFa: e.target.value },
                      })
                    }
                    className="w-full glass-input rounded-lg p-3 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">مقدار آمار ۲ (مثلاً ۰.۰۰۱mm)</label>
                  <input
                    type="text"
                    value={draftContent.hero.stat2Value}
                    onChange={(e) =>
                      setDraftContent({
                        ...draftContent,
                        hero: { ...draftContent.hero, stat2Value: e.target.value },
                      })
                    }
                    className="w-full glass-input rounded-lg p-3 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">عنوان آمار ۲</label>
                  <input
                    type="text"
                    value={draftContent.hero.stat2LabelFa}
                    onChange={(e) =>
                      setDraftContent({
                        ...draftContent,
                        hero: { ...draftContent.hero, stat2LabelFa: e.target.value },
                      })
                    }
                    className="w-full glass-input rounded-lg p-3 text-sm"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">متن بیانیه ماموریت (درباره ما)</label>
                <textarea
                  rows={4}
                  value={draftContent.about.missionTextFa}
                  onChange={(e) =>
                    setDraftContent({
                      ...draftContent,
                      about: { ...draftContent.about, missionTextFa: e.target.value },
                    })
                  }
                  className="w-full glass-input rounded-lg p-3 text-sm resize-none"
                />
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={handleSaveAll}
                className="px-6 py-3 rounded-xl btn-primary text-xs font-mono-tech font-bold flex items-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{isFa ? 'ذخیره این بخش' : 'Save Section'}</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: Products Management */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-bold text-white font-mono-tech">
                {isFa ? `لیست تجهیزات و محصولات (${draftContent.products.length})` : `Products List (${draftContent.products.length})`}
              </h2>
              <button
                onClick={() => {
                  const newProd: Product = {
                    id: `prod-${Date.now().toString().slice(-4)}`,
                    titleFa: 'محصول جدید صنعتی',
                    titleEn: 'New Industrial Component',
                    category: 'plc',
                    categoryLabelFa: 'سیستم‌های PLC',
                    categoryLabelEn: 'PLC Systems',
                    tagFa: 'جدید',
                    tagEn: 'NEW HARDWARE',
                    descriptionFa: 'توضیحات محصول جدید اتوماسیون...',
                    descriptionEn: 'New component overview description...',
                    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A',
                    inStock: true,
                    firmwareVersion: 'v1.0',
                    specs: [
                      { label: 'ولتاژ تغذیه', labelEn: 'Voltage', value: '24V DC', valueEn: '24V DC' },
                      { label: 'پروتکل', labelEn: 'Protocol', value: 'Modbus TCP', valueEn: 'Modbus TCP' },
                    ],
                    featuresFa: ['مقاوم در برابر حرارت', 'دقت زیر میلی‌متر'],
                    featuresEn: ['Thermal resistant', 'Sub-millimeter accuracy'],
                  };
                  setIsCreatingNewProduct(true);
                  setEditingProduct(newProd);
                }}
                className="px-4 py-2.5 rounded-xl btn-primary text-xs font-mono-tech flex items-center gap-2 font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>{isFa ? 'افزودن محصول جدید' : 'Add New Product'}</span>
              </button>
            </div>

            {/* Product Edit Modal */}
            {editingProduct && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
                <div className="relative w-full max-w-2xl glass-panel-elevated rounded-2xl p-6 md:p-8 border border-white/15 max-h-[90vh] overflow-y-auto space-y-4">
                  <h3 className="text-lg font-bold text-white font-mono-tech border-b border-white/10 pb-3">
                    {isCreatingNewProduct
                      ? (isFa ? 'افزودن محصول جدید' : 'Add New Product')
                      : (isFa ? 'ویرایش مشخصات محصول' : 'Edit Product')}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">نام محصول (فارسی)</label>
                      <input
                        type="text"
                        value={editingProduct.titleFa}
                        onChange={(e) => setEditingProduct({ ...editingProduct, titleFa: e.target.value })}
                        className="w-full glass-input rounded-lg p-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">Product Title (English)</label>
                      <input
                        type="text"
                        value={editingProduct.titleEn}
                        onChange={(e) => setEditingProduct({ ...editingProduct, titleEn: e.target.value })}
                        className="w-full glass-input rounded-lg p-3 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">شناسه یکتا (ID)</label>
                      <input
                        type="text"
                        value={editingProduct.id}
                        disabled={!isCreatingNewProduct}
                        onChange={(e) => setEditingProduct({ ...editingProduct, id: e.target.value })}
                        className="w-full glass-input rounded-lg p-3 text-sm font-mono-tech opacity-70"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">دسته‌بندی</label>
                      <select
                        value={editingProduct.category}
                        onChange={(e) => {
                          const cat = e.target.value as any;
                          const catMapFa: Record<string, string> = {
                            plc: 'سیستم‌های PLC',
                            valves: 'شیرهای پروپرشنال',
                            sensors: 'سنسورهای هوشمند',
                            network: 'شبکه و سوئیچ صنعتی',
                            motion: 'سرو درایو و موشن',
                          };
                          setEditingProduct({
                            ...editingProduct,
                            category: cat,
                            categoryLabelFa: catMapFa[cat] || 'تجهیزات صنعتی',
                          });
                        }}
                        className="w-full glass-input rounded-lg p-3 text-sm bg-[#222324]"
                      >
                        <option value="plc">سیستم‌های PLC</option>
                        <option value="valves">شیرهای پروپرشنال</option>
                        <option value="sensors">سنسورهای هوشمند</option>
                        <option value="network">شبکه صنعتی</option>
                        <option value="motion">موشن و درایو</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">توضیحات کوتاه (فارسی)</label>
                    <textarea
                      rows={2}
                      value={editingProduct.descriptionFa}
                      onChange={(e) => setEditingProduct({ ...editingProduct, descriptionFa: e.target.value })}
                      className="w-full glass-input rounded-lg p-3 text-sm resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">آدرس تصویر محصول (URL)</label>
                    <input
                      type="text"
                      value={editingProduct.image}
                      onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                      className="w-full glass-input rounded-lg p-3 text-xs font-mono-tech text-left"
                      dir="ltr"
                    />
                  </div>

                  {/* Specs Editor */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-mono-tech text-[#0066FF]">جدول مشخصات فنی (Specs)</span>
                      <button
                        type="button"
                        onClick={() => {
                          const newSpecs = [...editingProduct.specs, { label: 'پارامتر جدید', labelEn: 'New Parameter', value: 'مقدار', valueEn: 'Value' }];
                          setEditingProduct({ ...editingProduct, specs: newSpecs });
                        }}
                        className="text-xs text-[#0066FF] hover:underline flex items-center gap-1 font-mono-tech"
                      >
                        <Plus className="w-3 h-3" />
                        <span>افزودن ردیف مشخصات</span>
                      </button>
                    </div>

                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {editingProduct.specs.map((s, idx) => (
                        <div key={idx} className="grid grid-cols-5 gap-2 items-center text-xs">
                          <input
                            type="text"
                            placeholder="عنوان"
                            value={s.label}
                            onChange={(e) => {
                              const ns = [...editingProduct.specs];
                              ns[idx].label = e.target.value;
                              setEditingProduct({ ...editingProduct, specs: ns });
                            }}
                            className="col-span-2 glass-input rounded p-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="مقدار"
                            value={s.value}
                            onChange={(e) => {
                              const ns = [...editingProduct.specs];
                              ns[idx].value = e.target.value;
                              setEditingProduct({ ...editingProduct, specs: ns });
                            }}
                            className="col-span-2 glass-input rounded p-2 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const ns = editingProduct.specs.filter((_, i) => i !== idx);
                              setEditingProduct({ ...editingProduct, specs: ns });
                            }}
                            className="text-rose-400 hover:text-rose-300 p-1 flex justify-center"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProduct(null);
                        setIsCreatingNewProduct(false);
                      }}
                      className="px-4 py-2.5 rounded-lg btn-glass text-xs font-mono-tech"
                    >
                      {isFa ? 'انصراف' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleProductSave(editingProduct)}
                      className="px-6 py-2.5 rounded-lg btn-primary text-xs font-mono-tech font-bold"
                    >
                      {isFa ? 'ذخیره محصول' : 'Save Product'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Products List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {draftContent.products.map((prod) => (
                <div
                  key={prod.id}
                  className="glass-panel p-5 rounded-xl border border-white/10 flex flex-col justify-between space-y-4"
                >
                  <div className="flex gap-4 items-center">
                    <img
                      src={prod.image}
                      alt={prod.titleFa}
                      className="w-16 h-16 rounded-lg object-cover bg-[#222]"
                    />
                    <div className="overflow-hidden">
                      <span className="text-[10px] font-mono-tech text-[#0066FF] uppercase">
                        {prod.categoryLabelFa}
                      </span>
                      <h4 className="font-bold text-white text-sm truncate">{prod.titleFa}</h4>
                      <p className="text-[11px] text-[#8e9192] font-mono-tech truncate">{prod.titleEn}</p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2 border-t border-white/10">
                    <button
                      onClick={() => {
                        setIsCreatingNewProduct(false);
                        setEditingProduct(prod);
                      }}
                      className="flex-1 py-2 rounded-lg btn-glass text-xs font-mono-tech flex items-center justify-center gap-1.5"
                    >
                      <Edit className="w-3.5 h-3.5 text-[#0066FF]" />
                      <span>{isFa ? 'ویرایش مشخصات' : 'Edit'}</span>
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="p-2 rounded-lg btn-glass text-rose-400 hover:bg-rose-950/30"
                      title={isFa ? 'حذف محصول' : 'Delete'}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: Inquiries Management */}
        {activeTab === 'inquiries' && (
          <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 space-y-6">
            <h2 className="text-lg font-bold text-white font-mono-tech border-b border-white/10 pb-3">
              {isFa ? 'درخواست‌های استعلام قیمت ارسال شده توسط مشتریان' : 'Customer Quote Requests & RFQs'}
            </h2>

            {inquiries.length === 0 ? (
              <p className="text-xs text-[#8e9192] text-center py-10">
                {isFa ? 'هنوز درخواستی ثبت نشده است.' : 'No inquiry requests yet.'}
              </p>
            ) : (
              <div className="space-y-4">
                {inquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="glass-panel p-5 rounded-xl border border-white/10 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-white/10 pb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-base">{inq.companyName}</span>
                          <span className="text-xs text-[#8e9192]">({inq.contactPerson})</span>
                        </div>
                        <div className="text-xs font-mono-tech text-[#b3c5ff] flex items-center gap-3 mt-1">
                          <span>تلفن: {inq.phone}</span>
                          <span>•</span>
                          <span>ایمیل: {inq.email}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={inq.status}
                          onChange={(e) => updateInquiryStatus(inq.id, e.target.value as any)}
                          className="glass-input text-xs font-mono-tech rounded p-1.5 bg-[#222324]"
                        >
                          <option value="new">🔴 جدید (New)</option>
                          <option value="in-review">🟡 در حال بررسی</option>
                          <option value="responded">🟢 پاسخ داده شد</option>
                        </select>
                        <button
                          onClick={() => deleteInquiry(inq.id)}
                          className="p-1.5 text-rose-400 hover:text-rose-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <p className="text-xs text-[#c4c7c7] leading-relaxed">
                      <b>شرح نیازمندی:</b> {inq.specifications || 'درخواست مشاوره و استعلام کلی'}
                    </p>

                    <div className="flex justify-between items-center text-[10px] font-mono-tech text-[#8e9192]">
                      <span>نوع درخواست: {inq.inquiryType}</span>
                      <span>تاریخ ثبت: {inq.createdAt}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB: Articles & Knowledge Base Management */}
        {activeTab === 'articles' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center glass-panel p-6 rounded-2xl border border-white/10">
              <div>
                <h2 className="text-lg font-bold text-white font-mono-tech flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#0066FF]" />
                  <span>{isFa ? 'مدیریت مقالات، راهنماهای فنی و کلمات کلیدی سئو' : 'Articles & SEO Knowledge Base'}</span>
                </h2>
                <p className="text-xs text-[#8e9192] mt-1">
                  {isFa
                    ? 'افزودن و ویرایش مقالات تخصصی، لینک‌سازی داخلی به محصولات و تنظیم متاتگ‌های سئو.'
                    : 'Create and edit in-depth articles, internal links, and SEO tags.'}
                </p>
              </div>

              <button
                onClick={() => {
                  const newPostId = `post-${Date.now()}`;
                  const newBlogPost = {
                    id: newPostId,
                    slug: `new-article-${Date.now()}`,
                    titleFa: 'عنوان مقاله جدید اتوماسیون',
                    titleEn: 'New Industrial Automation Article',
                    summaryFa: 'خلاصه و چکیده مقاله برای نمایش در کارت و متاتگ‌های سئو گوگل...',
                    summaryEn: 'Executive summary of the technical article for search engine previews...',
                    contentFa: 'متن کامل مقاله مهندسی را اینجا بنویسید...',
                    contentEn: 'Write the complete technical engineering article here...',
                    category: 'plc' as const,
                    categoryLabelFa: 'سیستم‌های PLC و کنترل',
                    categoryLabelEn: 'PLC Systems',
                    tagsFa: ['اتوماسیون صنعتی', 'کانوکس ایران'],
                    tagsEn: ['Industrial Automation', 'Convex Iran'],
                    authorFa: 'تیم مهندسی کانوکس',
                    authorEn: 'Convex Engineering Team',
                    authorRoleFa: 'واحد فنی و مهندسی',
                    authorRoleEn: 'Technical Department',
                    readTimeFa: '۵ دقیقه مطالعه',
                    readTimeEn: '5 min read',
                    publishDateFa: 'امروز',
                    publishDateEn: 'Today',
                    coverImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A',
                    relatedProductIds: ['series-x-plc'],
                    metaTitleFa: 'عنوان سئو مقاله | کانوکس ایران',
                    metaDescFa: 'توضیحات متای سئو برای رتبه‌گیری در موتورهای جستجو.',
                    isFeatured: false,
                  };
                  setDraftContent({
                    ...draftContent,
                    blogPosts: [newBlogPost, ...(draftContent.blogPosts || [])],
                  });
                }}
                className="px-4 py-2.5 rounded-xl btn-primary text-xs font-mono-tech font-bold flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>{isFa ? '+ نگارش مقاله جدید' : '+ Write New Article'}</span>
              </button>
            </div>

            <div className="space-y-6">
              {(draftContent.blogPosts || []).map((post, postIdx) => (
                <div
                  key={post.id}
                  className="glass-panel p-6 rounded-2xl border border-white/10 space-y-6"
                >
                  <div className="flex flex-wrap justify-between items-center gap-3 border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#0066FF]/20 text-[#0066FF] flex items-center justify-center font-mono-tech text-xs font-bold">
                        {postIdx + 1}
                      </span>
                      <div>
                        <h3 className="font-bold text-white text-base">
                          {post.titleFa || 'بدون عنوان'}
                        </h3>
                        <span className="text-xs font-mono-tech text-[#8e9192]">
                          Slug: /{post.slug}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-2 text-xs font-mono-tech text-[#c4c7c7] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={post.isFeatured || false}
                          onChange={(e) => {
                            const updated = [...(draftContent.blogPosts || [])];
                            updated[postIdx] = { ...post, isFeatured: e.target.checked };
                            setDraftContent({ ...draftContent, blogPosts: updated });
                          }}
                          className="rounded text-[#0066FF]"
                        />
                        <span>{isFa ? 'مقاله ویژه (Featured)' : 'Featured'}</span>
                      </label>

                      <button
                        onClick={() => {
                          if (window.confirm(isFa ? 'آیا از حذف این مقاله اطمینان دارید؟' : 'Delete this article?')) {
                            const updated = (draftContent.blogPosts || []).filter((p) => p.id !== post.id);
                            setDraftContent({ ...draftContent, blogPosts: updated });
                          }
                        }}
                        className="p-2 rounded-lg btn-glass text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                        عنوان مقاله (فارسی)
                      </label>
                      <input
                        type="text"
                        value={post.titleFa}
                        onChange={(e) => {
                          const updated = [...(draftContent.blogPosts || [])];
                          updated[postIdx] = { ...post, titleFa: e.target.value };
                          setDraftContent({ ...draftContent, blogPosts: updated });
                        }}
                        className="w-full glass-input rounded-lg p-2.5 text-xs font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                        نامک انگلیسی (Slug URL)
                      </label>
                      <input
                        type="text"
                        value={post.slug}
                        onChange={(e) => {
                          const updated = [...(draftContent.blogPosts || [])];
                          updated[postIdx] = { ...post, slug: e.target.value };
                          setDraftContent({ ...draftContent, blogPosts: updated });
                        }}
                        className="w-full glass-input rounded-lg p-2.5 text-xs font-mono-tech"
                        dir="ltr"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                        دسته‌بندی موضوعی
                      </label>
                      <select
                        value={post.category}
                        onChange={(e) => {
                          const updated = [...(draftContent.blogPosts || [])];
                          updated[postIdx] = {
                            ...post,
                            category: e.target.value as any,
                            categoryLabelFa:
                              e.target.value === 'plc'
                                ? 'سیستم‌های PLC و کنترل'
                                : e.target.value === 'valves'
                                ? 'هیدرولیک و شیرهای پروپرشنال'
                                : 'شبکه‌های صنعتی و IIoT',
                          };
                          setDraftContent({ ...draftContent, blogPosts: updated });
                        }}
                        className="w-full glass-input rounded-lg p-2.5 text-xs font-mono-tech"
                      >
                        <option value="plc">سیستم‌های PLC و کنترل</option>
                        <option value="valves">هیدرولیک و شیرهای پروپرشنال</option>
                        <option value="network">شبکه‌های صنعتی و IIoT</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                        لینک تصویر شاخص (Cover Image URL)
                      </label>
                      <input
                        type="text"
                        value={post.coverImage}
                        onChange={(e) => {
                          const updated = [...(draftContent.blogPosts || [])];
                          updated[postIdx] = { ...post, coverImage: e.target.value };
                          setDraftContent({ ...draftContent, blogPosts: updated });
                        }}
                        className="w-full glass-input rounded-lg p-2.5 text-xs font-mono-tech"
                        dir="ltr"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                        خلاصه مقاله (توضیحات متا برای سئوی گوگل)
                      </label>
                      <textarea
                        rows={2}
                        value={post.summaryFa}
                        onChange={(e) => {
                          const updated = [...(draftContent.blogPosts || [])];
                          updated[postIdx] = { ...post, summaryFa: e.target.value };
                          setDraftContent({ ...draftContent, blogPosts: updated });
                        }}
                        className="w-full glass-input rounded-lg p-2.5 text-xs"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                        متن کامل مقاله (فرمت Markdown یا متنی)
                      </label>
                      <textarea
                        rows={8}
                        value={post.contentFa}
                        onChange={(e) => {
                          const updated = [...(draftContent.blogPosts || [])];
                          updated[postIdx] = { ...post, contentFa: e.target.value };
                          setDraftContent({ ...draftContent, blogPosts: updated });
                        }}
                        className="w-full glass-input rounded-lg p-3 text-xs leading-relaxed font-mono-tech"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                        نویسنده / متخصص فنی
                      </label>
                      <input
                        type="text"
                        value={post.authorFa}
                        onChange={(e) => {
                          const updated = [...(draftContent.blogPosts || [])];
                          updated[postIdx] = { ...post, authorFa: e.target.value };
                          setDraftContent({ ...draftContent, blogPosts: updated });
                        }}
                        className="w-full glass-input rounded-lg p-2.5 text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                        تجهیزات مرتبط جهت لینک‌سازی خودکار (شناسه محصول، مثل series-x-plc)
                      </label>
                      <input
                        type="text"
                        value={post.relatedProductIds?.join(', ') || ''}
                        onChange={(e) => {
                          const updated = [...(draftContent.blogPosts || [])];
                          const ids = e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean);
                          updated[postIdx] = { ...post, relatedProductIds: ids };
                          setDraftContent({ ...draftContent, blogPosts: updated });
                        }}
                        placeholder="series-x-plc, ethernet-switch-sw8"
                        className="w-full glass-input rounded-lg p-2.5 text-xs font-mono-tech"
                        dir="ltr"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: Security & Password */}
        {activeTab === 'security' && (
          <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 space-y-8">
            <div className="border-b border-white/10 pb-4">
              <h2 className="text-lg font-bold text-white font-mono-tech flex items-center gap-2">
                <Key className="w-5 h-5 text-[#0066FF]" />
                <span>{isFa ? 'تنظیمات امنیتی و تغییر رمز ورود مدیریت' : 'Security & Password Settings'}</span>
              </h2>
              <p className="text-xs text-[#8e9192] mt-1">
                {isFa
                  ? 'جهت جلوگیری از نفوذ، می‌توانید رمز ورود پنل مدیریت را در اینجا به رمز دلخواه و قوی تغییر دهید.'
                  : 'Update master credentials and review secret route configurations.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Change Password Form */}
              <form onSubmit={handleChangePassword} className="space-y-4 glass-panel p-6 rounded-xl border border-white/10">
                <h3 className="text-sm font-bold text-white font-mono-tech flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#0066FF]" />
                  <span>{isFa ? 'تغییر رمز عبور ورود' : 'Change Master Password'}</span>
                </h3>

                <div>
                  <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                    {isFa ? 'رمز عبور جدید (حداقل ۴ رقم یا کاراکتر)' : 'New Password (min 4 chars)'}
                  </label>
                  <input
                    type="password"
                    value={newPin}
                    onChange={(e) => setNewPin(e.target.value)}
                    placeholder="••••••••"
                    className="w-full glass-input rounded-lg p-3 text-sm font-mono-tech tracking-wider"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-tech text-[#8e9192] mb-1">
                    {isFa ? 'تکرار رمز عبور جدید' : 'Confirm New Password'}
                  </label>
                  <input
                    type="password"
                    value={confirmNewPin}
                    onChange={(e) => setConfirmNewPin(e.target.value)}
                    placeholder="••••••••"
                    className="w-full glass-input rounded-lg p-3 text-sm font-mono-tech tracking-wider"
                  />
                </div>

                {pinChangeMsg && (
                  <div
                    className={`p-3 rounded-lg text-xs font-mono-tech flex items-center gap-2 ${
                      pinChangeMsg.type === 'success'
                        ? 'bg-emerald-950/50 border border-emerald-500/40 text-emerald-300'
                        : 'bg-rose-950/50 border border-rose-500/40 text-rose-300'
                    }`}
                  >
                    {pinChangeMsg.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <AlertCircle className="w-4 h-4" />
                    )}
                    <span>{pinChangeMsg.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl btn-primary text-xs font-mono-tech font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(0,102,255,0.3)]"
                >
                  <Key className="w-4 h-4" />
                  <span>{isFa ? 'ثبت و اعمال رمز عبور جدید' : 'UPDATE PASSWORD'}</span>
                </button>
              </form>

              {/* Secret Access Instructions */}
              <div className="space-y-4 glass-panel p-6 rounded-xl border border-white/10">
                <h3 className="text-sm font-bold text-[#b3c5ff] font-mono-tech flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0066FF]" />
                  <span>{isFa ? 'نحوه ورود به پنل از روی دامنه سایت' : 'Secret Portal Access Methods'}</span>
                </h3>

                <div className="space-y-3 text-xs text-[#c4c7c7] leading-relaxed">
                  <p>
                    {isFa
                      ? 'تمامی لینک‌ها و دکمه‌های پنل مدیریت از هدر و فوتر سایت برای عموم بازدیدکنندگان حذف شده‌اند. برای ورود به عنوان مدیر، از یکی از دو روش امن زیر استفاده کنید:'
                      : 'All visible admin buttons have been removed from the public website for maximum security:'}
                  </p>

                  <div className="p-3 rounded-lg bg-[#0066FF]/10 border border-[#0066FF]/20 space-y-1">
                    <span className="font-bold text-white font-mono-tech block">
                      {isFa ? 'روش اول: آدرس مستقیم در مرورگر' : 'Method 1: Direct Hash URL'}
                    </span>
                    <code className="text-[#0066FF] font-mono-tech text-xs block bg-black/40 p-1.5 rounded" dir="ltr">
                      yoursite.com/#convex-admin-portal
                    </code>
                    <span className="text-[11px] text-[#8e9192]">
                      {isFa ? '(کافیست در انتهای آدرس سایت #convex-admin-portal را تایپ کنید)' : ''}
                    </span>
                  </div>

                  <div className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1">
                    <span className="font-bold text-white font-mono-tech block">
                      {isFa ? 'روش دوم: کلید میانبر مخفی کیبورد' : 'Method 2: Secret Shortcut'}
                    </span>
                    <p className="text-[#b3c5ff] font-mono-tech">
                      <b>Ctrl + Shift + A</b> (یا در مک: <b>Cmd + Shift + A</b>)
                    </p>
                    <span className="text-[11px] text-[#8e9192]">
                      {isFa ? 'در هر کجای سایت باشید، با فشردن این کلیدها صفحه ورود باز می‌شود.' : ''}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 6: Backup & JSON Export */}
        {activeTab === 'backup' && (
          <div className="glass-panel p-6 md:p-8 rounded-2xl border border-white/10 space-y-6">
            <h2 className="text-lg font-bold text-white font-mono-tech border-b border-white/10 pb-3">
              {isFa ? 'پشتیبان‌گیری و بازنشانی محتوای کامل سایت' : 'Backup & Restore Content (JSON)'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Export Box */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white font-mono-tech flex items-center gap-2">
                  <Download className="w-4 h-4 text-[#0066FF]" />
                  <span>{isFa ? 'دریافت فایل پشتیبان (Export)' : 'Export JSON Backup'}</span>
                </h3>
                <p className="text-xs text-[#8e9192]">
                  {isFa
                    ? 'تمامی اطلاعات سایت (محصولات، متن‌ها، تنظیمات) را به صورت فایل JSON دانلود یا کپی کنید.'
                    : 'Download full site structure for safe keeping or migration.'}
                </p>
                <button
                  onClick={() => {
                    const data = exportContentJson();
                    const blob = new Blob([data], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `convex_iran_backup_${Date.now()}.json`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                  className="px-5 py-3 rounded-xl btn-primary text-xs font-mono-tech font-bold flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>{isFa ? 'دانلود فایل پشتیبان (JSON)' : 'Download Backup File'}</span>
                </button>
              </div>

              {/* Import Box */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-white font-mono-tech flex items-center gap-2">
                  <Upload className="w-4 h-4 text-[#0066FF]" />
                  <span>{isFa ? 'بازیابی از فایل پشتیبان (Import)' : 'Restore from JSON'}</span>
                </h3>
                <textarea
                  rows={4}
                  placeholder={isFa ? 'محتوای متنی فایل JSON را اینجا Paste کنید...' : 'Paste JSON content here...'}
                  value={importJsonText}
                  onChange={(e) => setImportJsonText(e.target.value)}
                  className="w-full glass-input rounded-xl p-3 text-xs font-mono-tech resize-none"
                />
                <button
                  onClick={handleImportJson}
                  className="px-5 py-3 rounded-xl btn-glass text-xs font-mono-tech flex items-center gap-2"
                >
                  <Upload className="w-4 h-4 text-[#0066FF]" />
                  <span>{isFa ? 'اعمال و بازنشانی محتوا' : 'Restore Content'}</span>
                </button>
                {importStatus && (
                  <p className="text-xs font-mono-tech text-[#0066FF]">{importStatus}</p>
                )}
              </div>
            </div>

            {/* Factory Reset */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-rose-400 font-mono-tech">
                  {isFa ? 'بازگشت به تنظیمات اولیه کارخانه' : 'Factory Reset'}
                </h4>
                <p className="text-xs text-[#8e9192]">
                  {isFa ? 'تمامی تغییرات پاک شده و به محتوای اولیه بازمی‌گردد.' : 'Reset all data to default templates.'}
                </p>
              </div>
              <button
                onClick={() => {
                  if (window.confirm(isFa ? 'آیا مطمئن هستید؟ همه تغییرات به حالت اول بازمی‌گردند.' : 'Reset to factory defaults?')) {
                    resetToDefault();
                    setDraftContent(content);
                  }
                }}
                className="px-4 py-2.5 rounded-lg btn-glass text-xs font-mono-tech text-rose-400 hover:bg-rose-950/30"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
