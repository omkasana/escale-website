

import Link from 'next/link';
import { ContactCTAProps } from '@/types/contact-us/contact';



const ContactCTA: React.FC<ContactCTAProps> = ({ data }) => {
  return (
    <div className="bg-white py-12 sm:py-16 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
        <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-4 sm:mb-6">
          Hire <span className="text-orange-500">{data.title}</span> {data.subtitle}
        </h2>
        <Link
          href={data.buttonLink}
          className="inline-block bg-blue-600 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg font-medium text-sm sm:text-base hover:bg-blue-700 transition shadow-md"
        >
          {data.buttonText}
        </Link>
      </div>
    </div>
  );
};

export default ContactCTA;
