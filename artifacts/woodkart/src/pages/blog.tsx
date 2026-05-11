import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, TrendingUp, BookOpen, ArrowLeft, Calendar, Clock, Tag, ChevronRight } from "lucide-react";
import { blogs, BLOG_CATEGORIES } from "@/data/blogs";
import type { Blog } from "@/data/blogs";
import { BlogCard } from "@/components/BlogCard";
import { useLocation } from "wouter";

const CATEGORY_COLORS: Record<string, string> = {
  All: "bg-amber-700 text-white border-amber-700",
  Furniture: "bg-amber-100 text-amber-800 border-amber-200 hover:bg-amber-200",
  "Wood Tips": "bg-green-100 text-green-800 border-green-200 hover:bg-green-200",
  "Interior Design": "bg-purple-100 text-purple-800 border-purple-200 hover:bg-purple-200",
  Maintenance: "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200",
};

function BlogDetail({ blog, onBack }: { blog: Blog; onBack: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-screen bg-[#fdf6ee]"
    >
      <div className="max-w-3xl mx-auto px-4 py-10">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-amber-700 hover:text-amber-800 mb-8 transition-colors"
          data-testid="btn-back-to-blog"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </button>

        <article>
          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4 flex-wrap">
              <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${CATEGORY_COLORS[blog.category] ?? ""}`}>
                {blog.category}
              </span>
              {blog.trending && (
                <span className="flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                  <TrendingUp className="w-3 h-3" /> Trending
                </span>
              )}
            </div>

            <h1 className="font-serif text-3xl md:text-4xl font-bold text-stone-800 leading-tight mb-4">
              {blog.title}
            </h1>

            <div className="flex items-center gap-5 text-sm text-stone-400 mb-6 flex-wrap">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {blog.date}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {blog.readTime}</span>
              <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> WoodKart Editorial</span>
            </div>

            <div className="w-full h-72 md:h-96 rounded-2xl overflow-hidden shadow-md mb-6">
              <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
            </div>

            <p className="text-base text-stone-600 leading-relaxed border-l-4 border-amber-400 pl-4 italic">
              {blog.description}
            </p>
          </header>

          <section className="prose prose-stone max-w-none text-stone-700">
            <h2 className="font-serif text-2xl font-bold text-stone-800 mt-8 mb-3">Introduction</h2>
            <p className="leading-relaxed mb-4">
              At WoodKart, we believe that the right wooden furniture does more than furnish a room — it tells a story of craftsmanship, heritage, and timeless beauty. Whether you are setting up a new home or refreshing an existing space, understanding the nuances of wood, design, and care is essential to making the best decisions.
            </p>
            <p className="leading-relaxed mb-6">
              In this article, our team of furniture experts and interior designers share deep insights drawn from over 25 years of experience in premium wooden furniture — from the forests where our timber is sourced to the workshops where each piece is crafted by hand.
            </p>

            <h2 className="font-serif text-2xl font-bold text-stone-800 mt-8 mb-3">What Makes Wood the Best Material?</h2>
            <p className="leading-relaxed mb-4">
              Wood has been the material of choice for furniture across civilizations for thousands of years — and for good reason. Unlike synthetic materials, solid wood offers unmatched structural integrity, natural beauty, and the ability to be repaired and refinished over decades.
            </p>
            <h3 className="font-serif text-xl font-semibold text-stone-700 mt-5 mb-2">Durability &amp; Longevity</h3>
            <p className="leading-relaxed mb-4">
              Premium hardwoods like teak, sheesham, and mango wood can last 50–100 years with proper care. Their dense grain structure resists warping, cracking, and termite damage — making them ideal for the Indian climate.
            </p>
            <h3 className="font-serif text-xl font-semibold text-stone-700 mt-5 mb-2">Aesthetic Versatility</h3>
            <p className="leading-relaxed mb-4">
              From rustic farmhouse tables to sleek contemporary beds, wood adapts to every design language. Each grain pattern is unique — meaning no two WoodKart pieces are ever exactly alike.
            </p>

            <h2 className="font-serif text-2xl font-bold text-stone-800 mt-8 mb-3">Expert Tips &amp; Recommendations</h2>
            <ul className="list-disc pl-6 space-y-2 mb-6 text-stone-600">
              <li>Choose solid wood over engineered wood for high-use items like beds and dining tables.</li>
              <li>Apply beeswax or natural oil polish every 3–6 months to maintain the wood's luster.</li>
              <li>Keep wooden furniture away from direct sunlight and air conditioner vents to prevent drying.</li>
              <li>Use coasters and placemats to protect surfaces from heat and moisture.</li>
              <li>For deep scratches, a walnut rubbed over the scratch can naturally blend the colour.</li>
            </ul>

            <h2 className="font-serif text-2xl font-bold text-stone-800 mt-8 mb-3">WoodKart's Promise</h2>
            <p className="leading-relaxed mb-4">
              Every product at WoodKart is crafted by certified master artisans using sustainably sourced wood. We conduct quality checks at every stage — from raw material selection to final polish — ensuring you receive only the finest pieces for your home.
            </p>
            <p className="leading-relaxed mb-6">
              Our dedicated after-sales team provides care guidance, warranty support, and repair services so your investment is protected for years to come.
            </p>
          </section>

          <div className="mt-10 pt-8 border-t border-stone-200">
            <h3 className="font-serif text-lg font-bold text-stone-700 mb-4 flex items-center gap-2">
              <Tag className="w-4 h-4 text-amber-600" /> Topics in this article
            </h3>
            <div className="flex flex-wrap gap-2">
              {blog.tags.map(tag => (
                <span key={tag} className="text-xs bg-amber-50 border border-amber-200 text-amber-700 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 bg-amber-700 rounded-2xl p-6 md:p-8 text-white text-center">
            <h3 className="font-serif text-2xl font-bold mb-2">Ready to Transform Your Home?</h3>
            <p className="text-amber-100 mb-6 text-sm">Browse WoodKart's premium handcrafted furniture collection — curated for modern Indian homes.</p>
            <button
              onClick={onBack}
              className="bg-white text-amber-800 font-semibold px-6 py-2.5 rounded-full hover:bg-amber-50 transition-colors inline-flex items-center gap-2"
              data-testid="btn-shop-from-blog"
            >
              Shop Furniture <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </article>
      </div>
    </motion.div>
  );
}

export default function BlogPage() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const trendingBlogs = useMemo(() => blogs.filter(b => b.trending), []);

  const filteredBlogs = useMemo(() => {
    return blogs.filter(b => {
      const matchesSearch =
        search === "" ||
        b.title.toLowerCase().includes(search.toLowerCase()) ||
        b.description.toLowerCase().includes(search.toLowerCase()) ||
        b.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesCategory = activeCategory === "All" || b.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  if (selectedBlog) {
    return <BlogDetail blog={selectedBlog} onBack={() => setSelectedBlog(null)} />;
  }

  return (
    <div className="min-h-screen bg-[#fdf6ee]">
      {/* PAGE HEADER */}
      <section className="bg-gradient-to-br from-[#3A2417] via-[#4A3221] to-[#2A1B12] py-20 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCI+CjxyZWN0IHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgZmlsbD0ibm9uZSIvPgo8cGF0aCBkPSJNMzAgMzBtLTI4IDBhMjgsMjggMCAxLDAgNTYsMGEyOCwyOCAwIDEsMCAtNTYsMCIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjAuNSIgZmlsbD0ibm9uZSIvPgo8L3N2Zz4=')]"></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 max-w-2xl mx-auto"
        >
          <span className="text-amber-400 text-sm font-semibold uppercase tracking-widest mb-3 block">
            WoodKart Journal
          </span>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Wooden Furniture Blog &amp; Tips
          </h1>
          <p className="text-stone-300 text-base md:text-lg mb-8 leading-relaxed">
            Expert guides, care tips, and design inspiration from India's premium wooden furniture marketplace.
          </p>

          {/* SEARCH BAR */}
          <div className="relative max-w-lg mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search articles, tips, topics..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-white/20 transition-all"
              data-testid="input-blog-search"
            />
          </div>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-12">

        {/* TRENDING SECTION */}
        {!search && activeCategory === "All" && (
          <section className="mb-14" aria-label="Trending blog posts">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="w-5 h-5 text-amber-700" />
              <h2 className="font-serif text-2xl font-bold text-stone-800">Trending Articles</h2>
              <span className="ml-auto text-xs text-stone-400 border border-stone-200 px-3 py-1 rounded-full">
                {trendingBlogs.length} articles
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {trendingBlogs.slice(0, 2).map(blog => (
                <BlogCard
                  key={blog.id}
                  blog={blog}
                  onReadMore={b => setSelectedBlog(b)}
                  variant="featured"
                />
              ))}
            </div>
          </section>
        )}

        {/* CATEGORY FILTER */}
        <section className="mb-8" aria-label="Filter by category">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm font-medium text-stone-500 mr-1">Filter:</span>
            {BLOG_CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                data-testid={`btn-blog-cat-${cat}`}
                className={`text-sm font-semibold px-4 py-1.5 rounded-full border transition-all duration-200 ${
                  activeCategory === cat
                    ? "bg-amber-700 text-white border-amber-700 shadow-sm"
                    : "bg-white text-stone-600 border-stone-200 hover:border-amber-300 hover:text-amber-700"
                }`}
              >
                {cat}
              </button>
            ))}
            {(search || activeCategory !== "All") && (
              <button
                onClick={() => { setSearch(""); setActiveCategory("All"); }}
                className="text-xs text-stone-400 hover:text-red-500 underline transition-colors ml-2"
                data-testid="btn-blog-clear"
              >
                Clear filters
              </button>
            )}
          </div>
        </section>

        {/* ALL BLOGS GRID */}
        <section aria-label="All blog posts">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-xl font-bold text-stone-800">
              {search
                ? `Results for "${search}"`
                : activeCategory !== "All"
                ? `${activeCategory} Articles`
                : "All Articles"}
            </h2>
            <span className="text-sm text-stone-400">
              {filteredBlogs.length} {filteredBlogs.length === 1 ? "article" : "articles"}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {filteredBlogs.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20 bg-white rounded-2xl border border-stone-200 border-dashed"
              >
                <BookOpen className="w-12 h-12 text-stone-300 mx-auto mb-4" />
                <h3 className="font-serif text-xl text-stone-500 mb-2">No articles found</h3>
                <p className="text-sm text-stone-400 mb-6">Try a different search term or category.</p>
                <button
                  onClick={() => { setSearch(""); setActiveCategory("All"); }}
                  className="text-sm font-medium text-amber-700 hover:underline"
                >
                  View all articles
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredBlogs.map(blog => (
                  <BlogCard
                    key={blog.id}
                    blog={blog}
                    onReadMore={b => setSelectedBlog(b)}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* NEWSLETTER STRIP */}
        <section className="mt-20 bg-white rounded-2xl border border-stone-200 p-8 md:p-12 text-center shadow-sm">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-stone-800 mb-3">
            Get Furniture Tips in Your Inbox
          </h2>
          <p className="text-stone-500 text-sm mb-6 max-w-md mx-auto">
            Join 25,000+ homeowners who receive our weekly guides on wooden furniture, décor trends, and exclusive WoodKart offers.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-2.5 rounded-full border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300 text-stone-700"
              data-testid="input-newsletter-email"
            />
            <button
              className="bg-amber-700 text-white font-semibold text-sm px-6 py-2.5 rounded-full hover:bg-amber-800 transition-colors whitespace-nowrap"
              data-testid="btn-newsletter-subscribe"
              onClick={() => {}}
            >
              Subscribe Free
            </button>
          </div>
          <p className="text-xs text-stone-400 mt-3">No spam. Unsubscribe any time.</p>
        </section>
      </div>
    </div>
  );
}
