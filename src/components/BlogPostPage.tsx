import React from 'react';
import { useContent } from '../context/ContentContext';
import { MarkdownRenderer } from './MarkdownRenderer';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  User,
  Calendar,
  Tag,
  Share2,
  Bookmark,
  Layers,
  Sparkles,
  Download,
  Phone,
  FileText,
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';

export const BlogPostPage: React.FC = () => {
  const {
    content,
    language,
    selectedBlogSlug,
    setCurrentPage,
    setSelectedBlogSlug,
    setSelectedProductId,
    setShowQuoteModal,
    setQuoteTargetProductId,
  } = useContent();

  const isFa = language === 'fa';
  const posts = content.blogPosts || [];
  const post = posts.find((p) => p.slug === selectedBlogSlug) || posts[0];

  if (!post) {
    return (
      <div className="min-h-screen pt-32 text-center text-white">
        <p>{isFa ? 'مقاله مورد نظر یافت نشد.' : 'Article not found.'}</p>
        <button
          onClick={() => setCurrentPage('blog')}
          className="mt-4 px-4 py-2 rounded-xl btn-primary text-xs font-mono-tech"
        >
          {isFa ? 'بازگشت به مقالات' : 'Back to Blog'}
        </button>
      </div>
    );
  }

  // Related products based on IDs
  const relatedProducts = (content.products || []).filter((prod) =>
    post.relatedProductIds?.includes(prod.id)
  );

  // Other related articles in same category
  const otherPosts = posts.filter((p) => p.id !== post.id && p.category === post.category).slice(0, 2);

  const handleOpenProduct = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentPage('product-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenOtherPost = (slug: string) => {
    setSelectedBlogSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <article className="w-full min-h-screen industrial-grid pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto space-y-10">
        {/* SEO Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs font-mono-tech text-[#8e9192]">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-white transition-colors"
          >
            {isFa ? 'صفحه اصلی' : 'Home'}
          </button>
          <span>/</span>
          <button
            onClick={() => setCurrentPage('blog')}
            className="hover:text-white transition-colors"
          >
            {isFa ? 'مرکز دانش و مقالات' : 'Knowledge Base'}
          </button>
          <span>/</span>
          <span className="text-[#0066FF] font-bold truncate max-w-[200px] md:max-w-xs">
            {isFa ? post.titleFa : post.titleEn}
          </span>
        </nav>

        {/* Article Header */}
        <header className="glass-panel-elevated p-8 md:p-10 rounded-3xl border border-white/15 space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#0066FF]/20 text-[#b3c5ff] text-xs font-mono-tech font-bold border border-[#0066FF]/40">
              {isFa ? post.categoryLabelFa : post.categoryLabelEn}
            </span>
            <div className="flex items-center gap-1.5 text-xs text-[#8e9192] font-mono-tech">
              <Clock className="w-3.5 h-3.5" />
              <span>{isFa ? post.readTimeFa : post.readTimeEn}</span>
            </div>
            <span className="text-[#8e9192]">•</span>
            <div className="flex items-center gap-1.5 text-xs text-[#8e9192] font-mono-tech">
              <Calendar className="w-3.5 h-3.5" />
              <span>{isFa ? post.publishDateFa : post.publishDateEn}</span>
            </div>
          </div>

          <h1 className="text-2xl md:text-4xl font-black text-white leading-snug">
            {isFa ? post.titleFa : post.titleEn}
          </h1>

          <p className="text-sm md:text-base text-[#c4c7c7] leading-relaxed border-r-2 border-[#0066FF] pr-4">
            {isFa ? post.summaryFa : post.summaryEn}
          </p>

          {/* Author Badge */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0066FF]/20 flex items-center justify-center text-[#0066FF] border border-[#0066FF]/30">
                <User className="w-5 h-5" />
              </div>
              <div>
                <span className="text-sm font-bold text-white block font-mono-tech">
                  {isFa ? post.authorFa : post.authorEn}
                </span>
                <span className="text-xs text-[#8e9192]">
                  {isFa ? post.authorRoleFa : post.authorRoleEn}
                </span>
              </div>
            </div>

            {/* Back button */}
            <button
              onClick={() => setCurrentPage('blog')}
              className="px-4 py-2 rounded-xl btn-glass text-xs font-mono-tech text-[#b3c5ff] hover:text-white flex items-center gap-2"
            >
              {isFa ? <ArrowRight className="w-3.5 h-3.5" /> : <ArrowLeft className="w-3.5 h-3.5" />}
              <span>{isFa ? 'بازگشت به مقالات' : 'Back to Articles'}</span>
            </button>
          </div>
        </header>

        {/* Featured Image */}
        <div className="h-72 md:h-96 rounded-3xl overflow-hidden bg-black/40 border border-white/10 relative shadow-[0_0_50px_rgba(0,102,255,0.15)]">
          <img
            src={post.coverImage}
            alt={isFa ? post.titleFa : post.titleEn}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        {/* Article Body Content */}
        <div className="glass-panel p-8 md:p-12 rounded-3xl border border-white/10 space-y-8 text-sm md:text-base leading-relaxed text-[#c4c7c7]">
          {/* Formatted Content Section */}
          <div className="leading-loose text-[#e4e2e1]">
            <MarkdownRenderer
              content={isFa ? post.contentFa : post.contentEn}
              isFa={isFa}
            />
          </div>

          {/* Tags & Keywords */}
          <div className="pt-8 border-t border-white/10 space-y-3">
            <span className="text-xs font-mono-tech text-[#8e9192] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-[#0066FF]" />
              <span>{isFa ? 'کلمات کلیدی و برچسب‌های سئو:' : 'Tags & Keywords:'}</span>
            </span>
            <div className="flex flex-wrap gap-2">
              {(isFa ? post.tagsFa : post.tagsEn).map((tag, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-mono-tech text-[#b3c5ff]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Internal Link Box: Related Equipment / Hardware (Money Page Link) */}
        {relatedProducts.length > 0 && (
          <section className="glass-panel-elevated p-8 rounded-3xl border border-[#0066FF]/40 space-y-6 shadow-[0_0_30px_rgba(0,102,255,0.15)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#0066FF]" />
                <h3 className="text-base font-bold text-white font-mono-tech">
                  {isFa ? 'تجهیزات صنعتی مرتبط با این مقاله' : 'Related Industrial Equipment'}
                </h3>
              </div>
              <span className="text-xs text-[#0066FF] font-mono-tech">
                {isFa ? 'خرید مستقیم و استعلام قیمت' : 'Direct Procurement'}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="glass-panel p-4 rounded-2xl border border-white/10 flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={prod.image}
                      alt={isFa ? prod.titleFa : prod.titleEn}
                      className="w-16 h-16 rounded-xl object-cover border border-white/10 bg-black/40"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-[#0066FF] transition-colors">
                        {isFa ? prod.titleFa : prod.titleEn}
                      </h4>
                      <span className="text-[11px] text-[#8e9192] font-mono-tech">
                        {isFa ? prod.categoryLabelFa : prod.categoryLabelEn}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenProduct(prod.id)}
                    className="px-3.5 py-2 rounded-xl btn-primary text-xs font-mono-tech whitespace-nowrap"
                  >
                    {isFa ? 'مشاهده و مشخصات' : 'View Specs'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* CTA Consultation Banner */}
        <section className="glass-panel p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-1 text-center md:text-right">
            <h3 className="text-lg font-bold text-white font-mono-tech">
              {isFa ? 'نیاز به مشاوره فنی در مورد این موضوع دارید؟' : 'Need Expert Engineering Consultation?'}
            </h3>
            <p className="text-xs text-[#8e9192]">
              {isFa
                ? 'مهندسین کانوکس ایران آماده پاسخ‌گویی به سوالات و استعلام تجهیزات پروژه شما هستند.'
                : 'Directly speak with our control engineering leads.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                setQuoteTargetProductId(relatedProducts[0]?.id || null);
                setShowQuoteModal(true);
              }}
              className="px-6 py-3 rounded-xl btn-primary text-xs font-mono-tech font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(0,102,255,0.4)]"
            >
              {isFa ? 'درخواست استعلام فنی' : 'Request RFQ'}
            </button>
            <button
              onClick={() => setCurrentPage('contact')}
              className="px-5 py-3 rounded-xl btn-glass text-xs font-mono-tech text-white"
            >
              {isFa ? 'تماس با واحد مهندسی' : 'Contact Us'}
            </button>
          </div>
        </section>

        {/* Other Articles in Category */}
        {otherPosts.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-white/10">
            <h3 className="text-base font-bold text-white font-mono-tech flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0066FF]" />
              <span>{isFa ? 'سایر مقالات در این دسته‌بندی' : 'Related Articles'}</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {otherPosts.map((op) => (
                <div
                  key={op.id}
                  onClick={() => handleOpenOtherPost(op.slug)}
                  className="glass-panel p-4 rounded-xl border border-white/10 hover:border-[#0066FF]/40 transition-all cursor-pointer group space-y-2"
                >
                  <h4 className="text-sm font-bold text-white group-hover:text-[#0066FF] transition-colors line-clamp-1">
                    {isFa ? op.titleFa : op.titleEn}
                  </h4>
                  <p className="text-xs text-[#8e9192] line-clamp-2">
                    {isFa ? op.summaryFa : op.summaryEn}
                  </p>
                  <span className="text-[11px] text-[#0066FF] font-mono-tech inline-flex items-center gap-1">
                    <span>{isFa ? 'مطالعه مقاله' : 'Read article'}</span>
                    {isFa ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Schema.org Article JSON-LD for Google SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'TechArticle',
              headline: isFa ? post.titleFa : post.titleEn,
              description: isFa ? post.summaryFa : post.summaryEn,
              image: post.coverImage,
              author: {
                '@type': 'Person',
                name: isFa ? post.authorFa : post.authorEn,
              },
              publisher: {
                '@type': 'Organization',
                name: 'Convex Iran',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A',
                },
              },
              datePublished: '2024-08-19',
              inLanguage: isFa ? 'fa-IR' : 'en-US',
            }),
          }}
        />
      </div>
    </article>
  );
};
