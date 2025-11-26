"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { homepageSlides } from "@/utils/dummy/banner/HompageSlider";
import Banner from "@/components/UIComponent/Banner";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { WORK } from "@/utils/constant/route";

// Type definitions matching your Work API structure
interface WorkSection {
  title: string;
  sectionDescription: string;
  sectionBackground: string;
  _id: string;
}

interface WorkItem {
  _id: string;
  title: string;
  description?: string;
  image?: string;
  sections: WorkSection[];
  seoInfo: {
    slug: string;
    metaTitle: string;
    metaDescription: string;
    metaTags: string[];
    fbOgTag: string;
    twitterOgTag: string;
  };
  createdAt: string;
  updatedAt: string;
  __v: number;
}

interface WorkApiResponse {
  status: string;
  message: string;
  totalDocuments: number;
  totalPages: number;
  currentPage: number;
  perPage: number;
  data: WorkItem[];
}

const WorkPage = () => {
  const [workData, setWorkData] = useState<WorkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch work data when component mounts
  useEffect(() => {
    const fetchWork = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await getRequest<WorkApiResponse>(WORK);

        if (response.status === "success") {
          setWorkData(response.data);
        } else {
          setError("Failed to fetch work data");
        }
      } catch (err: any) {
        console.error("Error fetching work:", err);
        setError(err.message || "Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchWork();
  }, []);

  return (
    <>
      <Banner banners={homepageSlides} height="half" />

      {/* Loading State */}
      {loading && (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600 mb-4"></div>
            <p className="text-gray-600 text-lg">Loading work projects...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <svg
              className="w-16 h-16 mx-auto mb-4 text-red-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xl font-semibold mb-2 text-red-600">
              Oops! Something went wrong
            </p>
            <p className="text-gray-600">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Work Grid - Original UI */}
      {!loading && !error && (
        <>
          {workData.length > 0 ? (
            <div className="min-h-screen mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
              {workData.map((item, index) => {
                const work = item.seoInfo.slug;

                return (
                  <div
                    key={item._id}
                    className="flex flex-col items-center rounded-2xl p-4"
                  >
                    <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">
                      {item.title}
                    </h2>

                    {/* Image container - only show if image exists */}
                    {item.image && (
                      <div className="relative overflow-hidden rounded-xl w-full max-w-[400px] aspect-[4/5] bg-gradient1">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover rounded-xl transition-transform duration-900 ease-in-out hover:scale-115"
                        />

                        {/* Buttons with meta tags if available */}
                        {item.seoInfo.metaTags && item.seoInfo.metaTags.length > 0 && (
                          <>
                            <button className="absolute bottom-4 ml-2 px-4 sm:px-6 py-2 text-white border rounded-3xl cursor-pointer hover:bg-white hover:text-black border-white text-sm shadow-md transition z-10">
                              {item.seoInfo.metaTags[0]}
                            </button>
                            {item.seoInfo.metaTags[1] && (
                              <button className="absolute bottom-4 ml-[130px] px-4 sm:px-6 py-2 text-white border rounded-3xl cursor-pointer hover:bg-white hover:text-black border-white text-sm shadow-md transition z-10">
                                {item.seoInfo.metaTags[1]}
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    )}

                    <div className="flex justify-evenly items-center mt-3 gap-4">
                      {/* Description */}
                      {(item.description || item.seoInfo.metaDescription) && (
                        <div className="flex-1 text-center">
                          <p className="text-gray-600 text-sm sm:text-base max-w-[350px] mx-auto">
                            {item.description || item.seoInfo.metaDescription}
                          </p>
                        </div>
                      )}

                      {/* View Project Button */}
                      <div className="flex-1 flex justify-center">
                        <Link
                          key={index}
                          href={`/work/${work}`}
                          passHref
                          className="cursor-pointer"
                        >
                          <button className="px-5 py-2 bg-gradient-to-r from-black to-gray-700 text-white rounded-2xl text-sm sm:text-base shadow-md hover:from-gray-700 hover:to-black transition">
                            View Project
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="min-h-screen flex items-center justify-center">
              <div className="text-center">
                <p className="text-gray-600 text-lg">No work projects found</p>
                <p className="text-gray-500 text-sm mt-2">
                  Check back soon for new projects!
                </p>
              </div>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default WorkPage;
