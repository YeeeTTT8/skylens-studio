"use client";

import { useRef, useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import FadeUp from "@/components/FadeUp";
import TiltCard from "@/components/TiltCard";
import MagneticButton from "@/components/MagneticButton";
import { ArrowRight, ArrowUpRight, Play, Camera, Film, Smartphone, Scissors } from "lucide-react";

/* Dynamic import — 3D scene (client-only) */
const HeroScene = dynamic(() => import("@/components/HeroScene"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-obsidian" />,
});

/* ── Animated word reveal ── */
function WordReveal({ words, className = "", delay = 0 }: { words: string[]; className?: string; delay?: number }) {
  return (
    <>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.28em]">
          <motion.span
            className={`inline-block ${className}`}
            initial={{ y: "110%", skewY: 4 }}
            animate={{ y: "0%", skewY: 0 }}
            transition={{ duration: 1, delay: delay + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </>
  );
}

/* ── Count-up stat ── */
function CountUp({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = end / 60;
        const timer = setInterval(() => {
          start = Math.min(start + step, end);
          setCount(Math.round(start));
          if (start >= end) clearInterval(timer);
        }, 25);
      }
    });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── Stock image data (Unsplash) ── */
const PORTFOLIO = [
  {
    title: "Nizam Heritage Hotels",
    cat: "Brand Film",
    year: "2024",
    src: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=900&q=80&auto=format&fit=crop",
    alt: "Nizam Heritage Hotels brand film",
    span: "col-span-12 md:col-span-5",
    rows: "row-span-2",
  },
  {
    title: "Silk & Stone Couture",
    cat: "Photography",
    year: "2024",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80&auto=format&fit=crop",
    alt: "Silk and Stone fashion photography",
    span: "col-span-6 md:col-span-4",
    rows: "row-span-1",
  },
  {
    title: "Telangana Tourism",
    cat: "Campaign",
    year: "2023",
    src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=700&q=80&auto=format&fit=crop",
    alt: "Telangana tourism campaign",
    span: "col-span-6 md:col-span-3",
    rows: "row-span-1",
  },
  {
    title: "Aurum Fine Jewellery",
    cat: "Social Content",
    year: "2024",
    src: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700&q=80&auto=format&fit=crop",
    alt: "Aurum jewellery social content",
    span: "col-span-6 md:col-span-4",
    rows: "row-span-1",
  },
  {
    title: "Deccan Threads",
    cat: "Brand Film",
    year: "2023",
    src: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=700&q=80&auto=format&fit=crop",
    alt: "Deccan Threads brand film",
    span: "col-span-6 md:col-span-3",
    rows: "row-span-1",
  },
];

const SERVICES = [
  {
    icon: Film,
    num: "01",
    title: "Brand Films",
    desc: "Cinema-grade storytelling that embeds your brand in the viewer's memory forever.",
    img: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&q=80&auto=format&fit=crop",
  },
  {
    icon: Camera,
    num: "02",
    title: "Photography",
    desc: "Editorial and commercial imagery at the intersection of art and commerce.",
    img: "https://images.unsplash.com/photo-1452780212658-c8b1dc20a6c4?w=600&q=80&auto=format&fit=crop",
  },
  {
    icon: Smartphone,
    num: "03",
    title: "Social Content",
    desc: "High-production reels built for scroll-stopping digital performance.",
    img: "https://images.unsplash.com/photo-1504270997636-07ddfbd48945?w=600&q=80&auto=format&fit=crop",
  },
  {
    icon: Scissors,
    num: "04",
    title: "Post-Production",
    desc: "Colour grade, VFX, and sound design — the invisible half of greatness.",
    img: "https://images.unsplash.com/photo-1536240478700-b869ad10e2ab?w=600&q=80&auto=format&fit=crop",
  },
];

const MARQUEE = ["Brand Films", "Photography", "Social Content", "Post Production", "Campaign Strategy", "Event Coverage", "Visual Identity", "Creative Direction"];

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const textY = useTransform(heroScroll, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(heroScroll, [0, 0.75], [1, 0]);

  const [hoveredWork, setHoveredWork] = useState<number | null>(null);

  return (
    <div className="bg-obsidian overflow-hidden">

      {/* ══════════════════════════════════════════
          HERO — full 3D viewport
      ══════════════════════════════════════════ */}
      <section ref={heroRef} className="relative h-screen min-h-[700px] overflow-hidden flex items-center">

        {/* 3D Canvas — fills entire hero */}
        <div className="absolute inset-0 z-0">
          <HeroScene />
        </div>

        {/* Gradient vignette over canvas */}
        <div className="absolute inset-0 z-[1] pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 60% 50%, transparent 20%, rgba(10,9,8,0.55) 70%, rgba(10,9,8,0.92) 100%)" }}
        />
        <div className="absolute bottom-0 left-0 right-0 h-48 z-[1] pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, #0A0908)" }}
        />

        {/* Text content */}
        <motion.div
          style={{ y: textY, opacity: heroOpacity }}
          className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24"
        >
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex items-center gap-4 mb-8"
          >
            <motion.span
              initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="block h-px w-12 bg-gold origin-left"
            />
            <span className="text-gold text-[11px] tracking-[0.4em] uppercase font-medium">
              Hyderabad's Premium Production House
            </span>
          </motion.div>

          {/* Giant display heading */}
          <h1
            className="font-display font-semibold leading-[0.88] mb-10"
            style={{ fontFamily: "var(--font-bodoni)", fontSize: "clamp(64px, 10.5vw, 148px)" }}
          >
            <div className="text-cream">
              <WordReveal words={["We", "Frame"]} delay={0.5} />
            </div>
            <div>
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block text-gold-shimmer italic"
              >
                Stories
              </motion.span>
            </div>
            <div className="text-cream">
              <WordReveal words={["Worth", "Seeing."]} delay={0.9} />
            </div>
          </h1>

          {/* Bottom row */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-8 mt-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.7 }}
              className="text-stone-light text-lg leading-relaxed max-w-xs"
            >
              Brand films · Photography · Social campaigns — for brands that refuse to be ordinary.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 0.7 }}
              className="flex items-center gap-4 flex-shrink-0"
            >
              <MagneticButton>
                <Link href="/work"
                  className="group flex items-center gap-3 px-8 py-4 bg-gold text-obsidian font-semibold text-[11px] tracking-[0.3em] uppercase rounded-full hover:bg-gold-light shadow-[0_0_50px_rgba(202,138,4,0.35)] hover:shadow-[0_0_70px_rgba(202,138,4,0.55)] transition-all duration-300"
                >
                  View Work <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link href="/contact"
                  className="flex items-center gap-3 px-8 py-4 border border-white/20 text-cream text-[11px] tracking-[0.3em] uppercase rounded-full hover:border-gold/50 hover:text-gold backdrop-blur-sm transition-all duration-300"
                >
                  Let&apos;s Talk
                </Link>
              </MagneticButton>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-stone text-[9px] tracking-[0.4em] uppercase">Scroll</span>
          <motion.div
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="w-px h-10 bg-gradient-to-b from-gold to-transparent origin-top"
          />
        </motion.div>

        {/* Side label */}
        <motion.p
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
          className="absolute bottom-10 right-6 z-10 text-stone text-[9px] tracking-[0.35em] uppercase hidden md:block"
          style={{ writingMode: "vertical-rl" }}
        >
          Est. 2016 · Film Nagar, Hyderabad
        </motion.p>
      </section>

      {/* ══════════════════════════════════════════
          MARQUEE STRIP
      ══════════════════════════════════════════ */}
      <div className="border-y border-obsidian-4/25 py-5 overflow-hidden">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <div key={i} className="flex items-center gap-8 px-8 whitespace-nowrap">
              <span className="text-stone text-[11px] tracking-[0.3em] uppercase">{item}</span>
              <span className="text-gold/35">✦</span>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════════
          STATS
      ══════════════════════════════════════════ */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {[
            { end: 200, suffix: "+", label: "Projects Delivered" },
            { end: 8, suffix: "+", label: "Years of Craft" },
            { end: 50, suffix: "+", label: "Brand Partners" },
            { end: 12, suffix: "", label: "Industry Awards" },
          ].map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.1}>
              <TiltCard intensity={6}>
                <div className="glass-card rounded-2xl p-8 text-center gold-border-glow">
                  <div
                    className="text-5xl md:text-6xl font-display font-semibold text-gold-shimmer mb-2 leading-none"
                    style={{ fontFamily: "var(--font-bodoni)" }}
                  >
                    <CountUp end={s.end} suffix={s.suffix} />
                  </div>
                  <div className="text-stone text-[10px] tracking-[0.3em] uppercase mt-3">{s.label}</div>
                </div>
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SERVICES with stock photos
      ══════════════════════════════════════════ */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <FadeUp>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-10 h-px bg-gold" />
            <span className="text-gold text-[11px] tracking-[0.35em] uppercase">What We Do</span>
          </div>
          <h2
            className="text-5xl md:text-[72px] font-display font-semibold text-cream leading-[0.9] mb-14"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Content That<br /><span className="italic text-gold-shimmer">Moves People</span>
          </h2>
        </FadeUp>

        <div className="grid md:grid-cols-2 gap-5">
          {SERVICES.map((s, i) => (
            <FadeUp key={s.num} delay={i * 0.1}>
              <TiltCard intensity={7}>
                <div className="relative rounded-2xl overflow-hidden group cursor-pointer border border-obsidian-4/40 hover:border-gold/25 transition-all duration-500 h-[340px]">
                  {/* Stock photo */}
                  <Image
                    src={s.img}
                    alt={s.title}
                    fill
                    className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700 brightness-[0.35] group-hover:brightness-[0.45]"
                  />
                  {/* Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-transparent" />

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-11 h-11 rounded-full border border-gold/30 bg-obsidian/60 backdrop-blur-sm flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-400">
                        <s.icon size={18} className="text-gold" />
                      </div>
                      <span className="text-gold/20 text-5xl font-display font-bold select-none"
                        style={{ fontFamily: "var(--font-bodoni)" }}>
                        {s.num}
                      </span>
                    </div>
                    <h3 className="text-cream text-2xl font-display font-semibold mb-2"
                      style={{ fontFamily: "var(--font-bodoni)" }}>
                      {s.title}
                    </h3>
                    <p className="text-stone-light text-sm leading-relaxed mb-5">{s.desc}</p>
                    <div className="flex items-center gap-2 text-gold text-[10px] tracking-[0.3em] uppercase opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      Explore Service <ArrowRight size={11} />
                    </div>
                  </div>
                </div>
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          PORTFOLIO GRID — real images
      ══════════════════════════════════════════ */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <FadeUp className="flex items-end justify-between mb-14 flex-wrap gap-6">
          <div>
            <div className="flex items-center gap-4 mb-3">
              <div className="w-10 h-px bg-gold" />
              <span className="text-gold text-[11px] tracking-[0.35em] uppercase">Our Work</span>
            </div>
            <h2 className="text-5xl md:text-[72px] font-display font-semibold text-cream leading-[0.9]"
              style={{ fontFamily: "var(--font-bodoni)" }}>
              Selected<br /><span className="italic">Projects</span>
            </h2>
          </div>
          <Link href="/work"
            className="group flex items-center gap-2 text-stone hover:text-gold text-[11px] tracking-[0.3em] uppercase border-b border-stone/20 hover:border-gold/40 pb-1 transition-all">
            Full Portfolio <ArrowUpRight size={13} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </FadeUp>

        <div className="grid grid-cols-12 gap-3" style={{ gridTemplateRows: "300px 280px" }}>
          {PORTFOLIO.map((p, i) => (
            <motion.div
              key={p.title}
              className={`${p.span} ${p.rows} relative overflow-hidden rounded-2xl group cursor-pointer`}
              onHoverStart={() => setHoveredWork(i)}
              onHoverEnd={() => setHoveredWork(null)}
              whileHover={{ zIndex: 10 }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
              <AnimatePresence>
                {hoveredWork === i && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-gold/8"
                  />
                )}
              </AnimatePresence>

              {/* Play icon for film/campaign */}
              {(p.cat === "Brand Film" || p.cat === "Campaign") && (
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-gold/40 bg-obsidian/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-400">
                  <Play size={18} className="text-gold ml-1" fill="#CA8A04" />
                </div>
              )}

              {/* Corner arrow */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/20 bg-obsidian/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <ArrowUpRight size={14} className="text-cream" />
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-400">
                <p className="text-gold text-[9px] tracking-[0.3em] uppercase mb-1">{p.cat} · {p.year}</p>
                <h3 className="text-cream font-display text-lg font-semibold"
                  style={{ fontFamily: "var(--font-bodoni)" }}>{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SHOWREEL — full-bleed cinematic still
      ══════════════════════════════════════════ */}
      <section className="py-6 px-6 max-w-7xl mx-auto">
        <FadeUp>
          <div className="relative rounded-3xl overflow-hidden h-[500px] md:h-[600px] group cursor-pointer">
            <Image
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1600&q=85&auto=format&fit=crop"
              alt="Skylens Studio showreel"
              fill
              className="object-cover scale-105 group-hover:scale-100 transition-transform duration-1000 brightness-[0.45] group-hover:brightness-[0.55]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/30" />

            {/* Pulsing rings */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              {[0, 1, 2].map((j) => (
                <motion.div
                  key={j}
                  className="absolute rounded-full border border-gold/20"
                  style={{
                    width: 80 + j * 90, height: 80 + j * 90,
                    top: -(40 + j * 45), left: -(40 + j * 45),
                  }}
                  animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.15, 0.6] }}
                  transition={{ repeat: Infinity, duration: 2.5 + j, delay: j * 0.7 }}
                />
              ))}
            </div>

            {/* Play */}
            <motion.div
              whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.95 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gold/15 border-2 border-gold/50 backdrop-blur-sm flex items-center justify-center hover:bg-gold/25 hover:border-gold transition-all duration-300"
            >
              <Play size={30} className="text-gold ml-2" fill="#CA8A04" />
            </motion.div>

            {/* Text */}
            <div className="absolute bottom-10 left-10 right-10 flex items-end justify-between">
              <div>
                <p className="text-gold text-[10px] tracking-[0.4em] uppercase mb-2">2024 Showreel</p>
                <h2 className="text-cream text-4xl md:text-5xl font-display font-semibold italic"
                  style={{ fontFamily: "var(--font-bodoni)" }}>
                  Watch Our Work
                </h2>
              </div>
              <span className="text-stone text-sm hidden md:block">3 min · Full reel</span>
            </div>
          </div>
        </FadeUp>
      </section>

      {/* ══════════════════════════════════════════
          PHILOSOPHY QUOTE
      ══════════════════════════════════════════ */}
      <section className="py-32 relative overflow-hidden">
        <div className="aurora absolute inset-0">
          <div className="aurora-blob" />
        </div>
        <FadeUp className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-gold text-[10px] tracking-[0.45em] uppercase mb-8">Our Philosophy</p>
          <blockquote
            className="text-3xl md:text-[48px] font-display font-medium text-cream leading-[1.2] italic"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            &ldquo;Every frame is a decision. Every decision is a statement. We don&apos;t pick up the camera until we understand the soul of your brand.&rdquo;
          </blockquote>
          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="w-12 h-px bg-gold/30" />
            <span className="text-stone text-sm">Kiran Skylens · Founder &amp; Creative Director</span>
            <div className="w-12 h-px bg-gold/30" />
          </div>
        </FadeUp>
      </section>

      {/* ══════════════════════════════════════════
          CLIENTS STRIP
      ══════════════════════════════════════════ */}
      <section className="py-12 border-y border-obsidian-4/20 max-w-7xl mx-auto px-6">
        <FadeUp className="text-center mb-8">
          <span className="text-stone text-[10px] tracking-[0.4em] uppercase">Brands We&apos;ve Worked With</span>
        </FadeUp>
        <div className="flex flex-wrap justify-center gap-x-14 gap-y-6">
          {["Nizam Hotels", "Silk & Stone", "Telangana Tourism", "Aurum Jewels", "Deccan Threads", "Minerva Spirits", "Lattice Architecture", "Olive & Grain"].map((b) => (
            <FadeUp key={b}>
              <span className="text-obsidian-4 hover:text-stone-light transition-colors duration-300 text-sm tracking-widest uppercase font-light cursor-default">
                {b}
              </span>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          CTA — final
      ══════════════════════════════════════════ */}
      <section className="relative py-40 overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1505739998589-00fc191ce01d?w=1600&q=80&auto=format&fit=crop"
            alt="Studio background"
            fill
            className="object-cover brightness-[0.12]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-transparent to-obsidian" />
        </div>

        <div className="aurora absolute inset-0 z-[1]">
          <div className="aurora-blob" />
          <div className="aurora-blob" />
        </div>

        <FadeUp className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <p className="text-gold text-[10px] tracking-[0.45em] uppercase mb-6">Ready to Create?</p>
          <h2
            className="text-6xl md:text-[100px] font-display font-semibold text-cream leading-[0.88] mb-8"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Let&apos;s Build<br /><span className="italic text-gold-shimmer">Your Vision.</span>
          </h2>
          <p className="text-stone-light text-lg mb-12 max-w-lg mx-auto leading-relaxed">
            From concept to delivery — every frame handled with intention. Based in Hyderabad, working worldwide.
          </p>
          <MagneticButton>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 px-12 py-5 bg-gold text-obsidian font-semibold text-[11px] tracking-[0.3em] uppercase rounded-full hover:bg-gold-light transition-all duration-300 shadow-[0_0_80px_rgba(202,138,4,0.4)] hover:shadow-[0_0_120px_rgba(202,138,4,0.6)]"
            >
              Start a Conversation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </MagneticButton>
        </FadeUp>
      </section>
    </div>
  );
}
