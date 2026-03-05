"use client";
import CareerPageVideo from "@/components/UIComponent/careerPage/CareerPageVideo";
import { careerPageVideoData } from "@/utils/dummy/careerData/careerPageVideo";
import WorkAtEscale from "@/components/UIComponent/careerPage/workAtEscale";
import { workAtEscaleData } from "@/utils/dummy/careerData/workAtEscaleData";
import LifeAtEscale from "@/components/UIComponent/careerPage/LifeAtEscale";
import { lifeAtEscaleData } from "@/utils/dummy/careerData/lifeAtEscale"; 
import EscaleGalleryCarousel from "@/components/UIComponent/careerPage/EscaleGalleryCarousel"; 
import { escaleGalleryCarouselData } from "@/utils/dummy/careerData/escaleGalleryCarouselData";
import BenefitsSection from "@/components/UIComponent/careerPage/BenefitsSection"; 
import { benefitsSectionData } from "@/utils/dummy/careerData/benefitsSectionData"; 
import CultureCarousel from "@/components/UIComponent/careerPage/CultureCarousel";
import { cultureCarouselData } from "@/utils/dummy/careerData/cultureCarouselData";
import FounderMessage from '@/components/UIComponent/careerPage/FounderMessage';
import { founderMessageData } from '@/utils/dummy/careerData/founderMessageData';
import ApplyNowCta from '@/components/UIComponent/careerPage/AplyNowCta';
import { applyNowCtaData } from '@/utils/dummy/careerData/applyNowCtaData';
import { useEffect, useState } from "react";
import { getRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { JOBS } from "@/utils/constant/route";


export default function CareersPage() {

  const [careerData, setCareerData] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
  
    useEffect(() => {
      const fetchCareerData = async () => {
        try {
          setLoading(true);
          const response = await getRequest(JOBS.GET_ALL);
  
          if (response.status === "success") {
            setCareerData(response.data);
          } else {
            setError("Failed to fetch career data");
          }
        } catch (err: any) {
          console.error("Error fetching career data:", err);
          setError(err.message || "Something went wrong");
        } finally {
          setLoading(false);
        }
      };

      fetchCareerData();
    }, []);

    // console.log("Career Data:", careerData);

  return (
    <main>
      <CareerPageVideo data={careerPageVideoData} />
      <WorkAtEscale data={workAtEscaleData} />
      <LifeAtEscale data={lifeAtEscaleData} /> 
      
      <BenefitsSection data={benefitsSectionData} />
      <EscaleGalleryCarousel data={escaleGalleryCarouselData} /> 
      <CultureCarousel data={cultureCarouselData}/>
      <FounderMessage data={founderMessageData} />
      <ApplyNowCta data={applyNowCtaData} />
    </main>
  );
}
