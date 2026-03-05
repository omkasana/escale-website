import React from 'react';
import Faq from '@/components/UIComponent/faq/Faq';
import { getRequest } from '@/utils/ApiFunction/ApiGenericFunction';
import { FAQ } from '@/utils/constant/route';
import Banner from '@/components/UIComponent/Banner';
import { careerBanner } from '@/utils/dummy/banner/careerBanner';

// SERVER COMPONENT
export default async function FAQPage() {
  let faqItems = [];

  try {
    const response = await getRequest(FAQ);

    if (response.status === "success" && response.data.length > 0) {
      faqItems = response.data[0].faq.map((item: any) => ({
        id: item._id,
        title: item.question,
        content: item.answer,
      }));
    }
  } catch (err) {
    console.error("Error fetching FAQ:", err);
  }

  if (faqItems.length === 0) {
    return (
      <div className="w-full px-10 mb-10 mt-40">
        <div className="border border-gray-300 bg-white shadow-lg rounded-2xl p-6 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">No FAQs Available</h2>
          <p className="text-gray-600">FAQs will be displayed here soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Banner banners={careerBanner} bottomTab={false} height="half" />
      <Faq data={faqItems} />
    </div>

  );
}
