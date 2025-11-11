// src/app/contact/page.tsx
import React from 'react';
import ContactHeader from '@/components/UIComponent/contact-us/contactHeader';
import ContactMap from '@/components/UIComponent/contact-us/ContactMap';
import ContactInfoSection from '@/components/UIComponent/contact-us/ContactInfo';
import ContactForm from '@/components/UIComponent/contact-us/ContactForm';
import ContactCTA from '@/components/UIComponent/contact-us/ContactCTA';
import { contactData, ctaData, headerData } from '@/utils/dummy/contact-us/contactData';

const ContactPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <ContactHeader title={headerData.title} subtitle={headerData.subtitle} />

      {/* Form Section */}
      <div className="bg-gray-100 py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 ">
          <ContactForm />
        </div>
      </div>


      {/* Map and Info Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
          {/* Map */}
          <div>
            <ContactMap embedUrl={contactData.map.embedUrl} />
          </div>

          {/* Contact Info */}
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-6 sm:p-8 md:p-10">
            <ContactInfoSection data={contactData} />
          </div>
        </div>
      </div>


      {/* CTA Section */}
      <ContactCTA data={ctaData} />
    </div>
  );
};

export default ContactPage;
