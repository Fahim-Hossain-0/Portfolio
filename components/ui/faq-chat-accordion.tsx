"use client";

import * as React from "react";
import { motion } from "framer-motion";
import * as Accordion from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface FAQItem {
  id: number;
  question: string;
  answer: string;
  icon?: string;
  iconPosition?: "left" | "right";
}

interface FaqAccordionProps {
  data: FAQItem[];
  className?: string;
  timestamp?: string;
  questionClassName?: string;
  answerClassName?: string;
}

export function FaqAccordion({
  data,
  className,
  timestamp = "Frequently Asked Questions",
  questionClassName,
  answerClassName,
}: FaqAccordionProps) {
  const [openItem, setOpenItem] = React.useState<string | null>("1");

  return (
    <div className={cn("p-4", className)}>
      {timestamp && (
        <div className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {timestamp}
        </div>
      )}

      <Accordion.Root
        type="single"
        collapsible
        defaultValue="1"
        value={openItem || ""}
        onValueChange={(value) => setOpenItem(value)}
      >
        {data.map((item) => {
          const isOpen = openItem === item.id.toString();
          return (
            <Accordion.Item
              value={item.id.toString()}
              key={item.id}
              className="mb-4"
            >
              <Accordion.Header>
                <Accordion.Trigger className="flex w-full items-center justify-between gap-x-4 text-left group">
                  <div
                    className={cn(
                      "relative flex items-center space-x-2 rounded-2xl p-3.5 md:p-4 transition-all duration-300 border",
                      isOpen
                        ? "bg-amberGlow/15 border-amberGlow/40 text-foreground"
                        : "bg-black/[0.02] dark:bg-white/[0.03] border-black/10 dark:border-white/[0.08] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] hover:border-black/20 dark:hover:border-white/[0.15] text-foreground/90",
                      questionClassName
                    )}
                  >
                    {item.icon && (
                      <span
                        className={cn(
                          "absolute -top-3",
                          item.iconPosition === "right" ? "right-2" : "left-2"
                        )}
                        style={{
                          transform:
                            item.iconPosition === "right"
                              ? "rotate(7deg)"
                              : "rotate(-4deg)",
                        }}
                      >
                        {item.icon}
                      </span>
                    )}
                    <span className="font-medium text-base md:text-lg tracking-tight text-foreground">
                      {item.question}
                    </span>
                  </div>

                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                      isOpen
                        ? "border-amberGlow/50 bg-amberGlow/20 text-amberGlow dark:text-white"
                        : "border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 text-muted-foreground group-hover:border-black/20 dark:group-hover:border-white/20 group-hover:text-foreground"
                    )}
                  >
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content asChild forceMount>
                <motion.div
                  initial="collapsed"
                  animate={isOpen ? "open" : "collapsed"}
                  variants={{
                    open: { opacity: 1, height: "auto" },
                    collapsed: { opacity: 0, height: 0 },
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 ml-2 md:ml-4">
                    <div
                      className={cn(
                        "relative max-w-2xl rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#12151c] px-5 py-4 text-sm md:text-base font-light leading-relaxed text-foreground/85 shadow-xl backdrop-blur-md",
                        answerClassName
                      )}
                    >
                      {item.answer}
                    </div>
                  </div>
                </motion.div>
              </Accordion.Content>
            </Accordion.Item>
          );
        })}
      </Accordion.Root>
    </div>
  );
}
