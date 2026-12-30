"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { FaqAccordion } from "@/components/ui/faq-chat-accordion";

const PORTFOLIO_FAQS = [
  {
    id: 1,
    question: "What services do you offer?",
    answer:
      "I build modern, responsive web applications, including frontend interfaces, backend systems, REST APIs, database integration, authentication, and full-stack solutions.",
    icon: "💡",
    iconPosition: "right" as const,
  },
  {
    id: 2,
    question: "What technologies do you work with?",
    answer:
      "I primarily work with JavaScript, React, Next.js, Node.js, Express.js, MongoDB, Tailwind CSS, and Firebase. I'm also expanding my skills in TypeScript and AI integration.",
    icon: "⚡",
    iconPosition: "left" as const,
  },
  {
    id: 3,
    question: "Can you develop a complete web application from scratch?",
    answer:
      "Yes! I can work on both frontend and backend development, from designing user interfaces and building APIs to connecting databases and implementing essential application features.",
    icon: "🚀",
    iconPosition: "right" as const,
  },
  {
    id: 4,
    question: "Do you work on freelance or custom projects?",
    answer:
      "Yes! I'm open to freelance opportunities, custom web development projects, and collaborations. I enjoy working on ideas that solve real-world problems.",
    icon: "🤝",
    iconPosition: "left" as const,
  },
  {
    id: 5,
    question: "How can I start a project with you?",
    answer:
      "Simply contact me through the contact section of my portfolio or reach out via email. Share your project idea, requirements, and goals, and we can discuss the scope, timeline, and next steps.",
    icon: "✉️",
    iconPosition: "right" as const,
  },
];

export default function FAQSection() {
  return (
    <section
      id="faq"
      className="relative w-full bg-obsidian py-28 md:py-36 px-6 md:px-12 lg:px-20 overflow-hidden border-t border-black/10 dark:border-white/[0.06]"
    >
      {/* Background ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-10 h-[420px] w-[420px] rounded-full bg-amberGlow/[0.05] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-10 h-[420px] w-[420px] rounded-full bg-slateGlow/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-4xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 md:mb-16 text-center"
        >
          <div className="inline-flex items-center gap-2 mb-3 rounded-full border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-amberGlow" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Got Questions?
            </span>
          </div>
          <h2 className="text-[clamp(2.2rem,4.5vw,3.6rem)] font-medium tracking-[-0.04em] leading-[1.05] text-foreground">
            Frequently Asked <span className="text-editorial-gradient">Questions</span>
          </h2>
          <p className="mt-4 max-w-lg mx-auto text-sm md:text-base font-light leading-relaxed text-muted-foreground">
            Everything you need to know about working with me, my technical stack, and project workflows.
          </p>
        </motion.div>

        {/* FAQ Accordion Component */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-[28px] border border-black/10 dark:border-white/10 bg-white dark:bg-white/[0.02] p-4 md:p-8 backdrop-blur-2xl shadow-[0_24px_80px_rgba(0,0,0,0.08)] dark:shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        >
          <FaqAccordion
            data={PORTFOLIO_FAQS}
            timestamp="Knowledge Base · Updated 2026"
            questionClassName="bg-black/[0.02] dark:bg-white/[0.04] border-black/10 dark:border-white/[0.08]"
            answerClassName="bg-white dark:bg-[#0b0d12]/95 border-black/10 dark:border-white/10 text-foreground dark:text-white/85 shadow-md"
          />
        </motion.div>
      </div>
    </section>
  );
}
