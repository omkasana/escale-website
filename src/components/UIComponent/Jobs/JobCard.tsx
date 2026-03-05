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
  <article className="group bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">

    {/* Department Badge */}
    {(job.department || job.category) && (
      <div className="mb-4">
        <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-xs font-semibold rounded-full">
          {job.department || job.category}
        </span>
      </div>
    )}

    {/* Title */}
    <h2 className="text-xl md:text-2xl font-semibold text-primary-800 mb-4 leading-snug group-hover:text-accent transition-colors duration-300">
      {job.title}
    </h2>

    {/* Meta Tags */}
    <div className="flex flex-wrap gap-3 mb-5">
      <span className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full">
        {job.location}
      </span>

      <span className="px-3 py-1.5 bg-blue-50 text-blue-700 text-sm rounded-full">
        {job.employmentType}
      </span>

      <span className="px-3 py-1.5 bg-green-50 text-green-700 text-sm rounded-full">
        {job.workMode}
      </span>
    </div>

    {/* Description */}
    {hasDescription ? (
      <div
        className="text-gray-600 leading-relaxed mb-6 line-clamp-3"
        dangerouslySetInnerHTML={{
          __html: truncateHTML(job.description!, 220),
        }}
      />
    ) : (
      <p className="text-gray-500 italic mb-6">
        Click below to view full job details and requirements.
      </p>
    )}

    {/* CTA */}
    <div className="flex justify-end">
      <Link
        href={`/jobs/${job.seoInfo.slug}`}
        className="inline-flex items-center px-6 py-3 border border-primary-800 text-primary-800 rounded-xl text-sm font-medium hover:bg-primary-800 hover:text-white transition-all duration-300"
      >
        View Details
        <svg
          className="ml-2 w-4 h-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </Link>
    </div>
  </article>
);
}
