// src/components/contact/ContactMap.tsx

import { ContactMapProps } from "@/types/contact-us/contact";

const ContactMap: React.FC<ContactMapProps> = ({ embedUrl }) => {
  return (
    <div className="group w-full h-72 sm:h-96 lg:h-[500px] rounded-3xl overflow-hidden border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-500">
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Escale Solutions Office Location"
        className="group-hover:scale-105 transition duration-700"
      />
    </div>
  );
};

export default ContactMap;