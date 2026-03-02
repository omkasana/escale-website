"use client";

import Link from "next/link";
import Image from "next/image";
import { industryExpertiseData } from "@/utils/dummy/industryExpertiseData";
import { Building2, HeartPulse, ShoppingCart, GraduationCap, Film, Wifi, Factory, Landmark, Truck, Plane, Rocket, Home, Briefcase } from "lucide-react";

const industryGradients: Record<string, string> = {
  healthcare: "from-emerald-600 via-emerald-500 to-teal-500",
  ecommerce: "from-pink-600 via-rose-500 to-orange-400",
  enterprise: "from-indigo-600 via-indigo-500 to-blue-500",
  education: "from-sky-600 via-blue-500 to-indigo-500",
  media: "from-purple-600 via-fuchsia-500 to-pink-500",
  telecom: "from-cyan-600 via-teal-500 to-blue-500",
  manufacturing: "from-amber-600 via-orange-500 to-yellow-500",
  fintech: "from-green-600 via-emerald-500 to-lime-500",
  government: "from-slate-700 via-gray-600 to-zinc-600",
  logistics: "from-yellow-600 via-amber-500 to-orange-500",
  travel: "from-blue-600 via-sky-500 to-cyan-500",
  saas: "from-violet-600 via-indigo-500 to-purple-500",
  realestate: "from-stone-600 via-neutral-500 to-gray-500",
};

const industryIcons: Record<string, any> = {
  healthcare: HeartPulse,
  ecommerce: ShoppingCart,
  enterprise: Briefcase,
  education: GraduationCap,
  media: Film,
  telecom: Wifi,
  manufacturing: Factory,
  fintech: Landmark,
  government: Building2,
  logistics: Truck,
  travel: Plane,
  saas: Rocket,
  realestate: Home,
};

const IndustryExpertise = () => {
  const { sectionTitle, industries } = industryExpertiseData;

  return (
    <section className="py-24 bg-white relative overflow-hidden">

      {/* Premium subtle background blur */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-30" />

      <div className="relative px-6 lg:px-12 mx-auto">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-semibold text-primary-800 leading-tight">
            {sectionTitle}
          </h2>
          <div className="mt-6 flex justify-center">
            <div className="h-[3px] w-24 bg-gradient-to-r from-primary-600 to-accent rounded-full" />
          </div>
        </div>

        {/* ================= GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {industries.map((industry) => {
            const Icon = industryIcons[industry.id] || Building2;
            const gradient = industryGradients[industry.id];

            return (
              <Link
                key={industry.id}
                href={industry.link}
                className="group block"
              >
                <div className="relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500">

                  {/* IMAGE / FALLBACK */}
                  <div className="relative h-80 overflow-hidden">

                    {industry.image ? (
                      <Image
                        src={industry.image}
                        alt={industry.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width:1024px) 50vw, 25vw"
                      />
                    ) : (
                      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
                    )}

                    {/* Premium Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${gradient} opacity-80`} />

                    {/* Glass effect */}
                    <div className="absolute inset-0 backdrop-blur-[2px] bg-black/10" />

                    {/* Large Faded Icon (Background) */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-10">
                      <Icon size={140} className="text-white" />
                    </div>

                  </div>

                  {/* CONTENT */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">

                    {/* Small Icon Badge */}
                    <div className="mb-4">
                      <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/20 backdrop-blur-md border border-white/30">
                        <Icon size={22} />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-semibold mb-4">
                      {industry.title}
                    </h3>

                    {/* Services */}
                    <ul className="space-y-2 mb-6">
                      {industry.services.slice(0, 3).map((service, index) => (
                        <li
                          key={index}
                          className="flex items-start text-sm text-white/90"
                        >
                          <span className="inline-block w-1.5 h-1.5 bg-white rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="inline-flex items-center font-medium text-sm group-hover:translate-x-1 transition-all duration-300">
                      Explore More
                      <svg
                        className="ml-2 w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>

                  </div>

                </div>
              </Link>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default IndustryExpertise;