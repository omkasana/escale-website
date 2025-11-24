//app/components/uicomponents/portfoliocard
import React from "react";
import Link from "next/link";
import Image from "next/image";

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
}

interface CardProps {
  data: PortfolioItem[];
}

const Card: React.FC<CardProps> = ({ data }) => {
  return (
    <div className="p-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
      {data.map((item) => {
        const slug = item.seoInfo.slug;
        const imageUrl = item.projectGallery?.[0]?.image || "/placeholder-portfolio.jpg";

        return (
          <Link key={item._id} href={`/portfolio/${slug}`} className="block">
            <div className="h-full flex flex-col cursor-pointer transition-all duration-200 hover:shadow-md rounded-lg overflow-hidden bg-white border border-gray-100 hover:border-purple-300">
              
              {/* Image container */}
              {/* <div className="w-full relative h-[160px] bg-gray-50">
                <Image
                  src={imageUrl}
                  alt={item.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = "/placeholder-portfolio.jpg";
                  }}
                />
              </div> */}

              {/* Text content with category badges */}
              <div className="p-3 flex-1 flex flex-col">
                <h4 className="text-sm font-medium text-gray-800 mb-1 line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2 mb-2 flex-1">
                  {item.description}
                </p>
                
                {/* Category badges - shows first 2 categories + count */}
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
