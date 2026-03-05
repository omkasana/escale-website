// src/components/contact/ContactHeader.tsx
import React from "react";
import { ContactHeaderProps } from "@/types/contact-us/contact";
import Image from "next/image";


const ContactHeader: React.FC<ContactHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="relative w-full min-h-[70vh] sm:min-h-[80vh] lg:min-h-[50vh] bg-gradient-to-r from-orange-600 via-purple-600 to-blue-400 flex items-center justify-center pt-20 sm:pt-24 pb-14 sm:pb-18 md:pb-24 lg:pb-20">


     {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/contact/contact-banner.png"
          alt="Contact Banner"
          fill
          className="object-cover "
          priority
        />
      </div>
      
      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/30 z-1"></div>


      <div className="container mx-auto px-4 sm:px-6 lg:px-0 max-w-4xl text-center lg:pt-0 relative z-10">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 md:mb-6">
          {title.split(" ")[0]}{" "}
          <span className="text-white">{title.split(" ").slice(1).join(" ")}</span>
        </h1>
        <div className="w-16 sm:w-20 md:w-24 h-1 bg-orange-400 mx-auto mb-4 sm:mb-6"></div>
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
          {subtitle}
        </p>
      </div>
    </div>
  );
};


export default ContactHeader;
