import React from "react";
import Link from "next/link";
import Image from "next/image";

interface CardProps {
  data: {
    title: string;
    description: string;
    img: string;
  }[];
}

export const Card: React.FC<CardProps> = ({ data }) => {
  return (
    <div className="p-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
      {data.map((item, index) => {
        const slug = item.title.toLowerCase().replace(/\s+/g, "-");

        return (
          <Link key={index} href={`/portfolio/${slug}`} className="block">
            <div className="h-full flex flex-col cursor-pointer transition-all duration-200 hover:shadow-md rounded-lg overflow-hidden bg-white border border-gray-100">
              {/* Image container - full width, no spacing */}
              <div className="w-full flex items-center justify-center min-h-[100px] bg-gray-50">
                <Image
                  src={item.img}
                  alt={item.title}
                  height={100}
                  width={160}
                  className="object-cover w-full h-full"
                />
              </div>

              {/* Text content with compact padding */}
              <div className="p-3">
                <h4 className="text-sm font-medium text-gray-800 mb-1 line-clamp-2">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Card;