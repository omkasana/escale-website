import { RelatedBlog } from "@/types/microCategory";
import Link from "next/link";
import { ArrowRight, Clock, Tag } from "lucide-react";

interface RelatedBlogsProps {
  data: RelatedBlog[];
  title?: string;
}

const RelatedBlogs = ({
  data,
  title = "Related Articles",
}: RelatedBlogsProps) => {
  return (
    <section className="relative py-12 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white overflow-hidden">

      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent-500/20 blur-3xl rounded-full"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary-500/20 blur-3xl rounded-full"></div>

      <div className="relative  mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">
          <div className="inline-block px-5 py-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl text-sm font-semibold mb-6">
            Latest Insights
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-6 !text-white">
            {title}
          </h2>

          <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto">
            Stay updated with modern engineering insights, digital strategies,
            and technology innovation.
          </p>
        </div>

        {/* ================= BLOG GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
          {data.map((blog) => (
            <Link
              key={blog.id}
              href={blog.link}
              className="group bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)] hover:border-accent-400/40 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="aspect-video overflow-hidden">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-7">

                {/* Category & Read Time */}
                <div className="flex items-center justify-between mb-5">
                  <div className="inline-flex items-center px-3 py-1 bg-accent-500/20 text-accent-400 rounded-full text-xs font-semibold">
                    <Tag className="w-3 h-3 mr-1" />
                    {blog.category}
                  </div>

                  <div className="flex items-center text-white/50 text-xs">
                    <Clock className="w-4 h-4 mr-1" />
                    {blog.readTime}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-3 group-hover:text-accent-400 transition-colors line-clamp-2 !text-white">
                  {blog.title}
                </h3>

                {/* Excerpt */}
                <p className="text-white/70 leading-relaxed mb-6 line-clamp-2">
                  {blog.excerpt}
                </p>

                {/* Read More */}
                <div className="flex items-center text-accent-400 font-semibold group-hover:text-accent-300 transition">
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* ================= CTA ================= */}
        <div className="text-center mt-16">
          <Link
            href="/blog"
            className="inline-flex items-center px-10 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold text-lg rounded-2xl transition-all duration-300 shadow-[0_10px_40px_rgba(0,87,216,0.4)] hover:shadow-[0_15px_50px_rgba(0,87,216,0.6)]"
          >
            View All Articles
            <ArrowRight className="ml-3 w-5 h-5" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default RelatedBlogs;