"use client";

import { motion } from "framer-motion";
import FadeUp from "@/components/FadeUp";
import Link from "next/link";
import { ArrowRight, Film, Camera, Smartphone, Scissors, Music, Globe } from "lucide-react";

const services = [
  {
    icon: Film,
    number: "01",
    title: "Brand Films",
    tagline: "Cinema-grade storytelling for your brand",
    desc: "We produce end-to-end brand films — from script and storyboard to shoot days and final grade. Whether you need a 30-second TVC or a 5-minute brand manifesto, we deliver work that holds attention and shifts perception.",
    deliverables: ["Script & Storyboard", "Full Production Crew", "On-Location / Studio Shoot", "Colour Grade & Sound Mix", "Master + Platform Cuts"],
    gradient: "from-[#1a0f00] to-[#0a0908]",
  },
  {
    icon: Camera,
    number: "02",
    title: "Editorial Photography",
    tagline: "Images that earn a second look",
    desc: "Product, lifestyle, and campaign photography with an editorial sensibility. We light, direct, and retouch with the same rigour as a fashion shoot — because your brand deserves nothing less.",
    deliverables: ["Art Direction & Mood Boarding", "Studio & Location Shoots", "Full-Day / Half-Day Packages", "Professional Retouching", "Multi-format Delivery"],
    gradient: "from-[#001a0f] to-[#0a0908]",
  },
  {
    icon: Smartphone,
    number: "03",
    title: "Social Content",
    tagline: "Built for scroll-stopping performance",
    desc: "We create Instagram Reels, YouTube Shorts, and platform-native content that performs — not just aesthetically, but algorithmically. High-production value, fast turnaround.",
    deliverables: ["Content Strategy", "Reel / Short-form Production", "Motion Graphics & Captions", "Platform-specific Sizing", "Monthly Content Packages"],
    gradient: "from-[#0f001a] to-[#0a0908]",
  },
  {
    icon: Scissors,
    number: "04",
    title: "Post-Production",
    tagline: "Where raw footage becomes art",
    desc: "Our post team handles offline edit, colour science, VFX, and sound design. Bring us your raw rushes and we&apos;ll deliver a polished master that exceeds broadcast standards.",
    deliverables: ["Offline & Online Editing", "DaVinci Resolve Colour Grade", "VFX & Motion Graphics", "Sound Design & Mix", "Deliverables in Any Format"],
    gradient: "from-[#001a1a] to-[#0a0908]",
  },
  {
    icon: Music,
    number: "05",
    title: "Event Coverage",
    tagline: "Capturing moments that matter",
    desc: "Corporate events, product launches, and experiential activations — we cover them with a documentary eye and a cinematic lens. Fast turnaround highlight reels included.",
    deliverables: ["Multi-camera Setup", "Live Streaming Options", "Same-day Highlight Reel", "Photography Coverage", "Full Event Archive"],
    gradient: "from-[#1a1a00] to-[#0a0908]",
  },
  {
    icon: Globe,
    number: "06",
    title: "Campaign Strategy",
    tagline: "From brief to brilliant",
    desc: "Not just execution — we help brands build the creative strategy before a single light is set up. Our creative directors work with your team to define the campaign concept, messaging, and visual language.",
    deliverables: ["Creative Brief Development", "Visual Identity Alignment", "Campaign Concept & Moodboard", "Multi-channel Strategy", "Performance Metrics Framework"],
    gradient: "from-[#0f0a1a] to-[#0a0908]",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-obsidian pt-24">
      {/* ── Hero ── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full bg-gold/4 blur-[120px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase">
              What We Offer
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl font-display font-semibold text-cream leading-[0.95] mb-8"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Full-Service
            <br />
            <span className="italic text-gold">Production.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-stone-light text-xl leading-relaxed max-w-xl"
          >
            From creative concept to final delivery, every discipline under one roof.
            No hand-offs, no dropped balls.
          </motion.p>
        </div>
      </section>

      {/* ── Services List ── */}
      <section className="pb-28 max-w-7xl mx-auto px-6">
        <div className="space-y-8">
          {services.map((s, i) => (
            <FadeUp key={s.number} delay={i * 0.08}>
              <div className="glass-card rounded-2xl overflow-hidden group hover:border-gold/30 transition-all duration-500 cursor-pointer">
                <div className="grid md:grid-cols-[1fr_1.6fr] gap-0">
                  {/* Left panel */}
                  <div className={`bg-gradient-to-br ${s.gradient} p-10 flex flex-col justify-between min-h-[260px]`}>
                    <div className="flex items-start justify-between">
                      <div className="w-12 h-12 rounded-full border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                        <s.icon size={20} className="text-gold" />
                      </div>
                      <span
                        className="text-4xl font-display font-semibold text-cream/10 group-hover:text-cream/20 transition-colors"
                        style={{ fontFamily: "var(--font-bodoni)" }}
                      >
                        {s.number}
                      </span>
                    </div>
                    <div>
                      <h2
                        className="text-3xl font-display font-semibold text-cream mb-2"
                        style={{ fontFamily: "var(--font-bodoni)" }}
                      >
                        {s.title}
                      </h2>
                      <p className="text-gold text-sm italic">{s.tagline}</p>
                    </div>
                  </div>

                  {/* Right panel */}
                  <div className="p-10 flex flex-col justify-between">
                    <p className="text-stone-light leading-relaxed text-base mb-8">
                      {s.desc}
                    </p>
                    <div>
                      <p className="text-stone text-xs tracking-[0.3em] uppercase mb-4">
                        What&apos;s Included
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {s.deliverables.map((d) => (
                          <li key={d} className="flex items-center gap-2 text-cream-dark text-sm">
                            <div className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── Process ── */}
      <section className="py-24 bg-obsidian-2/40">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="mb-14 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">
                How It Works
              </span>
              <div className="w-8 h-px bg-gold" />
            </div>
            <h2
              className="text-4xl md:text-5xl font-display font-semibold text-cream"
              style={{ fontFamily: "var(--font-bodoni)" }}
            >
              Our Process
            </h2>
          </FadeUp>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", desc: "We listen first. Deep-dive into your brand, audience, and goals." },
              { step: "02", title: "Creative", desc: "Concept development, moodboards, storyboards, and production plan." },
              { step: "03", title: "Production", desc: "Shoot days, direction, and capturing every frame with intention." },
              { step: "04", title: "Delivery", desc: "Post-production, revisions, and format-optimised final delivery." },
            ].map((p, i) => (
              <FadeUp key={p.step} delay={i * 0.12}>
                <div className="relative">
                  {i < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-gold/30 to-transparent z-0" />
                  )}
                  <div className="glass-card rounded-2xl p-8 relative z-10">
                    <div
                      className="text-5xl font-display font-semibold text-gold/20 mb-4 leading-none"
                      style={{ fontFamily: "var(--font-bodoni)" }}
                    >
                      {p.step}
                    </div>
                    <h3
                      className="text-cream font-display text-xl font-semibold mb-3"
                      style={{ fontFamily: "var(--font-bodoni)" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-stone text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-gold/5 blur-[120px]" />
        </div>
        <FadeUp className="max-w-2xl mx-auto px-6 text-center">
          <h2
            className="text-4xl md:text-6xl font-display font-semibold text-cream mb-6 leading-tight"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Ready to
            <br />
            <span className="italic text-gold">Get Started?</span>
          </h2>
          <p className="text-stone-light mb-10 leading-relaxed">
            Tell us what you need and we&apos;ll put together a custom proposal within 48 hours.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-gold text-obsidian font-medium text-sm tracking-widest uppercase rounded-full hover:bg-gold-light transition-all duration-300 cursor-pointer"
          >
            Request a Proposal
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeUp>
      </section>
    </div>
  );
}
