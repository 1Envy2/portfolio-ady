"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useMemo, useState, useEffect } from "react";

export default function BackgroundAnimate() {
  const { scrollYProgress } = useScroll();
  const starsY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  // Mencegah Hydration Error
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const stars = useMemo(() => {
    const starArray = [];
    for (let i = 0; i < 150; i++) {
      starArray.push({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2 + 0.5,
        duration: Math.random() * 20 + 20,
        moveX: (Math.random() - 0.5) * 100,
        moveY: (Math.random() - 0.5) * 100,
      });
    }
    return starArray;
  }, []);

  if (!mounted) return <div className="fixed inset-0 bg-[#020617]" />;

  return (
    <div className="fixed inset-0 z-0 pointer-events-none bg-[#020617] overflow-hidden">
      
      {/* --- LAYER 1: GRID SYSTEM (HUD Style) --- */}
      {/* Membuat garis grid tipis agar background tidak terasa kosong */}
      <div 
        className="absolute inset-0 opacity-[0.03] z-10"
        style={{ 
          backgroundImage: `linear-gradient(to right, #22d3ee 1px, transparent 1px), linear-gradient(to bottom, #22d3ee 1px, transparent 1px)`,
          backgroundSize: '80px 80px' 
        }}
      />

      {/* --- LAYER 2: MOVING STARS --- */}
      <motion.div style={{ y: starsY }} className="absolute inset-0 z-20">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            animate={{ x: [0, star.moveX], y: [0, star.moveY], opacity: [0.1, 0.5, 0.1] }}
            transition={{ duration: star.duration, repeat: Infinity, ease: "linear" }}
            className="absolute bg-white rounded-full"
            style={{
              top: star.top, left: star.left,
              width: `${star.size}px`, height: `${star.size}px`,
            }}
          />
        ))}
      </motion.div>

      {/* --- LAYER 3: VIDEO GALAXY (BLEND) --- */}
      <video
        autoPlay loop muted playsInline
        className="absolute inset-0 w-full h-full object-cover z-30 opacity-[0.15]"
        style={{ mixBlendMode: "screen" }}
      >
        <source src="/videos/galaxy.mp4" type="video/mp4" />
      </video>

      {/* --- LAYER 4: VIGNETTE & AMBIENT GLOW --- */}
      {/* Efek gelap di pinggir agar fokus tetap ke tengah */}
      <div className="absolute inset-0 z-40 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_90%)]" />
      
      {/* Cahaya Biru/Cyan statis yang berdenyut pelan */}
      <motion.div 
        animate={{ opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full z-40"
      />
      <motion.div 
        animate={{ opacity: [0.05, 0.15, 0.05] }}
        transition={{ duration: 10, repeat: Infinity, delay: 2 }}
        className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full z-40"
      />

      {/* --- LAYER 5: NOISE OVERLAY --- */}
      <div className="absolute inset-0 z-50 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}