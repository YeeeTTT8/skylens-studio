"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import FadeUp from "@/components/FadeUp";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    label: "Studio",
    value: "Film Nagar, Hyderabad\nTelangana 500033, India",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 98765 43210",
  },
  {
    icon: Mail,
    label: "Email",
    value: "hello@skylens.studio",
  },
];

const projectTypes = [
  "Brand Film",
  "Photography",
  "Social Content",
  "Post-Production",
  "Event Coverage",
  "Campaign Strategy",
  "Other",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    type: "",
    budget: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-obsidian-3/50 border border-obsidian-4/60 rounded-xl px-5 py-4 text-cream placeholder-stone focus:outline-none focus:border-gold/50 transition-colors duration-200 text-sm";

  return (
    <div className="bg-obsidian pt-24">
      {/* ── Hero ── */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/3 w-[500px] h-[400px] rounded-full bg-gold/4 blur-[120px]" />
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
              Let&apos;s Connect
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl font-display font-semibold text-cream leading-[0.95]"
            style={{ fontFamily: "var(--font-bodoni)" }}
          >
            Start a
            <br />
            <span className="italic text-gold">Conversation.</span>
          </motion.h1>
        </div>
      </section>

      {/* ── Content ── */}
      <section className="pb-28 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-[1fr_1.5fr] gap-16">
          {/* Left: Info */}
          <div>
            <FadeUp>
              <p className="text-stone-light leading-relaxed mb-12 text-lg">
                Whether you have a fully formed brief or just an idea — we&apos;d love
                to hear from you. We respond to all enquiries within 24 hours.
              </p>
            </FadeUp>

            <div className="space-y-8 mb-12">
              {contactInfo.map((item, i) => (
                <FadeUp key={item.label} delay={i * 0.1}>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <item.icon size={16} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-stone text-xs tracking-[0.2em] uppercase mb-1">
                        {item.label}
                      </p>
                      <p className="text-cream-dark text-sm leading-relaxed whitespace-pre-line">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* Studio hours */}
            <FadeUp delay={0.35}>
              <div className="glass-card rounded-2xl p-6">
                <h3
                  className="text-cream font-display font-semibold text-lg mb-4"
                  style={{ fontFamily: "var(--font-bodoni)" }}
                >
                  Studio Hours
                </h3>
                <div className="space-y-2 text-sm">
                  {[
                    { day: "Mon – Fri", hours: "9:00 AM – 7:00 PM" },
                    { day: "Saturday", hours: "10:00 AM – 4:00 PM" },
                    { day: "Sunday", hours: "By appointment" },
                  ].map((h) => (
                    <div key={h.day} className="flex justify-between">
                      <span className="text-stone">{h.day}</span>
                      <span className="text-cream-dark">{h.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeUp>
          </div>

          {/* Right: Form */}
          <FadeUp delay={0.2}>
            {submitted ? (
              <div className="glass-card rounded-2xl p-12 flex flex-col items-center justify-center text-center min-h-[500px]">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                >
                  <CheckCircle size={48} className="text-gold mb-6" />
                </motion.div>
                <h3
                  className="text-cream font-display text-3xl font-semibold mb-4"
                  style={{ fontFamily: "var(--font-bodoni)" }}
                >
                  Message Received
                </h3>
                <p className="text-stone leading-relaxed">
                  Thank you for reaching out. We&apos;ll be in touch within 24 hours to discuss
                  your project.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="glass-card rounded-2xl p-8 space-y-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-stone text-xs tracking-[0.2em] uppercase mb-2">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Priya Reddy"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-stone text-xs tracking-[0.2em] uppercase mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="hello@brand.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="company" className="block text-stone text-xs tracking-[0.2em] uppercase mb-2">
                    Brand / Company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Aurum Jewels"
                    className={inputClass}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="type" className="block text-stone text-xs tracking-[0.2em] uppercase mb-2">
                      Project Type
                    </label>
                    <select
                      id="type"
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" className="bg-obsidian-2">Select a type</option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-obsidian-2">
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="budget" className="block text-stone text-xs tracking-[0.2em] uppercase mb-2">
                      Budget Range
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" className="bg-obsidian-2">Select a range</option>
                      {["Under ₹1L", "₹1L – ₹3L", "₹3L – ₹7L", "₹7L – ₹15L", "₹15L+"].map(
                        (b) => (
                          <option key={b} value={b} className="bg-obsidian-2">
                            {b}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-stone text-xs tracking-[0.2em] uppercase mb-2">
                    Tell Us About Your Project *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share your vision, timeline, and any specific requirements..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-4 bg-gold text-obsidian font-medium text-sm tracking-widest uppercase rounded-xl hover:bg-gold-light transition-all duration-300 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                      className="w-4 h-4 border-2 border-obsidian border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      Send Message
                      <Send size={15} />
                    </>
                  )}
                </button>

                <p className="text-stone text-xs text-center">
                  We typically respond within 24 hours on business days.
                </p>
              </form>
            )}
          </FadeUp>
        </div>
      </section>

      {/* ── Map placeholder ── */}
      <section className="border-t border-obsidian-4/30">
        <div className="glass-card mx-0 rounded-none h-64 flex items-center justify-center relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(202,138,4,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(202,138,4,0.8) 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          <div className="text-center z-10">
            <MapPin size={32} className="text-gold mx-auto mb-3 opacity-60" />
            <p
              className="text-cream font-display text-xl font-semibold"
              style={{ fontFamily: "var(--font-bodoni)" }}
            >
              Film Nagar, Hyderabad
            </p>
            <p className="text-stone text-sm mt-1">Telangana, India</p>
          </div>
        </div>
      </section>
    </div>
  );
}
