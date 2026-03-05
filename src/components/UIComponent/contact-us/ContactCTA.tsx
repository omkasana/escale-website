// src/components/contact/ContactCTA.tsx

import Link from "next/link";
import { ContactCTAProps } from "@/types/contact-us/contact";

const ContactCTA: React.FC<ContactCTAProps> = ({ data }) => {
  return (
    <section className="relative py-20 overflow-hidden">

      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-900 via-primary-800 to-primary-900" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_40%,#22d3ee_0%,transparent_50%)]" />

      <div className="relative max-w-4xl mx-auto px-6 text-center !text-white">

        <h2 className="text-3xl md:text-4xl font-semibold mb-6 leading-snug !text-white">
          Hire <span className="text-accent">{data.title}</span>{" "}
          {data.subtitle}
        </h2>

        <Link
          href={data.buttonLink}
          className="inline-flex items-center justify-center bg-accent text-black px-8 py-3 rounded-xl font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
        >
          {data.buttonText}
        </Link>

      </div>
    </section>
  );
};

export default ContactCTA;