"use client";

import { Award, Users, Globe, TrendingUp } from "lucide-react";

interface StatsProps {
  data: any;
}
const Overview = ({ data }: StatsProps) => {
  return (
    <section className="py-20 bg-bg-secondary relative">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {data?.stats?.map((stat: any, index: number) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 shadow-md border border-primary-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center mb-6 group-hover:bg-accent-50 transition">
                <div className="text-primary-600 font-bold text-xl">
                  {stat?.icon || "★"}
                </div>
              </div>

              <div className="text-3xl lg:text-4xl font-bold text-primary-900 mb-2">
                {stat?.title}
              </div>

              <p className="text-text-secondary font-medium">
                {stat?.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );

};

export default Overview;