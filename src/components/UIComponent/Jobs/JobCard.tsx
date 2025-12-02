// components/UIComponent/Jobs/JobCard.tsx
'use client';

import Link from 'next/link';

interface JobCardProps {
  job: {
    _id: string;
    title: string;
    description?: string;
    department?: string;
    category?: string;
    location: string;
    employmentType: string;
    workMode: string;
    seoInfo: {
      slug: string;
    };
  };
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

// ✅ Truncate HTML content
const truncateHTML = (html: string, maxLength: number = 200): string => {
  const decoded = decodeHtml(html);
  const tempDiv = document.createElement('div');
  tempDiv.innerHTML = decoded;
  const text = tempDiv.textContent || tempDiv.innerText || '';
  
  if (text.length <= maxLength) return decoded;
  return `<p>${text.substring(0, maxLength)}...</p>`;
};

// ✅ Check if content is valid
const hasValidContent = (htmlString?: string): boolean => {
  if (!htmlString) return false;
  const text = htmlString.replace(/<[^>]*>/g, '').trim();
  return text.length > 0;
};

export default function JobCard({ job }: JobCardProps) {
  const hasDescription = hasValidContent(job.description);
  
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
      
      {/* Department/Category Badge */}
      {(job.department || job.category) && (
        <div className="mb-3">
          <span className="inline-block px-3 py-1 bg-purple-50 text-blue-700 text-xs font-semibold rounded-full">
            {job.department || job.category}
          </span>
        </div>
      )}

      {/* Job Title */}
      <h2 className="text-xl md:text-2xl font-bold text-black mb-4 leading-tight">
        {job.title}
      </h2>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-full">
           {job.location}
        </span>
        <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm font-medium rounded-full">
          {job.employmentType}
        </span>
        <span className="px-3 py-1.5 bg-green-50 text-green-700 text-sm font-medium rounded-full">
           {job.workMode}
        </span>
      </div>

      {/* ✅ Description - Directly decoded and rendered */}
      {hasDescription ? (
        <div 
          className="text-gray-600 leading-relaxed mb-6 line-clamp-3"
          dangerouslySetInnerHTML={{ __html: truncateHTML(job.description!, 200) }}
        />
      ) : (
        <p className="text-gray-500 italic mb-6">
          Click below to view full job details and requirements.
        </p>
      )}

      {/* See Position Button */}
      <div className="flex justify-end">
        <Link
          href={`/jobs/${job.seoInfo.slug}`}
          className="inline-flex items-center px-6 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors duration-200"
        >
          See position details
          <svg 
            className="ml-2 w-4 h-4" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
