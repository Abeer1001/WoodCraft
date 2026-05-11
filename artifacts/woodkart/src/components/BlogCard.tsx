import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Tag } from "lucide-react";
import type { Blog } from "@/data/blogs";

const CATEGORY_COLORS: Record<string, string> = {
  Furniture: "bg-amber-100 text-amber-800 border-amber-200",
  "Wood Tips": "bg-green-100 text-green-800 border-green-200",
  "Interior Design": "bg-purple-100 text-purple-800 border-purple-200",
  Maintenance: "bg-blue-100 text-blue-800 border-blue-200",
};

type Props = {
  blog: Blog;
  onReadMore: (blog: Blog) => void;
  variant?: "default" | "featured";
};

export function BlogCard({ blog, onReadMore, variant = "default" }: Props) {
  const isFeatured = variant === "featured";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -4 }}
      className={`group bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col ${isFeatured ? "md:flex-row" : ""}`}
      data-testid={`blog-card-${blog.id}`}
    >
      <div className={`relative overflow-hidden ${isFeatured ? "md:w-2/5 h-56 md:h-auto" : "h-52"}`}>
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {blog.trending && (
          <span className="absolute top-3 left-3 bg-amber-700 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
            Trending
          </span>
        )}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-3 py-1 rounded-full border ${CATEGORY_COLORS[blog.category] ?? "bg-stone-100 text-stone-700 border-stone-200"}`}
        >
          {blog.category}
        </span>
      </div>

      <div className={`flex flex-col flex-1 p-6 ${isFeatured ? "" : ""}`}>
        <div className="flex items-center gap-4 text-xs text-stone-400 mb-3">
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" /> {blog.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" /> {blog.readTime}
          </span>
        </div>

        <h2
          className={`font-serif font-bold text-stone-800 leading-snug mb-2 group-hover:text-amber-700 transition-colors ${isFeatured ? "text-2xl md:text-3xl" : "text-lg"}`}
        >
          {blog.title}
        </h2>

        <p className="text-sm text-stone-500 leading-relaxed flex-1 mb-4 line-clamp-3">
          {blog.description}
        </p>

        <div className="flex items-center flex-wrap gap-2 mb-4">
          {blog.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-xs text-stone-400 bg-stone-50 border border-stone-200 px-2 py-0.5 rounded-full"
            >
              <Tag className="w-2.5 h-2.5" /> {tag}
            </span>
          ))}
        </div>

        <button
          onClick={() => onReadMore(blog)}
          data-testid={`btn-readmore-${blog.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-amber-700 hover:text-amber-800 transition-colors group/btn self-start"
        >
          Read Full Article
          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.article>
  );
}
