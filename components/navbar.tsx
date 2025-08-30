"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Search, ShoppingCart, Linkedin, Instagram, Facebook, Youtube, Menu, X } from "lucide-react"

type ScrollState = {
  hidden: boolean
  compact: boolean
}

function useHeadroom(threshold = 8) {
  const [state, setState] = React.useState<ScrollState>({ hidden: false, compact: false });
  const { scrollY } = useScroll();
  const lastY = React.useRef(0);

  React.useEffect(() => {
    lastY.current = typeof window !== "undefined" ? window.scrollY : 0;
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const y = Math.max(0, latest);
    setState((prevState) => {
      const compact = y > 8;
      const hidden = false;
      if (hidden === prevState.hidden && compact === prevState.compact) return prevState;
      return { hidden, compact };
    });
    lastY.current = y;
  });

  return state;
}

export function Navbar() {
  const { hidden, compact } = useHeadroom(6)
  const [open, setOpen] = React.useState(false)
  const pathname = usePathname()

  React.useEffect(() => setOpen(false), [pathname])
  React.useEffect(() => {
    if (hidden) setOpen(false)
  }, [hidden])

  const links = [
    { label: "Corrverse", href: "/#AboutUs" },
    { label: "Portfolio", href: "/#pricing" },
    { label: "Company", href: "/#about" },
    { label: "Career", href: "/#contact" },
    { label: "News", href: "/#contact" },
  ]

  const MAIN_HEIGHT_EXPANDED = 100 // px
  const MAIN_HEIGHT_COMPACT = 60 // px

  return (
    <header className={cn("sticky top-0 z-50 w-full", "supports-[backdrop-filter]:backdrop-blur")} role="banner">
      {/* Top Bar with Socials */}
      <div className={cn("hidden md:block", "bg-blue-900 text-white/90")}>
        <div className="mx-auto flex max-w-6xl items-center justify-end gap-5 px-4 py-2 text-xs">
          <div className="hidden lg:flex items-center gap-5">
            <Link href="#" className="hover:text-white transition-colors">
              24/7 Service
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              Newsletter
            </Link>
            <Link href="#" className="hover:text-white transition-colors">
              iCorrÂ®
            </Link>
            <div className="ml-1 flex items-center gap-3">
              <a aria-label="LinkedIn" href="#" className="hover:text-white transition-colors">
                <Linkedin size={16} />
              </a>
              <a aria-label="Instagram" href="#" className="hover:text-white transition-colors">
                <Instagram size={16} />
              </a>
              <a aria-label="Facebook" href="#" className="hover:text-white transition-colors">
                <Facebook size={16} />
              </a>
              <a aria-label="YouTube" href="#" className="hover:text-white transition-colors">
                <Youtube size={16} />
              </a>

            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="#" className="hover:text-white transition-colors">
              DE
            </Link>
            <span aria-hidden="true" className="text-white/50">
              |
            </span>
            <Link href="#" className="hover:text-white transition-colors">
              EN
            </Link>
          </div>
        </div>
      </div>

      {/* Main Nav Bar */}
      <motion.div
        className={cn("bg-blue-800 text-white overflow-hidden", compact ? "shadow-sm" : "shadow-none")}
        initial={false}
        animate={{
          height: hidden ? 0 : compact ? MAIN_HEIGHT_COMPACT : MAIN_HEIGHT_EXPANDED,
          y: hidden ? 10 : 0,
        }}
        transition={{
          height: { type: "spring", stiffness: 360, damping: 32, mass: 0.9 },
          y: { type: "tween", duration: 0.2 },
        }}
      >
        <div className="mx-auto grid max-w-6xl grid-cols-12 items-center gap-4 px-4 h-full">
          {/* Empty column for spacing */}
          <div className="col-span-4 sm:col-span-3 md:col-span-2"></div>

          {/* Centered nav links */}
          <nav
            aria-label="Primary"
            className={cn("col-span-8 md:col-span-7 lg:col-span-7", "hidden md:flex items-center justify-center gap-8")}
          >
            {links.map((l) => (
              <Link key={l.label} href={l.href} className="text-sm font-semibold text-white hover:text-white/90">
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Right-side actions */}
          <div className="col-span-8 sm:col-span-5 md:col-span-3 flex items-center justify-end gap-4">
            <Link
              href="#"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border-2 border-white px-4 py-2 text-sm font-semibold",
                "text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
              )}
            >
              <Search size={18} />
              Search
            </Link>
            <Link
              href="#"
              className={cn(
                "hidden sm:inline-flex items-center gap-2 rounded-full border-2 border-white px-4 py-2 text-sm font-semibold",
                "text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
              )}
            >
              <ShoppingCart size={18} />
              Shop
            </Link>
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "md:hidden inline-flex items-center justify-center rounded-md p-2",
                "text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
              )}
            >
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.div>

      {/* Global Logo Container */}
      <div className={cn(
        "absolute z-20 shadow-2xl w-36 ease-in-out duration-300",
        "flex items-center justify-center  bg-white text-blue-800 left-[17%]",
        compact ? "h-32 top-0" : "h-40 -top-4",
      )}>
        <Link href="/" aria-label="Home">
          <img
            src='https://www.bhs-world.com/typo3conf/ext/c3local/Resources/Public/Icons/BHS_logo.svg'
            alt="BHS Logo"
            className={cn("object-contain h-14")}
          />
        </Link>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "md:hidden overflow-hidden bg-blue-800 text-white transition-[max-height] duration-300",
          open ? "max-h-96" : "max-h-0",
        )}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col px-4 pb-4 pt-2">
          <div className="grid grid-cols-1 gap-2">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm font-medium hover:bg-white/10"
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-3">
            <Link
              href="#"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border-2 border-white px-4 py-2 text-sm font-semibold",
                "text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
              )}
            >
              <Search size={18} />
              Search
            </Link>
            <Link
              href="#"
              className={cn(
                "inline-flex items-center gap-2 rounded-full border-2 border-white px-4 py-2 text-sm font-semibold",
                "text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60",
              )}
            >
              <ShoppingCart size={18} />
              Shop
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}