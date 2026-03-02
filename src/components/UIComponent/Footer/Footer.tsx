"use client";

import Image from "next/image";
import Link from "next/link";
import { footerData } from "@/utils/dummy/FooterData/FooterData";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
  FaPinterestP
} from "react-icons/fa";

const Footer = () => {
  const {
    sections,
    socialMedia,
    freeConsultationText,
    freeConsultationUrl,
    contactEmail,
    rating,
    privacyPolicyUrl,
  } = footerData;

  const currentYear = new Date().getFullYear();

  const getSocialIcon = (icon: string) => {
    const common = "w-5 h-5";

    switch (icon) {
      case "facebook":
        return <FaFacebookF className={common} />;
      case "twitter":
        return <FaTwitter className={common} />;
      case "linkedin":
        return <FaLinkedinIn className={common} />;
      case "instagram":
        return <FaInstagram className={common} />;
      case "youtube":
        return <FaYoutube className={common} />;
      case "pinterest":
        return <FaPinterestP className={common} />;
      default:
        return null;
    }
  };

  return (
    <footer className="bg-[#072a5e] text-gray-300">

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-4 space-y-6">

            <Link href="/">
              <Image
                src="/images/escale-logo.webp"
                alt="Escale Solutions"
                width={170}
                height={40}
                priority
                className="invert brightness-0"
              />
            </Link>

            <p className="text-sm text-gray-400 leading-relaxed mt-4">
              We build scalable, intelligent, and future-ready digital solutions
              that empower businesses across industries.
            </p>

            <a
              href={`mailto:${contactEmail}`}
              className="text-sm text-gray-400 hover:text-white transition block"
            >
              📧 {contactEmail}
            </a>

            {/* CTA */}
            <Link
              href={freeConsultationUrl}
              className="inline-block px-6 py-3 bg-accent text-white text-sm font-semibold rounded-lg hover:opacity-90 transition"
            >
              {freeConsultationText}
            </Link>

            {/* Social */}
            <div className="flex items-center gap-5 pt-3 ">
              {socialMedia.map((social) => (
                <Link
                  key={social.id}
                  href={social.url}
                  aria-label={social.name}
                  target="_blank"
                  className="p-2 rounded-full bg-white/5 hover:bg-accent text-gray-400 hover:text-white transition-all duration-300"
                >
                  {getSocialIcon(social.icon)}
                </Link>
              ))}
            </div>

          </div>

          {/* RIGHT SECTIONS */}
          {sections.map((section) => (
            <div key={section.id} className="lg:col-span-2 ">
              <h3 className="!text-white font-semibold text-base mb-4">
                {section.title}
              </h3>

              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.url}
                      className="text-sm text-gray-400 hover:text-white transition"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

        </div>

        {/* Bottom */}
        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-gray-400">
          <p>
            © {currentYear} Escale Innovative Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;