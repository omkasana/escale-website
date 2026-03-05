

import TechnologyGrid from "@/components/DynamicPage/sections/TechnologyGrid";
import { industries, reasons, services } from "@/utils/dummy/industries/industry";
import { legacyModernizationData } from "@/utils/dummy/legacyModernizationData";
import { ArrowRight, Cloud, Code, Shield } from "lucide-react";




export function Industries() {
  const data = legacyModernizationData
  return (
    <>

      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900">
        {/* Animated background grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,#000_70%,transparent_100%)]"></div>

        {/* Floating orbs */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="relative z-10  px-4 sm:px-6 lg:px-8 py-20 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-8 backdrop-blur-sm">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-blue-300 text-sm">Transforming Businesses Through Technology</span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 !text-white">
            Enterprise IT Solutions
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Built for Scale
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12">
            Delivering cutting-edge technology solutions that drive innovation,
            enhance security, and accelerate digital transformation for businesses worldwide.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-500/50">
              Get Started
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/10 text-white border border-white/20 rounded-lg hover:bg-white/20 backdrop-blur-sm transition-all">
              View Our Services
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-blue-500/20 rounded-lg">
                  <Code className="w-8 h-8 text-blue-400" />
                </div>
              </div>
              <div className="text-3xl mb-2 text-white">500+</div>
              <div className="text-slate-400">Projects Delivered</div>
            </div>

            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-purple-500/20 rounded-lg">
                  <Cloud className="w-8 h-8 text-purple-400" />
                </div>
              </div>
              <div className="text-3xl mb-2 text-white">99.9%</div>
              <div className="text-slate-400">Uptime Guarantee</div>
            </div>

            <div className="p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl">
              <div className="flex items-center justify-center mb-4">
                <div className="p-3 bg-pink-500/20 rounded-lg">
                  <Shield className="w-8 h-8 text-pink-400" />
                </div>
              </div>
              <div className="text-3xl mb-2 text-white">ISO 27001</div>
              <div className="text-slate-400">Certified Security</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-secondary-50 relative overflow-hidden">

        {/* Subtle Brand Glow */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-40"></div>

        <div className="relative px-4 sm:px-6 lg:px-8">

          {/* ================= HEADER ================= */}
          <div className="text-center mb-16">

            <div className="inline-block px-5 py-2 bg-primary-50 text-primary-700 border border-primary-200 rounded-full mb-6 text-sm font-semibold">
              Our Expertise
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-secondary-900 mb-6">
              Comprehensive IT Services
            </h2>

            <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
              End-to-end technology solutions designed to accelerate your business growth
              and keep you ahead of the competition.
            </p>
          </div>

          {/* ================= CARDS GRID ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className="group relative bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-secondary-200 hover:border-transparent overflow-hidden"
                >
                  {/* Keep your gradient overlay EXACTLY as-is */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
                  ></div>

                  <div className="relative z-10">

                    {/* Icon (untouched gradient) */}
                    <div
                      className={`inline-flex p-3 rounded-2xl bg-gradient-to-br ${service.gradient} mb-6`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <h3 className="text-xl font-semibold text-secondary-900 mb-3 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>

                    <p className="text-secondary-600 mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-center gap-2 text-sm text-secondary-500"
                        >
                          <div
                            className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`}
                          ></div>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <button className="mt-6 text-primary-600 hover:text-primary-700 flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all">
                      Learn More
                      <span className="group-hover:translate-x-1 transition-transform">
                        →
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      <TechnologyGrid data={data.technologies} title="Technologies We Use"  theme="dark"/>

      <section className="py-12 bg-bg-secondary relative overflow-hidden">

  {/* Soft Brand Glow */}
  <div className="absolute top-20 right-0 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40"></div>
  <div className="absolute bottom-20 left-0 w-96 h-96 bg-accent-100 rounded-full blur-3xl opacity-40"></div>

  <div className="relative z-10 px-4 sm:px-6 lg:px-8">

    {/* ================= HEADER ================= */}
    <div className="text-center mb-16">

      <div className="inline-block px-5 py-2 bg-primary-50 text-primary-700 border border-primary-200 rounded-full mb-6 text-sm font-semibold">
        Why Choose Us
      </div>

      <h2 className="text-3xl md:text-5xl font-bold text-secondary-900 mb-6">
        Your Trusted Technology Partner
      </h2>

      <p className="text-lg md:text-xl text-secondary-600 max-w-3xl mx-auto leading-relaxed">
        We combine technical excellence, industry expertise, and a client-first
        approach to deliver solutions that drive real business value.
      </p>
    </div>

    {/* ================= GRID ================= */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

      {reasons.map((reason, index) => {
        const Icon = reason.icon;

        return (
          <div key={index} className="group relative">

            <div className="h-full p-8 bg-white rounded-3xl shadow-sm border border-secondary-200 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">

              {/* Icon + Stat */}
              <div className="flex items-center justify-between mb-6">

                <div className="p-3 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <div className="text-xs font-semibold text-primary-700 bg-primary-50 px-3 py-1 rounded-full">
                  {reason.stat}
                </div>
              </div>

              <h3 className="text-xl font-semibold text-secondary-900 mb-3 group-hover:text-primary-600 transition-colors">
                {reason.title}
              </h3>

              <p className="text-secondary-600 text-sm leading-relaxed">
                {reason.description}
              </p>

            </div>
          </div>
        );
      })}
    </div>

  </div>
</section>

      <section className="relative py-12 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white overflow-hidden">

  {/* Soft Brand Glow */}
  <div className="absolute -top-40 -left-40 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl"></div>
  <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"></div>

  <div className="relative mx-auto px-4 sm:px-6 lg:px-8">

    {/* ================= HEADER ================= */}
    <div className="text-center mb-16">

      <div className="inline-block px-5 py-2 bg-white/10 border border-white/20 rounded-full mb-6 text-sm font-semibold backdrop-blur-xl">
        Industries We Serve
      </div>

      <h2 className="text-3xl md:text-5xl font-bold mb-6 !text-white">
        Specialized Industry Solutions
      </h2>

      <p className="text-lg md:text-xl text-white/70 max-w-3xl mx-auto leading-relaxed">
        Deep domain expertise across multiple industries, delivering solutions
        that understand your unique challenges and regulatory requirements.
      </p>
    </div>

    {/* ================= GRID ================= */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

      {industries.map((industry, index) => {
        const Icon = industry.icon;

        return (
          <div
            key={index}
            className="group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-accent-400/40 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
          >

            {/* Image Container */}
            <div className="relative h-52 overflow-hidden">

              {/* Image Placeholder (keep yours if using Image component) */}
              {/* <Image src={industry.image} ... /> */}

              <div className="absolute inset-0 bg-gradient-to-t from-primary-900 via-primary-900/60 to-transparent"></div>

              {/* Icon */}
              <div className="absolute top-4 left-4 p-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
                <Icon className="w-6 h-6 text-accent-400" />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold mb-2 group-hover:text-accent-400 transition-colors !text-white">
                {industry.title}
              </h3>

              <p className="text-white/70 text-sm leading-relaxed">
                {industry.description}
              </p>
            </div>

          </div>
        );
      })}
    </div>

    {/* ================= CTA ================= */}
    <div className="mt-20 text-center">

      <p className="text-white/60 mb-6">
        Don't see your industry? We work with businesses across all sectors.
      </p>

      <button className="px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-2xl font-semibold transition-all shadow-[0_10px_30px_rgba(0,87,216,0.4)] hover:shadow-[0_15px_40px_rgba(0,87,216,0.6)]">
        Contact Our Team
      </button>

    </div>

  </div>
</section>
    </>
  );
}

export default Industries;