"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
  type?: "button" | "submit";
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: ButtonProps) {
  const base =
    "font-mono text-[0.7rem] tracking-[0.2em] uppercase inline-block transition-all duration-300";

  const variants = {
    primary: cn(
      base,
      "bg-[#ff003c] text-[#050505] px-10 py-4 clip-btn-primary",
      "hover:shadow-neon-red hover:-translate-y-0.5"
    ),
    outline: cn(
      base,
      "text-[#ff003c] border border-[#ff003c] px-10 py-4 clip-btn-outline bg-transparent",
      "hover:bg-[rgba(255,0,60,0.08)] hover:shadow-neon-red-sm hover:-translate-y-0.5"
    ),
  };

  const style = variants[variant];

  if (href) {
    return (
      <motion.a
        href={href}
        className={cn(style, className)}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={cn(style, className)}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
