"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-[200] transition-all duration-500 ${
          scrolled
            ? "top-3 mx-4"
            : "mx-0"
        }`}
      >
        <nav
          className={`flex items-center justify-between px-7 py-4 transition-all duration-500 ${
            scrolled
              ? "glass-card rounded-2xl shadow-[0_8px_60px_rgba(0,0,0,0.7)]"
              : "bg-gradient-to-b from-obsidian/60 to-transparent"
          }`}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 rounded-full border border-gold/50 group-hover:border-gold transition-colors duration-300" />
              <div className="absolute inset-0 rounded-full border border-gold/20 scale-[1.4] group-hover:scale-[1.6] transition-transform duration-500" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-gold group-hover:scale-110 transition-transform duration-300" />
              </div>
            </div>
            <span
              className="text-cream font-display text-[18px] font-semibold tracking-wide group-hover:text-gold transition-colors duration-300"
              style={{ fontFamily: "var(--font-bodoni)" }}
            >
              Skylens
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-9">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative text-[11px] font-medium tracking-[0.3em] uppercase transition-colors duration-200 group ${
                  pathname === l.href ? "text-gold" : "text-stone hover:text-cream"
                }`}
              >
                {l.label}
                {pathname === l.href && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-gold"
                    transition={{ type: "spring", stiffness: 400, damping: 35 }}
                  />
                )}
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/contact"
              className="group flex items-center gap-2 px-5 py-2 rounded-full border border-gold/40 text-gold text-[11px] font-medium tracking-[0.25em] uppercase hover:bg-gold hover:text-obsidian transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-[5px] p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block w-5 h-px bg-cream origin-center"
            />
            <motion.span
              animate={open ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="block w-5 h-px bg-cream"
            />
            <motion.span
              animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
              className="block w-5 h-px bg-cream origin-center"
            />
          </button>
        </nav>
      </motion.header>

      {/* Full-screen mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2.5rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2.5rem)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[150] bg-obsidian-2/97 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <div className="space-y-2 text-center">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.08 }}
                >
                  <Link
                    href={l.href}
                    className={`block text-5xl md:text-6xl font-display font-semibold italic py-2 transition-colors duration-200 ${
                      pathname === l.href ? "text-gold" : "text-cream/70 hover:text-gold"
                    }`}
                    style={{ fontFamily: "var(--font-bodoni)" }}
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute bottom-10 text-stone text-xs tracking-[0.3em] uppercase"
            >
              hello@skylens.studio
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
