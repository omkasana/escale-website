// src/types/contact.ts

export interface ContactInfo {
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    zip: string;
    country: string;
    full: string;
  };
  phone: {
    primary: string;
    display: string;
  };
  email: {
    primary: string;
  };
  map: {
    embedUrl: string;
    latitude: number;
    longitude: number;
  };
}

export interface ContactFormData {
  name: string;
  companyName: string;
  email: string;
  phone: string;
  message: string;
}

export interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

export interface CTASection {
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
}


export interface ContactHeaderProps {
  title: string;
  subtitle: string;
}

export interface ContactInfoProps {
  data: ContactInfo;
}




export interface ContactMapProps {
  embedUrl: string;
}

export interface ContactCTAProps {
  data: CTASection;
}

