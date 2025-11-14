import React from 'react'
import Faq from '@/components/UIComponent/faq/Faq'
import { FAQDataItem } from '@/types/faq'
import { FAQData } from '@/utils/dummy/faq data/faqdata'



export const page = () => {
    const data = FAQData.flat().map((item: any, idx: number) => ({
        id: item.id ?? idx,
        title: item.title,
        content: item.content,
    }));
    return (
        <>
            <div className="w-full px-10 mb-10 mt-40">
                <div className='border border-gray-300 bg-white shadow-lg rounded-2xl p-6 divide-y divide-gray-200'>
                    <Faq data={data} />
                </div>
            </div>
        </>
    )
}
export default page