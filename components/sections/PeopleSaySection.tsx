"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

const WORDS = [
  "Professional",
  "Reliable",
  "Highly Skilled",
  "Expert Level",
  "Knowledgeable",
  "Industry Experienced",
];

const textString = WORDS.join("  ✦  ") + "  ✦  ";

export function PeopleSaySection() {
  return (
    <section id="people-say" className="relative z-10 px-8 md:px-16 py-32 flex flex-col items-center justify-center overflow-hidden min-h-screen">
      <Reveal className="text-center max-w-xl mx-auto mb-20 z-20">
        <SectionLabel>Client Words</SectionLabel>
        <h2
          className="font-display leading-[0.95] tracking-[0.03em] uppercase"
          style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
        >
          What People Say <br />
          <span className="text-[#ff003c]" style={{ textShadow: "0 0 20px rgba(255,0,60,0.3)" }}>
            About Me
          </span>
        </h2>
      </Reveal>

      <motion.div
        className="relative flex items-center justify-center"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 50, ease: "linear", repeat: Infinity }}
          className="relative w-[550px] h-[550px] md:w-[1200px] md:h-[1200px] flex items-center justify-center"
        >
          <svg viewBox="0 0 1100 1100" className="w-full h-full absolute inset-0 overflow-visible opacity-20">
            <defs>
              <path
                id="circle4Path"
                d="M 550, 550
                   m -440, 0
                   a 440,440 0 1,1 880,0
                   a 440,440 0 1,1 -880,0"
              />
            </defs>
            <text className="font-display text-[1.4rem] md:text-[1.8rem] tracking-[0.15em] fill-[rgba(240,232,232,0.6)] uppercase">
              <textPath href="#circle4Path" startOffset="0%" textLength="2764.6">
                {textString}  ✦  {textString}
              </textPath>
            </text>
          </svg>
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 45, ease: "linear", repeat: Infinity }}
          className="absolute w-[480px] h-[480px] md:w-[1000px] md:h-[1000px] flex items-center justify-center"
        >
          <svg viewBox="0 0 900 900" className="w-full h-full absolute inset-0 overflow-visible opacity-30">
            <defs>
              <path
                id="circle3Path"
                d="M 450, 450
                   m -360, 0
                   a 360,360 0 1,1 720,0
                   a 360,360 0 1,1 -720,0"
              />
            </defs>
            <text className="font-display text-[1.4rem] md:text-[1.8rem] tracking-[0.15em] fill-[rgba(240,232,232,0.6)] uppercase">
              <textPath href="#circle3Path" startOffset="0%" textLength="2261.9">
                {textString}  ✦  {textString}
              </textPath>
            </text>
          </svg>
        </motion.div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, ease: "linear", repeat: Infinity }}
          className="absolute w-[420px] h-[420px] md:w-[800px] md:h-[800px] flex items-center justify-center"
        >
          <svg viewBox="0 0 700 700" className="w-full h-full absolute inset-0 overflow-visible opacity-50">
            <defs>
              <path
                id="circle2Path"
                d="M 350, 350
                   m -280, 0
                   a 280,280 0 1,1 560,0
                   a 280,280 0 1,1 -560,0"
              />
            </defs>
            <text className="font-display text-[1.4rem] md:text-[1.8rem] tracking-[0.15em] fill-[rgba(240,232,232,0.6)] uppercase">
              <textPath href="#circle2Path" startOffset="0%" textLength="1759.3">
                {textString}
              </textPath>
            </text>
          </svg>
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          className="absolute w-[350px] h-[350px] md:w-[600px] md:h-[600px] flex items-center justify-center"
        >
          <svg viewBox="0 0 500 500" className="w-full h-full absolute inset-0 overflow-visible">
            <defs>
              <path
                id="circle1Path"
                d="M 250, 250
                   m -200, 0
                   a 200,200 0 1,1 400,0
                   a 200,200 0 1,1 -400,0"
              />
            </defs>
            <text className="font-display text-[1.4rem] md:text-[1.8rem] tracking-[0.15em] fill-[rgba(240,232,232,0.8)] uppercase">
              <textPath href="#circle1Path" startOffset="0%" textLength="1256.6">
                {textString}
              </textPath>
            </text>
          </svg>
        </motion.div>
        
        {/* Center decorative element */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-[#ff003c]/30 flex items-center justify-center backdrop-blur-sm bg-black/40">
            <div className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-[#ff003c]" style={{ boxShadow: "0 0 20px rgba(255,0,60,0.8), 0 0 40px rgba(255,0,60,0.4)" }} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
