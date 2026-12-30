"use client";

import { useEffect, useState } from "react";
import { MotionValue, motion, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PORTFOLIO } from "@/lib/data";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  const { frameCount, startIndex } = PORTFOLIO.sequence;
  const endIndex = startIndex + frameCount - 1;
  const [frameLabel, setFrameLabel] = useState(String(startIndex).padStart(2, "0"));

  useEffect(() => {
    const unsubscribe = progress.on("change", (v) => {
      const idx = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(v * (frameCount - 1)))
      );
      setFrameLabel(String(startIndex + idx).padStart(2, "0"));
    });
    return () => unsubscribe();
  }, [progress, frameCount, startIndex]);

  // Section 1 (0% scroll) — Center Hero
  const s1Opacity = useTransform(progress, [0, 0.14, 0.23], [1, 1, 0]);
  const s1Y = useTransform(progress, [0, 0.23], [0, -78]);
  const s1Scale = useTransform(progress, [0, 0.23], [1, 0.96]);

  // Section 2 (~30% scroll) — Left aligned
  const s2Opacity = useTransform(progress, [0.19, 0.28, 0.42, 0.5], [0, 1, 1, 0]);
  const s2Y = useTransform(progress, [0.19, 0.34, 0.5], [58, 0, -58]);

  // Section 3 (~60% scroll) — Right aligned
  const s3Opacity = useTransform(progress, [0.49, 0.59, 0.72, 0.81], [0, 1, 1, 0]);
  const s3Y = useTransform(progress, [0.49, 0.64, 0.81], [62, 0, -62]);

  // Section 4 (~86%–100% scroll) — Transition beat into Selected Work
  const s4Opacity = useTransform(progress, [0.8, 0.9, 1], [0, 1, 1]);
  const s4Y = useTransform(progress, [0.8, 0.94], [42, 0]);

  // Vertical progress rail indicator
  const railScaleY = useTransform(progress, [0, 1], [0, 1]);

  return (
    <div className="pointer-events-none sticky top-0 h-screen w-full overflow-hidden">
      {/* Subtle floating frame readout & chapter progress rail (desktop) */}
      <div className="hidden md:flex absolute right-7 top-1/2 -translate-y-1/2 flex-col items-center gap-4">
        <span className="font-mono text-[10px] tracking-[0.2em] text-foreground/40 [writing-mode:vertical-rl]">
          {frameLabel} / {String(endIndex).padStart(2, "0")}
        </span>
        <div className="relative h-28 w-[1.5px] overflow-hidden rounded-full bg-black/10 dark:bg-white/10">
          <motion.div
            style={{ scaleY: railScaleY, transformOrigin: "top" }}
            className="h-full w-full bg-gradient-to-b from-amberGlow via-foreground/50 to-slateGlow"
          />
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-amberGlow/80 shadow-[0_0_10px_rgba(232,146,79,0.7)]" />
      </div>

      {/* SECTION 1 — 0% scroll (Center) */}
      <motion.section
        style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-[15vh] md:pb-[18vh] px-6 text-center will-change-transform"
      >
        <div className="flex flex-col items-center gap-4 max-w-4xl">
          <h1 className="text-[clamp(2.85rem,7.2vw,6.4rem)] font-medium tracking-[-0.045em] leading-[0.94] text-foreground drop-shadow-[0_12px_40px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
            {PORTFOLIO.name}
            <span className="text-amberGlow">.</span>
          </h1>

          <p className="text-[clamp(1.05rem,2vw,1.5rem)] font-light tracking-[0.02em] text-editorial-gradient">
            {PORTFOLIO.role}.
          </p>
        </div>
      </motion.section>

      {/* SECTION 2 — 30% scroll (Left aligned) */}
      <motion.section
        style={{ opacity: s2Opacity, y: s2Y }}
        className="absolute inset-0 flex items-center justify-start px-6 md:px-14 lg:px-24 will-change-transform"
      >
        <div className="max-w-xl">
          <h2 className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium tracking-[-0.035em] leading-[1.02] text-foreground drop-shadow-[0_14px_40px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
            Turning ideas into
            <br />
            <span className="text-editorial-gradient">digital products.</span>
          </h2>

          <p className="mt-5 max-w-md text-[15px] md:text-base font-light leading-relaxed text-secondary dark:text-white/65">
            I build responsive, user-focused web applications with clean interfaces,
            thoughtful interactions, and practical features that solve real problems.
          </p>
        </div>
      </motion.section>

      {/* SECTION 3 — 60% scroll (Right aligned) */}
      <motion.section
        style={{ opacity: s3Opacity, y: s3Y }}
        className="absolute inset-0 flex items-center justify-end px-6 md:px-14 lg:px-24 will-change-transform"
      >
        <div className="max-w-xl text-right flex flex-col items-end">
          <h2 className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium tracking-[-0.035em] leading-[1.02] text-foreground drop-shadow-[0_14px_40px_rgba(0,0,0,0.15)] dark:drop-shadow-[0_14px_40px_rgba(0,0,0,0.75)]">
            Connecting frontend
            <br />
            <span className="text-foreground/60 dark:text-white/60">with </span>
            <span className="text-editorial-gradient">backend.</span>
          </h2>

          <p className="mt-5 max-w-md text-[15px] md:text-base font-light leading-relaxed text-secondary dark:text-white/65">
            Building full-stack experiences with React, Next.js, Node.js, and
            Express — combining intuitive interfaces with reliable backend
            functionality and well-structured code.
          </p>

          <div className="mt-6 flex flex-wrap justify-end gap-2">
            {[
              "JavaScript",
              "TypeScript",
              "React",
              "Next.js",
              "Tailwind CSS",
              "Node.js",
              "Express.js",
              "MongoDB",
              "REST APIs",
              "AI Integration",
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/10 dark:border-white/10 bg-white/80 dark:bg-black/40 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-foreground/75 dark:text-white/70 backdrop-blur-md shadow-sm dark:shadow-none"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* SECTION 4 — Outro beat leading directly into Selected Work */}
      <motion.section
        style={{ opacity: s4Opacity, y: s4Y }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-[12vh] px-6 text-center will-change-transform"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
            Chapter 03 — The Work
          </span>

          <h3 className="text-[clamp(1.6rem,3.4vw,2.75rem)] font-medium tracking-[-0.03em] text-foreground">
            Ideas into <span className="text-editorial-gradient">reality.</span>
          </h3>

          <a
            href="#projects"
            className="pointer-events-auto group inline-flex items-center gap-2 rounded-full border border-black/15 dark:border-white/15 bg-white/80 dark:bg-black/50 px-5 py-2.5 text-xs font-medium tracking-wide text-foreground dark:text-white/90 backdrop-blur-xl transition-all duration-300 hover:border-amberGlow/50 hover:bg-amberGlow/10 shadow-md dark:shadow-none"
          >
            <span>Explore My Work</span>
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5 text-amberGlow" />
          </a>
        </div>
      </motion.section>
    </div>
  );
}
