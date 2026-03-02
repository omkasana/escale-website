"use client";

import Link from "next/link";
import { ArrowRight, Play, CheckCircle } from "lucide-react";
import ContactForm from "@/components/new/UIComponent/ContactForm";
import { hashStringToNumber } from "@/utils/function";


interface HeroProps {
  data: any;
}

function getAvatarsFromSlug(slug: string, count = 5) {
  const hash = hashStringToNumber(slug);
  const avatars = [];

  for (let i = 0; i < count; i++) {
    const gender = (hash + i) % 2 === 0 ? "men" : "women";
    const id = (hash + i * 7) % 99;
    avatars.push({ gender, id: id === 0 ? 1 : id });
  }

  return avatars;
}

const Hero = ({ data }: HeroProps) => {
  return (
    <section className="
      relative min-h-screen w-full flex items-center overflow-hidden
      bg-gradient-to-br from-primary-900 via-secondary-900 to-primary-800
    ">

      {/* ================= BACKGROUND ================= */}
      <div className="absolute inset-0">

        {/* Brand Glow */}
        <div className="absolute top-20 left-10 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-primary-400/10 rounded-full blur-3xl animate-pulse delay-500 -translate-x-1/2 -translate-y-1/2"></div>

        {/* Subtle Grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* ================= CONTENT ================= */}
      <div className="relative w-full px-6 lg:px-8 py-28">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* ================= LEFT SIDE ================= */}
          <div>

            {/* Badge */}
            <div className="
              inline-flex items-center px-5 py-2
              bg-accent/10 border border-accent/30
              rounded-full text-accent font-semibold text-sm
              backdrop-blur-md mb-8
            ">
              <span className="w-2 h-2 bg-accent rounded-full mr-3 animate-pulse"></span>
              {data?.subtitle}
              <CheckCircle className="w-4 h-4 ml-2" />
            </div>

            {/* Heading */}
            <h1 className="
              text-4xl md:text-6xl lg:text-7xl
              font-bold mb-8 leading-tight
              bg-gradient-to-r from-white via-accent-200 to-white
              bg-clip-text !text-transparent
            ">
              {data?.title}
            </h1>

            {/* Description */}
            <p className="
              text-xl md:text-2xl text-secondary-300
              max-w-2xl leading-relaxed mb-12
            ">
              {data?.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 mb-14">

              <Link
                href={data?.ctaLink || "#"}
                className="
                  group inline-flex items-center
                  px-10 py-5 rounded-2xl
                  bg-primary-600 text-white
                  font-bold text-lg
                  shadow-[0_15px_40px_rgba(0,87,216,0.4)]
                  hover:bg-primary-700 hover:-translate-y-1
                  transition-all duration-300
                "
              >
                {data?.ctaText || "Get in Touch"}
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>

              <button
                className="
                  group inline-flex items-center
                  px-10 py-5 rounded-2xl
                  border border-white/20
                  text-white font-bold text-lg
                  backdrop-blur-md
                  hover:bg-white/10
                  transition-all duration-300
                "
              >
                <Play className="mr-3 w-5 h-5 text-accent" />
                Watch Demo
              </button>
            </div>

            {/* Trust Section */}
            <div className="flex flex-col sm:flex-row gap-12 text-secondary-400">

              <div className="flex items-center">
                <div className="flex -space-x-2 mr-4">
                  {getAvatarsFromSlug(data?.seoInfo?.slug || "").map((avatar, index) => (
                    <img
                      key={index}
                      src={`https://randomuser.me/api/portraits/${avatar.gender}/${avatar.id}.jpg`}
                      alt="Happy client"
                      className="w-10 h-10 rounded-full border-2 border-secondary-800 object-cover"
                    />
                  ))}
                </div>

                <div>
                  <div className="text-white font-semibold">
                    {data?.happyClientCount || 300}+ Happy Clients
                  </div>
                  <div className="text-sm">Trusted Worldwide</div>
                </div>
              </div>

              <div className="flex items-center">
                <div className="text-3xl font-bold text-accent mr-2">
                  {data?.rating || 4.9}
                </div>
                <div>
                  <div className="flex text-accent mb-1">★★★★★</div>
                  <div className="text-sm">Average Rating</div>
                </div>
              </div>

            </div>

          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div className="relative">
            
              <ContactForm
                pageType="service"
                pageTitle={data?.title}
                theme="dark"
              />
            
          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;