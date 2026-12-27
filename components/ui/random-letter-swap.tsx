"use client";

import React, { useRef, useState } from "react";
import { motion, useAnimate, useReducedMotion, ValueAnimationTransition } from "framer-motion";
import { cn } from "@/lib/utils";

interface RandomLetterSwapProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  reverse?: boolean;
  transition?: ValueAnimationTransition | any;
  staggerDuration?: number;
  onClick?: () => void;
}

export function RandomLetterSwap({
  label,
  reverse = true,
  transition = { duration: 0.8, type: "spring" },
  staggerDuration = 0.02,
  className,
  onClick,
  ...props
}: RandomLetterSwapProps) {
  const reduceMotion = useReducedMotion();
  const [scope, animate] = useAnimate();
  const [blocked, setBlocked] = useState(false);

  const shuffledRef = useRef<number[]>(
    Array.from({ length: label.length }, (_, i) => i).sort(
      () => Math.random() - 0.5,
    ),
  );

  const handleMouseEnter = async () => {
    if (blocked || reduceMotion) return;
    setBlocked(true);

    const characterElements = scope.current.querySelectorAll("[data-letter]");

    const animationPromises = Array.from(characterElements).map((el, index) => {
      const originalIndex = shuffledRef.current[index];
      const targetElement = characterElements[originalIndex];
      if (!targetElement) return Promise.resolve();

      const inner1 = targetElement.querySelector("[data-inner1]");
      const inner2 = targetElement.querySelector("[data-inner2]");
      if (!inner1 || !inner2) return Promise.resolve();

      const delay = index * staggerDuration;
      const yValue = reverse ? "-100%" : "100%";

      return Promise.all([
        animate(inner1, { y: yValue }, { ...transition, delay }),
        animate(inner2, { y: "0%" }, { ...transition, delay }),
      ]);
    });

    await Promise.all(animationPromises);

    // Reset positions instantly
    characterElements.forEach((el: Element) => {
      const inner1 = el.querySelector("[data-inner1]");
      const inner2 = el.querySelector("[data-inner2]");
      if (inner1 && inner2) {
        animate(inner1, { y: "0%" }, { duration: 0 });
        animate(inner2, { y: reverse ? "100%" : "-100%" }, { duration: 0 });
      }
    });

    setBlocked(false);
  };

  return (
    <div
      ref={scope}
      onMouseEnter={handleMouseEnter}
      onClick={onClick}
      className={cn("inline-flex cursor-pointer overflow-hidden py-1", className)}
      {...props}
    >
      {label.split("").map((char, index) => (
        <span
          key={index}
          data-letter
          className="relative inline-block h-[1.2em] overflow-hidden whitespace-pre"
        >
          <span
            data-inner1
            className="inline-block"
            style={{ willChange: "transform" }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
          <span
            data-inner2
            className="absolute left-0 top-0 inline-block"
            style={{
              transform: reverse ? "translateY(100%)" : "translateY(-100%)",
              willChange: "transform",
            }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        </span>
      ))}
    </div>
  );
}
