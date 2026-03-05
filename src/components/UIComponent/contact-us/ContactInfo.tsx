// src/components/contact/ContactInfo.tsx

import { MapPin, Phone, Mail } from "lucide-react";
import { ContactInfoProps } from "@/types/contact-us/contact";

const ContactInfoSection: React.FC<ContactInfoProps> = ({ data }) => {
  return (
    <div className="h-full flex flex-col justify-center space-y-10">

      {/* Address */}
      <div className="group flex items-start gap-5 transition-all duration-300 hover:-translate-y-1">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-700 to-primary-900 flex items-center justify-center shadow-md group-hover:shadow-lg transition">
          <MapPin className="w-6 h-6 text-white" />
        </div>
        <div>
          <h4 className="text-lg font-semibold text-primary-800 mb-2">
            Office Address
          </h4>
          <p className="text-gray-600 leading-relaxed">
            {data.address.full}
          </p>
        </div>
      </div>

      {/* Phone */}
      <div className="group flex items-start gap-5 transition-all duration-300 hover:-translate-y-1">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-accent-600 flex items-center justify-center shadow-md group-hover:shadow-lg transition">
          <Phone className="w-6 h-6 text-white" />
        </div>
        <div>
          <h4 className="text-lg font-semibold text-primary-800 mb-2">
            Phone Number
          </h4>
          <a
            href={`tel:${data.phone.primary}`}
            className="text-gray-600 hover:text-accent transition font-medium"
          >
            {data.phone.display}
          </a>
        </div>
      </div>

      {/* Email */}
      <div className="group flex items-start gap-5 transition-all duration-300 hover:-translate-y-1">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-secondary-700 to-secondary-900 flex items-center justify-center shadow-md group-hover:shadow-lg transition">
          <Mail className="w-6 h-6 text-white" />
        </div>
        <div>
          <h4 className="text-lg font-semibold text-primary-800 mb-2">
            Email Address
          </h4>
          <a
            href={`mailto:${data.email.primary}`}
            className="text-gray-600 hover:text-accent transition break-all font-medium"
          >
            {data.email.primary}
          </a>
        </div>
      </div>

    </div>
  );
};

export default ContactInfoSection;