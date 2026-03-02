"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredEventsData } from "@/utils/dummy/FeaturedEventsData";

const FeaturedEvents = () => {
  const {
    sectionTitle,
    sectionSubtitle,
    viewAllText,
    viewAllLink,
    events,
  } = featuredEventsData;

  return (
<section className="py-24 bg-primary-900 relative overflow-hidden">

  {/* Subtle Accent Glow */}
  <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/20 blur-[160px] rounded-full pointer-events-none" />

  <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-14 md:mb-16">
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold !text-white leading-tight">
            {sectionTitle}
          </h2>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            {sectionSubtitle}
          </p>

          <div className="mt-6 flex justify-center">
            <div className="h-[3px] w-20 bg-accent rounded-full" />
          </div>

          {/* View All CTA */}
          <div className="mt-8">
            <Link
              href={viewAllLink}
              className="inline-flex items-center text-accent font-semibold text-base hover:text-primary-700 transition-colors duration-300 group"
            >
              {viewAllText}
              <svg
                className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </Link>
          </div>

        </div>

        {/* ================= GRID ================= */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {events.map((event) => (
            <Link
              key={event.id}
              href={event.link || "#"}
              className="group block"
            >
              <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">

                {/* IMAGE */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />

                  {/* Soft Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-60 group-hover:opacity-80 transition duration-500" />
                </div>

                {/* CONTENT */}
                <div className="p-6">

                  <h3 className="text-lg md:text-xl font-semibold text-primary-800 mb-4 group-hover:text-accent transition-colors duration-300">
                    {event.title}
                  </h3>

                  <div className="space-y-3 text-secondary-600 text-sm">

                    {/* Date */}
                    <div className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-2 text-accent"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {event.date}
                    </div>

                    {/* Location */}
                    <div className="flex items-center">
                      <svg
                        className="w-4 h-4 mr-2 text-accent"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {event.location}
                    </div>

                  </div>

                </div>
              </div>
            </Link>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturedEvents;