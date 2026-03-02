"use client";

import Image from "next/image";
import Link from "next/link";
import { caseStudiesData } from "@/utils/dummy/CaseStudies/Casestudies";

const CaseStudies = () => {
  const {
    sectionLabel,
    title,
    description,
    seeAllText,
    seeAllLink,
    caseStudies,
  } = caseStudiesData;

  return (
    <section className="py-20 bg-primary-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-primary-600 text-sm font-semibold uppercase tracking-[0.25em]">
              {sectionLabel}
            </span>

            <h2 className="text-3xl md:text-4xl font-bold text-primary-700 mt-4 mb-4 leading-tight">
              {title}
            </h2>

            <p className="text-secondary-600 text-lg leading-relaxed">
              {description}
            </p>
          </div>

          <Link
            href={seeAllLink}
            className="hidden md:inline-flex items-center text-primary-600 font-semibold hover:text-accent transition group"
          >
            {seeAllText}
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

        {/* GRID - 2 per row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {caseStudies.map((caseStudy) => (
            <div
              key={caseStudy.id}
              className="group bg-white rounded-2xl border border-primary-100 hover:shadow-xl transition-all duration-500 overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <Image
                  src={caseStudy.image}
                  alt={caseStudy.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="p-8">

                <h3 className="text-xl md:text-2xl font-bold text-primary-700 mb-4 leading-snug group-hover:text-primary transition">
                  {caseStudy.title}
                </h3>

                <p className="text-secondary-600 text-sm md:text-base leading-relaxed mb-6 line-clamp-3">
                  {caseStudy.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {caseStudy.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-accent/10 text-primary-700 text-xs font-medium rounded-full border border-accent/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <Link
                  href={caseStudy.link}
                  className="inline-flex items-center text-primary-600 font-semibold hover:text-accent transition group"
                >
                  Know More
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
          ))}
        </div>

        {/* Mobile See All */}
        <div className="mt-14 text-center md:hidden">
          <Link
            href={seeAllLink}
            className="inline-flex items-center text-primary-600 font-semibold hover:text-accent transition group"
          >
            {seeAllText}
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
    </section>
  );
};

export default CaseStudies;