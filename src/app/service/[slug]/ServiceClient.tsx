"use client";

import { useEffect, useState } from "react";
import { legacyModernizationData } from "@/utils/dummy/legacyModernizationData";
import TechnologyGrid from "@/components/DynamicPage/sections/TechnologyGrid";
import ProcessFlow from "@/components/DynamicPage/sections/ProcessFlow";
import GuideSection from "@/components/DynamicPage/sections/GuideSection";
import CaseStudiesCarousel from "@/components/DynamicPage/sections/CaseStudiesCarousel";
import FAQ from "@/components/DynamicPage/sections/FAQ";
import RelatedBlogs from "@/components/DynamicPage/sections/RelatedBlogs";
import CallToAction from "@/components/DynamicPage/sections/CallToAction";
import { useParams } from "next/navigation";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { SERVICE } from "@/utils/constant/route";
import Hero from "@/components/DynamicPage/sections/Hero";
import Overview from "@/components/ServicePage/Overview";
import ServiceFeatures from "@/components/DynamicPage/sections/ServiceFeatures";
import { AboutEscaleDark } from "@/components/ServicePage/AboutEscale";

// 🔹 Optional: type (adjust later based on API response)
interface ServiceData {
  id: number;
  title: string;
  description: string;
}

const ServicePage = ({service}: {service: ServiceData}) => {
  
  const data = legacyModernizationData;

  return (
    <div className="min-h-screen bg-white">

      <Hero data={service} />
      <Overview data={service} />
      <AboutEscaleDark data={service} />
      
      <TechnologyGrid data={data.technologies} title="Technologies We Use" />


      {/* <ServiceFeatures
        data={data.serviceFeatures.length ? service : data.serviceFeatures}
        title="Our Services"
      /> */}

      <ProcessFlow steps={data.processSteps} title="Our Process" />
      <GuideSection
        data={data.guideSection}
        comparisonTables={data.comparisonTables}
      />
      <CaseStudiesCarousel data={data.caseStudies} title="Success Stories" />
      <FAQ data={data.faq} title="FAQ" />
      <RelatedBlogs data={data.relatedBlogs} title="Related Articles" />
      {/* <InquiryForm
        consultant={data.consultant}
        serviceTitle={data.hero.title}
      /> */}
      <CallToAction data={data.cta} />
    </div>
  );
}


export default ServicePage;
