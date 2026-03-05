// components/UIComponent/Jobs/jobDetailPage.tsx
"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface JobDetailData {
  _id: string;
  title: string;
  description?: string;
  department?: string;
  category?: string;
  location: string;
  employmentType: string;
  workMode: string;
  aboutJob?: string;
  aboutRole?: string;
  jobResponsibilities?: string;
  qualification?: string;
  skills?: string;
  whyJoinUs?: string;
  compensation?: string;
  minSalary?: number;
  maxSalary?: number;
  minExperience?: number;
  maxExperience?: number;
  seoInfo: {
    slug: string;
  };
}

interface JobDetailPageProps {
  data: JobDetailData;
}

// ✅ Decode HTML function
const decodeHtml = (html: string): string => {
  return html
    .replace(/\\u003C/g, "<")
    .replace(/\\u003E/g, ">")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
};

// ✅ Check if HTML content is valid
const hasValidContent = (htmlString?: string): boolean => {
  if (!htmlString) return false;
  const text = htmlString.replace(/<[^>]*>/g, "").trim();
  return text.length > 0;
};

export default function JobDetailPage({ data }: JobDetailPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 pt-20 md:pt-24">
      {/* ✅ Increased max-width from 4xl to 6xl for wider content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Back Button */}
        <div className="mb-6">
          <Link
            href="/jobs"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200 text-sm md:text-base"
          >
            <ArrowLeft className="w-4 h-4 md:w-5 md:h-5 mr-2" />
            Back to Job Listings
          </Link>
        </div>

        {/* Job Header */}
        <div className="bg-white rounded-lg p-6 md:p-10 lg:p-12 shadow-sm border border-gray-100 mb-8">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div className="flex-1">
              {/* ✅ Enhanced title sizes for better readability */}
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black mb-4 md:mb-6 leading-tight">
                {data?.title}
              </h1>

              {/* ✅ Clean badges - Location, Type, Mode */}
              <div className="space-y-3 md:space-y-4">
                {/* Location, Employment Type, Work Mode - All in one line */}
                <div className="flex items-center flex-wrap gap-2">
                  <span className="px-4 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm md:text-base font-medium">
                    {data?.location}
                  </span>

                  <span className="px-4 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm md:text-base font-medium">
                    {data?.employmentType}
                  </span>

                  <span className="px-4 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm md:text-base font-medium">
                    {data?.workMode}
                  </span>
                </div>

                {/* ✅ Salary Range - Enhanced for mobile */}
                {(data?.minSalary || data?.maxSalary) && (
                  <p className="text-base md:text-lg font-semibold text-green-700 bg-green-50 px-4 py-2 md:py-2.5 rounded-md inline-block mt-2">
                    ₹{data?.minSalary?.toLocaleString()} - ₹
                    {data?.maxSalary?.toLocaleString()} per month
                  </p>
                )}
              </div>
            </div>

            <div className="flex-shrink-0">
              <Link
                href={`/jobs/${data?.seoInfo.slug}/apply`}
                className="w-full md:w-auto px-6 md:px-10 py-3 md:py-4 bg-blue-600 text-white rounded-md font-medium text-base md:text-lg hover:bg-blue-700 transition-colors duration-200 block text-center"
              >
                APPLY FOR THIS ROLE
              </Link>
            </div>
          </div>
        </div>

        {/* Job Content */}
        <div className="bg-white rounded-lg p-6 md:p-10 lg:p-12 shadow-sm border border-gray-100">
          {/* About Job Section */}
          {hasValidContent(data?.aboutJob) && (
            <section className="mb-10 md:mb-12">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-4 md:mb-5">
                About Us:
              </h2>
              <div
                className="text-gray-700 leading-relaxed text-base md:text-lg"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data!.aboutJob!) }}
              />
            </section>
          )}

          {/* About the Role Section */}
          {hasValidContent(data?.aboutRole) && (
            <section className="mb-10 md:mb-12">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-4 md:mb-5">
                About the Role:
              </h2>
              <div
                className="text-gray-700 leading-relaxed text-base md:text-lg"
                dangerouslySetInnerHTML={{
                  __html: decodeHtml(data!.aboutRole!),
                }}
              />
            </section>
          )}

          {/* Key Responsibilities Section */}
          {hasValidContent(data?.jobResponsibilities) && (
            <section className="mb-10 md:mb-12">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-4 md:mb-5">
                Key Responsibilities
              </h2>
              <div
                className="text-gray-700 leading-relaxed text-base md:text-lg"
                dangerouslySetInnerHTML={{
                  __html: decodeHtml(data!.jobResponsibilities!),
                }}
              />
            </section>
          )}

          {/* Qualifications Section */}
          {hasValidContent(data?.qualification) && (
            <section className="mb-10 md:mb-12">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-4 md:mb-5">
                Qualifications:
              </h2>
              <div
                className="text-gray-700 leading-relaxed text-base md:text-lg"
                dangerouslySetInnerHTML={{
                  __html: decodeHtml(data!.qualification!),
                }}
              />
            </section>
          )}

          {/* Skills for Success Section */}
          {hasValidContent(data?.skills) && (
            <section className="mb-10 md:mb-12">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-4 md:mb-5">
                Skills that will help you succeed in this role:
              </h2>
              <div
                className="text-gray-700 leading-relaxed text-base md:text-lg"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data!.skills!) }}
              />
            </section>
          )}

          {/* Why Join Us Section */}
          {hasValidContent(data?.whyJoinUs) && (
            <section className="mb-10 md:mb-12">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-4 md:mb-5">
                Why join us:
              </h2>
              <div
                className="text-gray-700 leading-relaxed text-base md:text-lg"
                dangerouslySetInnerHTML={{
                  __html: decodeHtml(data!.whyJoinUs!),
                }}
              />
            </section>
          )}

          {/* Compensation Section */}
          {hasValidContent(data?.compensation) && (
            <section className="mb-10 md:mb-12">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-black mb-4 md:mb-5">
                Compensation:
              </h2>
              <div
                className="text-gray-700 leading-relaxed text-base md:text-lg"
                dangerouslySetInnerHTML={{
                  __html: decodeHtml(data!.compensation!),
                }}
              />
            </section>
          )}

          {/* Bottom Apply Button */}
          <div className="flex justify-center pt-8 md:pt-10 border-t border-gray-200">
            <Link
              href={`/jobs/${data?.seoInfo.slug}/apply`}
              className="px-6 md:px-10 py-3 md:py-4 bg-blue-600 text-white rounded-md font-medium text-base md:text-lg hover:bg-blue-700 transition-colors duration-200"
            >
              APPLY FOR THIS ROLE
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
