// src/components/contact/ContactForm.tsx
"use client";

import React, { useState } from "react";
import { Mail, MessageCircle } from "lucide-react";
import IN from "country-flag-icons/react/3x2/IN";
import GB from "country-flag-icons/react/3x2/GB";
import { ContactFormData, FormErrors } from "@/types/contact-us/contact";
import { contactFormData } from "@/utils/dummy/contact-us/contactData";

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validation functions
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^[0-9]{10,11}$/;
    return phoneRegex.test(phone.replace(/\s/g, ""));
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    // Phone validation
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = "Please enter a valid 10-11 digit phone number";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const allowedKeys = [
      "Backspace",
      "Delete",
      "ArrowLeft",
      "ArrowRight",
      "Tab",
    ];
    if (!/^[0-9]$/.test(e.key) && !allowedKeys.includes(e.key)) {
      e.preventDefault();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log("Form submitted:", formData);
      alert("Thank you! Your message has been sent successfully.");

      // Reset form
      setFormData({
        name: "",
        companyName: "",
        email: "",
        phone: "",
        message: "",
      });
      setErrors({});
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Render contact card icon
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

  return (
    <section className="w-full">
      {/* Wrapper div with scale-y-90 to reduce height by 10% */}
      <div className="w-full  scale-y-90 origin-top px-4 sm:px-6 md:px-2 lg:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
          {/* Left Side - Contact Info - Order 2 on mobile, Order 1 on desktop */}
          <div className="w-full order-2 lg:order-1 lg:pt-20">
            <h2 className="text-xl sm:text-2xl md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">
              {contactFormData.heading}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              {contactFormData.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5">
              {contactFormData.contactCards.map((card) => (
                <a
                  key={card.id}
                  href={card.link}
                  target={card.type === "whatsapp" ? "_blank" : undefined}
                  rel={
                    card.type === "whatsapp" ? "noopener noreferrer" : undefined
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
          </div>

          {/* Right Side (Form) - Order 1 on mobile, Order 2 on desktop */}
          <div className="bg-white shadow-lg rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 lg:p-8 w-full order-1 lg:order-2">
            <h3 className="text-lg sm:text-xl md:text-xl font-semibold mb-4 sm:mb-5">
              {contactFormData.formHeading}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              {/* Name */}
              <div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={contactFormData.formPlaceholders.name}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 border ${
                    errors.name ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base transition`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.name}
                  </p>
                )}
              </div>

              {/* Company Name */}
              <div>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder={contactFormData.formPlaceholders.companyName}
                  className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base transition"
                />
              </div>

              {/* Email */}
              <div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder={contactFormData.formPlaceholders.email}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 border ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base transition`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onKeyDown={handlePhoneKeyDown}
                  maxLength={11}
                  placeholder={contactFormData.formPlaceholders.phone}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 border ${
                    errors.phone ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base transition`}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.phone}
                  </p>
                )}
              </div>

              {/* Message */}
              <div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={contactFormData.formPlaceholders.message}
                  className={`w-full px-3 sm:px-4 py-2 sm:py-2.5 border ${
                    errors.message ? "border-red-500" : "border-gray-300"
                  } rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm sm:text-base transition`}
                  rows={4}
                ></textarea>
                {errors.message && (
                  <p className="mt-1 text-xs sm:text-sm text-red-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer bg-red-500 hover:bg-red-600 text-white font-medium py-2 sm:py-2.5 px-4 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base shadow-md"
              >
                {isSubmitting
                  ? contactFormData.submitButton.submitting
                  : contactFormData.submitButton.default}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
