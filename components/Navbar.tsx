"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import RandomLetterSwapNav from "@/components/ui/m-random-letter-swap-1";
import { PORTFOLIO } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Check initial theme from HTML class or localStorage
    const isDarkModeActive = document.documentElement.classList.contains("dark");
    setIsDark(isDarkModeActive);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
      className="fixed inset-x-0 top-0 z-40 flex items-center justify-center px-4 pt-5 md:px-8"
    >
      <nav
        aria-label="Primary navigation"
        className={`flex w-full max-w-6xl items-center justify-between rounded-full border px-6 py-2.5 transition-all duration-500 md:px-8 ${
          scrolled
            ? "border-amberGlow/20 bg-obsidian/85 shadow-[0_12px_40px_rgba(0,0,0,0.15)] backdrop-blur-xl dark:border-white/12 dark:bg-obsidian/70 dark:shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
            : "border-black/10 bg-white/40 backdrop-blur-md dark:border-white/[0.06] dark:bg-black/20"
        }`}
      >
        <a
          href="#story"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-foreground"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-amberGlow/30 bg-amberGlow/10 font-mono text-[11px] font-medium text-amberGlow transition-colors group-hover:border-amberGlow/60 group-hover:bg-amberGlow/20">
            {PORTFOLIO.monogram}
          </span>
          <span className="hidden sm:inline-block tracking-[-0.01em] text-foreground/90 group-hover:text-foreground transition-colors">
            {PORTFOLIO.name}
          </span>
        </a>

        <div className="hidden md:flex items-center">
          <RandomLetterSwapNav />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/10 bg-black/5 text-foreground/80 transition-all duration-300 hover:border-amberGlow/50 hover:bg-amberGlow/15 hover:text-foreground dark:border-white/15 dark:bg-white/[0.06] dark:text-white/85"
          >
            {isDark ? <Sun className="h-4 w-4 text-amberGlow" /> : <Moon className="h-4 w-4 text-amberGlow" />}
          </button>

          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 rounded-full border border-amberGlow/40 bg-amberGlow/15 px-3.5 py-1.5 text-xs font-medium text-foreground dark:text-[#ffdfc4] transition-all duration-300 hover:border-amberGlow/80 hover:bg-amberGlow/25"
          >
            <span>Let&apos;s Talk</span>
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
