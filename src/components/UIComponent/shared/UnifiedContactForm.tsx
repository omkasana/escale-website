// src/components/shared/UnifiedContactForm.tsx
"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  CheckCircle,
  Clock,
  Users,
} from "lucide-react";
import IN from "country-flag-icons/react/3x2/IN";
import GB from "country-flag-icons/react/3x2/GB";
import { postRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { CONTACT } from "@/utils/constant/route";

interface ContactInfo {
  name: string;
  title: string;
  avatar: string;
  phone: string;
  businessEmail: string;
  whatsapp: string;
}

interface ContactCard {
  id: number;
  type: string;
  icon: string;
  label: string;
  value: string;
  link: string;
}

interface UnifiedContactFormProps {
  contactInfo?: ContactInfo; // Optional for contact page
  pageType: "career" | "service" | "contact";
  pageTitle: string;
  sectionHeading?: string;
  sectionSubheading?: string;
  contactCards?: ContactCard[]; // For contact page
  contactDescription?: string; // For contact page
}

const UnifiedContactForm = ({
  contactInfo,
  pageType,
  pageTitle,
  sectionHeading = "Ready to Transform Your Business?",
  sectionSubheading,
  contactCards,
  contactDescription,
}: UnifiedContactFormProps) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phoneNumber: "",
    projectType: "",
    budget: "",
    timeline: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      let messageContent = formData.message || "No additional details provided";

      if (pageType === "service") {
        messageContent = `
Service: ${pageTitle}
Project Type: ${formData.projectType || "Not specified"}
Budget: ${formData.budget || "Not specified"}
Timeline: ${formData.timeline || "Not specified"}

Details:
${formData.message || "No additional details provided"}
        `.trim();
      }

      const payload = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        companyName: formData.company,
        message: messageContent,
        leadSource:
          pageType === "career"
            ? "Career Page"
            : pageType === "contact"
            ? "Contact Page"
            : `Service Page - ${pageTitle}`,
      };

      console.log(`📤 Sending from ${pageType} page:`, payload);

      const response = await postRequest(CONTACT, payload);

      console.log("✅ Response:", response);

      if (response.status === "success") {
        setIsSubmitted(true);
      } else {
        setErrorMessage(
          response.message || "Something went wrong. Please try again."
        );
      }
    } catch (error: any) {
      console.error("❌ Error submitting form:", error);
      setErrorMessage(
        error.message || "Failed to send inquiry. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render icon for contact cards
  const renderIcon = (iconType: string) => {
    switch (iconType) {
      case "flag-IN":
        return (
          <IN
            className="flex-shrink-0"
            style={{ width: "28px", height: "19px" }}
          />
        );
      case "flag-GB":
        return (
          <GB
            className="flex-shrink-0"
            style={{ width: "28px", height: "19px" }}
          />
        );
      case "MessageCircle":
        return (
          <MessageCircle className="text-green-500 flex-shrink-0" size={24} />
        );
      case "Mail":
        return <Mail className="text-blue-500 flex-shrink-0" size={24} />;
      default:
        return null;
    }
  };

  if (isSubmitted) {
    return (
      <section className="py-16 lg:py-20 bg-gradient-to-br from-green-50 to-green-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white rounded-2xl p-12 shadow-xl">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4">
              Thank You!
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              {pageType === "career"
                ? "Your application has been submitted successfully. Our HR team will contact you within 48 hours."
                : pageType === "contact"
                ? "Your message has been sent successfully. We'll get back to you soon."
                : "Your inquiry has been submitted successfully. Our expert will contact you within 24 hours."}
            </p>
            <div className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-xl font-semibold">
              <Clock className="w-5 h-5 mr-2" />
              {pageType === "career"
                ? "Response within 48 hours"
                : "Response within 24 hours"}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={pageType === "contact" ? "w-full" : "py-16 lg:py-20 bg-gray-50"}>
      <div
        className={
          pageType === "contact"
            ? "w-full scale-y-90 origin-top px-4 sm:px-6 md:px-2 lg:px-4"
            : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        }
      >
        {/* Section Header - Only for service/career pages */}
        {pageType !== "contact" && (
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold mb-6">
              {pageType === "career" ? "Join Our Team" : "Get Started Today"}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              {sectionHeading}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {sectionSubheading ||
                (pageType === "career"
                  ? `Apply for ${pageTitle} position and start your journey with us`
                  : `Connect with our experts to discuss your ${pageTitle.toLowerCase()} project requirements`)}
            </p>
          </div>
        )}

        <div
          className={
            pageType === "contact"
              ? "grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12"
              : "grid grid-cols-1 lg:grid-cols-3 gap-12"
          }
        >
          {/* Left Column - Contact Info */}
          <div
            className={
              pageType === "contact"
                ? "w-full order-2 lg:order-1 lg:pt-20"
                : "lg:col-span-1"
            }
          >
            {/* Contact Page Style - Simple Cards */}
            {pageType === "contact" && contactCards && (
              <>
                <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">
                  {pageTitle}
                </h2>
                <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
                  {contactDescription}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
                  {contactCards.map((card) => (
                    <a
                      key={card.id}
                      href={card.link}
                      target={card.type === "whatsapp" ? "_blank" : undefined}
                      rel={
                        card.type === "whatsapp"
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="flex items-center gap-2 sm:gap-3 p-3 sm:p-4 bg-white shadow rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                    >
                      {renderIcon(card.icon)}
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-gray-900 text-xs sm:text-sm md:text-base">
                          {card.label}
                        </p>
                        <span className="text-gray-600 text-xs sm:text-sm break-all">
                          {card.value}
                        </span>
                      </div>
                    </a>
                  ))}
                </div>
              </>
            )}

            {/* Service/Career Page Style - HR Person Card */}
            {(pageType === "service" || pageType === "career") && contactInfo && (
              <>
                {/* Contact Card */}
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 mb-8">
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                      <img
                        src={contactInfo.avatar}
                        alt={contactInfo.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">
                      {contactInfo.name}
                    </h3>
                    <p className="text-gray-600 font-medium">
                      {contactInfo.title}
                    </p>
                  </div>

                  {/* Contact Methods */}
                  <div className="space-y-4">
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="flex items-center p-3 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors duration-200 group"
                    >
                      <Phone className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <div className="text-sm text-blue-600 font-medium">
                          Call Now
                        </div>
                        <div className="text-blue-800 font-semibold">
                          {contactInfo.phone}
                        </div>
                      </div>
                    </a>

                    <a
                      href={`mailto:${contactInfo.businessEmail}`}
                      className="flex items-center p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors duration-200 group"
                    >
                      <Mail className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <div className="text-sm text-green-600 font-medium">
                          Email
                        </div>
                        <div className="text-green-800 font-semibold">
                          {contactInfo.businessEmail}
                        </div>
                      </div>
                    </a>

                    <a
                      href={`https://wa.me/${contactInfo.whatsapp.replace(
                        /\D/g,
                        ""
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center p-3 bg-green-50 rounded-xl hover:bg-green-100 transition-colors duration-200 group"
                    >
                      <MessageCircle className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <div className="text-sm text-green-600 font-medium">
                          WhatsApp
                        </div>
                        <div className="text-green-800 font-semibold">
                          Quick Chat
                        </div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* Trust Indicators */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                  <h4 className="text-lg font-bold text-slate-900 mb-4">
                    Why Choose Us?
                  </h4>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Users className="w-5 h-5 text-red-600 mr-3" />
                      <span className="text-gray-700">
                        300+ Projects Completed
                      </span>
                    </div>
                    <div className="flex items-center">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                      <span className="text-gray-700">
                        99% Client Satisfaction
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-5 h-5 text-blue-600 mr-3" />
                      <span className="text-gray-700">
                        24/7 Support Available
                      </span>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Right Column - Form */}
          <div
            className={
              pageType === "contact"
                ? "bg-white shadow-lg rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 w-full order-1 lg:order-2"
                : "lg:col-span-2"
            }
          >
            <div
              className={
                pageType === "contact"
                  ? ""
                  : "bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
              }
            >
              {pageType === "contact" && (
                <h3 className="text-lg sm:text-xl md:text-xl font-semibold mb-4 sm:mb-5">
                  Send us a Message
                </h3>
              )}

              {/* Error Message */}
              {errorMessage && (
                <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl">
                  <p className="text-red-700 text-sm">{errorMessage}</p>
                </div>
              )}

              <form
                onSubmit={handleSubmit}
                className={pageType === "contact" ? "space-y-3 sm:space-y-4" : "space-y-6"}
              >
                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="John Doe"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="Your Company"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      disabled={isSubmitting}
                      maxLength={15}
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                </div>

                {/* Conditional Project Details - Only for Service Pages */}
                {pageType === "service" && (
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Project Type
                      </label>
                      <select
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="">Select Type</option>
                        <option value="modernization">
                          Legacy Modernization
                        </option>
                        <option value="consulting">Consulting</option>
                        <option value="development">New Development</option>
                        <option value="migration">Cloud Migration</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Budget Range
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="">Select Budget</option>
                        <option value="10k-50k">$10K - $50K</option>
                        <option value="50k-100k">$50K - $100K</option>
                        <option value="100k-500k">$100K - $500K</option>
                        <option value="500k+">$500K+</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Timeline
                      </label>
                      <select
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        disabled={isSubmitting}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <option value="">Select Timeline</option>
                        <option value="asap">ASAP</option>
                        <option value="1-3months">1-3 Months</option>
                        <option value="3-6months">3-6 Months</option>
                        <option value="6+months">6+ Months</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Message */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {pageType === "career"
                      ? "Cover Letter / Message"
                      : "Message"}
                  </label>
                  <textarea
                    name="message"
                    rows={pageType === "contact" ? 4 : 5}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder={
                      pageType === "career"
                        ? "Tell us why you are interested in this position and what makes you a great fit..."
                        : pageType === "contact"
                        ? "Your message..."
                        : "Tell us about your project requirements, current challenges, and goals..."
                    }
                  />
                </div>

                {/* Submit Button */}
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full flex items-center justify-center px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg ${
                      isSubmitting
                        ? "opacity-50 cursor-not-allowed"
                        : "hover:from-red-700 hover:to-red-800"
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                        Submitting...
                      </>
                    ) : (
                      <>
                        {pageType === "career"
                          ? "Submit Application"
                          : "Send Message"}
                        <Send className="ml-2 w-6 h-6" />
                      </>
                    )}
                  </button>
                </div>

                <p className="text-sm text-gray-600 text-center">
                  By submitting this form, you agree to our privacy policy and
                  terms of service.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UnifiedContactForm;
