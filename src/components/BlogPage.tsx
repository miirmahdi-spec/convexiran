import React, { useState, useMemo } from 'react';
import { useContent } from '../context/ContentContext';
import {
  BookOpen,
  Search,
  Clock,
  User,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
  Tag,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';

export const BlogPage: React.FC = () => {
  const { content, language, setCurrentPage, setSelectedBlogSlug, setSelectedProductId } = useContent();
  const isFa = language === 'fa';
  const posts = content.blogPosts || [];

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', labelFa: 'همه مقالات فنی', labelEn: 'All Articles' },
    { id: 'plc', labelFa: 'سیستم‌های PLC و کنترل', labelEn: 'PLC Systems' },
    { id: 'valves', labelFa: 'هیدرولیک و شیرهای پروپرشنال', labelEn: 'Hydraulics & Valves' },
    { id: 'network', labelFa: 'شبکه‌های صنعتی و IIoT', labelEn: 'Industrial Networks' },
  ];

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchCategory = selectedCategory === 'all' || post.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        post.titleFa.toLowerCase().includes(q) ||
        post.titleEn.toLowerCase().includes(q) ||
        post.summaryFa.toLowerCase().includes(q) ||
        post.summaryEn.toLowerCase().includes(q) ||
        post.tagsFa.some((t) => t.toLowerCase().includes(q));
      return matchCategory && matchSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  const featuredPost = posts.find((p) => p.isFeatured) || posts[0];

  const handleOpenPost = (slug: string) => {
    setSelectedBlogSlug(slug);
    setCurrentPage('blog-post');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full min-h-screen industrial-grid pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* SEO Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono-tech text-[#8e9192]">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:text-white transition-colors"
          >
            {isFa ? 'صفحه اصلی' : 'Home'}
          </button>
          <span>/</span>
          <span className="text-[#0066FF] font-bold">
            {isFa ? 'مرکز دانش و مقالات فنی' : 'Technical Knowledge Base'}
          </span>
        </nav>

        {/* Header Hero Section */}
        <header className="glass-panel-elevated p-8 md:p-12 rounded-3xl border border-white/15 relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0066FF]/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-[#0066FF]/15 border border-[#0066FF]/40 text-[#0066FF] text-xs font-mono-tech font-bold flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              <span>CONVEX TECHNICAL JOURNAL</span>
            </span>
            <span className="text-xs font-mono-tech text-[#8e9192]">
              {isFa ? 'مرجع آموزش، تحلیل و استانداردهای اتوماسیون صنعتی' : 'Official Engineering Insights & Standards'}
            </span>
          </div>

          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight">
              {isFa ? 'مقالات مهندسی و راهنماهای کاربردی اتوماسیون' : 'Engineering Insights & Automation Articles'}
            </h1>
            <p className="text-sm md:text-base text-[#c4c7c7] leading-relaxed">
              {isFa
                ? 'مجموعه‌ای از مقالات تخصصی، مقایسه‌های فنی سخت‌افزار، راهنماهای انتخاب تجهیزات کنترل و استانداردهای روز صنعتی که توسط تیم مهندسی کانوکس ایران تدوین شده‌اند.'
                : 'In-depth engineering analyses, hardware selection frameworks, and real-time industrial telemetry guides crafted by Convex Iran engineers.'}
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="pt-4 border-t border-white/10 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono-tech transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-[#0066FF] text-white shadow-[0_0_15px_rgba(0,102,255,0.4)] font-bold'
                      : 'btn-glass text-[#8e9192] hover:text-white'
                  }`}
                >
                  {isFa ? cat.labelFa : cat.labelEn}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative min-w-[260px]">
              <Search className="w-4 h-4 text-[#8e9192] absolute right-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={isFa ? 'جستجو در مقالات...' : 'Search articles...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass-input rounded-xl pr-10 pl-4 py-2 text-xs font-mono-tech"
              />
            </div>
          </div>
        </header>

        {/* Featured Top Article (If Available) */}
        {featuredPost && selectedCategory === 'all' && !searchQuery && (
          <section aria-labelledby="featured-article-title" className="space-y-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#0066FF]" />
              <h2 id="featured-article-title" className="text-xs font-mono-tech text-[#0066FF] uppercase tracking-wider font-bold">
                {isFa ? 'مقاله ویژه و پربازدید هفته' : 'Featured Technical Spotlight'}
              </h2>
            </div>

            <article
              onClick={() => handleOpenPost(featuredPost.slug)}
              className="glass-panel-elevated p-6 md:p-8 rounded-3xl border border-white/20 hover:border-[#0066FF]/50 transition-all cursor-pointer group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-lg bg-[#0066FF]/20 text-[#b3c5ff] text-[11px] font-mono-tech font-bold">
                    {isFa ? featuredPost.categoryLabelFa : featuredPost.categoryLabelEn}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-[#8e9192] font-mono-tech">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{isFa ? featuredPost.readTimeFa : featuredPost.readTimeEn}</span>
                  </div>
                  <span className="text-[#8e9192]">•</span>
                  <span className="text-xs text-[#8e9192] font-mono-tech">
                    {isFa ? featuredPost.publishDateFa : featuredPost.publishDateEn}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-[#0066FF] transition-colors leading-snug">
                  {isFa ? featuredPost.titleFa : featuredPost.titleEn}
                </h3>

                <p className="text-xs md:text-sm text-[#8e9192] line-clamp-3 leading-relaxed">
                  {isFa ? featuredPost.summaryFa : featuredPost.summaryEn}
                </p>

                <div className="pt-2 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono-tech text-[#c4c7c7]">
                    <User className="w-4 h-4 text-[#0066FF]" />
                    <span>{isFa ? featuredPost.authorFa : featuredPost.authorEn}</span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-mono-tech text-[#0066FF] font-bold group-hover:translate-x-1 transition-transform">
                    <span>{isFa ? 'مطالعه مقاله کامل' : 'Read Full Article'}</span>
                    {isFa ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 h-64 rounded-2xl overflow-hidden bg-black/40 border border-white/10 relative">
                <img
                  src={featuredPost.coverImage}
                  alt={isFa ? featuredPost.titleFa : featuredPost.titleEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
            </article>
          </section>
        )}

        {/* All Filtered Articles Grid */}
        <section aria-labelledby="all-articles-title" className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 id="all-articles-title" className="text-lg font-bold text-white font-mono-tech flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0066FF]" />
              <span>
                {isFa
                  ? `تمام مقالات منتشر شده (${filteredPosts.length})`
                  : `Published Articles (${filteredPosts.length})`}
              </span>
            </h2>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="glass-panel p-12 rounded-2xl text-center space-y-3">
              <p className="text-sm font-mono-tech text-[#8e9192]">
                {isFa ? 'مقاله‌ای با این مشخصات یافت نشد.' : 'No articles match your search criteria.'}
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-xl btn-glass text-xs font-mono-tech text-[#0066FF]"
              >
                {isFa ? 'مشاهده همه مقالات' : 'Clear Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post) => (
                <article
                  key={post.id}
                  onClick={() => handleOpenPost(post.slug)}
                  className="glass-panel p-6 rounded-2xl border border-white/10 hover:border-[#0066FF]/50 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="h-44 rounded-xl overflow-hidden bg-black/40 border border-white/10 relative">
                      <img
                        src={post.coverImage}
                        alt={isFa ? post.titleFa : post.titleEn}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-2.5 right-2.5">
                        <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono-tech text-[#b3c5ff] border border-white/10">
                          {isFa ? post.categoryLabelFa : post.categoryLabelEn}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-[11px] font-mono-tech text-[#8e9192]">
                      <Clock className="w-3 h-3" />
                      <span>{isFa ? post.readTimeFa : post.readTimeEn}</span>
                      <span>•</span>
                      <span>{isFa ? post.publishDateFa : post.publishDateEn}</span>
                    </div>

                    <h3 className="text-base font-bold text-white group-hover:text-[#0066FF] transition-colors leading-snug line-clamp-2">
                      {isFa ? post.titleFa : post.titleEn}
                    </h3>

                    <p className="text-xs text-[#8e9192] line-clamp-3 leading-relaxed">
                      {isFa ? post.summaryFa : post.summaryEn}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono-tech">
                    <span className="text-[#8e9192] truncate max-w-[150px]">
                      {isFa ? post.authorFa : post.authorEn}
                    </span>
                    <span className="text-[#0066FF] font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>{isFa ? 'مطالعه' : 'Read'}</span>
                      {isFa ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* SEO Structured Data Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Blog',
              name: 'وبلاگ تخصصی و مرکز دانش کانوکس ایران',
              description: 'مقالات مهندسی، آموزش PLC و استانداردهای اتوماسیون صنعتی',
              publisher: {
                '@type': 'Organization',
                name: 'Convex Iran',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUBra20EYGnGaECPtybSQal8pWdtplL3Gyoo1IYa1q_WXhERAW-zoBG4yMbRH33nX1Fkhx0ZiSZ1p8p3RQRB0CnzwgF5VDj7tOvFPzJ7bauTOtsFe8AmPRfkdXWpy3sWbmt4WP8KuYT96fKVYiZxWy-dcC0wc_WMcA1Jzuk8LE94O8xurv-oJlyelIQHSjD2tVuQTTf690RtQFI2mQjKKIHD8yD6VIn7FabRtp89vxepoCcxKW3epQ7A',
                },
              },
            }),
          }}
        />
      </div>
    </div>
  );
};
