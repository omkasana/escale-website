"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Banner from "@/components/UIComponent/Banner";
import { aboutPageSlides } from "@/utils/dummy/banner/aboutPageSlider";
import { AboutPageContent } from "@/utils/dummy/about-us/AboutPageContent";
import { AboutBlogData, AboutPortfolioData } from "@/utils/dummy/about-us/AboutPortfolio";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const Page = () => {
  const [activeTab, setActiveTab] = useState<"website" | "mobile">("website");

  const portfolioData =
    activeTab === "website"
      ? AboutPortfolioData.website
      : AboutPortfolioData.mobile;

  return (
    <>
      {/* ================= HERO ================= */}
      <Banner banners={aboutPageSlides} height="half" bottomTab={false} />

      {/* ================= WHO WE ARE ================= */}
      <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-semibold text-primary-800 mb-10"
          >
            {AboutPageContent.howItStarted.title}
          </motion.h2>

          <div className="space-y-6">
            {AboutPageContent.howItStarted.paragraphs.map((para, i) => (
              <motion.p
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                transition={{ delay: i * 0.1 }}
                className="text-gray-600 text-lg leading-relaxed"
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>
      </section>

      {/* ================= STATISTICS ================= */}
      <section className="py-24 bg-primary-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 opacity-90" />
        <div className="relative max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="text-4xl font-semibold mb-16 !text-white"
          >
            Our Impact in Numbers
          </motion.h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: "Projects Delivered", value: "120+" },
              { label: "Enterprise Clients", value: "45+" },
              { label: "Years Experience", value: "8+" },
              { label: "Countries Served", value: "12+" },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                transition={{ delay: i * 0.2 }}
              >
                <h3 className="text-4xl font-bold !text-accent mb-3">
                  {item.value}
                </h3>
                <p className="text-white/80">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="text-4xl font-semibold text-primary-800 mb-16"
          >
            {AboutPageContent.whyChooseUs.title}
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {AboutPageContent.whyChooseUs.points.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition"
              >
                <h3 className="text-lg font-semibold mb-3 text-slate-900">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TIMELINE ================= */}
      {/* ================= TIMELINE (DARK PREMIUM) ================= */}
      <section className="relative py-28 bg-[#0b1120] overflow-hidden">

        {/* Subtle background gradient mesh */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0b1120] via-[#111827] to-[#0b1120]" />
        <div className="absolute top-0 left-0 w-full h-full opacity-20 bg-[radial-gradient(circle_at_20%_30%,#2563eb_0%,transparent_40%),radial-gradient(circle_at_80%_70%,#22d3ee_0%,transparent_40%)]" />

        <div className="relative max-w-6xl mx-auto px-6">

          {/* Heading */}
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="text-center text-4xl md:text-5xl font-semibold !text-white mb-20"
          >
            Our Journey
          </motion.h2>

          {/* Timeline wrapper */}
          <div className="relative">

            {/* Center glowing line */}
            <div className="hidden md:block absolute left-1/2 top-0 -translate-x-1/2 w-[3px] h-full bg-gradient-to-b from-accent via-cyan-400 to-accent shadow-[0_0_20px_#22d3ee]" />

            <div className="space-y-20">

              {[
                { year: "2017", text: "Company Founded with a Vision for Digital Innovation" },
                { year: "2019", text: "Expanded into SaaS & Intelligent Automation" },
                { year: "2021", text: "Launched AI & Cloud Engineering Division" },
                { year: "2024", text: "Serving Global Enterprises Across 10+ Countries" },
              ].map((item, i) => {

                const isLeft = i % 2 === 0;

                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative flex flex-col md:flex-row items-center"
                  >

                    {/* Left Content */}
                    <div className={`md:w-1/2 ${isLeft ? "md:pr-16 md:text-right" : "md:order-2 md:pl-16 md:text-left"} text-center md:text-inherit`}>
                      <h3 className="!text-accent text-xl font-semibold mb-3">
                        {item.year}
                      </h3>
                      <p className="text-gray-300 leading-relaxed max-w-md mx-auto md:mx-0">
                        {item.text}
                      </p>
                    </div>

                    {/* Timeline Dot */}
                    <div className="relative z-10 my-6 md:my-0">
                      <div className="w-6 h-6 rounded-full bg-accent shadow-[0_0_15px_#22d3ee]" />
                    </div>

                    {/* Empty space for alternating layout */}
                    <div className="md:w-1/2 hidden md:block" />

                  </motion.div>
                );
              })}

            </div>
          </div>
        </div>
      </section>
      {/* ================= LEADERSHIP ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-semibold text-primary-800 mb-16">
            Leadership Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {["Founder & CEO", "CTO", "Head of Engineering"].map(
              (role, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  transition={{ delay: i * 0.2 }}
                  className="group bg-gray-50 rounded-2xl p-8 shadow-sm hover:shadow-xl transition"
                >
                  <div className="w-28 h-28 bg-gray-300 rounded-full mx-auto mb-6 group-hover:scale-105 transition" />
                  <h3 className="text-lg font-semibold">John Doe</h3>
                  <p className="text-accent text-sm mt-2">{role}</p>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIAL ================= */}
      <section className="py-24 bg-primary-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900 opacity-90" />
        <div className="relative max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-semibold mb-10 !text-white">
            What Our Clients Say
          </h2>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            className="text-xl leading-relaxed text-white/90"
          >
            “Their engineering precision and AI-first mindset helped us
            transform operations at scale.”
          </motion.p>

          <div className="mt-6 text-accent font-semibold">
            — Enterprise Client
          </div>
        </div>
      </section>

      {/* ================= BLOGS ================= */}
      <section className="py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-semibold text-primary-800 mb-16">
            Thought Leadership
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            {AboutBlogData.slice(0, 4).map((blog, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition"
              >
                <h3 className="font-semibold text-base mb-3">
                  {blog.title}
                </h3>
                <Link
                  href="/blog"
                  className="text-accent text-sm font-medium"
                >
                  Read More →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Page;