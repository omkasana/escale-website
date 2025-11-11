// src/utils/dummy/contact/contactData.ts

import { ContactInfo, CTASection } from "@/types/contact-us/contact";

export const contactData: ContactInfo = {
  address: {
    line1: "H-219A, Sector 63",
    line2: "Noida (UP), 201305",
    city: "Noida",
    state: "Uttar Pradesh",
    zip: "201305",
    country: "India",
    full: "H-219A, Sector 63, Noida (UP), 201305, India"
  },
  phone: {
    primary: "+918178045778",
    display: "+91 8178045778"
  },
  email: {
    primary: "contact@escalesolutions.com"
  },
  map: {
    embedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.2914255087634!2d77.38555931508036!3d28.626945682422087!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5456ef36d9f%3A0x3b7191b1286a3d87!2sACSSOLUTION!5e0!3m2!1sen!2sin!4v1633089475842!5m2!1sen!2sin",
    latitude: 28.626945682422087,
    longitude: 77.38555931508036
  }
};

export const ctaData: CTASection = {
  title: "ON-DEMAND",
  subtitle: "project developers & turn YOUR IDEA INTO REALITY",
  buttonText: "Explore More",
  buttonLink: "/services"
};

export const headerData = {
  title: "Contact Us",
  subtitle: "We are happy to be a part of your new beginning and excited about walking through this beautiful journey together!"
};

// Contact Form Section Data
export const contactFormData = {
  heading: "Book A Call With Us",
  description: "Take a step towards us and it's our commitment and responsibility to fulfill the requirements of the customer within the estimated budget and with latest technology. With our track records, we ensure that our clients get nothing less than the best.",
  formHeading: "Talk With Our Expert",
  formPlaceholders: {
    name: "Name",
    companyName: "Company Name (Optional)",
    email: "Email",
    phone: "Phone Number",
    message: "Tell us about your requirements..."
  },
  formLabels: {
    name: "Your Name",
    companyName: "Company Name",
    email: "Email ID",
    phone: "Phone Number",
    message: "Message"
  },
  submitButton: {
    default: "Submit",
    submitting: "Submitting..."
  },
  contactCards: [
    {
      id: "india-phone",
      type: "phone",
      icon: "flag-IN",
      label: "Contact With Phone",
      value: contactData.phone.display,
      link: `tel:${contactData.phone.primary.replace(/\s/g, '')}`
    },
    {
      id: "uk-phone",
      type: "phone",
      icon: "flag-GB",
      label: "Contact With Phone",
      value: contactData.phone.display,
      link: `tel:${contactData.phone.primary.replace(/\s/g, '')}`
    },
    {
      id: "whatsapp",
      type: "whatsapp",
      icon: "MessageCircle",
      label: "Contact With WhatsApp",
      value: contactData.phone.display,
      link: `https://wa.me/${contactData.phone.primary.replace(/[+\s]/g, '')}?text=Hello%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services`
    },
    {
      id: "email",
      type: "email",
      icon: "Mail",
      label: "Contact With Mail",
      value: contactData.email.primary,
      link: `mailto:${contactData.email.primary}?subject=Inquiry%20from%20Website&body=Hello%2C%0A%0AI%20would%20like%20to%20discuss%20about%20your%20services.%0A%0AThank%20you`
    }
  ]
};
