"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import type { WorkItem } from "@/types";

const WORK_ITEMS: WorkItem[] = [
  {
    id: 1,
    title: "SHORT 01",
    category: "Vertical",
    year: "2024",
    description: "Motion Graphics / Editing",
    colSpan: "md:col-span-4",
    aspectRatio: "aspect-[9/16]",
    gradient: "linear-gradient(135deg, #0f0a02, #1a0006, #0d0a1a)",
    href: "https://youtube.com/shorts/dXYeBIjMZF0?si=APDFru7R1M04dmsp",
  },
  {
    id: 2,
    title: "SHORT 02",
    category: "Vertical",
    year: "2024",
    description: "Social Media / Vfx",
    colSpan: "md:col-span-4",
    aspectRatio: "aspect-[9/16]",
    gradient: "linear-gradient(225deg, #0a0a0f, #1a0006)",
    href: "https://youtube.com/shorts/lF1wJPoyyt0?si=CVXd-n0No1fkfPhu",
  },
  {
    id: 3,
    title: "SHORT 03",
    category: "Vertical",
    year: "2024",
    description: "Short Form / Grade",
    colSpan: "md:col-span-4",
    aspectRatio: "aspect-[9/16]",
    gradient: "linear-gradient(45deg, #0f0006, #0a0a0f)",
    href: "https://youtube.com/shorts/JGJ2ly3RVa8?si=vlrPV25CvpNbAucB",
  },
  {
    id: 4,
    title: "VIDEO 01",
    category: "Motion Graphics",
    year: "2024",
    description: "Visual Effects / Edit",
    colSpan: "md:col-span-6",
    aspectRatio: "aspect-[9/16] md:aspect-video",
    gradient: "linear-gradient(135deg, #0f0a02, #1a0006, #0d0a1a)",
    href: "https://youtu.be/9b31lyLPJKU",
  },
  {
    id: 5,
    title: "VIDEO 02",
    category: "Motion Graphics",
    year: "2024",
    description: "Visual Effects / Edit",
    colSpan: "md:col-span-6",
    aspectRatio: "aspect-[9/16] md:aspect-video",
    gradient: "linear-gradient(225deg, #0a0a0f, #1a0006)",
    href: "https://youtu.be/RbFc3IVz4_Y",
  },
  {
    id: 6,
    title: "VIDEO 03",
    category: "Motion Graphics",
    year: "2024",
    description: "Visual Effects / Edit",
    colSpan: "md:col-span-6",
    aspectRatio: "aspect-[9/16] md:aspect-video",
    gradient: "linear-gradient(45deg, #0f0006, #0a0a0f)",
    href: "https://youtu.be/VXepSB5056w",
  },
  {
    id: 7,
    title: "VIDEO 04",
    category: "Motion Graphics",
    year: "2024",
    description: "Visual Effects / Edit",
    colSpan: "md:col-span-6",
    aspectRatio: "aspect-[9/16] md:aspect-video",
    gradient: "linear-gradient(135deg, #0f0006, #0a0a0f)",
    href: "https://youtu.be/w5SfENnQGOs",
  },
  {
    id: 8,
    title: "SHORT 04",
    category: "Vertical",
    year: "2024",
    description: "Motion Graphics / Editing",
    colSpan: "md:col-span-4",
    aspectRatio: "aspect-[9/16]",
    gradient: "linear-gradient(135deg, #0f0a02, #1a0006, #0d0a1a)",
    href: "https://youtube.com/shorts/4nTZUjCrcWk?feature=share",
  },
  {
    id: 9,
    title: "SHORT 05",
    category: "Vertical",
    year: "2024",
    description: "Social Media / Vfx",
    colSpan: "md:col-span-4",
    aspectRatio: "aspect-[9/16]",
    gradient: "linear-gradient(225deg, #0a0a0f, #1a0006)",
    href: "https://youtube.com/shorts/9m43jN60BmE?feature=share",
  },
  {
    id: 10,
    title: "SHORT 06",
    category: "Vertical",
    year: "2024",
    description: "Short Form / Grade",
    colSpan: "md:col-span-4",
    aspectRatio: "aspect-[9/16]",
    gradient: "linear-gradient(45deg, #0f0006, #0a0a0f)",
    href: "https://youtube.com/shorts/71IFpq8EVxY?feature=share",
  },
];

function ShowreelPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <motion.div
      className="relative w-full aspect-video md:aspect-[21/9] bg-black mb-16 overflow-hidden border border-[#ff003c]/20 group"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
    >
      {isPlaying ? (
        <iframe
          src="https://www.youtube.com/embed/lvaoeYSl7YE?autoplay=1&rel=0"
          title="2024 SHOWREEL"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full border-none"
        />
      ) : (
        <div
          className="absolute inset-0 w-full h-full flex items-center justify-center cursor-pointer"
          onClick={() => setIsPlaying(true)}
        >
          {/* Thumbnail / Photo */}
          <img
            src="https://img.youtube.com/vi/lvaoeYSl7YE/maxresdefault.jpg"
            alt="Showreel Thumbnail"
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-700"
          />
          
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0002] via-transparent to-black/30 pointer-events-none" />

          {/* Decorative text bg */}
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
            <span
              className="font-display select-none whitespace-nowrap"
              style={{
                fontSize: "12rem",
                color: "rgba(255,0,60,0.05)",
                letterSpacing: "-0.05em",
              }}
            >
              SHOWREEL
            </span>
          </div>

          {/* Play Button */}
          <div
            className="relative z-20 flex items-center justify-center rounded-full border border-[#ff003c] transition-transform duration-300 group-hover:scale-110 bg-black/40 backdrop-blur-md"
            style={{
              width: 100,
              height: 100,
              boxShadow: "0 0 20px rgba(255,0,60,0.4), inset 0 0 10px rgba(255,0,60,0.2)",
            }}
          >
            <div
              className="border-transparent"
              style={{
                borderStyle: "solid",
                borderWidth: "15px 0 15px 25px",
                borderLeftColor: "#ff003c",
                marginLeft: 8,
                filter: "drop-shadow(0 0 4px #ff003c)",
              }}
            />
          </div>

          {/* Title Info */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
            <p className="font-mono text-xs tracking-[0.3em] text-[#ff003c] uppercase mb-2">Featured</p>
            <h3 className="font-display text-4xl md:text-6xl text-white tracking-[0.05em] leading-none mb-2">
              2024 SHOWREEL
            </h3>
            <p className="font-mono text-sm text-[rgba(240,232,232,0.6)]">
              Full compilation — All genres & styles
            </p>
          </div>
        </div>
      )}
    </motion.div>
  );
}

function WorkCard({ item }: { item: WorkItem }) {
  const [isPlaying, setIsPlaying] = useState(false);

  // Helper to extract YouTube video ID from various URLs
  const getYoutubeId = (url: string) => {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/shorts\/|youtube\.com\/watch\?v=)([^&?]+)/);
    return match ? match[1] : null;
  };

  const videoId = item.href ? getYoutubeId(item.href) : null;

  return (
    <motion.div
      className={`relative overflow-hidden cursor-none ${item.colSpan} ${item.aspectRatio}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
      data-cursor-hover
    >
      {/* Background with YouTube Thumbnail */}
      <motion.div
        className="absolute inset-0 bg-black/80"
        style={{ background: item.gradient }}
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.6 }}
      >
        {videoId ? (
          <img
            src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
            <span
              className="font-display select-none whitespace-nowrap"
              style={{
                fontSize: item.featured ? "8rem" : "5rem",
                color: "rgba(255,0,60,0.05)",
                letterSpacing: "-0.05em",
              }}
            >
              {item.category.toUpperCase()}
            </span>
          </div>
        )}
        
        {/* Scan line */}
        <div
          className="absolute left-0 right-0 h-px pointer-events-none animate-scan-line"
          style={{ background: "linear-gradient(90deg, transparent, rgba(255,0,60,0.25), transparent)" }}
        />
      </motion.div>

      {/* Gradient overlay */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(5,5,5,0) 30%, rgba(5,5,5,0.8) 100%), linear-gradient(180deg, transparent 40%, rgba(5,5,5,0.9) 100%)",
        }}
      />

      {/* Play button */}
      <motion.div
        className="absolute top-1/2 left-1/2 z-20 flex items-center justify-center rounded-full border border-[#ff003c]"
        style={{
          width: item.featured ? 80 : 60,
          height: item.featured ? 80 : 60,
          transform: "translate(-50%, -50%)",
          boxShadow: "0 0 10px rgba(255,0,60,0.4)",
        }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileHover={{ opacity: 1, scale: 1 }}
        whileInView={{ opacity: 0 }}
      >
        <div
          className="border-transparent"
          style={{
            borderStyle: "solid",
            borderWidth: item.featured ? "13px 0 13px 24px" : "10px 0 10px 18px",
            borderLeftColor: "#ff003c",
            marginLeft: 4,
            filter: "drop-shadow(0 0 4px #ff003c)",
          }}
        />
      </motion.div>

      {/* Hover play (actually shown on hover) */}
      <motion.div
        className="absolute inset-0 z-20 flex items-center justify-center"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <div
          className="flex items-center justify-center rounded-full border border-[#ff003c]"
          style={{
            width: item.featured ? 80 : 60,
            height: item.featured ? 80 : 60,
            boxShadow: "0 0 10px rgba(255,0,60,0.4), 0 0 30px rgba(255,0,60,0.15)",
          }}
        >
          <div
            style={{
              borderStyle: "solid",
              borderWidth: item.featured ? "13px 0 13px 24px" : "10px 0 10px 18px",
              borderColor: "transparent",
              borderLeftColor: "#ff003c",
              marginLeft: 4,
              filter: "drop-shadow(0 0 4px #ff003c)",
            }}
          />
        </div>
      </motion.div>

      {/* Card content */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 z-30 p-6"
        initial={{ y: 10 }}
        whileHover={{ y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <p className="font-mono text-[0.55rem] tracking-[0.3em] text-[#ff003c] uppercase mb-1">
          {item.category}
        </p>
        <h3
          className="font-display tracking-[0.05em] leading-none whitespace-pre-line"
          style={{ fontSize: `clamp(1.2rem, ${item.featured ? "3vw" : "2.5vw"}, ${item.featured ? "3rem" : "2rem"})` }}
        >
          {item.title}
        </h3>
        <motion.p
          className="font-mono text-[0.6rem] text-[rgba(240,232,232,0.4)] mt-2"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          {item.year} — {item.description}
        </motion.p>
      </motion.div>

      {/* Hover border */}
      <motion.div
        className="absolute inset-0 z-40 pointer-events-none border border-transparent"
        whileHover={{ borderColor: "rgba(255,0,60,0.4)" }}
        transition={{ duration: 0.4 }}
      />

      {/* Clickable Overlay / Embed Player */}
      {item.href && !isPlaying && (
        <div
          onClick={() => setIsPlaying(true)}
          className="absolute inset-0 z-50 cursor-pointer"
          aria-label={`Play ${item.title}`}
        />
      )}

      {/* Embedded YouTube Player */}
      {isPlaying && videoId && (
        <div className="absolute inset-0 z-50 bg-black">
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={item.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-none"
          />
        </div>
      )}
    </motion.div>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="relative z-10 px-16 py-32">
      {/* Header */}
      <div className="flex flex-col items-center justify-center mb-16 text-center">
        <Reveal className="flex flex-col items-center">
          <SectionLabel>Selected Work</SectionLabel>
          <h2
            className="font-display leading-[0.95] tracking-[0.03em] uppercase text-center"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            Sample of videos
            <br />
            <span className="text-[#ff003c]" style={{ textShadow: "0 0 20px rgba(255,0,60,0.3)" }}>
              which I did
            </span>
          </h2>
        </Reveal>
      </div>

      {/* Showreel Section Box */}
      <ShowreelPlayer />

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {WORK_ITEMS.map((item) => (
          <WorkCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
