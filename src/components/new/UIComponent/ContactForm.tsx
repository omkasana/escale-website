"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { postRequest } from "@/utils/ApiFunction/ApiGenericFunction";
import { CONTACT } from "@/utils/constant/route";
import ContactSuccess from "./ContactSucces";

interface ContactFormProps {
  pageType: "career" | "service" | "contact";
  pageTitle: string;
  theme?: "light" | "dark";
}

const ContactForm = ({
  pageType,
  pageTitle,
  theme = "light",
}: ContactFormProps) => {
  const isDark = theme === "dark";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phoneNumber: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
      const payload = {
        name: formData.name,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        companyName: formData.company,
        message: formData.message,
        leadSource:
          pageType === "career"
            ? "Career Page"
            : pageType === "contact"
            ? "Contact Page"
            : `Service Page - ${pageTitle}`,
      };

      const response = await postRequest(CONTACT, payload);

      if (response.status === "success") {
        setIsSuccess(true);
        setFormData({
          name: "",
          email: "",
          company: "",
          phoneNumber: "",
          message: "",
        });
      } else {
        setErrorMessage(response.message || "Something went wrong.");
      }
    } catch (error: any) {
      setErrorMessage(error.message || "Submission failed.");
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ================= SUCCESS SCREEN ================= */

  if (isSuccess) {
    return (
      <ContactSuccess
        message="Your inquiry has been submitted successfully. Our team will contact you soon."
      />
    );
  }

  /* ================= THEME CLASSES ================= */

  const wrapperClass = isDark
    ? `bg-white/5 backdrop-blur-2xl
              border border-white/10
              rounded-3xl p-8
              shadow-[0_20px_60px_rgba(0,0,0,0.4)]`
    : `
      bg-white border border-gray-200
      rounded-3xl p-8 shadow-xl
    `;

  const inputClass = isDark
    ? `
      w-full px-4 py-3 rounded-xl
      bg-white/10 border border-white/20
      text-white placeholder-white/60
      focus:outline-none focus:ring-2 focus:ring-accent
      transition
    `
    : `
      w-full px-4 py-3 rounded-xl
      bg-gray-50 border border-gray-200
      text-gray-900 placeholder-gray-500
      focus:outline-none focus:ring-2 focus:ring-accent
      transition
    `;

  const headingClass = isDark ? "text-white" : "text-gray-900";

  const buttonClass = isDark
    ? `
      w-full flex items-center justify-center
      px-8 py-4 rounded-xl font-semibold text-lg
      bg-primary-600 text-white
      hover:bg-primary-700
      shadow-[0_10px_30px_rgba(0,87,216,0.4)]
      transition
    `
    : `
      w-full flex items-center justify-center
      px-8 py-4 rounded-xl font-semibold text-lg
      bg-primary-800 text-white
      hover:bg-primary-900
      transition
    `;

  return (
    <div className={wrapperClass}>
      <h3 className={`text-2xl font-semibold mb-6 !${headingClass}`}>
        Send us a Message
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">

        {errorMessage && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
            <p className="text-red-700 text-sm">{errorMessage}</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name *"
            className={inputClass}
          />

          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address *"
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="company"
            value={formData.company}
            onChange={handleChange}
            placeholder="Company Name"
            className={inputClass}
          />

          <input
            type="tel"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            placeholder="Phone Number"
            className={inputClass}
          />
        </div>

        <textarea
          name="message"
          rows={4}
          value={formData.message}
          onChange={handleChange}
          placeholder="Your Message..."
          className={inputClass}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className={buttonClass}
        >
          {isSubmitting ? "Submitting..." : "Send Message"}
          {!isSubmitting && <Send className="ml-2 w-5 h-5" />}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;