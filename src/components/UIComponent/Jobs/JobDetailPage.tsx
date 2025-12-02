// components/UIComponent/Jobs/jobDetailPage.tsx
"use client";

import Link from "next/link";
import { ArrowLeft, MapPin, Briefcase, Home, Calendar, DollarSign } from "lucide-react";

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
  postedDate?: string;
  applicationDeadline?: string;
  status: string;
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
    .replace(/\\u003C/g, '<')
    .replace(/\\u003E/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&');
};

// ✅ Check if HTML content is valid
const hasValidContent = (htmlString?: string): boolean => {
  if (!htmlString) return false;
  const text = htmlString.replace(/<[^>]*>/g, '').trim();
  return text.length > 0;
};

export default function JobDetailPage({ data }: JobDetailPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 pt-20 md:pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-12">
        
        {/* Back Button */}
        <div className="mb-6">
          <Link
            href="/jobs"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 transition-colors duration-200"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Job Listings
          </Link>
        </div>

        {/* Job Header */}
        <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100 mb-6">
          
          {/* Category/Department Badge */}
          {(data.department || data.category) && (
            <span className="inline-block px-3 py-1.5 bg-purple-50 text-purple-700 text-sm font-semibold rounded-full mb-4">
              {data.department || data.category}
            </span>
          )}

          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-black mb-6 leading-tight">
            {data.title}
          </h1>
          
          {/* Job Meta Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
            <div className="flex items-center text-gray-600">
              <MapPin className="w-5 h-5 mr-2 text-gray-400" />
              <span className="text-sm">{data.location}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Briefcase className="w-5 h-5 mr-2 text-gray-400" />
              <span className="text-sm">{data.employmentType}</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Home className="w-5 h-5 mr-2 text-gray-400" />
              <span className="text-sm">{data.workMode}</span>
            </div>
            {(data.minExperience !== undefined || data.maxExperience !== undefined) && (
              <div className="flex items-center text-gray-600">
                <Calendar className="w-5 h-5 mr-2 text-gray-400" />
                <span className="text-sm">
                  {data.minExperience} - {data.maxExperience} years experience
                </span>
              </div>
            )}
          </div>

          {/* Salary Range */}
          {(data.minSalary || data.maxSalary) && (
            <div className="flex items-center text-gray-900 bg-green-50 px-4 py-3 rounded-lg mb-6">
              <DollarSign className="w-5 h-5 mr-2 text-green-600" />
              <span className="font-semibold">
                ₹{data.minSalary?.toLocaleString()} - ₹{data.maxSalary?.toLocaleString()} per month
              </span>
            </div>
          )}

          {/* Apply Button */}
          <Link
            href={`/jobs/${data.seoInfo.slug}/apply`}
            className="inline-block w-full md:w-auto px-8 py-3 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors duration-200 text-center"
          >
            APPLY FOR THIS JOB
          </Link>
        </div>

        {/* Job Content Sections */}
        <div className="space-y-6">
          
          {/* Description */}
          {hasValidContent(data.description) && (
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-black mb-4">Job Description</h2>
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data.description!) }}
              />
            </div>
          )}

          {/* About Job */}
          {hasValidContent(data.aboutJob) && (
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-black mb-4">About the Job</h2>
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data.aboutJob!) }}
              />
            </div>
          )}

          {/* About Role */}
          {hasValidContent(data.aboutRole) && (
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-black mb-4">About the Role</h2>
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data.aboutRole!) }}
              />
            </div>
          )}

          {/* Job Responsibilities */}
          {hasValidContent(data.jobResponsibilities) && (
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-black mb-4">Key Responsibilities</h2>
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data.jobResponsibilities!) }}
              />
            </div>
          )}

          {/* Qualifications */}
          {hasValidContent(data.qualification) && (
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-black mb-4">Qualifications</h2>
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data.qualification!) }}
              />
            </div>
          )}

          {/* Skills */}
          {hasValidContent(data.skills) && (
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-black mb-4">Required Skills</h2>
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data.skills!) }}
              />
            </div>
          )}

          {/* Why Join Us */}
          {hasValidContent(data.whyJoinUs) && (
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-black mb-4">Why Join Us?</h2>
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data.whyJoinUs!) }}
              />
            </div>
          )}

          {/* Compensation */}
          {hasValidContent(data.compensation) && (
            <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-black mb-4">Compensation & Benefits</h2>
              <div 
                className="prose prose-sm max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: decodeHtml(data.compensation!) }}
              />
            </div>
          )}

          {/* Bottom Apply Button */}
          <div className="bg-white rounded-lg p-6 md:p-8 shadow-sm border border-gray-100 text-center">
            <h2 className="text-2xl font-bold text-black mb-4">Ready to Apply?</h2>
            <p className="text-gray-600 mb-6">
              Join our team and be part of something amazing!
            </p>
            <Link
              href={`/jobs/${data.seoInfo.slug}/apply`}
              className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200"
            >
              APPLY FOR THIS JOB
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
