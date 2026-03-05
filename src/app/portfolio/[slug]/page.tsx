//"use client";
import { notFound } from "next/navigation";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { PORTFOLIO } from "@/utils/constant/route";
import Banner from "@/components/UIComponent/Banner";
import { portfolioSlides } from "@/utils/dummy/banner/PortfolioSlider";
import Link from "next/link";

// Type definitions
interface ProjectOverview {
  title: string;
  description: string;
  image?: string;
  _id: string;
}

interface PortfolioDetailItem {
  _id: string;
  title: string;
  portfolioCategory: string[];
  description: string;
  projectOverview: ProjectOverview[];
  projectGallery: Array<{
    image?: string;
    caption?: string;
    _id: string;
  }>;
  seoInfo: {
    slug: string;
    metaTitle: string;
    metaDescription: string;
  };
  startDate: string;
  endDate: string;
  status: string;
}

interface PortfolioApiResponse {
  status: string;
  message: string;
  data: PortfolioDetailItem;
}

interface PageProps {
  params: {
    slug: string;
  };
}

// SERVER COMPONENT
export default async function PortfolioDetailPage({ params }: PageProps) {
  let project: PortfolioDetailItem | null = null;

  try {
    // Call slug-specific API endpoint
    const apiUrl = `${PORTFOLIO.GET_BY_SLUG}/${params.slug}`;

    const response = await getRequest<PortfolioApiResponse>(apiUrl);

    if (response.status === "success") {
      project = response.data;
    }
  } catch (err) {
    console.error(" Error fetching project:", err);
  }

  // If project not found, show 404
  if (!project) {
    console.log(" Project not found, showing 404");
    notFound();
  }

  console.log("Rendering project:", project.title);

  // Helper function to get sections by title
  const getSectionByTitle = (title: string) => {
    return project!.projectOverview.find((section) =>
      section.title.toLowerCase().includes(title.toLowerCase())
    );
  };

  // Get specific sections
  const overviewSection =
    getSectionByTitle("overview") || project.projectOverview[0];
  const challengesSection = getSectionByTitle("challenges");
  const solutionSection = getSectionByTitle("solution");
  const resultsSection = getSectionByTitle("results");
  const conclusionSection = getSectionByTitle("conclusion");

  // Helper to split description into list items
  const parseListItems = (description: string): string[] => {
    const lines = description.split(/\n+/);
    return lines.filter((line) => line.trim().length > 0);
  };

  return (
    <>
      <Banner banners={portfolioSlides} height="half" />

      <div>
        {/* Project Overview */}
        {overviewSection && (
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="pt-8 sm:pt-10 pb-8 sm:pb-10">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-left">
                {overviewSection.title}
              </h1>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed pt-4">
                {overviewSection.description}
              </p>
            </div>
          </div>
        )}

        {/* Challenges */}
        {challengesSection && (
          <div
            className="pt-8 sm:pt-10 pb-8 sm:pb-10"
            style={{
              background: "linear-gradient(6deg, #4E004A 1.12%, #010042 100%)",
            }}
          >
            <div className="container px-4 sm:px-6 lg:px-8">
              <div className="text-white">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-left">
                  {challengesSection.title}
                </h1>
                <div className="text-sm sm:text-base md:text-lg lg:text-xl pt-4 leading-relaxed space-y-3">
                  {parseListItems(challengesSection.description).map(
                    (item, idx) => (
                      <p key={idx}>{item}</p>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Solution */}
        {solutionSection && (
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="pt-8 sm:pt-10 pb-8 sm:pb-10">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-left text-black">
                {solutionSection.title}
              </h1>
              <div className="text-sm sm:text-base md:text-lg lg:text-xl pt-4 leading-relaxed space-y-3">
                {parseListItems(solutionSection.description).map(
                  (item, idx) => (
                    <p key={idx}>{item}</p>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {resultsSection && (
          <div
            className="pt-8 sm:pt-10 pb-8 sm:pb-10"
            style={{
              background: "linear-gradient(6deg, #4E004A 1.12%, #010042 100%)",
            }}
          >
            <div className="container px-4 sm:px-6 lg:px-8">
              <div className="text-white">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-left">
                  {resultsSection.title}
                </h1>
                <div className="text-sm sm:text-base md:text-lg lg:text-xl pt-4 leading-relaxed space-y-3">
                  {parseListItems(resultsSection.description).map(
                    (item, idx) => (
                      <p key={idx}>{item}</p>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Conclusion */}
        {conclusionSection && (
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="pt-8 sm:pt-10 pb-8 sm:pb-10">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-left text-black">
                {conclusionSection.title}
              </h1>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed pt-4">
                {conclusionSection.description}
              </p>
            </div>
          </div>
        )}

        {/* Fallback: Show all projectOverview sections if specific ones not found */}
        {!overviewSection &&
          !challengesSection &&
          !solutionSection &&
          !resultsSection &&
          !conclusionSection && (
            <div className="container px-4 sm:px-6 lg:px-8">
              <div className="pt-8 sm:pt-10 pb-8 sm:pb-10 space-y-8">
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-left">
                  {project.title}
                </h1>
                <p className="text-base sm:text-lg md:text-xl leading-relaxed">
                  {project.description}
                </p>

                {project.projectOverview.map((section, idx) => (
                  <div
                    key={section._id}
                    className={idx % 2 === 1 ? "py-8" : ""}
                  >
                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
                      {section.title}
                    </h2>
                    <p className="text-base sm:text-lg leading-relaxed whitespace-pre-line">
                      {section.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

        {/* Show message if no content available */}
        {project.projectOverview.length === 0 && (
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="pt-8 sm:pt-10 pb-8 sm:pb-10 text-center">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
                {project.title}
              </h1>
              <p className="text-gray-600 text-lg">
                Detailed information for this project is coming soon.
              </p>
              <Link
                href="/portfolio"
                className="inline-block mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
              >
                Back to Portfolio
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
