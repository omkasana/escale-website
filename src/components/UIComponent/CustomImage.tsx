"use client";

import { BASE_URL } from "@/utils/constant/route";
import Image from "next/image";
import { useState } from "react";


interface CustomImageProps {
  src?: string;
  alt: string;
  fill?: boolean;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  onLoad?: () => void;
  [key: string]: any;
}

const CustomImage = ({
  src,
  alt,
  fill = true,
  className = "object-cover",
  width,
  height,
  priority = false,
  onLoad,
  ...props
}: CustomImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  const getImageSource = () => {
    if (!src || src === "undefined" || src === "null") {
      return "/placeholder-image.jpg";
    }

    if (
      src.startsWith("http") ||
      src.startsWith("https") ||
      src.startsWith("data:")
    ) {
      return src;
    }

    if (src.startsWith("/")) {
      return src;
    }

    return `${BASE_URL.replace("/api", "")}/${src}`;
  };

  const imageSource = getImageSource();
  

  return (
    <div
      className={`relative overflow-hidden ${fill ? "w-full h-full" : ""
        }`}
      style={!fill ? { width, height } : undefined}
    >
      {/* Skeleton Shimmer */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse">
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-shimmer" />
        </div>
      )}

      <Image
        src={imageSource}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        priority={priority}
        style={!fill ? { width: "auto", height: "auto" } : undefined}
        className={`${className} transition-opacity duration-300 ${isLoaded ? "opacity-100" : "opacity-0"
          }`}
        onLoad={() => {
          setIsLoaded(true);
          onLoad?.();
        }}
        {...props}
      />
    </div>
  );
};

export default CustomImage;
