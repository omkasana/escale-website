import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import WorkBanner from "@/components/UIComponent/Banners/WorkBanner";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { WORK } from "@/utils/constant/route";

// Type definitions
interface WorkSection {
  title: string;
  sectionDescription: string;
  sectionBackground?: string;
  image?: string;
  _id: string;
}

interface WorkDetailItem {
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
}

interface WorkApiResponse {
  status: string;
  message: string;
  data: WorkDetailItem; // Single project, not array!
}

interface PageProps {
  params: {
    slug: string;
  };
}

// SERVER COMPONENT for SEO
export default async function WorkDetailPage({ params }: PageProps) {
  let workProject: WorkDetailItem | null = null;

  try {
    // Call slug-specific API endpoint
    const apiUrl = `${WORK}/${params.slug}`;
    console.log("🚀 Fetching work project from:", apiUrl);
    
    const response = await getRequest<WorkApiResponse>(apiUrl);
    
    console.log("✅ API Response:", response);

    if (response.status === "success") {
      workProject = response.data; // Direct assignment, no filtering needed
    }
  } catch (err) {
    console.error("❌ Error fetching work project:", err);
  }

  // If project not found, show 404
  if (!workProject) {
    console.log("⚠️ Project not found, showing 404");
    notFound();
  }

  console.log("🎯 Rendering project:", workProject.title);

  // Check if there's any content to display
  const hasContent = workProject.description || workProject.image || workProject.sections.length > 0;

  return (
    <>
      <div className="mt-20">
        <WorkBanner />

        {/* Section 1 - Main Introduction */}
        {(workProject.description || workProject.seoInfo.metaDescription || workProject.image) && (
          <div className="items-center justify-center flex pt-10 mb-10 w-full h-auto">
            <div>
              <div className="text-center text-gray-800 px-4">
                <h1 className="font-semibold mb-2">{workProject.title}</h1>
                
                {(workProject.description || workProject.seoInfo.metaDescription) && (
                  <h5 className="max-w-5xl text-2xl mx-auto">
                    {workProject.description || workProject.seoInfo.metaDescription}
                  </h5>
                )}
              </div>

              {workProject.image && (
                <div className="max-w-5xl mx-auto mt-10 px-4 text-center items-center flex flex-col justify-center gap-6">
                  <Image
                    src={workProject.image}
                    alt={workProject.title}
                    width={700}
                    height={400}
                    className="items-center object-cover rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Show sections if they exist */}
        {workProject.sections.length > 0 ? (
          workProject.sections.map((section, index) => {
            const bgStyle = section.sectionBackground 
              ? { 
                  backgroundImage: `url(${section.sectionBackground})`, 
                  backgroundSize: 'cover', 
                  backgroundPosition: 'center' 
                }
              : {};

            return (
              <div key={section._id} className="pb-5 mt-10" style={bgStyle}>
                <div className="flex flex-col justify-center items-center pt-10">
                  <div className="text-center text-gray-800 px-4">
                    <h1 className="font-semibold mb-2">{section.title}</h1>
                    <h5 className="max-w-5xl text-2xl mx-auto whitespace-pre-line">
                      {section.sectionDescription}
                    </h5>
                  </div>

                  {section.image && (
                    <div className="max-w-6xl mx-auto mt-10 px-4">
                      <Image
                        src={section.image}
                        alt={section.title}
                        width={1200}
                        height={600}
                        className="items-center object-cover rounded-lg"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })
        ) : (
          !hasContent && (
            <div className="container mx-auto px-4 py-16 text-center">
              <h1 className="text-3xl font-bold text-gray-800 mb-4">{workProject.title}</h1>
              <svg
                className="w-16 h-16 mx-auto mb-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <p className="text-gray-600 text-lg mb-2">No data available</p>
              <p className="text-gray-500 text-sm mb-6">
                Content for this project is currently unavailable.
              </p>
              <a
                href="/work"
                className="inline-block px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Back to Work
              </a>
            </div>
          )
        )}

        {workProject.seoInfo.metaTags && workProject.seoInfo.metaTags.length > 0 && (
          <div className="container mx-auto px-4 py-10">
            <h2 className="text-3xl font-semibold text-center mb-6">Tags</h2>
            <div className="flex flex-wrap justify-center gap-3">
              {workProject.seoInfo.metaTags.map((tag, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
