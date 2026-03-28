"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

/* Floating ring with 3D CSS transform */
function Ring({
  size, depth, speed, rotX, rotY, opacity = 0.6, thickness = 1,
}: {
  size: number; depth: number; speed: number;
  rotX: number; rotY: number; opacity?: number; thickness?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full border-gold left-1/2 top-1/2"
      style={{
        width: size, height: size,
        marginLeft: -size / 2, marginTop: -size / 2,
        border: `${thickness}px solid rgba(202,138,4,${opacity})`,
        boxShadow: `0 0 ${size * 0.04}px rgba(202,138,4,${opacity * 0.5}), inset 0 0 ${size * 0.02}px rgba(202,138,4,${opacity * 0.2})`,
        rotateX: rotX, rotateY: rotY,
        transformStyle: "preserve-3d",
        z: depth,
      }}
      animate={{ rotateZ: [0, 360] }}
      transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
    />
  );
}

/* Floating crystal diamond */
function Diamond({ x, y, size, delay, duration }: { x: string; y: string; size: number; delay: number; duration: number }) {
  return (
    <motion.div
      className="absolute"
      style={{ left: x, top: y }}
      animate={{ y: [0, -20, 0], rotate: [0, 360] }}
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        style={{
          width: size, height: size,
          background: "linear-gradient(135deg, rgba(202,138,4,0.8) 0%, rgba(234,179,8,0.4) 50%, rgba(202,138,4,0.1) 100%)",
          transform: "rotate(45deg)",
          boxShadow: `0 0 ${size}px rgba(202,138,4,0.4)`,
        }}
      />
    </motion.div>
  );
}

/* Single gold particle */
function Particle({ x, y, delay }: { x: string; y: string; delay: number }) {
  return (
    <motion.div
      className="absolute w-1 h-1 rounded-full bg-gold"
      style={{ left: x, top: y, boxShadow: "0 0 6px rgba(202,138,4,0.8)" }}
      animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], y: [0, -30, -60] }}
      transition={{ duration: 3 + Math.random() * 2, delay, repeat: Infinity, ease: "easeOut" }}
    />
  );
}

/* Main component */
export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  const rotY = useTransform(springX, [-400, 400], [-15, 15]);
  const rotX = useTransform(springY, [-300, 300], [10, -10]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handler = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [mouseX, mouseY]);

  const particles = [
    { x: "10%", y: "20%" }, { x: "25%", y: "60%" }, { x: "40%", y: "15%" },
    { x: "55%", y: "75%" }, { x: "70%", y: "30%" }, { x: "80%", y: "65%" },
    { x: "90%", y: "40%" }, { x: "15%", y: "80%" }, { x: "60%", y: "10%" },
    { x: "35%", y: "45%" }, { x: "75%", y: "85%" }, { x: "50%", y: "50%" },
    { x: "88%", y: "20%" }, { x: "5%",  y: "50%" }, { x: "45%", y: "90%" },
    { x: "20%", y: "35%" }, { x: "65%", y: "55%" }, { x: "82%", y: "75%" },
  ];

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden" style={{ perspective: "1200px" }}>

      {/* Deep aurora glows */}
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ width: 700, height: 500, top: "-15%", right: "-10%", background: "radial-gradient(ellipse, rgba(202,138,4,0.18) 0%, transparent 65%)", filter: "blur(60px)" }}
        animate={{ scale: [1, 1.1, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ width: 500, height: 400, bottom: "5%", left: "-5%", background: "radial-gradient(ellipse, rgba(120,70,0,0.15) 0%, transparent 65%)", filter: "blur(80px)" }}
        animate={{ scale: [1, 0.92, 1], x: [0, -20, 0], y: [0, 25, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 3 }}
      />
      <motion.div
        className="absolute rounded-full pointer-events-none"
        style={{ width: 350, height: 300, top: "40%", left: "40%", background: "radial-gradient(ellipse, rgba(202,138,4,0.10) 0%, transparent 65%)", filter: "blur(50px)" }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 6 }}
      />

      {/* 3D ring system — reacts to mouse */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ rotateY: rotY, rotateX: rotX, transformStyle: "preserve-3d" }}
      >
        {/* Giant outer aperture ring */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: "75vw", height: "75vw",
            maxWidth: 900, maxHeight: 900,
            marginLeft: "calc(-37.5vw + 12%)",
            border: "1px solid rgba(202,138,4,0.12)",
            boxShadow: "0 0 60px rgba(202,138,4,0.06), inset 0 0 60px rgba(202,138,4,0.04)",
            rotateX: "75deg",
          }}
          animate={{ rotateZ: [0, 360] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />

        {/* Main concentric rings */}
        <Ring size={520} depth={0}   speed={18} rotX={72} rotY={10} opacity={0.35} thickness={1} />
        <Ring size={400} depth={40}  speed={12} rotX={68} rotY={-8} opacity={0.5}  thickness={1.5} />
        <Ring size={280} depth={80}  speed={8}  rotX={65} rotY={5}  opacity={0.7}  thickness={2} />
        <Ring size={180} depth={120} speed={5}  rotX={60} rotY={-5} opacity={0.9}  thickness={2.5} />
        <Ring size={90}  depth={160} speed={3}  rotX={55} rotY={0}  opacity={1}    thickness={2} />

        {/* Vertical rings */}
        <Ring size={350} depth={-20} speed={22} rotX={10} rotY={80} opacity={0.25} thickness={1} />
        <Ring size={240} depth={60}  speed={15} rotX={5}  rotY={75} opacity={0.35} thickness={1} />

        {/* Glowing center orb */}
        <motion.div
          className="absolute rounded-full"
          style={{
            width: 30, height: 30,
            marginLeft: -15, marginTop: -15,
            background: "radial-gradient(circle, #EAB308 0%, #CA8A04 40%, transparent 70%)",
            boxShadow: "0 0 20px 8px rgba(202,138,4,0.5), 0 0 60px 20px rgba(202,138,4,0.2)",
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      {/* Diamonds floating around */}
      <Diamond x="8%"  y="15%" size={12} delay={0}   duration={6} />
      <Diamond x="82%" y="12%" size={8}  delay={1.5} duration={8} />
      <Diamond x="75%" y="70%" size={14} delay={0.8} duration={7} />
      <Diamond x="12%" y="72%" size={10} delay={2.2} duration={9} />
      <Diamond x="50%" y="8%"  size={7}  delay={1}   duration={5} />
      <Diamond x="90%" y="45%" size={11} delay={3}   duration={7} />
      <Diamond x="30%" y="85%" size={9}  delay={0.5} duration={6} />

      {/* Gold particles */}
      {particles.map((p, i) => (
        <Particle key={i} x={p.x} y={p.y} delay={i * 0.3} />
      ))}

      {/* Scan line effect */}
      <motion.div
        className="absolute left-0 right-0 pointer-events-none"
        style={{ height: 1, background: "linear-gradient(90deg, transparent, rgba(202,138,4,0.15), transparent)" }}
        animate={{ top: ["0%", "100%"] }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear", repeatDelay: 2 }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(202,138,4,1) 1px, transparent 1px), linear-gradient(90deg, rgba(202,138,4,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
    </div>
  );
}
