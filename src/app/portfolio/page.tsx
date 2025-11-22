"use client";
import React, { useState, useEffect } from "react";
import Banner from "@/components/UIComponent/Banner";
import { portfolioSlides } from "@/utils/dummy/banner/PortfolioSlider";
import Card from "@/components/UIComponent/PortfolioCard";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { PORTFOLIO } from "@/utils/constant/route";

// Type definitions
interface PortfolioItem {
  _id: string;
  title: string;
  portfolioCategory: string[];
  description: string;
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
  status: string;
}

interface PortfolioApiResponse {
  status: string;
  message: string;
  totalDocuments: number;
  data: PortfolioItem[];
}

// 5 categories - NO "All"
const BTNS = [
  "DESIGN AND DEVELOPMENT",
  "MOBILE APP",
  "PPC",
  "SALESFORCE",
  "SEO"
];

const Page = () => {
  const [active, setActive] = useState(0); // Default to first category
  const [portfolioData, setPortfolioData] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch portfolio data when component mounts
  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await getRequest<PortfolioApiResponse>(PORTFOLIO);
        
        if (response.status === "success") {
          setPortfolioData(response.data);
        } else {
          setError("Failed to fetch portfolio data");
        }
      } catch (err: any) {
        console.error("Error fetching portfolio:", err);
        setError(err.message || "Something went wrong. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchPortfolio();
  }, []);

  // Normalize category name for flexible matching
  const normalizeCategory = (category: string): string => {
    return category.toLowerCase().trim();
  };

  // Check if categories match (handles variations like "Mobile Application" -> "MOBILE APP")
  const categoriesMatch = (apiCategory: string, buttonCategory: string): boolean => {
    const normalizedApi = normalizeCategory(apiCategory);
    const normalizedButton = normalizeCategory(buttonCategory);
    
    // Direct match
    if (normalizedApi === normalizedButton) return true;
    
    // Handle "Mobile Application" -> "MOBILE APP"
    if (normalizedApi === "mobile application" && normalizedButton === "mobile app") return true;
    if (normalizedApi === "mobile app" && normalizedButton === "mobile app") return true;
    
    // Handle "Domain Migration" -> "DESIGN AND DEVELOPMENT"
    if (normalizedApi === "domain migration" && normalizedButton === "design and development") return true;
    
    return false;
  };

  // Filter portfolio data based on selected category
  // If a project has 3 categories, it will appear in all 3 category filters
  const getFilteredData = () => {
    const selectedCategory = BTNS[active];
    
    return portfolioData.filter(item => 
      item.portfolioCategory.some(cat => 
        categoriesMatch(cat, selectedCategory)
      )
    );
  };

  const filteredData = getFilteredData();

  return (
    <div>
      <Banner banners={portfolioSlides} height="half" />
      
      <section style={{ backgroundColor: "#f8f9fa", padding: "40px 0" }}>
        <div style={{ margin: "0 auto", padding: "0 20px" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ color: "#333", fontSize: "14px", letterSpacing: "1px" }}>
              CURATED SELECTION
            </p>
            <h1
              style={{
                color: "#333",
                fontSize: "28px",
                fontWeight: "bold",
                paddingTop: "20px",
              }}
            >
              A selection of{" "}
              <span style={{ color: "#dc3545" }}>successful projects</span>
            </h1>
            <p
              style={{
                color: "#333",
                marginTop: "16px",
                maxWidth: "700px",
                marginLeft: "auto",
                marginRight: "auto",
                lineHeight: "1.6",
              }}
            >
              Whether you'd like to find out more about our web development
              services, our prowess with graphic design, our SEO expertise or
              our eCommerce solutions, you are bound to find a suitably
              impressive case study from among our extensive past history of
              satisfied clients.
            </p>
          </div>

          {/* Filter Tabs/Buttons - 5 categories */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {BTNS.map((btn, index) => (
              <button
                key={index}
                onClick={() => setActive(index)}
                style={{
                  background:
                    active === index
                      ? "linear-gradient(93deg, #3B0097 6.17%, #55004D 148.14%)"
                      : "#fff",
                  color: active === index ? "#fff" : "#333",
                  cursor: active === index ? "default" : "pointer",
                  transition: "all 0.3s ease",
                }}
                className="border border-[#CDCDCD] rounded mr-6 px-[38px] py-3 box-border text-[var(--tp-fz-h5)] leading-[128.5%] capitalize font-[var(--tp-fw-regular)] text-[var(--tp-common-black)] bg-transparent"
                onMouseOver={(e) => {
                  if (active !== index)
                    e.currentTarget.style.background = "#f1f1f1";
                }}
                onMouseOut={(e) => {
                  if (active !== index)
                    e.currentTarget.style.background = "#fff";
                }}
              >
                {btn}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
            <p className="text-gray-600 text-lg">Loading portfolio projects...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="text-center py-16">
            <div className="text-red-600 mb-4">
              <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-xl font-semibold mb-2">Oops! Something went wrong</p>
              <p className="text-gray-600">{error}</p>
            </div>
            <button 
              onClick={() => window.location.reload()}
              className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Portfolio Cards */}
        {!loading && !error && (
          <>
            {filteredData.length > 0 ? (
              <Card data={filteredData} />
            ) : (
              <div className="text-center py-16">
                <p className="text-gray-600 text-lg">
                  No projects found in this category yet
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Check back soon for new projects!
                </p>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default Page;
