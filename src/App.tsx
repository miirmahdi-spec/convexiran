import React, { useEffect } from 'react';
import { ContentProvider, useContent } from './context/ContentContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CatalogPage } from './components/CatalogPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { BlogPage } from './components/BlogPage';
import { BlogPostPage } from './components/BlogPostPage';
import { AdminPanel } from './components/AdminPanel';
import { QuoteModal } from './components/QuoteModal';

const AppContent: React.FC = () => {
  const { currentPage, setCurrentPage } = useContent();

  // Secret URL hash listener and key shortcut listener
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.toLowerCase();
      if (
        hash === '#convex-admin-portal' ||
        hash === '#admin-mgmt' ||
        hash === '#cx-portal' ||
        hash === '#admin'
      ) {
        setCurrentPage('admin');
      }
    };

    // Check hash on initial load
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);

    // Secret Key Combination: Ctrl + Shift + A (or Cmd + Shift + A)
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        setCurrentPage('admin');
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [setCurrentPage]);

  return (
    <div className="min-h-screen flex flex-col bg-[#131313] text-[#e4e2e1] selection:bg-[#0066FF] selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Routed Content */}
      <main className="flex-grow">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'catalog' && <CatalogPage />}
        {currentPage === 'product-detail' && <ProductDetailPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'blog' && <BlogPage />}
        {currentPage === 'blog-post' && <BlogPostPage />}
        {currentPage === 'admin' && <AdminPanel />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals */}
      <QuoteModal />
    </div>
  );
};

export default function App() {
  return (
    <ContentProvider>
      <AppContent />
    </ContentProvider>
  );
}
