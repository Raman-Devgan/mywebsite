"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { SITE_DATA } from "@/lib/utils";

const INFO_ROWS = [
  { label: "Base", value: SITE_DATA.location },
  { label: "Available", value: SITE_DATA.availability },
  { label: "Response", value: SITE_DATA.responseTime },
];

import { Instagram, Twitter, Mail, Linkedin } from "lucide-react";
import { useState } from "react";

export function ContactSection() {
  const [showEmail, setShowEmail] = useState(false);

  const SOCIAL_LINKS = [
    { icon: Instagram, href: "https://www.instagram.com/ramandevgan21?igsh=cHJpcHNtbHFyYmdt", label: "Instagram" },
    { icon: Twitter, href: "https://x.com/Ramandevgan_ofc", label: "Twitter" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/raman-devgan-7451aa385/", label: "LinkedIn" },
    { icon: Mail, href: "#", label: "Gmail", isEmail: true },
  ];

  return (
    <section
      id="contact"
      className="relative z-10 flex flex-col items-center text-center px-8 md:px-16 py-32 max-w-4xl mx-auto"
    >
      <Reveal direction="up" className="flex flex-col items-center w-full">
        <SectionLabel>Get In Touch</SectionLabel>
        <h2
          className="font-display leading-[0.9] tracking-[0.02em] mb-6"
          style={{ fontSize: "clamp(3.5rem, 7vw, 6.5rem)" }}
        >
          LET&apos;S
          <br />
          CREATE
          <br />
          <span
            className="text-[#ff003c]"
            style={{ textShadow: "0 0 20px rgba(255,0,60,0.5), 0 0 60px rgba(255,0,60,0.2)" }}
          >
            TOGETHER
          </span>
        </h2>

        <p className="text-[1.3rem] leading-relaxed text-[rgba(240,232,232,0.85)] font-light mb-10 max-w-2xl">
          Let&apos;s build something great together. Reach out for any inquiries.
        </p>

        {/* Social Icons */}
        <div className="mt-12 flex flex-col items-center justify-center gap-6">
          <div className="flex gap-6">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  onClick={(e) => {
                    if (social.isEmail) {
                      e.preventDefault();
                      setShowEmail(!showEmail);
                    }
                  }}
                  target={social.isEmail ? "_self" : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="group relative flex items-center justify-center w-12 h-12 rounded-full border border-[rgba(255,0,60,0.2)] bg-black/40 backdrop-blur-sm transition-all duration-300 hover:border-[#ff003c] hover:bg-[#ff003c]/10"
                >
                  <Icon 
                    size={20} 
                    className="text-[rgba(240,232,232,0.6)] group-hover:text-[#ff003c] transition-colors duration-300"
                  />
                </a>
              );
            })}
          </div>

          {/* Email Popover / Text */}
          {showEmail && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-mono text-[0.85rem] tracking-[0.1em] text-[#ff003c] bg-[rgba(255,0,60,0.05)] border border-[rgba(255,0,60,0.2)] px-6 py-3"
            >
              devganramanofficial@gmail.com
            </motion.div>
          )}
        </div>
      </Reveal>
    </section>
  );
}
