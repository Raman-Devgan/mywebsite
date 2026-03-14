"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { ServiceItem } from "@/types";

const SERVICES: ServiceItem[] = [
  {
    num: "01",
    title: "VIDEO EDITING",
    description:
      "Narrative-driven editing for documentaries, short films, brand content, and social media. Pacing that breathes, cuts that hit.",
    icon: "M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z",
  },
  {
    num: "02",
    title: "MOTION GRAPHICS",
    description:
      "Kinetic typography, animated logos, title sequences, and lower thirds crafted in After Effects with precision and style.",
    icon: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z",
  },
  {
    num: "03",
    title: "COLOR GRADING",
    description:
      "Cinematic color work in DaVinci Resolve. From log footage to a mood that matches your vision — documentary, noir, warm, cold.",
    icon: "M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9c0-.46-.04-.92-.1-1.36-.98 1.37-2.58 2.26-4.4 2.26-2.98 0-5.4-2.42-5.4-5.4 0-1.81.89-3.42 2.26-4.4-.44-.06-.9-.1-1.36-.1z",
  },
  {
    num: "04",
    title: "SOUND DESIGN",
    description:
      "Audio mixing, music selection, sound effect layering, and atmospheric builds that make your film sound as good as it looks.",
    icon: "M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z",
  },
];

function ServiceCard({ service, index }: { service: ServiceItem; index: number }) {
  return (
    <motion.div
      className="relative p-10 border border-[rgba(255,0,60,0.1)] bg-[rgba(5,5,5,0.8)] overflow-hidden group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: [0.23, 1, 0.32, 1] }}
      data-cursor-hover
    >
      {/* Hover fill */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(255,0,60,0.05)" }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      />

      {/* Hover border */}
      <motion.div
        className="absolute inset-0 pointer-events-none border border-transparent"
        whileHover={{ borderColor: "rgba(255,0,60,0.35)" }}
        transition={{ duration: 0.4 }}
      />

      {/* Number */}
      <div
        className="font-display text-[5rem] leading-none mb-6 relative z-10"
        style={{ color: "rgba(255,0,60,0.08)" }}
      >
        {service.num}
      </div>

      {/* Icon */}
      <div className="relative z-10 w-10 h-10 border border-[rgba(255,0,60,0.3)] flex items-center justify-center mb-6">
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-[#ff003c]">
          <path d={service.icon} />
        </svg>
      </div>

      {/* Title */}
      <h3 className="relative z-10 font-display text-[1.8rem] tracking-[0.05em] mb-4">
        {service.title}
      </h3>

      {/* Description */}
      <p className="relative z-10 text-[1.15rem] leading-relaxed text-[rgba(240,232,232,0.6)] font-light">
        {service.description}
      </p>

      {/* Arrow link */}
      <motion.div
        className="relative z-10 mt-8 font-mono text-[0.75rem] tracking-[0.2em] text-[#ff003c] uppercase flex items-center gap-3"
        initial={{ opacity: 0, x: -10 }}
        whileHover={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
      >
        Inquire
        <span className="block w-5 h-px bg-[#ff003c]" style={{ boxShadow: "0 0 4px #ff003c" }} />
      </motion.div>
    </motion.div>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative z-10 px-16 py-32"
      style={{
        background: "linear-gradient(180deg, transparent, rgba(255,0,60,0.03), transparent)",
      }}
    >
      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 border border-[rgba(255,0,60,0.1)]">
        {SERVICES.map((service, i) => (
          <ServiceCard key={service.num} service={service} index={i} />
        ))}
      </div>
    </section>
  );
}
