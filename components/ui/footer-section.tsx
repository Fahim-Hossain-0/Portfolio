"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Github, Linkedin, Mail, MapPin, Moon, Send, Sun, MessageCircle, Facebook, Instagram, ArrowUpRight } from "lucide-react"
import { PORTFOLIO } from "@/lib/data"

function Footerdemo() {
  const [isDarkMode, setIsDarkMode] = React.useState(true)

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDarkMode])

  return (
    <footer id="contact" className="relative border-t border-white/10 bg-[#07090e] text-foreground transition-colors duration-300">
      <div className="container mx-auto px-6 py-16 md:px-12 lg:px-20 max-w-7xl">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <h2 className="mb-4 text-2xl md:text-3xl font-medium tracking-tight text-white">
              Stay Connected
            </h2>
            <p className="mb-6 text-sm font-light text-muted-foreground leading-relaxed">
              Join our newsletter or drop your email to connect for projects and collaborations.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="relative">
              <Input
                type="email"
                placeholder="Enter your email"
                className="pr-12 backdrop-blur-sm border-white/15 bg-white/[0.03] text-white placeholder:text-white/40 focus-visible:ring-amberGlow"
              />
              <Button
                type="submit"
                size="icon"
                className="absolute right-1 top-1 h-7 w-7 rounded-full bg-amberGlow text-obsidian transition-transform hover:scale-105"
              >
                <Send className="h-3.5 w-3.5" />
                <span className="sr-only">Subscribe</span>
              </Button>
            </form>
            <div className="absolute -right-4 top-0 h-24 w-24 rounded-full bg-amberGlow/10 blur-2xl" />
          </div>

          <div>
            <h3 className="mb-4 text-lg font-medium text-white tracking-tight">Quick Links</h3>
            <nav className="space-y-2.5 text-sm font-light">
              <a href="#story" className="block text-muted-foreground transition-colors hover:text-white">
                Story
              </a>
              <a href="#projects" className="block text-muted-foreground transition-colors hover:text-white">
                Featured Work
              </a>
              <a href="#capabilities" className="block text-muted-foreground transition-colors hover:text-white">
                Capabilities
              </a>
              <a href="#faq" className="block text-muted-foreground transition-colors hover:text-white">
                FAQ
              </a>
            </nav>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-medium text-white tracking-tight">Contact Us</h3>
            <address className="space-y-2.5 text-sm font-light not-italic text-muted-foreground">
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amberGlow shrink-0" />
                <span>{PORTFOLIO.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-amberGlow shrink-0" />
                <a href={`mailto:${PORTFOLIO.email}`} className="hover:text-white transition-colors">
                  {PORTFOLIO.email}
                </a>
              </p>
            </address>
          </div>

          <div className="relative">
            <h3 className="mb-4 text-lg font-medium text-white tracking-tight">Follow Us</h3>
            <div className="mb-6 flex flex-wrap gap-2">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={PORTFOLIO.socials[0].href} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-white/15 bg-white/[0.03] text-white hover:bg-white/10 hover:text-white">
                        <Github className="h-4 w-4" />
                        <span className="sr-only">GitHub</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow on GitHub</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={PORTFOLIO.socials[1].href} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-white/15 bg-white/[0.03] text-white hover:bg-white/10 hover:text-white">
                        <MessageCircle className="h-4 w-4" />
                        <span className="sr-only">WhatsApp</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Chat on WhatsApp</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={PORTFOLIO.socials[2].href} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-white/15 bg-white/[0.03] text-white hover:bg-white/10 hover:text-white">
                        <Facebook className="h-4 w-4" />
                        <span className="sr-only">Facebook</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect on Facebook</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={PORTFOLIO.socials[3].href} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-white/15 bg-white/[0.03] text-white hover:bg-white/10 hover:text-white">
                        <Instagram className="h-4 w-4" />
                        <span className="sr-only">Instagram</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Follow on Instagram</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a href={PORTFOLIO.socials[4].href} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="icon" className="rounded-full border-white/15 bg-white/[0.03] text-white hover:bg-white/10 hover:text-white">
                        <Linkedin className="h-4 w-4" />
                        <span className="sr-only">LinkedIn</span>
                      </Button>
                    </a>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Connect on LinkedIn</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4 text-white/70" />
              <Switch
                id="dark-mode"
                checked={isDarkMode}
                onCheckedChange={setIsDarkMode}
              />
              <Moon className="h-4 w-4 text-white/70" />
              <Label htmlFor="dark-mode" className="sr-only">
                Toggle dark mode
              </Label>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-center md:flex-row">
          <p className="text-sm font-light text-muted-foreground">
            © {new Date().getFullYear()} {PORTFOLIO.name}. All rights reserved.
          </p>
          <nav className="flex gap-6 text-sm font-light text-muted-foreground">
            <a href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Cookie Settings
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export { Footerdemo }
