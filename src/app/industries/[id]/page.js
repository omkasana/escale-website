import { 
  Building2, 
  HeartPulse, 
  ShoppingCart, 
  GraduationCap, 
  Landmark,
  Plane,
  Truck,
  Factory,
  ArrowRight, Code,Cloud, 
  Code2, 
  Database, 
  Smartphone, 
  TrendingUp,
  Network,
  Bot,
  Lock,
  Server,
  Zap,
  HeadphonesIcon,
  Award, 
  Users, 
  Clock, 
  Globe, 
  Shield, 
  Lightbulb,
  Target
} from "lucide-react";

import TechnologyGrid from "@/components/DynamicPage/sections/TechnologyGrid";
import { legacyModernizationData } from "@/utils/dummy/legacyModernizationData";

const industries = [
  {
    icon: HeartPulse,
    title: "Healthcare",
    description: "HIPAA-compliant solutions for hospitals, clinics, and healthcare providers.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800"
  },
  {
    icon: Landmark,
    title: "Banking & Finance",
    description: "Secure, compliant fintech solutions for banking and financial services.",
    image: "https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=800"
  },
  {
    icon: ShoppingCart,
    title: "Retail & E-commerce",
    description: "Omnichannel commerce platforms and inventory management systems.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800"
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "E-learning platforms and educational technology solutions.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800"
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description: "IoT-enabled solutions for smart manufacturing and Industry 4.0.",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800"
  },
  {
    icon: Truck,
    title: "Logistics & Supply Chain",
    description: "Track and optimize your supply chain with real-time visibility.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800"
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
    description: "Booking systems and customer experience platforms for travel industry.",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800"
  },
  {
    icon: Building2,
    title: "Real Estate",
    description: "Property management and real estate technology solutions.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800"
  }
];

const services = [
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and migration services for AWS, Azure, and Google Cloud Platform.",
    features: ["Cloud Migration", "Infrastructure Management", "Cost Optimization"],
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    icon: Code2,
    title: "Custom Software Development",
    description: "Tailored software solutions built with modern technologies to meet your unique business needs.",
    features: ["Web Applications", "Mobile Apps", "Enterprise Software"],
    gradient: "from-purple-500 to-pink-500"
  },
  {
    icon: Shield,
    title: "Cybersecurity",
    description: "Comprehensive security solutions to protect your digital assets from evolving threats.",
    features: ["Threat Detection", "Security Audits", "Compliance"],
    gradient: "from-red-500 to-orange-500"
  },
  {
    icon: Database,
    title: "Data & Analytics",
    description: "Transform your data into actionable insights with advanced analytics and BI solutions.",
    features: ["Big Data", "Business Intelligence", "Data Warehousing"],
    gradient: "from-green-500 to-emerald-500"
  },
  {
    icon: Bot,
    title: "AI & Machine Learning",
    description: "Leverage artificial intelligence to automate processes and gain competitive advantages.",
    features: ["Predictive Analytics", "NLP Solutions", "Computer Vision"],
    gradient: "from-violet-500 to-purple-500"
  },
  {
    icon: Network,
    title: "Network Infrastructure",
    description: "Design, implement, and manage robust network solutions for seamless connectivity.",
    features: ["Network Design", "SD-WAN", "Network Security"],
    gradient: "from-blue-500 to-indigo-500"
  },
  {
    icon: Server,
    title: "IT Infrastructure",
    description: "Build and maintain reliable infrastructure that supports your business operations.",
    features: ["Server Management", "Virtualization", "Disaster Recovery"],
    gradient: "from-slate-500 to-gray-600"
  },
  {
    icon: Smartphone,
    title: "Mobile Solutions",
    description: "Native and cross-platform mobile applications that deliver exceptional user experiences.",
    features: ["iOS Development", "Android Development", "React Native"],
    gradient: "from-teal-500 to-cyan-500"
  },
  {
    icon: Zap,
    title: "DevOps & Automation",
    description: "Streamline your development pipeline with modern DevOps practices and automation.",
    features: ["CI/CD Pipelines", "Container Orchestration", "Infrastructure as Code"],
    gradient: "from-yellow-500 to-orange-500"
  },
  {
    icon: Lock,
    title: "Compliance & Governance",
    description: "Ensure regulatory compliance and maintain governance across your IT landscape.",
    features: ["GDPR Compliance", "SOC 2", "Risk Management"],
    gradient: "from-indigo-500 to-blue-500"
  },
  {
    icon: TrendingUp,
    title: "Digital Transformation",
    description: "Guide your organization through comprehensive digital transformation initiatives.",
    features: ["Strategy Consulting", "Process Automation", "Change Management"],
    gradient: "from-pink-500 to-rose-500"
  },
  {
    icon: HeadphonesIcon,
    title: "IT Support & Maintenance",
    description: "24/7 technical support and proactive maintenance to keep your systems running smoothly.",
    features: ["Help Desk", "System Monitoring", "Preventive Maintenance"],
    gradient: "from-cyan-500 to-blue-500"
  }
];

const reasons = [
  {
    icon: Award,
    title: "15+ Years Experience",
    description: "Over a decade of delivering excellence in IT solutions across diverse industries and technologies.",
    stat: "500+ Projects"
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "200+ certified professionals with deep expertise in cutting-edge technologies and best practices.",
    stat: "200+ Experts"
  },
  {
    icon: Clock,
    title: "Agile Delivery",
    description: "Fast, iterative development with continuous feedback and rapid time-to-market for your solutions.",
    stat: "2-4 Week Sprints"
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Serving clients across 30+ countries with 24/7 support and localized expertise.",
    stat: "30+ Countries"
  },
  {
    icon: Shield,
    title: "Security First",
    description: "ISO 27001 certified with enterprise-grade security and compliance built into every solution.",
    stat: "Zero Breaches"
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 Support",
    description: "Round-the-clock technical support ensuring your systems run smoothly at all times.",
    stat: "99.9% Uptime"
  },
  {
    icon: Lightbulb,
    title: "Innovation Driven",
    description: "Stay ahead with our R&D team constantly exploring emerging technologies and trends.",
    stat: "50+ Patents"
  },
  {
    icon: Target,
    title: "Results Focused",
    description: "We measure success by your business outcomes, not just deliverables and timelines.",
    stat: "98% Satisfaction"
  }
];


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
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full mb-8 backdrop-blur-sm">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
          <span className="text-blue-300 text-sm">Transforming Businesses Through Technology</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl mb-6 text-white">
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

    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-4">
            Our Expertise
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Comprehensive IT Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            End-to-end technology solutions designed to accelerate your business growth 
            and keep you ahead of the competition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group relative bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-transparent overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${service.gradient} mb-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  
                  <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-600 mb-6">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-slate-500">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`}></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <button className="mt-6 text-blue-600 group-hover:text-blue-700 flex items-center gap-2 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                    Learn More
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    <TechnologyGrid data={data.technologies} title="Technologies We Use" />

    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-100 rounded-full filter blur-3xl opacity-30"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-purple-100 rounded-full filter blur-3xl opacity-30"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-600 rounded-full mb-4">
            Why Choose Us
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Your Trusted Technology Partner
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            We combine technical excellence, industry expertise, and a client-first 
            approach to deliver solutions that drive real business value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="group relative"
              >
                <div className="h-full p-8 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-blue-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                      {reason.stat}
                    </div>
                  </div>
                  
                  <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors">
                    {reason.title}
                  </h3>
                  
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-purple-100 text-purple-600 rounded-full mb-4">
            Industries We Serve
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Specialized Industry Solutions
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Deep domain expertise across multiple industries, delivering solutions 
            that understand your unique challenges and regulatory requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl bg-slate-50 hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  {/* <ImageWithFallback
                    src={industry.image}
                    alt={industry.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  /> */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent"></div>
                  
                  <div className="absolute top-4 left-4 p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl mb-2 group-hover:text-blue-600 transition-colors">
                    {industry.title}
                  </h3>
                  <p className="text-slate-600 text-sm">
                    {industry.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-6">
            Don't see your industry? We work with businesses across all sectors.
          </p>
          <button className="px-8 py-4 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-all">
            Contact Our Team
          </button>
        </div>
      </div>
    </section>
    </>
  );
}

export default Industries;