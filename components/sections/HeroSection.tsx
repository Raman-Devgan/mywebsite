"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { SITE_DATA } from "@/lib/utils";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.23, 1, 0.32, 1] },
});

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center px-16 overflow-hidden"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,0,60,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,0,60,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />



      {/* Profile Image with Dissolve Effect */}
      <motion.div
        {...fadeUp(0.3)}
        className="absolute top-0 right-0 w-[50vw] h-screen pointer-events-none z-0 hidden lg:block opacity-60 mix-blend-luminosity"
      >
        <div 
          className="relative w-full h-full"
          style={{
            maskImage: "linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)",
            WebkitMaskImage: "linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)"
          }}
        >
          <img
            src="/profile.jpeg"
            alt="Raman"
            className="w-full h-full object-cover object-[center_30%]"
          />
          {/* Gradient overlays to merge smoothly with the dark background */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/20 to-transparent" />
        </div>
      </motion.div>

      {/* Main title */}
      <motion.h1
        {...fadeUp(0.5)}
        className="font-display leading-[0.9] tracking-[0.02em]"
        style={{ fontSize: "clamp(5rem, 12vw, 11rem)" }}
      >
        {/* Glitch line */}
        <span
          className="glitch block text-[#ff003c]"
          data-text="MOTION"
          style={{ textShadow: "0 0 20px rgba(255,0,60,0.5), 0 0 60px rgba(255,0,60,0.2)" }}
        >
          MOTION
        </span>

        {/* Red line */}
        <span
          className="glitch block text-[#ff003c]"
          data-text="CRAFTED"
          style={{ textShadow: "0 0 20px rgba(255,0,60,0.5), 0 0 60px rgba(255,0,60,0.2)" }}
        >
          CRAFTED
        </span>


      </motion.h1>

      {/* CTA group */}
      <motion.div {...fadeUp(0.9)} className="mt-12 flex gap-6 items-center flex-wrap">
        <Button href="#work" variant="primary">
          View Reel
        </Button>
        <Button href="#contact" variant="outline">
          Let&apos;s Talk
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div
        {...fadeUp(1.2)}
        className="absolute bottom-12 right-16 hidden md:flex gap-12"
      >
        {SITE_DATA.stats.map((stat) => (
          <div key={stat.label} className="text-right">
            <div
              className="font-display text-[2.5rem] text-[#ff003c] leading-none"
              style={{ textShadow: "0 0 10px rgba(255,0,60,0.4)" }}
            >
              {stat.num}
            </div>
            <div className="font-mono text-[0.55rem] tracking-[0.2em] text-[rgba(240,232,232,0.4)] uppercase mt-1">
              {stat.label}
            </div>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
