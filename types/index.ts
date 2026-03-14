export interface WorkItem {
  id: number;
  title: string;
  category: string;
  year: string;
  description: string;
  colSpan: string;
  aspectRatio: string;
  gradient: string;
  featured?: boolean;
  href?: string;
}

export interface ServiceItem {
  num: string;
  title: string;
  description: string;
  icon: string;
}

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export interface Testimonial {
  initials: string;
  name: string;
  role: string;
  quote: string;
}

export interface SkillItem {
  name: string;
  level: number; // 0–1
}

export interface NavLink {
  label: string;
  href: string;
}
