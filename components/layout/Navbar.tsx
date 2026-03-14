"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const links = [
  { label: "Work", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-16 py-6 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(5,5,5,0.97)"
          : "linear-gradient(180deg, rgba(5,5,5,0.95) 0%, transparent 100%)",
        borderBottom: scrolled ? "1px solid rgba(255,0,60,0.1)" : "none",
        backdropFilter: scrolled ? "blur(12px)" : "blur(2px)",
      }}
    >
      {/* Logo */}
      <a href="#" className="relative group flex flex-col items-start">
        <span className="font-display text-[2rem] tracking-[0.15em] text-[#f0e8e8] leading-none">
          RAM<span className="text-[#ff003c]">AN</span>
        </span>
        <span className="font-mono text-[0.6rem] tracking-[0.15em] text-[rgba(240,232,232,0.6)] lowercase mt-1">
          the same tomorrow
        </span>
        <span
          className="absolute bottom-[-8px] left-0 h-[2px] w-full bg-[#ff003c] origin-left scale-x-0
                     group-hover:scale-x-100 transition-transform duration-500"
          style={{ boxShadow: "0 0 8px rgba(255,0,60,0.6)" }}
        />
      </a>

      {/* Links */}
      <ul className="hidden md:flex gap-12 list-none">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="font-mono text-[0.7rem] tracking-[0.2em] uppercase text-[rgba(240,232,232,0.4)]
                         hover:text-[#f0e8e8] transition-colors duration-300 group relative"
            >
              <span className="text-[#ff003c] mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                //
              </span>
              {link.label}
            </a>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button href="#contact" variant="primary" className="!py-3 !px-7 !text-[0.65rem]">
        Hire Me
      </Button>
    </motion.nav>
  );
}
