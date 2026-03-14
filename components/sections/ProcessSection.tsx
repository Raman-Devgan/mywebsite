"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { ProcessStep } from "@/types";

const STEPS: ProcessStep[] = [
  {
    num: "01",
    title: "BRIEF",
    description: "Deep-dive into your vision, goals, and audience. I listen before I cut.",
  },
  {
    num: "02",
    title: "ASSEMBLE",
    description: "Organize all footage, assets, and audio. Rough assembly with narrative structure.",
  },
  {
    num: "03",
    title: "REFINE",
    description: "Fine cut — pacing, rhythm, transitions, graphics. Iterative review cycles.",
  },
  {
    num: "04",
    title: "GRADE",
    description: "Color grading, sound mix, VFX integration. The cinematic treatment.",
  },
  {
    num: "05",
    title: "DELIVER",
    description: "Export in all required formats. Platform-optimized. On time. Every time.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="relative z-10 px-16 py-32">
      {/* Header */}
      <Reveal className="text-center max-w-xl mx-auto mb-20">
        <SectionLabel>How I Work</SectionLabel>
        <h2
          className="font-display leading-[0.95] tracking-[0.03em]"
          style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)" }}
        >
          THE
          <br />
          <span className="text-[#ff003c]" style={{ textShadow: "0 0 20px rgba(255,0,60,0.3)" }}>
            PROCESS
          </span>
        </h2>
      </Reveal>

      {/* Steps */}
      <div className="relative">
        {/* Connecting line */}
        <div
          className="absolute top-6 left-0 right-0 h-px hidden md:block pointer-events-none"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(255,0,60,0.2), transparent)",
          }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 relative">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Dot */}
              <motion.div
                className="w-12 h-12 rounded-full border border-[rgba(255,0,60,0.3)] mx-auto mb-8
                           flex items-center justify-center font-mono text-[0.7rem] text-[#ff003c]
                           bg-[#050505] relative z-10 transition-all duration-400"
                whileHover={{
                  borderColor: "#ff003c",
                  boxShadow: "0 0 10px rgba(255,0,60,0.4), 0 0 30px rgba(255,0,60,0.15)",
                  backgroundColor: "rgba(255,0,60,0.1)",
                }}
              >
                {step.num}
              </motion.div>

              <h3 className="font-display text-[1.6rem] tracking-[0.08em] mb-3">
                {step.title}
              </h3>
              <p className="text-[1.15rem] leading-relaxed text-[rgba(240,232,232,0.6)] font-light">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
