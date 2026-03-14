"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function Cursor() {
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const addHover = () => setHovered(true);
    const removeHover = () => setHovered(false);

    window.addEventListener("mousemove", move);

    const hoverables = document.querySelectorAll(
      "a, button, [data-cursor-hover]"
    );
    hoverables.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      window.removeEventListener("mousemove", move);
      hoverables.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, [cursorX, cursorY, visible]);

  if (typeof window !== "undefined" && window.innerWidth <= 768) return null;

  return (
    <>
      {/* Dot */}
      <motion.div
        className="cursor-dot"
        style={{ left: cursorX, top: cursorY }}
        animate={{
          width: hovered ? 6 : 12,
          height: hovered ? 6 : 12,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.15 }}
      />
      {/* Ring */}
      <motion.div
        className="cursor-ring"
        style={{ left: ringX, top: ringY }}
        animate={{
          width: hovered ? 56 : 36,
          height: hovered ? 56 : 36,
          borderColor: hovered
            ? "rgba(255, 0, 60, 1)"
            : "rgba(255, 0, 60, 0.5)",
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
