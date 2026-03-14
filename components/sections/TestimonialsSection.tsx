"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { Testimonial } from "@/types";

const TESTIMONIALS: Testimonial[] = [
  {
    initials: "AK",
    name: "ARJUN KAPOOR",
    role: "Director — Unfiltered Films",
    quote:
      "Working with Ramsn was a revelation. The pacing of our documentary felt alive — like every cut had intention. He understood our story better than we did.",
  },
  {
    initials: "PR",
    name: "PRIYA RAJAN",
    role: "Creative Director — Flux Studio",
    quote:
      "The motion graphics package elevated our brand film entirely. Clean, bold, cinematic. Delivered before deadline with zero revisions needed. Exceptional.",
  },
  {
    initials: "SB",
    name: "SAHIL BHAT",
    role: "Content Creator — 800K Subscribers",
    quote:
      "Our YouTube channel grew 3x after Ramsn restructured our content editing style. He has an instinct for retention that's rare. An absolute professional.",
  },
];

export function TestimonialsSection() {
  return (
    <section
      className="relative z-10 px-16 py-32"
      style={{ background: "linear-gradient(135deg, #050505, #0d0002)" }}
    >
      <Reveal className="text-center max-w-xl mx-auto mb-16">
        <SectionLabel>Client Words</SectionLabel>
        <h2
          className="font-display leading-[0.95] tracking-[0.03em]"
          style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
        >
          What They <span className="text-[#ff003c]" style={{ textShadow: "0 0 20px rgba(255,0,60,0.3)" }}>Say</span>
        </h2>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.map((t, i) => (
          <motion.div
            key={t.name}
            className="border border-[rgba(255,0,60,0.1)] p-10 bg-[rgba(5,5,5,0.6)] group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.23, 1, 0.32, 1] }}
            whileHover={{ borderColor: "rgba(255,0,60,0.3)" }}
          >
            {/* Quote mark */}
            <div
              className="font-display text-[5rem] leading-[0.5] mb-6"
              style={{ color: "rgba(255,0,60,0.1)" }}
            >
              "
            </div>

            {/* Quote text */}
            <p className="text-[1.3rem] leading-[1.8] text-[rgba(240,232,232,0.85)] font-light italic mb-8">
              {t.quote}
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-full border border-[rgba(255,0,60,0.3)] flex items-center justify-center
                           font-mono text-[0.7rem] text-[#ff003c] bg-[rgba(255,0,60,0.07)] flex-shrink-0"
              >
                {t.initials}
              </div>
              <div>
                <div className="font-display text-[1rem] tracking-[0.08em]">{t.name}</div>
                <div className="font-mono text-[0.55rem] tracking-[0.15em] text-[rgba(240,232,232,0.4)] uppercase mt-0.5">
                  {t.role}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
