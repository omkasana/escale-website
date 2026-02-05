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
import Overview from "@/components/DynamicPage/sections/Overview";
import ServiceFeatures from "@/components/DynamicPage/sections/ServiceFeatures";

// 🔹 Optional: type (adjust later based on API response)
interface ServiceData {
  id: number;
  title: string;
  description: string;
}

const ServicePage = () => {
  const params = useParams();
  const slug = params?.slug;

  const data = legacyModernizationData;

  const [services, setService] = useState<ServiceData>();
  const [loading, setLoading] = useState(true);


    useEffect(() => {
      const fetchService= async () => {
      try {
        setLoading(true);
        const data = await getRequest(SERVICE.SERVICE_BY_ID + slug) as any;
      console.log("Service Data:", data.data);
      setService(data.data as unknown as ServiceData);


        // Set the first variant as default if variants exist
        
      } catch (err) {
        
      } finally {
        setLoading(false);
      }
    };
    fetchService();
      
  }, [params.slug]); 


  return (
    <div className="min-h-screen bg-white">

      <Hero data = {data.hero}/>
       <Overview data = {data.overview} />
      <TechnologyGrid data={data.technologies} title="Technologies We Use" />


       <ServiceFeatures
        data={data.serviceFeatures.length ? services : data.serviceFeatures}
        title="Our Services"
      /> 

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
