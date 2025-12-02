// app/components/uicomponents/PortfolioCard/index.tsx
import React from "react";
import Link from "next/link";
import { BASE_URL } from "@/utils/constant/route";

interface ProjectGalleryItem {
  image?: string;
  caption?: string;
  _id: string;
}

interface PortfolioItem {
  _id: string;
  title: string;
  portfolioCategory: string[];
  description: string;
  image?: string;
  projectGallery: ProjectGalleryItem[];
  seoInfo: {
    slug: string;
    metaTitle: string;
    metaDescription: string;
  };
}

interface CardProps {
  data: PortfolioItem[];
}

const Card: React.FC<CardProps> = ({ data }) => {
  return (
    <div className="p-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
      {data.map((item) => {
        const slug = item.seoInfo.slug;
        const imageUrl = "https://backend.escalesolutions.com"+ "/"+item.image || "https://backend.escalesolutions.com"+ "/"+item.projectGallery?.[0]?.image;
        console.log("img",imageUrl)
        return (
          <Link key={item._id} href={`/portfolio/${slug}`} className="block">
            <div className="h-full flex flex-col cursor-pointer transition-all duration-200 hover:shadow-md rounded-lg overflow-hidden bg-white border border-gray-100 hover:border-purple-300">
              
              {/* Image container */}
              <div className="w-full relative h-[160px] bg-gray-100">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gray-200" />
                )}
              </div>

              {/* Text content */}
              <div className="p-3 flex-1 flex flex-col">
                <h4 className="text-sm font-medium text-gray-800 mb-1 line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2 mb-2 flex-1">
                  {item.description}
                </p>

                {item.portfolioCategory.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-auto">
                    {item.portfolioCategory.slice(0, 2).map((category, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-purple-100 text-purple-700 px-2 py-0.5 rounded"
                      >
                        {category}
                      </span>
                    ))}
                    {item.portfolioCategory.length > 2 && (
                      <span className="text-xs text-gray-500 px-2 py-0.5">
                        +{item.portfolioCategory.length - 2}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Card;
