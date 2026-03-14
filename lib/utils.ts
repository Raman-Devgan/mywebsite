import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_DATA = {
  name: "Ramsn",
  role: "Video Editor & Motion Graphics Artist",
  tagline: "Documentary Specialist",
  email: "hello@ramsn.in",
  location: "India",
  availability: "For Freelance & Remote Work",
  responseTime: "Within 24 Hours",
  stats: [
    { num: "70+", label: "Projects Done" },
    { num: "2+", label: "Years Exp" },
    { num: "5+", label: "Happy Clients" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "YouTube", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Behance", href: "#" },
  ],
} as const;
