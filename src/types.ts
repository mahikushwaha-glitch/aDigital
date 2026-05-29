export interface Service {
  id: string;
  title: string;
  description: string;
  tags: string[];
  iconName: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  imageTheme: string; // Tailwind gradient starting and ending styles
  tags: string[];
  features: string[];
  metrics: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  avatarSeed: string;
}

export interface PricingPlan {
  name: string;
  priceMonthly: number;
  priceAnnually: number;
  description: string;
  popular: boolean;
  features: string[];
  cta: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
