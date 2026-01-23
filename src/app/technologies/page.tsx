// src/app/technology-stack/page.tsx
"use client";

import { useEffect, useState } from "react";
// import { technologyCategories } from "@/utils/dummy/technology/technologyData";
import { technologyBannerData } from "@/utils/dummy/technology/technologyData";
import TechnologyBanner from "@/components/UIComponent/Banners/TechnologyBanner";
import Image from "next/image";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { TECHNOLOGIES } from "@/utils/constant/route";

type TechItem = {
  _id: string;
  name: string;
  category: string;
  icon: string;
};


const TechnologyStackPage = () => {
  const [activeSection, setActiveSection] = useState<string>("");

  const [technologiesData, setTechnologiesData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const sections = technologyCategories.map((cat) => {
  //       const element = document.getElementById(cat.id);
  //       if (element) {
  //         const rect = element.getBoundingClientRect();
  //         return {
  //           id: cat.id,
  //           top: rect.top,
  //           bottom: rect.bottom,
  //         };
  //       }
  //       return null;
  //     });

  //     const active = sections.find(
  //       (section) => section && section.top <= 150 && section.bottom > 150
  //     );

  //     if (active) {
  //       setActiveSection(active.id);
  //     }
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   handleScroll();

  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  const scrollToSection = (id: string) => {

    const element = document.getElementById(id);
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarHeight - 20;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };


  useEffect(() => {
    const fetchTechnologiesData = async () => {
      try {
        setLoading(true);
        const response = await getRequest(TECHNOLOGIES);

        if (response.status === "success") {
          setTechnologiesData(response.data);
        } else {
          setError("Failed to fetch technologies data");
        }
      } catch (err: any) {
        console.error("Error fetching technologies data:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchTechnologiesData();
  }, []);

  const techData = technologiesData?.[0]?.techData as TechItem[] | undefined;

  const categories = Array.from(
    new Set(techData?.map(item => item.category))
  );
  const categoriesName = Array.from(
    new Set(techData?.map(item => item.name))
  );

  console.log("Technologies Data 1:", techData);


  console.log("Technologies Data:", technologiesData);

  return (
    <div className="min-h-screen bg-white">
      {/* Banner Section */}
      <TechnologyBanner data={technologiesData?.[0]}  />

      {/* Technology Stack Content */}
      <div className="pt-8">
        {/* Header */}
        <div className="bg-white py-2 md:py-3 border-b border-gray-200">
          <div className="container mx-auto px-2 md:px-3 max-w-7xl">
            <h3 className="text-[10px] md:text-xs font-bold text-center text-gray-900">
              Technology Stack
            </h3>
          </div>
        </div>

        {/* Main */}
        <div className="flex max-w-7xl mx-auto">
          {/* Sidebar */}
          <aside className="hidden md:block md:w-48 lg:w-52 flex-shrink-0 sticky top-32 self-start max-h-[calc(100vh-9rem)] overflow-y-auto bg-gradient-to-b from-blue-600 via-blue-800 to-blue-900 rounded-2xl my-5 ml-3 [&::-webkit-scrollbar]:w-[2px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/80 [&::-webkit-scrollbar-thumb]:rounded-full">
            <div className="py-3 px-2.5">
              <nav className="space-y-0.5">
                {categories?.map((category) => (
                  <button
                    key={category}
                    onClick={() => scrollToSection(category)}
                    className={`w-full text-left px-2.5 py-1.5 rounded text-[11px] font-medium transition-all ${activeSection === category
                      ? "bg-white text-black"
                      : "text-white hover:bg-white/20"
                      }`}
                  >
                    {category}
                  </button>
                ))}

              </nav>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 px-2 md:px-3 py-2 md:py-3 bg-white min-w-0">
            <div className="w-full">
              {categories.map((category) => (
                <section
                  key={category}
                  id={category}
                  className="mb-3 md:mb-4 scroll-mt-24"
                >
                  <h4 className="text-md text-gray-900 mb-1.5 md:mb-2 border-b-2 border-blue-400 pb-0.5 inline-block">
                    {category}
                  </h4>

                  <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-1 md:gap-1.5 mt-1.5 md:mt-2">
                    {techData
                      ?.filter((tech) => tech.category === category) 
                      .map((tech) => (
                        <div
                          key={tech._id}
                          className="
              group relative p-3 md:p-4 rounded-md
              bg-white/50 backdrop-blur-xl border border-gray-200
              shadow-[0_2px_8px_rgba(0,0,0,0.06)]
              hover:shadow-[0_8px_25px_rgba(0,0,0,0.12)]
              hover:border-blue-400
              transition-all duration-300 cursor-pointer
              hover:-translate-y-1
            "
                        >
                          <div className="flex items-center gap-3 md:gap-4">
                            <div
                              className="
                  flex-shrink-0 w-8 h-8 md:w-9 md:h-9 flex items-center justify-center
                  rounded-full bg-gradient-to-br from-blue-200 to-blue-400
                  shadow-[0_0_12px_rgba(59,130,246,0.35)]
                  group-hover:shadow-[0_0_18px_rgba(59,130,246,0.5)]
                  transition-all duration-300
                "
                            >
                              {/* Optional icon */}
                              <Image src={""} alt={tech.name} width={24} height={24} />
                            </div>

                            <h6 className="text-xs md:text-sm font-semibold text-gray-800 group-hover:text-blue-600">
                              {tech.name}
                            </h6>
                          </div>
                        </div>
                      ))}
                  </div>
                </section>
              ))}

            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default TechnologyStackPage;
