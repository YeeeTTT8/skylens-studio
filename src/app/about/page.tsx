"use client";

import { motion } from "framer-motion";
import FadeUp from "@/components/FadeUp";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Eye, Zap, Heart } from "lucide-react";

const values = [
  {
    icon: Eye,
    title: "Vision First",
    desc: "Every project starts with deep listening. We don't pick up the camera until we understand the soul of the brand.",
  },
  {
    icon: Zap,
    title: "Precision Craft",
    desc: "From lighting setup to colour grade, every detail is considered, debated, and refined until it's right.",
  },
  {
    icon: Heart,
    title: "Genuine Care",
    desc: "We treat every client's brand as if it were our own. The work has to mean something — or we're not interested.",
  },
];

const team = [
  {
    name: "Kiran Skylens",
    role: "Founder & Creative Director",
    bio: "15 years behind the lens across advertising, documentary, and brand filmmaking.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80&auto=format&fit=crop&crop=face",
  },
  {
    name: "Anjali Rao",
    role: "Director of Photography",
    bio: "Former assistant to award-winning cinematographers. Obsessed with natural light.",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80&auto=format&fit=crop&crop=face",
  },
  {
    name: "Dev Sharma",
    role: "Post-Production Lead",
    bio: "Colour science, motion graphics, and sound design — the invisible half of storytelling.",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80&auto=format&fit=crop&crop=face",
  },
  {
    name: "Meera Nair",
    role: "Brand Strategy & Production",
    bio: "Bridges the gap between a brand's identity and the story we're about to tell.",
    img: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80&auto=format&fit=crop&crop=face",
  },
];

const milestones = [
  { year: "2016", event: "Studio founded in Film Nagar, Hyderabad" },
  { year: "2018", event: "First national brand campaign — Telangana Tourism" },
  { year: "2020", event: "Launched dedicated post-production facility" },
  { year: "2022", event: "FICCI Frames Best Brand Film award" },
  { year: "2024", event: "Expanded to full-service content production" },
];

export default function AboutPage() {
  return (
    <div className="bg-obsidian pt-24">
      {/* ── Hero ── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-gold/5 blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-gold/3 blur-[100px]" />
        </div>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase">Our Story</span>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1
                className="text-5xl md:text-7xl font-display font-semibold text-cream leading-[0.95] mb-8"
                style={{ fontFamily: "var(--font-bodoni)" }}
              >
                Built on<br />
                <span className="italic text-gold-shimmer">Obsession</span><br />
                &amp; Craft.
              </h1>
              <p className="text-stone-light text-lg leading-relaxed mb-6">
                Skylens Studio was born from a single conviction: that Indian brands deserve
                world-class visual storytelling. We set up shop in Hyderabad&apos;s Film Nagar in
                2016, surrounded by the city&apos;s storied film heritage — and we&apos;ve never looked back.
              </p>
              <p className="text-stone leading-relaxed">
                Today we&apos;re a full-service production house — strategy, creative direction,
                production, and post — handling it all with the same obsessive attention to
                detail that defined us from day one.
              </p>
            </motion.div>

            {/* Studio visual — real stock photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1601597111158-2fceff292cdc?w=800&q=80&auto=format&fit=crop"
                  alt="Skylens Studio production team at work"
                  fill
                  className="object-cover brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                {/* Corner frames */}
                <div className="absolute top-6 left-6 w-16 h-16 border-l border-t border-gold/50" />
                <div className="absolute bottom-6 right-6 w-16 h-16 border-r border-b border-gold/50" />
                {/* Bottom text */}
                <div className="absolute bottom-8 left-8">
                  <p className="text-gold text-[10px] tracking-[0.4em] uppercase mb-1">Est. 2016</p>
                  <p className="text-cream text-sm font-display italic" style={{ fontFamily: "var(--font-bodoni)" }}>Film Nagar, Hyderabad</p>
                </div>
              </div>
              {/* Floating stat */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -bottom-6 -left-6 glass-card rounded-xl p-5 shadow-xl border border-gold/20"
              >
                <div className="text-3xl font-display font-semibold text-gold" style={{ fontFamily: "var(--font-bodoni)" }}>200+</div>
                <div className="text-stone text-xs tracking-wider mt-1">Projects Delivered</div>
              </motion.div>
              {/* Second floating stat */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -top-6 -right-6 glass-card rounded-xl p-5 shadow-xl border border-gold/20"
              >
                <div className="text-3xl font-display font-semibold text-gold" style={{ fontFamily: "var(--font-bodoni)" }}>8+</div>
                <div className="text-stone text-xs tracking-wider mt-1">Years of Craft</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 bg-obsidian-2/30">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">Our Principles</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-cream leading-tight" style={{ fontFamily: "var(--font-bodoni)" }}>
              How We Work
            </h2>
          </FadeUp>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <FadeUp key={v.title} delay={i * 0.15}>
                <div className="glass-card rounded-2xl p-8 h-full gold-border-glow hover:border-gold/30 transition-all duration-400">
                  <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-400">
                    <v.icon size={20} className="text-gold" />
                  </div>
                  <h3 className="text-cream text-xl font-display font-semibold mb-3" style={{ fontFamily: "var(--font-bodoni)" }}>{v.title}</h3>
                  <p className="text-stone text-sm leading-relaxed">{v.desc}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <FadeUp className="mb-14">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-gold" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase">Our Journey</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-semibold text-cream leading-tight" style={{ fontFamily: "var(--font-bodoni)" }}>
            Milestones
          </h2>
        </FadeUp>

        <div className="relative">
          <div className="absolute left-[72px] top-0 bottom-0 w-px bg-gold/15" />
          <div className="space-y-10">
            {milestones.map((m, i) => (
              <FadeUp key={m.year} delay={i * 0.1}>
                <div className="flex gap-8 items-start">
                  <div className="w-[72px] text-right flex-shrink-0 text-gold font-display text-lg font-semibold" style={{ fontFamily: "var(--font-bodoni)" }}>
                    {m.year}
                  </div>
                  <div className="relative flex-shrink-0 w-3 h-3 rounded-full bg-gold mt-1.5 ring-4 ring-obsidian shadow-[0_0_10px_rgba(202,138,4,0.6)]" />
                  <p className="text-stone-light leading-relaxed pt-0.5">{m.event}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-24 bg-obsidian-2/30">
        <div className="max-w-7xl mx-auto px-6">
          <FadeUp className="mb-14">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-gold" />
              <span className="text-gold text-xs tracking-[0.3em] uppercase">The Team</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-semibold text-cream leading-tight" style={{ fontFamily: "var(--font-bodoni)" }}>
              The People<br /><span className="italic">Behind the Lens</span>
            </h2>
          </FadeUp>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <FadeUp key={member.name} delay={i * 0.12}>
                <div className="group glass-card rounded-2xl overflow-hidden cursor-pointer hover:border-gold/30 transition-all duration-400">
                  <div className="aspect-square relative overflow-hidden">
                    <Image
                      src={member.img}
                      alt={member.name}
                      fill
                      className="object-cover brightness-75 group-hover:brightness-90 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-cream font-display font-semibold text-lg mb-1" style={{ fontFamily: "var(--font-bodoni)" }}>{member.name}</h3>
                    <p className="text-gold text-[10px] tracking-wider mb-3 uppercase">{member.role}</p>
                    <p className="text-stone text-sm leading-relaxed">{member.bio}</p>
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
          <Image
            src="https://images.unsplash.com/photo-1536240478700-b869ad10e2ab?w=1600&q=80&auto=format&fit=crop"
            alt=""
            fill
            className="object-cover brightness-[0.08]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-transparent to-obsidian" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-gold/8 blur-[80px]" />
        </div>
        <FadeUp className="relative z-10 max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-display font-semibold text-cream mb-6 leading-tight" style={{ fontFamily: "var(--font-bodoni)" }}>
            Let&apos;s Make<br /><span className="italic text-gold-shimmer">Something Together</span>
          </h2>
          <p className="text-stone-light mb-10 leading-relaxed">
            Tell us about your project — even if it&apos;s just an idea. We&apos;ll help shape it into something worth watching.
          </p>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-gold text-obsidian font-medium text-sm tracking-widest uppercase rounded-full hover:bg-gold-light transition-all duration-300 shadow-[0_0_60px_rgba(202,138,4,0.35)] hover:shadow-[0_0_80px_rgba(202,138,4,0.5)]"
          >
            Get in Touch
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeUp>
      </section>
    </div>
  );
}
