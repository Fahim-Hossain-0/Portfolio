"use client";
import React, { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, Sparkles, X } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/lib/data";

type Card = {
  id: number;
  content: JSX.Element | React.ReactNode | string;
  className: string;
  thumbnail: string;
};

export const LayoutGrid = ({ cards }: { cards: Card[] }) => {
  const [selected, setSelected] = useState<Card | null>(null);
  const [lastSelected, setLastSelected] = useState<Card | null>(null);

  const handleClick = (card: Card) => {
    setLastSelected(selected);
    setSelected(card);
  };

  const handleOutsideClick = () => {
    setLastSelected(selected);
    setSelected(null);
  };

  return (
    <div className="w-full h-full py-10 grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-6 relative">
      {cards.map((card, i) => (
        <div key={i} className={cn(card.className, "")}>
          <motion.div
            onClick={() => handleClick(card)}
            className={cn(
              card.className,
              "relative overflow-hidden cursor-pointer group border border-black/10 dark:border-white/[0.08] bg-white dark:bg-white/[0.025] backdrop-blur-xl transition-all duration-500 hover:border-amberGlow/40 dark:hover:border-white/[0.18] hover:bg-black/[0.02] dark:hover:bg-white/[0.04]",
              selected?.id === card.id
                ? "rounded-2xl cursor-pointer fixed inset-4 md:inset-20 m-auto z-50 flex justify-center items-center flex-wrap flex-col shadow-[0_32px_90px_rgba(0,0,0,0.3)] dark:shadow-[0_32px_90px_rgba(0,0,0,0.9)] bg-white dark:bg-[#0b0d12]/95 border-black/15 dark:border-white/20 p-6 md:p-10 max-h-[85vh] overflow-y-auto"
                : lastSelected?.id === card.id
                ? "rounded-2xl h-[420px] w-full"
                : "rounded-2xl h-[420px] w-full"
            )}
            layoutId={`card-${card.id}`}
          >
            {selected?.id === card.id && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOutsideClick();
                }}
                aria-label="Close card"
                className="absolute right-6 top-6 z-[80] flex h-10 w-10 items-center justify-center rounded-full border border-black/15 dark:border-white/15 bg-black/5 dark:bg-black/60 text-foreground backdrop-blur-md transition-colors hover:border-amberGlow/60 hover:text-amberGlow"
              >
                <X className="h-4 w-4" />
              </button>
            )}
            {selected?.id === card.id && <SelectedCard selected={selected} />}
            <ImageComponent card={card} />
          </motion.div>
        </div>
      ))}
      <motion.div
        onClick={handleOutsideClick}
        className={cn(
          "fixed inset-0 h-full w-full left-0 top-0 bg-black/50 dark:bg-black/80 backdrop-blur-md z-30",
          selected?.id ? "pointer-events-auto" : "pointer-events-none"
        )}
        animate={{ opacity: selected?.id ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
};

const ImageComponent = ({ card }: { card: Card }) => {
  return (
    <>
      <motion.img
        layoutId={`image-${card.id}-image`}
        src={card.thumbnail}
        height="800"
        width="800"
        className={cn(
          "object-cover object-top absolute inset-0 h-full w-full transition duration-500 group-hover:scale-[1.04]"
        )}
        alt="thumbnail"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-75" />
      <div className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-amberGlow/60 group-hover:bg-amberGlow/25">
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </>
  );
};

const SelectedCard = ({ selected }: { selected: Card | null }) => {
  return (
    <div className="bg-transparent h-full w-full flex flex-col justify-end rounded-2xl relative z-[70] pt-12">
      <motion.div
        layoutId={`content-${selected?.id}`}
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        exit={{
          opacity: 0,
          y: 40,
        }}
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative px-2 pb-2 z-[70] w-full text-foreground"
      >
        {selected?.content}
      </motion.div>
    </div>
  );
};
