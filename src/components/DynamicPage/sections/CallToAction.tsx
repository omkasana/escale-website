import { CTAData } from "@/types/microCategory";
import Link from "next/link";
import { ArrowRight, Phone, MessageCircle, CheckCircle } from "lucide-react";

interface CallToActionProps {
  data: CTAData;
}

const CallToAction = ({ data }: CallToActionProps) => {
  return (
    <section className="relative py-12 bg-white overflow-hidden">

      {/* Subtle Background Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-40"></div>

      {/* Subtle Grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= HEADER ================= */}
        <div className="text-center mb-16">

          {/* Badge */}
          <div className="inline-flex items-center px-6 py-3 bg-primary-50 border border-primary-200 rounded-full text-primary-700 font-semibold text-sm mb-8">
            <CheckCircle className="w-5 h-5 mr-2" />
            Ready to Get Started?
          </div>

          {/* Title */}
          <h2 className="text-4xl md:text-6xl font-bold text-secondary-900 mb-8 leading-tight">
            {data.title}
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed mb-12">
            {data.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">

            <Link
              href={data.primaryCTA.link}
              className="group inline-flex items-center px-10 py-5 bg-primary-600 text-white font-semibold text-lg rounded-2xl hover:bg-primary-700 transition-all duration-300 shadow-[0_10px_30px_rgba(0,87,216,0.3)] hover:shadow-[0_15px_40px_rgba(0,87,216,0.4)]"
            >
              {data.primaryCTA.text}
              <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            {data.secondaryCTA && (
              <Link
                href={data.secondaryCTA.link}
                className="group inline-flex items-center px-10 py-5 border-2 border-primary-600 text-primary-700 font-semibold text-lg rounded-2xl hover:bg-primary-50 transition-all duration-300"
              >
                {data.secondaryCTA.text}
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>

        {/* ================= CONTACT OPTIONS ================= */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">

          {/* Call */}
          <div className="bg-secondary-50 border border-secondary-200 rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Phone className="w-7 h-7 text-primary-600" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-3">
              Call Us
            </h3>
            <p className="text-secondary-600 mb-4">
              Speak directly with our experts
            </p>
            <div className="text-primary-700 font-semibold">
              +1 (555) 123-4567
            </div>
          </div>

          {/* Chat */}
          <div className="bg-secondary-50 border border-secondary-200 rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-7 h-7 text-accent-600" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-3">
              Quick Chat
            </h3>
            <p className="text-secondary-600 mb-4">
              Get instant responses via chat
            </p>
            <div className="text-accent-600 font-semibold">
              Start Chat
            </div>
          </div>

          {/* Consultation */}
          <div className="bg-secondary-50 border border-secondary-200 rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300">
            <div className="w-16 h-16 bg-primary-200 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-7 h-7 text-primary-700" />
            </div>
            <h3 className="text-xl font-semibold text-secondary-900 mb-3">
              Free Consultation
            </h3>
            <p className="text-secondary-600 mb-4">
              Book a 30-minute strategy call
            </p>
            <div className="text-primary-700 font-semibold">
              Schedule Now
            </div>
          </div>
        </div>

        {/* ================= TRUST INDICATORS ================= */}
        <div className="text-center mt-20">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-12 text-secondary-600">
            <div className="flex items-center">
              <div className="text-3xl font-bold text-primary-700 mr-2">
                300+
              </div>
              <div className="text-sm">Projects Completed</div>
            </div>

            <div className="flex items-center">
              <div className="text-3xl font-bold text-primary-700 mr-2">
                99%
              </div>
              <div className="text-sm">Client Satisfaction</div>
            </div>

            <div className="flex items-center">
              <div className="text-3xl font-bold text-primary-700 mr-2">
                24/7
              </div>
              <div className="text-sm">Support Available</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CallToAction;