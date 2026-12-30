"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// ============================================
// CUSTOM CURSOR SETTINGS
// ============================================

const CURSOR_STYLE = {
  // Sizes
  dotSize: 5,
  ringSize: 25,
  glowSize: 80,

  // Colors
  dotColor: "#BA551A",
  ringColor: "rgba(255, 255, 255, 0.4)",
  hoverColor: "rgba(232, 146, 79, 0.9)",
  glowColor: "rgba(232, 146, 79, 0.2)",

  // Hover effects
  hoverScale: 1.65,
  dotHoverScale: 1.5,
};

// ============================================

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, {
    stiffness: 280,
    damping: 28,
    mass: 0.4,
  });

  const ringY = useSpring(mouseY, {
    stiffness: 280,
    damping: 28,
    mass: 0.4,
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia("(pointer: fine)");

    const updatePointer = () => setEnabled(mediaQuery.matches);
    updatePointer();

    mediaQuery.addEventListener("change", updatePointer);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement;

      const isInteractive = Boolean(
        target?.closest(
          "a, button, input, textarea, select, [role='button'], [data-cursor='hover']"
        )
      );

      setHovering(isInteractive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      mediaQuery.removeEventListener("change", updatePointer);
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden md:block">

      {/* Ambient Glow */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: CURSOR_STYLE.glowSize,
          height: CURSOR_STYLE.glowSize,
          marginLeft: -CURSOR_STYLE.glowSize / 2,
          marginTop: -CURSOR_STYLE.glowSize / 2,
          backgroundColor: CURSOR_STYLE.glowColor,
        }}
        animate={{
          scale: hovering ? 1.8 : 1,
          opacity: visible ? (hovering ? 0.5 : 0.35) : 0,
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed rounded-full blur-xl"
      />

      {/* Outer Ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          width: CURSOR_STYLE.ringSize,
          height: CURSOR_STYLE.ringSize,
          marginLeft: -CURSOR_STYLE.ringSize / 2,
          marginTop: -CURSOR_STYLE.ringSize / 2,
        }}
        animate={{
          scale: hovering ? CURSOR_STYLE.hoverScale : 1,
          opacity: visible ? (hovering ? 1 : 0.65) : 0,
          borderColor: hovering
            ? CURSOR_STYLE.hoverColor
            : CURSOR_STYLE.ringColor,
          backgroundColor: hovering
            ? "rgba(232, 146, 79, 0.10)"
            : "rgba(255, 255, 255, 0.015)",
        }}
        transition={{
          duration: 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="fixed rounded-full border backdrop-blur-[2px] will-change-transform"
      />

      {/* Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          width: CURSOR_STYLE.dotSize,
          height: CURSOR_STYLE.dotSize,
          marginLeft: -CURSOR_STYLE.dotSize / 2,
          marginTop: -CURSOR_STYLE.dotSize / 2,
          backgroundColor: CURSOR_STYLE.dotColor,
        }}
        animate={{
          scale: hovering ? CURSOR_STYLE.dotHoverScale : 1,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed rounded-full shadow-[0_0_12px_rgba(232,146,79,0.85)] will-change-transform"
      />

    </div>
  );
}