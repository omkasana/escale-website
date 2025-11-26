"use client";
import React from "react";
import Banner from "@/components/UIComponent/Banner";
import { homepageSlides } from "@/utils/dummy/banner/HompageSlider";
import { WebsiteData } from "@/utils/dummy/about-us/AboutUsData";
import { MobileData } from "@/utils/dummy/about-us/AboutUsData";
import Card from "@/components/UIComponent/PortfolioCard";

import { useState } from "react";
import BlogCard from "@/components/UIComponent/BlogCard";
import { AboutBlogData } from "@/utils/dummy/about-us/AboutUsData";

import { getRequest } from "@/utils/config/contact-us-sunil/ApiGenericFunction";
import { useEffect } from "react";
import Link from "next/link";

interface AboutItem {
  id: number;
  title: string;
  description: string;
  img: string;
}

interface ProductResponse {
  website: AboutItem[];
  mobile: AboutItem[];
}

export const page = () => {
  const [activeTab, setActiveTab] = useState("website");
  const AboutData = AboutBlogData;
  const [websiteData, setWebsiteData] = useState<AboutItem[]>([]);
  const [mobileData, setMobileData] = useState<AboutItem[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getRequest<ProductResponse>(
          "http://localhost:5000/api/product"
        );
        console.log("📌 Full API Response:", data);

        // Save to state
        setWebsiteData(data.website);
        setMobileData(data.mobile);

        // Console separately
        console.log("✅ Website Data:", data.website);
        console.log("✅ Mobile Data:", data.mobile);
      } catch (error: any) {
        console.error("❌ Error fetching product data:", error.message);
      }
    };

    fetchData();
  }, []);

  const data = activeTab === "website" ? WebsiteData : MobileData;
  return (
    <>
      <Banner banners={homepageSlides} height="half" />

      {/* section-1  */}
      <div className="lg:mt-10 lg:mb-10 lg:ml-10 lg:mr-10 mt-5 mb-5 ml-5 mr-5">
        <div className="text-center">
          <h3>How It All Started</h3>
          <p className="text-gray-400 mt-5">
            We are an established IT services provider. We take pride in our
            great record of customer satisfaction and innovation. Our aim is
            understanding the loop holes in your IT systems and provide the best
            consultation and services for improvement.
            <br /> <br />
            There are no compromises on the delivery of quality services to the
            customer. Our USP is providing up to the mark IT services with
            innovation and analytics. All of this, at a competent price. We have
            an excellent team of experts. They will guide you and help you
            achieve what you wish to. Please feel free to get in touch with us,
            regarding any IT concerns of your company. These may include IT
            Consultation, Business Process Automation, Data Management &
            Reporting, Website Design & Development and Digital Marketing.
            <br /> <br />
            We believe in providing end-to-end IT solutions. You can simply
            relax and focus on the more important aspects of your business. We
            understand your business, target segment and vision. We then create
            IT products that resonate with your business strategy. These appeal
            to your target customers. Together, we form a team with you, ONE
            Team with ONE Mission! <br /> <br />
          </p>

          <h3>Why Choose Us?</h3>
          <p className="text-gray-400 mt-5">
            Our strength is in the Unparalleled Ability to Deliver High Quality
            IT Solutions, Deep Industry and Domain Knowledge, and Exceptional
            Analytics, Digital and Technological Expertise. We think differently
            to make business better. Our designs are for the next generation. We
            re-imagine using your perspective to help you grow and flourish. Get
            in touch today for upgrading your IT infrastructure.
          </p>
        </div>
      </div>

      {/* section-2  */}
      <div>
        <h3 className="text-center">Portfolio</h3>
        {/* Toggle Buttons */}
        <div className="flex justify-center mb-5 mt-5 pb-3">
          <div className="border border-gray-300 bg-white-400 rounded-sm">
            <button
              onClick={() => setActiveTab("website")}
              className={`px-6 py-2 rounded-sm cursor-pointer transition ${
                activeTab === "website"
                  ? "bg-red-400 text-white border-red-400"
                  : ""
              }`}
            >
              Website
            </button>
            <button
              onClick={() => setActiveTab("mobile")}
              className={`px-6 py-2 rounded-sm cursor-pointer transition ${
                activeTab === "mobile"
                  ? "bg-red-400 text-white border-red-400"
                  : ""
              }`}
            >
              Mobile App
            </button>
          </div>
        </div>

        <Card data={data} />

        {/* View All Button */}
        <Link href="/portfolio">
          <button className=" flex text-center mx-auto items-center justify-center py-2 px-5 border border-red-300 rounded-sm cursor-pointer hover:bg-red-400 hover:text-white">
            View All
          </button>
        </Link>
      </div>

      {/* section-3  */}
      <div className="mt-10">
        <h3 className="text-center">Our Blogs</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 my-8 p-8">
          {AboutData.map((item, index) => {
            return <BlogCard blog={item} />;
          })}
        </div>
        <div className="mb-10">
          <button className=" flex text-center mx-auto items-center justify-center py-2 px-5 border border-red-300 rounded-sm cursor-pointer hover:bg-red-400 hover:text-white">
            View All
          </button>
        </div>
      </div>

      
    </>
  );
};
export default page;
