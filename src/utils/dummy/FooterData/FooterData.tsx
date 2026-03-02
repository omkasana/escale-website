import { FooterData } from "@/types/Footer";

export const footerData: FooterData = {
  sections: [
    {
      id: "services",
      title: "Services",
      links: [
        { id: "frontend", title: "Front-end Development", url: "/services/frontend-development" },
        { id: "web-app", title: "Web Application Development", url: "/services/web-application-development" },
        { id: "mvp", title: "MVP Development", url: "/services/mvp-development" },
        { id: "modernization", title: "Application Modernization", url: "/services/application-modernization" },
        { id: "ux-ui", title: "UX/UI Design & Development", url: "/services/ux-ui-design" },
        { id: "webix", title: "Webix Customization", url: "/services/webix-customization" },
        { id: "dhtmlx", title: "DHTMLX Customization", url: "/services/dhtmlx-customization" },
        { id: "dedicated-team", title: "Dedicated Development Team", url: "/services/dedicated-development-team" },
        { id: "startup-dev", title: "Software Development for Startups", url: "/services/startup-development" },
        { id: "devops", title: "DevOps Services", url: "/services/devops" }
      ]
    },
    {
      id: "industries",
      title: "Industries",
      links: [
        { id: "enterprise", title: "Enterprise", url: "/industries/enterprise" },
        { id: "logistics", title: "Logistics & Transportation", url: "/industries/logistics" },
        { id: "construction", title: "Construction", url: "/industries/construction" },
        { id: "edtech", title: "Education & EdTech", url: "/industries/education" },
        { id: "energy", title: "Energy & Utilities", url: "/industries/energy-utilities" },
        { id: "manufacturing", title: "Manufacturing", url: "/industries/manufacturing" },
        { id: "healthcare", title: "Healthcare", url: "/industries/healthcare" },
        { id: "real-estate", title: "Real Estate & PropTech", url: "/industries/real-estate" }
      ]
    },
    {
      id: "popular-solutions",
      title: "Popular Solutions",
      links: [
        { id: "erp", title: "ERP Systems", url: "/solutions/erp" },
        { id: "crm", title: "CRM Systems", url: "/solutions/crm" },
        { id: "project-mgmt", title: "Project Management Systems", url: "/solutions/project-management" },
        { id: "booking", title: "Booking & Scheduling Systems", url: "/solutions/booking-scheduling" },
        { id: "data-viz", title: "Data Visualization Dashboards", url: "/solutions/data-visualization" },
        { id: "gps-tracking", title: "GPS Tracking Software", url: "/solutions/gps-tracking" },
        { id: "elearning", title: "eLearning Systems", url: "/solutions/elearning" },
        { id: "hrm", title: "HRM / HRIS", url: "/solutions/hrm-hris" },
        { id: "wms", title: "WMS / WIMS", url: "/solutions/wms-wims" }
      ]
    },
    {
      id: "about-us",
      title: "About Us",
      links: [
        {id:"about-us", title: "About Us", url: "/about-us" },
        { id: "contact", title: "Contact Us", url: "/contact" },
        { id: "privacy-policy", title: "Privacy Policy", url: "/privacy-policy" },
        {id:"careers", title: "Careers", url: "/careers"},
        { id: "blog", title: "Blog", url: "/blog" },
        { id: "faq", title: "FAQ", url: "/faq" },
        
        
      ]
    }
  ],

  socialMedia: [
    {
      id: "facebook",
      name: "Facebook",
      url: "https://www.facebook.com/escalesolutions",
      icon: "facebook"
    },
    {
      id: "twitter",
      name: "Twitter (X)",
      url: "https://twitter.com/escalesolutions",
      icon: "twitter"
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/escalesolutions",
      icon: "linkedin"
    },
    {
      id: "instagram",
      name: "Instagram",
      url: "https://www.instagram.com/escalesolutions",
      icon: "instagram"
    },
    {
      id: "youtube",
      name: "YouTube",
      url: "https://www.youtube.com/@escalesolutions",
      icon: "youtube"
    }
  ],

  freeConsultationText: "Get Free Consultation",
  freeConsultationUrl: "/contact",

  contactEmail: "contact@escalesolutions.com",

  rating: {
    company: "Escale Innovative Solutions",
    score: 5,
    reviewsCount: 75,
    reviewsUrl: "/reviews"
  },

  copyright:
    "© 2025 Escale Innovative Solutions. All rights reserved.",

  privacyPolicyUrl: "/privacy-policy",
  websiteUrl: "https://www.escalesolutions.com"
};