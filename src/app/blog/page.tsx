"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { homepageSlides } from "@/utils/dummy/banner/HompageSlider";
import Banner from "@/components/UIComponent/Banner";
import BlogCard from "@/components/UIComponent/BlogCard";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { BLOG } from "@/utils/constant/route";

export default function BlogPage() {
  const [blogData, setBlogData] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null); 

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        // ✅ CHANGE: Use BLOG.GET_ALL
        const response = await getRequest(BLOG.GET_ALL);

        if (response.status === "success") {
          setBlogData(response.data);
        } else {
          setError("Failed to fetch blogs");
        }
      } catch (err: any) { 
        console.error("Error fetching blogs:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  return (
    <div className="mx-auto">
      <Banner banners={homepageSlides} height="half" />

      <div className="mt-20 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Insights and Innovations
        </h1>
        <p className="text-lg text-gray-600">
          Latest articles and updates from our team
        </p>
      </div>

      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mb-4"></div>
          <p className="text-gray-600 text-lg ml-4">Loading blogs...</p>
        </div>
      )}

      {error && !loading && (
        <div className="text-center py-20">
          <p className="text-red-600 text-xl mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
          >
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <>
          {blogData.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 my-8 p-8">
              {blogData.map((item: any) => (
                <Link
                  href={`/blog/${item.seoInfo?.slug || item._id}`}
                  key={item._id}
                >
                  <BlogCard blog={item} />
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">No blogs available</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
