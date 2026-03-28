"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FadeUp from "@/components/FadeUp";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

const categories = ["All", "Brand Film", "Photography", "Social Content", "Campaign"];

const projects = [
  {
    id: 1,
    title: "Nizam Heritage",
    client: "Nizam Heritage Hotels",
    category: "Brand Film",
    year: "2024",
    aspect: "aspect-[4/5]",
    colSpan: "md:col-span-1",
    gradient: "from-[#1a0f00] via-[#2d1a00] to-[#0a0807]",
    featured: true,
  },
  {
    id: 2,
    title: "Silk & Stone",
    client: "Silk & Stone Couture",
    category: "Photography",
    year: "2024",
    aspect: "aspect-square",
    colSpan: "md:col-span-1",
    gradient: "from-[#0a0f1a] via-[#0f1a2d] to-[#0a0807]",
    featured: false,
  },
  {
    id: 3,
    title: "The Gold Coast",
    client: "Telangana Tourism",
    category: "Campaign",
    year: "2023",
    aspect: "aspect-[16/9]",
    colSpan: "md:col-span-2",
    gradient: "from-[#1a1500] via-[#2d2400] to-[#0a0807]",
    featured: true,
  },
  {
    id: 4,
    title: "Aurum Jewels",
    client: "Aurum Fine Jewellery",
    category: "Social Content",
    year: "2024",
    aspect: "aspect-square",
    colSpan: "md:col-span-1",
    gradient: "from-[#0f001a] via-[#1a002d] to-[#0a0807]",
    featured: false,
  },
  {
    id: 5,
    title: "Deccan Threads",
    client: "Deccan Threads Co.",
    category: "Brand Film",
    year: "2023",
    aspect: "aspect-[4/5]",
    colSpan: "md:col-span-1",
    gradient: "from-[#001a0f] via-[#002d1a] to-[#0a0807]",
    featured: false,
  },
  {
    id: 6,
    title: "Minerva Spirits",
    client: "Minerva Spirits Co.",
    category: "Photography",
    year: "2024",
    aspect: "aspect-[4/5]",
    colSpan: "md:col-span-1",
    gradient: "from-[#001a1a] via-[#002d2d] to-[#0a0807]",
    featured: false,
  },
  {
    id: 7,
    title: "Olive & Grain",
    client: "Olive & Grain Restaurants",
    category: "Social Content",
    year: "2023",
    aspect: "aspect-square",
    colSpan: "md:col-span-1",
    gradient: "from-[#0f1a00] via-[#1a2d00] to-[#0a0807]",
    featured: false,
  },
  {
    id: 8,
    title: "Lattice Architects",
    client: "Lattice Architecture",
    category: "Brand Film",
    year: "2022",
    aspect: "aspect-[16/9]",
    colSpan: "md:col-span-2",
    gradient: "from-[#1a1a1a] via-[#242424] to-[#0a0807]",
    featured: true,
  },
];

export default function WorkPage() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="bg-obsidian pt-24">
      {/* ── Hero ── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-gold/4 blur-[100px]" />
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
              Portfolio
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl font-display font-semibold text-cream leading-[0.95] mb-8"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Selected
            <br />
            <span className="italic text-gold">Work.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-stone-light text-lg max-w-lg leading-relaxed"
          >
            A curated collection of projects from 2020–2024.
            Each one built from genuine creative conviction.
          </motion.p>
        </div>
      </section>

      {/* ── Filter ── */}
      <section className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap gap-3"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-5 py-2 rounded-full text-xs font-medium tracking-widest uppercase transition-all duration-200 cursor-pointer ${
                active === cat
                  ? "bg-gold text-obsidian"
                  : "border border-obsidian-4 text-stone hover:border-gold/40 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>
      </section>

      {/* ── Grid ── */}
      <section className="max-w-7xl mx-auto px-6 pb-28">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                className={`${project.colSpan} ${project.aspect} relative overflow-hidden rounded-2xl group cursor-pointer`}
              >
                {/* Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />

                {/* Gold hover overlay */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gold/5" />

                {/* Featured tag */}
                {project.featured && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-gold/20 border border-gold/30 rounded-full">
                    <span className="text-gold text-[10px] tracking-[0.2em] uppercase">Featured</span>
                  </div>
                )}

                {/* Play icon for films/campaigns */}
                {(project.category === "Brand Film" || project.category === "Campaign") && (
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border border-gold/30 bg-obsidian/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                    <Play size={18} className="text-gold ml-1" fill="#CA8A04" />
                  </div>
                )}

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gold text-[10px] tracking-[0.3em] uppercase mb-1">
                        {project.category} · {project.year}
                      </p>
                      <h3
                        className="text-cream font-display text-xl font-semibold"
                        style={{ fontFamily: "var(--font-bodoni)" }}
                      >
                        {project.title}
                      </h3>
                      <p className="text-stone text-xs mt-1">{project.client}</p>
                    </div>
                    <div className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex-shrink-0 ml-4">
                      <ArrowRight size={14} className="text-gold" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p className="text-stone text-sm tracking-widest uppercase">
              No projects in this category yet.
            </p>
          </div>
        )}
      </section>

      {/* ── CTA ── */}
      <section className="py-24 bg-obsidian-2/40 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-gold/5 blur-[100px]" />
        </div>
        <FadeUp className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-4">
            Start Your Project
          </p>
          <h2
            className="text-4xl md:text-5xl font-display font-semibold text-cream mb-6 leading-tight"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Your Brand Deserves
            <br />
            <span className="italic">to Be Seen Like This.</span>
          </h2>
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 px-10 py-5 bg-gold text-obsidian font-medium text-sm tracking-widest uppercase rounded-full hover:bg-gold-light transition-all duration-300 cursor-pointer"
          >
            Work With Us
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </FadeUp>
      </section>
    </div>
  );
}
