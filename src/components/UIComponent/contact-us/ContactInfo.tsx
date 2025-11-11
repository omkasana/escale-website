// src/components/contact/ContactInfo.tsx

import { MapPin, Phone, Mail } from 'lucide-react';
import { ContactInfo, ContactInfoProps } from '@/types/contact-us/contact';


const ContactInfoSection: React.FC<ContactInfoProps> = ({ data }) => {
  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Address */}
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
          <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
        </div>
        <div>
          <h4 className=" font-bold text-gray-900 mb-2">Address:</h4>
          <p className="text-sm sm:text-base text-blue-600 font-medium">
            {data.address.full}
          </p>
        </div>
      </div>

      {/* Phone */}
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
          <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Phone Number:</h3>
          <a 
            href={`tel:${data.phone.primary}`}
            className="text-sm sm:text-base text-blue-600 font-medium hover:underline"
          >
            {data.phone.display}
          </a>
        </div>
      </div>

      {/* Email */}
      <div className="flex items-start gap-3 sm:gap-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
          <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">Email ID:</h3>
          <a 
            href={`mailto:${data.email.primary}`}
            className="text-sm sm:text-base text-blue-600 font-medium hover:underline break-all"
          >
            {data.email.primary}
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactInfoSection;
