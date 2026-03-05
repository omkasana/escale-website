"use client";

import { useState, useEffect } from "react";
import ContactForm from "@/components/new/UIComponent/ContactForm";
import Banner from "@/components/UIComponent/Banner";
import { contactBanner } from "@/utils/dummy/banner/contactUsBanner";
import {
  ShieldCheck,
  Clock,
  BadgeCheck,
  Lock,
  Globe,
  Users,
  Layers,
} from "lucide-react";
import CalendlyButton from "@/components/CalendlyButton";
import { InlineWidget } from "react-calendly";

export default function ContactPage() {
  const [readiness, setReadiness] = useState(75);

  useEffect(() => {
    setReadiness(Math.floor(Math.random() * 15) + 80);
  }, []);

  return (
    <div className="min-h-screen">

      {/* ================= HERO (DARK) ================= */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <Banner banners={contactBanner} bottomTab={false} height="half"  align="center"/>

        <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-sm"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-8 !text-white">
              Structured IT Delivery.
              <br />
              <span className="text-cyan-500">
                Predictable Outcomes.
              </span>
            </h1>

            <p className="text-lg text-gray-300 mb-10">
              We partner with Indian enterprises and funded startups to design,
              build and scale secure technology systems with clarity and long-term stability.
            </p>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 w-fit">
              <div className="text-4xl font-bold text-cyan-400">
                {readiness}%
              </div>
              <p className="text-sm text-gray-300 mt-2">
                Enterprise Readiness Index
              </p>
            </div>
          </div>

          <div>
            <ContactForm
              pageTitle="contact"
              pageType="contact"
              theme="dark"
            />
          </div>

        </div>
      </section>

      {/* ================= INDIA PRESENCE (LIGHT) ================= */}
      <section className="py-24 bg-white text-slate-900">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Serving Businesses Across India
          </h2>
          <p className="text-lg text-slate-600 mb-12">
            From funded startups in Bangalore to enterprise operations in Delhi NCR,
            we enable scalable digital infrastructure.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <CityCard city="Delhi NCR" desc="Enterprise transformation & cloud modernization." />
            <CityCard city="Bangalore" desc="SaaS platforms & AI engineering." />
            <CityCard city="Mumbai" desc="FinTech, compliance & data systems." />
          </div>
        </div>
      </section>

      {/* ================= WHY ENTERPRISES (DARK) ================= */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-16 !text-white">
            Why Indian Enterprises Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <TrustCard icon={<ShieldCheck />} title="Architecture First" desc="Scalable systems before code execution." />
            <TrustCard icon={<Users />} title="Dedicated Teams" desc="Aligned engineering teams with accountability." />
            <TrustCard icon={<Layers />} title="Long-Term Stability" desc="Designed for 5–10 year growth cycles." />
          </div>
        </div>
      </section>

      {/* ================= ENGAGEMENT MODELS (LIGHT) ================= */}
      <section className="py-24 bg-slate-100 text-slate-900">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-16">
            Flexible Engagement Models
          </h2>

          <div className="grid md:grid-cols-3 gap-10 text-left">
            <EngagementCard
              title="Fixed Scope Projects"
              description="Defined milestones with predictable budgets."
            />
            <EngagementCard
              title="Dedicated Engineering Teams"
              description="Long-term engineering aligned to your roadmap."
            />
            <EngagementCard
              title="CTO & Architecture Advisory"
              description="Strategic technology leadership for growth companies."
            />
          </div>
        </div>
      </section>

      {/* ================= PROCESS CLARITY (DARK) ================= */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold mb-16 !text-white">
            Structured Delivery Process
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            <ProcessStep step="01" title="Discovery" />
            <ProcessStep step="02" title="Architecture Design" />
            <ProcessStep step="03" title="Execution & QA" />
            <ProcessStep step="04" title="Scale & Optimize" />
          </div>
        </div>
      </section>

      {/* ================= COMPLIANCE STRIP (LIGHT) ================= */}
      <section className="py-20 bg-white text-slate-900 text-center border-t border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-8">
          <Compliance icon={<Lock />} text="Data Privacy Compliant" />
          <Compliance icon={<BadgeCheck />} text="300+ Projects Delivered" />
          <Compliance icon={<Clock />} text="24 Hour Structured Response" />
          <Compliance icon={<Globe />} text="Multi-Region Deployment Ready" />
        </div>
      </section>
      

      {/* ================= FINAL CTA (DARK) ================= */}
      <section className="py-24 bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Discuss Your IT Roadmap?
          </h2>
          <p className="text-lg mb-10">
            Book a structured consultation and receive a clarity-first execution plan.
          </p>

          
          <CalendlyButton/>

        </div>
        {/* <InlineWidget url="https://calendly.com/saransh24/30min" /> */}
      </section>
    </div>
  );
}

/* ================= COMPONENTS ================= */

function CityCard({ city, desc }: any) {
  return (
    <div className="p-8 bg-slate-50 rounded-2xl">
      <h3 className="font-semibold text-xl mb-2">{city}</h3>
      <p className="text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function TrustCard({ icon, title, desc }: any) {
  return (
    <div>
      <div className="text-cyan-400 mb-4 flex justify-center">{icon}</div>
      <h3 className="text-xl font-semibold mb-3 !text-white">{title}</h3>
      <p className="text-gray-300 text-sm">{desc}</p>
    </div>
  );
}

function EngagementCard({ title, description }: any) {
  return (
    <div className="p-8 bg-white rounded-2xl shadow-md">
      <h3 className="font-semibold text-xl mb-4">{title}</h3>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}

function ProcessStep({ step, title }: any) {
  return (
    <div className="p-6 border border-white/10 rounded-2xl">
      <div className="text-cyan-400 font-bold mb-3 !text-white">{step}</div>
      <h3 className="font-semibold !text-white/80">{title}</h3>
    </div>
  );
}

function Compliance({ icon, text }: any) {
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="text-cyan-500">{icon}</div>
      <span className="text-sm">{text}</span>
    </div>
  );
}