import React, { createContext, useContext, useState, useEffect } from 'react';
import { SiteContent, Language, PageView, Product, InquiryItem } from '../types';
import { defaultSiteContent } from '../data/defaultContent';

const STORAGE_KEY = 'convex_iran_site_content_v1';
const INQUIRIES_KEY = 'convex_iran_inquiries_v1';
const ADMIN_PIN_KEY = 'convex_iran_admin_pin';

interface ContentContextType {
  content: SiteContent;
  language: Language;
  setLanguage: (lang: Language) => void;
  currentPage: PageView;
  setCurrentPage: (page: PageView) => void;
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;
  selectedBlogSlug: string | null;
  setSelectedBlogSlug: (slug: string | null) => void;
  updateContent: (newContent: SiteContent) => void;
  resetToDefault: () => void;
  exportContentJson: () => string;
  importContentJson: (jsonString: string) => boolean;
  isAdminLoggedIn: boolean;
  loginAdmin: (pin: string) => boolean;
  logoutAdmin: () => void;
  updateAdminPin: (newPin: string) => boolean;
  isVisualEditMode: boolean;
  toggleVisualEditMode: () => void;
  inquiries: InquiryItem[];
  submitInquiry: (inquiry: Omit<InquiryItem, 'id' | 'createdAt' | 'status'>) => void;
  updateInquiryStatus: (id: string, status: InquiryItem['status']) => void;
  deleteInquiry: (id: string) => void;
  showDomainGuide: boolean;
  setShowDomainGuide: (show: boolean) => void;
  showQuoteModal: boolean;
  setShowQuoteModal: (show: boolean) => void;
  quoteTargetProductId: string | null;
  setQuoteTargetProductId: (id: string | null) => void;
}

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<SiteContent>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure default blogPosts are available even if older storage exists
        if (!parsed.blogPosts || parsed.blogPosts.length < defaultSiteContent.blogPosts.length) {
          parsed.blogPosts = defaultSiteContent.blogPosts;
        }
        return parsed;
      }
    } catch {
      // fallback
    }
    return defaultSiteContent;
  });

  const [language, setLanguageState] = useState<Language>('fa');
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>('series-x-plc');
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>('plc-selection-guide-industrial-automation');
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [isVisualEditMode, setIsVisualEditMode] = useState<boolean>(false);
  const [showDomainGuide, setShowDomainGuide] = useState<boolean>(false);
  const [showQuoteModal, setShowQuoteModal] = useState<boolean>(false);
  const [quoteTargetProductId, setQuoteTargetProductId] = useState<string | null>(null);

  const [inquiries, setInquiries] = useState<InquiryItem[]>(() => {
    try {
      const saved = localStorage.getItem(INQUIRIES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // fallback
    }
    return [
      {
        id: 'inq-101',
        createdAt: '۱۴۰۳/۰۵/۲۸',
        companyName: 'فولاد غرب آسیا',
        contactPerson: 'مهندس رضایی',
        email: 'rezaei@steel-west.ir',
        phone: '09121234567',
        inquiryType: 'Hardware Procurement',
        productId: 'series-x-plc',
        specifications: 'استعلام قیمت برای ۵ دستگاه کنترلر صنعتی Series X-PLC به همراه ماژول‌های ورودی/خروجی و سوئیچ صنعتی SW-800',
        status: 'in-review',
      },
    ];
  });

  // Save content to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }, [content]);

  // Save inquiries
  useEffect(() => {
    try {
      localStorage.setItem(INQUIRIES_KEY, JSON.stringify(inquiries));
    } catch (e) {
      console.error('Failed to save inquiries', e);
    }
  }, [inquiries]);

  // Update HTML dir and lang on language change
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const updateContent = (newContent: SiteContent) => {
    setContent(newContent);
  };

  const resetToDefault = () => {
    setContent(defaultSiteContent);
    localStorage.removeItem(STORAGE_KEY);
  };

  const exportContentJson = () => {
    return JSON.stringify(content, null, 2);
  };

  const importContentJson = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed && parsed.contactInfo && parsed.products) {
        setContent(parsed);
        return true;
      }
    } catch (err) {
      console.error('Invalid JSON', err);
    }
    return false;
  };

  const loginAdmin = (pin: string): boolean => {
    const savedPin = localStorage.getItem(ADMIN_PIN_KEY) || '1234';
    if (pin.trim() === savedPin.trim()) {
      setIsAdminLoggedIn(true);
      return true;
    }
    return false;
  };

  const updateAdminPin = (newPin: string): boolean => {
    if (newPin && newPin.trim().length >= 4) {
      localStorage.setItem(ADMIN_PIN_KEY, newPin.trim());
      return true;
    }
    return false;
  };

  const logoutAdmin = () => {
    setIsAdminLoggedIn(false);
    setIsVisualEditMode(false);
  };

  const toggleVisualEditMode = () => {
    setIsVisualEditMode((prev) => !prev);
  };

  const submitInquiry = (inquiry: Omit<InquiryItem, 'id' | 'createdAt' | 'status'>) => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('fa-IR');
    const newInquiry: InquiryItem = {
      ...inquiry,
      id: `inq-${Date.now().toString().slice(-4)}`,
      createdAt: dateStr,
      status: 'new',
    };
    setInquiries((prev) => [newInquiry, ...prev]);
  };

  const updateInquiryStatus = (id: string, status: InquiryItem['status']) => {
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  const deleteInquiry = (id: string) => {
    setInquiries((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        language,
        setLanguage,
        currentPage,
        setCurrentPage,
        selectedProductId,
        setSelectedProductId,
        selectedBlogSlug,
        setSelectedBlogSlug,
        updateContent,
        resetToDefault,
        exportContentJson,
        importContentJson,
        isAdminLoggedIn,
        loginAdmin,
        logoutAdmin,
        updateAdminPin,
        isVisualEditMode,
        toggleVisualEditMode,
        inquiries,
        submitInquiry,
        updateInquiryStatus,
        deleteInquiry,
        showDomainGuide,
        setShowDomainGuide,
        showQuoteModal,
        setShowQuoteModal,
        quoteTargetProductId,
        setQuoteTargetProductId,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error('useContent must be used within a ContentProvider');
  }
  return context;
};
