"use client";

import { RandomLetterSwap } from "@/components/ui/random-letter-swap";

const links = [
  { label: "Story", href: "#story" },
  { label: "Work", href: "#projects" },
  { label: "Work Flow", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

export default function RandomLetterSwapNav() {
  return (
    <div className="flex items-center gap-1">
      {links.map((link) => (
        <a key={link.label} href={link.href} className="px-3.5 py-1 rounded-full">
          <RandomLetterSwap
            className="font-normal text-[13px] text-white/60 hover:text-white transition-colors"
            label={link.label}
            staggerDuration={0.025}
            transition={{ duration: 0.6, type: "spring" }}
          />
        </a>
      ))}
    </div>
  );
}
