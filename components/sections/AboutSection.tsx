"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import type { SkillItem } from "@/types";

const SKILLS: SkillItem[] = [
  { name: "Video Editing", level: 0.95 },
  { name: "Motion Graphics", level: 0.9 },
  { name: "Color Grading", level: 0.85 },
  { name: "VFX Compositing", level: 0.75 },
  { name: "Sound Design", level: 0.85 },
];

function SkillBar({ skill, index }: { skill: SkillItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="border-l-2 border-[#ff003c] pl-4">
      <p className="font-mono text-[0.65rem] tracking-[0.15em] text-[rgba(240,232,232,0.4)] uppercase mb-1.5">
        {skill.name}
      </p>
      <div className="h-px bg-[rgba(255,0,60,0.1)] relative overflow-hidden">
        <motion.div
          className="absolute inset-y-0 left-0 bg-[#ff003c]"
          style={{ boxShadow: "0 0 8px rgba(255,0,60,0.6)", transformOrigin: "left" }}
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: skill.level } : { scaleX: 0 }}
          transition={{
            duration: 1.2,
            delay: 0.1 * index,
            ease: [0.23, 1, 0.32, 1],
          }}
        />
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative z-10 max-w-4xl mx-auto px-8 md:px-16 py-32"
    >
      {/* Body content */}
      <Reveal direction="up" delay={0.2}>
        <SectionLabel>About Me</SectionLabel>
        <motion.h2
          className="font-display leading-[0.95] tracking-[0.03em] mb-6 uppercase"
          style={{ fontSize: "clamp(4rem, 10vw, 8rem)" }}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          The Story <br />
          <span className="text-[#ff003c]" style={{ textShadow: "0 0 30px rgba(255,0,60,0.4)" }}>Behind</span> <br />
          The Cut
        </motion.h2>

        <p className="text-[1.4rem] leading-relaxed text-[rgba(240,232,232,0.85)] font-light mb-5">
          I am Raman freelance editor based in India
        </p>
        <p className="text-[1.4rem] leading-relaxed text-[rgba(240,232,232,0.85)] font-light mb-10">
          Every frame I craft is intentional. I don&apos;t just cut footage — I{" "}
          <strong className="text-[#f0e8e8] font-semibold">shape narratives</strong>, build
          tension, and create visual experiences that stay with the audience long after the
          screen goes dark.
        </p>

        {/* Skill bars */}
        <div className="grid grid-cols-2 gap-5">
          {SKILLS.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
