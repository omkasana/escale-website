"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Banner from "@/components/UIComponent/Banner";
import BlogCard from "@/components/UIComponent/BlogCard";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { BLOG } from "@/utils/constant/route";
import { blogPageSlides } from "@/utils/dummy/banner/blogPageSlider";

const decodeHtml = (html: string): string =>
  html
    .replace(/\\u003C/g, "<")
    .replace(/\\u003E/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&amp;/g, "&");

const stripHtmlTags = (html: string): string =>
  decodeHtml(html).replace(/<[^>]*>/g, "").trim();

const getExcerpt = (html: string, maxLength: number = 160): string => {
  const plain = stripHtmlTags(html);
  if (plain.length <= maxLength) return plain;
  return plain.substring(0, maxLength).trim() + "...";
};

export default function BlogPage() {
  const [blogData, setBlogData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const response = await getRequest(BLOG.GET_ALL);
        if (response.status === "success") {
          setBlogData(response.data);
        } else {
          setError("Failed to fetch blogs.");
        }
      } catch (err: any) {
        setError(err.message || "Something went wrong.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="bg-gradient-to-b from-white to-gray-50">
      <Banner banners={blogPageSlides} height="half" />

      {/* ===== Page Heading Section ===== */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="h-[3px] w-16 bg-accent rounded-full" />
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-primary-800 mb-6">
            Insights & Innovation
          </h1>

          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            Explore expert insights, enterprise strategies, and technology deep-dives from our engineering and leadership teams.
          </p>
        </div>
      </section>

      {/* ===== Loading State ===== */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent"></div>
          <p className="text-gray-600 mt-4">Loading articles...</p>
        </div>
      )}

      {/* ===== Error State ===== */}
      {error && !loading && (
        <div className="text-center py-20">
          <p className="text-red-600 text-lg mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-primary-800 text-white rounded-xl hover:bg-primary-900 transition"
          >
            Try Again
          </button>
        </div>
      )}

      {/* ===== Blog Grid ===== */}
      {!loading && !error && (
        <section className="pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {blogData.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {blogData.map((item: any) => (
                  <article key={item._id}>
                    <Link href={`/blog/${item.seoInfo?.slug || item._id}`}>
                      <BlogCard
                        blog={item}
                        excerpt={getExcerpt(
                          item.description || item.content || ""
                        )}
                      />
                    </Link>
                  </article>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-600 text-lg">
                  No blog articles available at the moment.
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}