// src/app/contact/page.tsx
"use client";

import React from "react";
import Banner from "@/components/UIComponent/Banner";
import { contactBanner } from "@/utils/dummy/banner/contactUsBanner";
import ContactInfoSection from "@/components/UIComponent/contact-us/ContactInfo";
import ContactCTA from "@/components/UIComponent/contact-us/ContactCTA";

import {
  contactData,
  ctaData,
  contactFormData,
} from "@/utils/dummy/contact-us/contactData";

import ContactForm from "@/components/new/UIComponent/ContactForm";

const ContactPage = () => {
  return (
    <>
      {/* ================= HERO ================= */}
      <Banner banners={contactBanner} bottomTab={false} height="half" />

      {/* ================= INTRO SECTION ================= */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-semibold text-primary-800 mb-6">
            Let’s Start a Conversation
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed">
            Whether you’re looking to modernize your infrastructure, build intelligent
            systems, or explore digital transformation opportunities — our team
            is here to help.
          </p>
        </div>
      </section>

      {/* ================= CONTACT FORM ================= */}
      <section className="py-12 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900">
        <div className="mx-auto px-6">
          <div className="
  bg-white rounded-3xl shadow-xl border border-gray-100
  p-8 sm:p-12
  flex flex-col lg:flex-row
  gap-4
  items-stretch
">

            {/* LEFT - Contact Info */}
            <div className="w-full lg:w-1/2 flex">
              <ContactInfoSection data={contactData} />
            </div>

            {/* RIGHT - Contact Form */}
            <div className="w-full lg:w-1/2 flex">
              <ContactForm
                pageType="contact"
                pageTitle={contactFormData.heading}
              />
            </div>

          </div>
        </div>
      </section>

      {/* ================= MAP + INFO ================= */}
      {/* <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">

            
            <div className="rounded-3xl overflow-hidden shadow-lg border border-gray-200">
              <ContactMap embedUrl={contactData.map.embedUrl} />
            </div>

            
            

          </div>
        </div>
      </section> */}

      {/* ================= CTA ================= */}
      <section className="py-24  text-white text-center">
        <div className="mx-auto">
          <ContactCTA data={ctaData} />
        </div>
      </section>
    </>
  );
};

export default ContactPage;