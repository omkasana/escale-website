// src/components/contact/ContactMap.tsx
import { ContactMapProps } from "@/types/contact-us/contact";


const ContactMap: React.FC<ContactMapProps> = ({ embedUrl }) => {
  return (
    <div className="w-full h-64 sm:h-80 md:h-96 lg:h-[500px] rounded-lg sm:rounded-xl overflow-hidden shadow-md">
      <iframe
        src={embedUrl}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Escale Solutions Office Location"
      />
    </div>
  );
};

export default ContactMap;
