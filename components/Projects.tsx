"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { LayoutGrid } from "@/components/ui/layout-grid";
import { PROJECTS, ProjectItem } from "@/lib/data";

function ProjectSkeleton({ project }: { project: ProjectItem }) {
  return (
    <div className="flex flex-col gap-6 text-foreground">
      <div className="space-y-3">
        <span
          className="font-mono text-[11px] uppercase tracking-[0.24em] font-medium"
          style={{ color: project.accent }}
        >
          {project.index} · {project.category} · {project.year}
        </span>
        <h3 className="font-medium md:text-4xl text-2xl tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="font-light text-base text-foreground/80">
          {project.tagline}
        </p>
      </div>

      <div className="space-y-4 pt-2 border-t border-black/10 dark:border-white/10">
        <p className="font-light text-sm md:text-base leading-relaxed text-foreground/85">
          {project.description}
        </p>

        <div>
          <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/60">
            Key Engineering Highlights
          </h4>
          <ul className="space-y-2">
            {project.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-sm font-light text-foreground/80">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: project.accent }}
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10 dark:border-white/10">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-black/10 dark:border-white/15 bg-black/5 dark:bg-white/5 px-3 py-1 font-mono text-[10px] text-foreground/80"
              >
                {tech}
              </span>
            ))}
          </div>

          <a
            href={project.liveUrl}
            target="_blank"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-amberGlow/50 bg-amberGlow/15 px-5 py-2.5 text-xs font-medium text-amberGlow dark:text-[#ffe3ca] transition-all hover:border-amberGlow hover:bg-amberGlow/25"
          >
            <span>Link</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const cards = PROJECTS.map((project, index) => {
    let className = "col-span-1";
    if (index === 0) className = "md:col-span-2";
    if (index === 3) className = "md:col-span-2";

    return {
      id: index + 1,
      content: <ProjectSkeleton project={project} />,
      className,
      thumbnail: project.image,
    };
  });

  return (
    <section
      id="projects"
      className="relative w-full bg-obsidian py-28 md:py-36 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Atmospheric subtle background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/12 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 left-1/4 h-[520px] w-[520px] rounded-full bg-amberGlow/[0.06] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-1/4 h-[480px] w-[480px] rounded-full bg-slateGlow/[0.07] blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 md:mb-20 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-3.5 w-3.5 text-amberGlow" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Selected Work
              </span>
            </div>
            <h2 className="text-[clamp(2.2rem,5vw,4.1rem)] font-medium tracking-[-0.04em] leading-[1.02] text-foreground">
              Featured <span className="text-editorial-gradient">Case Studies</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm md:text-[15px] font-light leading-relaxed text-muted-foreground">
            A collection of thoughtfully built web applications, combining intuitive
            user experiences, modern frontend technologies, and reliable full-stack
            functionality. Click any card to explore deep interactive case studies.
          </p>
        </motion.div>

        {/* Layout Grid Component */}
        <div className="w-full">
          <LayoutGrid cards={cards} />
        </div>
      </div>
    </section>
  );
}
