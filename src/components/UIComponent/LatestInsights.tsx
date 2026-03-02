"use client";

import Image from "next/image";
import Link from "next/link";
import { latestInsightsData } from "@/utils/dummy/latestInsightsData";

const LatestInsights = () => {
  const { sectionTitle, sectionSubtitle, posts } = latestInsightsData;

  return (
    <section className="relative py-20 md:py-24 lg:py-28 bg-gradient-to-b from-white via-primary-50/40 to-white overflow-hidden">

      {/* Soft Top Transition */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-primary-50/30 to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-14 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-primary-800 leading-tight">
            {sectionTitle}
          </h2>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
            {sectionSubtitle}
          </p>

          <div className="mt-6 flex justify-center">
            <div className="h-[3px] w-20 bg-accent rounded-full" />
          </div>
        </div>

        {/* ================= DESKTOP / TABLET ================= */}
        <div className="hidden md:grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Featured Article */}
          <article className="group lg:col-span-1 cursor-pointer">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl h-full flex flex-col">

              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={posts[0].image}
                  alt={posts[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 1024px) 50vw, 33vw"
                />
              </div>

              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg md:text-xl font-semibold text-primary-800 mb-4 group-hover:text-accent transition-colors duration-300 leading-snug line-clamp-3">
                  {posts[0].title}
                </h3>

                <Link
                  href={posts[0].readMoreLink}
                  className="inline-flex items-center text-accent font-medium text-sm mt-auto group"
                >
                  {posts[0].readMoreText}
                  <svg
                    className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </article>

          {/* Right Grid Posts */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
            {posts.slice(1, 5).map((post) => (
              <article key={post.id} className="group cursor-pointer">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl h-full flex flex-col">

                  <h3 className="text-base md:text-lg font-semibold text-primary-800 mb-4 group-hover:text-accent transition-colors duration-300 leading-snug line-clamp-3 flex-1">
                    {post.title}
                  </h3>

                  <Link
                    href={post.readMoreLink}
                    className="inline-flex items-center text-accent font-medium text-sm mt-auto group"
                  >
                    {post.readMoreText}
                    <svg
                      className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </Link>

                </div>
              </article>
            ))}
          </div>

        </div>

        {/* ================= MOBILE ================= */}
        <div className="md:hidden space-y-6">

          {/* Featured */}
          <article className="group cursor-pointer">
            <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 transition-all duration-500 hover:shadow-xl">

              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={posts[0].image}
                  alt={posts[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="100vw"
                />
              </div>

              <div className="p-5">
                <h3 className="text-base font-semibold text-primary-800 mb-4 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                  {posts[0].title}
                </h3>

                <Link
                  href={posts[0].readMoreLink}
                  className="inline-flex items-center text-accent font-medium text-sm"
                >
                  {posts[0].readMoreText}
                </Link>
              </div>
            </div>
          </article>

          {/* Other Posts */}
          {posts.slice(1, 4).map((post) => (
            <article key={post.id} className="group cursor-pointer">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 transition-all duration-500 hover:shadow-lg">

                <h3 className="text-base font-semibold text-primary-800 mb-3 group-hover:text-accent transition-colors duration-300 line-clamp-2">
                  {post.title}
                </h3>

                <Link
                  href={post.readMoreLink}
                  className="inline-flex items-center text-accent font-medium text-sm"
                >
                  {post.readMoreText}
                </Link>

              </div>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
};

export default LatestInsights;